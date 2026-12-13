{
const $=id=>document.getElementById(id);
const {T,toNew}=window.UFQ_I18N;
const LANGS=["uzn","ru","en"];
const HTML_LANG={uz:"uz",uzn:"uz-Latn",ru:"ru",en:"en"};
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

/* demo */
const t=$("txt");
const DEMO="Biz o‘zbek tilidagi kitoblarimizdan foydalanib, sun’iy intellektni o‘rgatyapmiz. Agentlarimiz hujjatlaringizni tez va arzon tahlil qiladi.";
const presets=[
  "Ertaga ertalab do‘stlarim bilan bozorga boramiz, keyin uyda birgalikda ovqatlanamiz.",
  "Kompaniyamizning choraklik hisobotlarini tahlil qilib, xarajatlarni kamaytirish bo‘yicha takliflar tayyorlang.",
  "Fuqarolarning murojaatlarini o‘z vaqtida ko‘rib chiqish uchun hujjatlaringizni yuklang."
];
let demoSrc=DEMO,edited=false;
function run(){
  const{g,u,pieces}=tokenize(t.value);const max=Math.max(g,u,1);
  count($("ng"),g);count($("nu"),u);
  $("fg").style.width=(g/max*100)+"%";$("fu").style.width=(u/max*100)+"%";
  $("save").textContent=g?Math.max(0,Math.round((1-u/g)*100))+"%":"0%";
  $("chips").innerHTML=pieces.flat().map(chip).join("");
}
$("pre").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  $("pre").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  demoSrc=presets[b.dataset.k];edited=false;t.value=script(demoSrc);run();
});
t.addEventListener("input",()=>{edited=true;run()});

/* hero live panel */
const lines=["Kitoblarimizdan foydalanamiz.","Hujjatlaringizni tahlil qiladi.","Agentlarimiz vazifalarni bajaradi.","Sun’iy intellektni o‘rgatyapmiz."];
let li=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function loop(){
  for(;;){
    const s=script(lines[li]);$("lvl").textContent=(li+1)+" / "+lines.length;
    $("lt").innerHTML="";$("lg").textContent="0";$("lu").textContent="0";
    if(reduce){$("ty").textContent=s}else{
      for(let i=1;i<=s.length;i++){$("ty").textContent=s.slice(0,i);await sleep(42)}
    }
    await sleep(300);
    const{g,u,pieces}=tokenize(s);
    for(const p of pieces.flat()){$("lt").insertAdjacentHTML("beforeend",chip(p));if(!reduce)await sleep(110)}
    count($("lg"),g);count($("lu"),u);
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

/* til */
function setMeta(sel,val){const m=document.querySelector(sel);if(m)m.setAttribute("content",val)}
function apply(l){
  lang=LANGS.includes(l)?l:"uzn";const d=T[lang];
  document.documentElement.lang=HTML_LANG[lang];
  document.title=d.title;
  setMeta('meta[name="description"]',d.desc);setMeta('meta[property="og:title"]',d.title);setMeta('meta[property="og:description"]',d.desc);
  document.querySelectorAll("[data-i]").forEach(el=>{const v=d[el.dataset.i];if(typeof v==="string")el.textContent=v});
  document.querySelectorAll("[data-ia]").forEach(el=>el.setAttribute("aria-label",d[el.dataset.ia]));
  document.querySelectorAll("[data-ip]").forEach(el=>el.setAttribute("placeholder",d[el.dataset.ip]));
  $("steps").innerHTML=d.steps.map((s,i)=>'<div class="step'+(i===0?' on':'')+'"><small>'+esc(s[0])+'</small><h3>'+esc(s[1])+'</h3><p>'+esc(s[2])+'</p></div>').join("");
  $("pre").innerHTML=d.presetNames.map((p,i)=>'<button type="button" aria-pressed="false" data-k="'+i+'">'+esc(p)+'</button>').join("");
  if(!edited)t.value=script(demoSrc);
  run();
  $("lang").value=lang;
  try{localStorage.setItem("ufq-lang",lang)}catch(_){}
}
let saved=null;try{saved=localStorage.getItem("ufq-lang")}catch(_){}
apply(saved||"uzn"); // standart: o'zbek yangi alifbosi
$("lang").addEventListener("change",e=>apply(e.target.value));
loop();

/* kutish ro'yxati */
const t0form=Date.now();
$("f").addEventListener("submit",async e=>{
  e.preventDefault();
  const d=T[lang],ok=$("ok"),sb=$("sb"),em=$("em");
  const msgs={email:d.eEmail,rate:d.eRate};
  if(!em.checkValidity()){ok.textContent=d.eEmail;em.focus();return}
  sb.disabled=true;ok.textContent=d.sending;
  try{
    const r=await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email:em.value.trim(),role:$("role").value,lang,website:$("website").value,t:Date.now()-t0form})});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){ok.textContent=d.done;$("f").reset();}
    else ok.textContent=msgs[j.error]||d.eDef;
  }catch(_){ok.textContent=d.eDef}
  sb.disabled=false;
});
}
