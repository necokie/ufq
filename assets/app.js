{
const $=id=>document.getElementById(id);
const {T,toNew}=window.UFQ_I18N;
let lang="uzn";

/* tokenizer (demo) */
const AP=/[ʻʼ’‘`']/g;
const base=["ingiz","imiz","ning","dagi","moqda","moq","yap","lar","dan","miz","siz","gan","lik","chi","adi","ti","di","da","ga","ka","qa","ni","ib","li","im","ing","si","i"];
const sfx=[...new Set([...base,...base.map(toNew)])].sort((a,b)=>b.length-a.length);
const root=w=>w.replace(AP,"").length;
function split(w){
  let rest=w.toLowerCase();const parts=[];
  for(let n=0;n<6;n++){
    const s=sfx.find(x=>rest.endsWith(x)&&root(rest.slice(0,-x.length))>=3);
    if(!s)break;parts.unshift(s.length);rest=rest.slice(0,-s.length);
  }
  const out=[[w.slice(0,rest.length),"r"]];let i=rest.length;
  parts.forEach(l=>{out.push([w.slice(i,i+l),"s"]);i+=l});
  return out;
}
function tokenize(txt){
  const toks=txt.match(/[\p{L}ʻʼ’‘`']+|[0-9]+|[^\s\p{L}0-9]/gu)||[];
  let g=0,u=0;const pieces=[];
  toks.forEach(k=>{
    if(/\p{L}/u.test(k)){
      g+=Math.ceil(k.length/3)+(k.match(AP)||[]).length*2+(k.match(/[^\x00-\x7f’‘ʻʼ]/g)||[]).length;
      const p=split(k);u+=p.length;pieces.push(p);
    }else{g++;u++;pieces.push([[k,"p"]])}
  });
  return{g,u,pieces};
}
const esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const chip=([s,c])=>'<span class="tk '+c+'">'+esc(s)+'</span>';
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const script=s=>toNew(s);  // o'zbekcha namunalar har doim yangi alifboda

function count(el,to){
  const from=+el.textContent||0;if(reduce||from===to){el.textContent=to;return}
  const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/500);el.textContent=Math.round(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

/* demo: GPT-4o/GPT-4 sonlari haqiqiy (tiktoken, /api/tokens); ufq ustuni maqsad (taxmin) */
const t=$("txt");
let TD={};try{TD=JSON.parse($("tokdata").textContent)||{}}catch(_){}
const SAMPLES=TD.samples||[];
let cur=0,real=SAMPLES[0]||null,timer=null,seq=0;
const pct=(a,m)=>(m?a/m*100:0)+"%";
function render(){
  const d=T[lang]||{};
  const {u,pieces}=tokenize(t.value);
  const o=real?real.o200k:null,c=real?real.cl100k:null;
  const max=Math.max(o||0,c||0,u,1);
  if(o!=null){count($("no"),o);count($("nc"),c)}else{$("no").textContent="…";$("nc").textContent="…"}
  count($("nu"),u);
  $("fo").style.width=pct(o||0,max);$("fc").style.width=pct(c||0,max);$("fu").style.width=pct(u,max);
  $("save").textContent=o?Math.max(0,Math.round((1-u/o)*100))+"%":"—";
  const en=cur!=null&&SAMPLES[cur]&&SAMPLES[cur].en;
  $("enl").textContent=en&&d.enLine?d.enLine.replace("{n}",SAMPLES[cur].en):"";
  $("gchips").innerHTML=real&&real.pieces?real.pieces.map(x=>chip([x,"g"])).join(""):"";
  $("chips").innerHTML=pieces.flat().map(chip).join("");
}
async function fetchReal(){
  const my=++seq,d=T[lang]||{};
  $("tstat").textContent=d.counting||"";
  try{
    const r=await fetch("/api/tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:t.value})});
    const j=await r.json();
    if(my!==seq)return;
    if(r.ok&&j.ok){real=j;$("tstat").textContent=""}else{real=null;$("tstat").textContent=d.apiErr||""}
  }catch(_){if(my===seq){real=null;$("tstat").textContent=d.apiErr||""}}
  render();
}
function run(){render()}
$("pre").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  $("pre").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  cur=+b.dataset.k+1;const sm=SAMPLES[cur];
  if(sm){t.value=sm.text;real=sm;$("tstat").textContent="";render()}
});
t.addEventListener("input",()=>{
  cur=null;real=null;render();
  clearTimeout(timer);
  if(t.value.trim())timer=setTimeout(fetchReal,450);else $("tstat").textContent="";
});

/* hero live panel */
const lines=["Kitoblarimizdan foydalanamiz.","Hujjatlaringizni tahlil qiladi.","Agentlarimiz vazifalarni bajaradi.","Sun’iy intellektni o‘rgatyapmiz."];
let li=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function loop(){
  for(;;){
    const s=script(lines[li]);const LR=(TD.lines||[])[li];$("lvl").textContent=(li+1)+" / "+lines.length;
    $("lt").innerHTML="";$("lg").textContent="0";$("lu").textContent="0";
    if(reduce){$("ty").textContent=s}else{
      for(let i=1;i<=s.length;i++){$("ty").textContent=s.slice(0,i);await sleep(42)}
    }
    await sleep(300);
    const{g,u,pieces}=tokenize(s);
    for(const p of pieces.flat()){$("lt").insertAdjacentHTML("beforeend",chip(p));if(!reduce)await sleep(110)}
    count($("lg"),LR?LR.o200k:g);count($("lu"),u);
    await sleep(3200);
    li=(li+1)%lines.length;
  }
}

const live=$("live");
if(!reduce&&matchMedia("(pointer:fine)").matches){
  document.querySelector(".hero").addEventListener("pointermove",e=>{
    const r=live.getBoundingClientRect();
    const x=(e.clientX-(r.left+r.width/2))/window.innerWidth,y=(e.clientY-(r.top+r.height/2))/window.innerHeight;
    live.style.setProperty("--ry",(x*10-4)+"deg");live.style.setProperty("--rx",(-y*8+2)+"deg");
  });
}
document.querySelectorAll(".lit").forEach(el=>el.addEventListener("pointermove",e=>{
  const r=el.getBoundingClientRect();
  el.style.setProperty("--x",(e.clientX-r.left)+"px");el.style.setProperty("--y",(e.clientY-r.top)+"px");
}));

/* til: har til o'z sahifasida (/, /ru, /en); matn serverda tayyor */
lang=document.documentElement.dataset.lang||"uzn";
if(!T[lang])lang="uzn";
if(SAMPLES[0])t.value=SAMPLES[0].text;
run();
loop();

/* kutish ro'yxati */
const t0form=Date.now();let sent=false,busy=false;
$("f").addEventListener("submit",async e=>{
  e.preventDefault();
  if(sent||busy)return;
  const d=T[lang],ok=$("ok"),sb=$("sb"),em=$("em");
  const msgs={email:d.eEmail,rate:d.eRate};
  if(!em.checkValidity()){ok.textContent=d.eEmail;em.focus();return}
  busy=true;sb.disabled=true;ok.textContent=d.sending;
  try{
    const r=await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email:em.value.trim(),role:$("role").value,lang,website:$("website").value,t:Date.now()-t0form})});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){
      sent=true;
      ok.textContent=d.done+" "+d.doneFollow+" ";
      [["Telegram","https://t.me/ufqsi"],["Instagram","https://instagram.com/ufqsi"]].forEach(([n,h],i)=>{const a=document.createElement("a");a.href=h;a.rel="noopener";a.textContent=n+" @ufqsi";ok.append(a);if(!i)ok.append(" ")});
      const bc=document.createElement("div");bc.className="botcta";bc.append(d.botCta+" ");
      const ba=document.createElement("a");ba.href="https://t.me/ufqagent?start=waitlist_"+lang;ba.rel="noopener";ba.textContent=d.botBtn;bc.append(ba);ok.after(bc);
      $("f").reset();sb.disabled=true;return;
    }
    else ok.textContent=msgs[j.error]||d.eDef;
  }catch(_){ok.textContent=d.eDef}
  busy=false;sb.disabled=false;
});
}
