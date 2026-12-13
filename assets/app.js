{
const $=id=>document.getElementById(id);
const AP=/[ʻʼ’‘`']/g;
const sfx=["ingiz","imiz","ning","dagi","moqda","moq","yap","lar","dan","miz","siz","gan","lik","chi","adi","ti","di","da","ga","ka","qa","ni","ib","li","im","ing","si","i"];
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
      g+=Math.ceil(k.length/3)+(k.match(AP)||[]).length*2;
      const p=split(k);u+=p.length;pieces.push(p);
    }else{g++;u++;pieces.push([[k,"p"]])}
  });
  return{g,u,pieces};
}
const esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const chip=([s,c])=>'<span class="tk '+c+'">'+esc(s)+'</span>';
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

function count(el,to){
  const from=+el.textContent||0;if(reduce||from===to){el.textContent=to;return}
  const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/500);el.textContent=Math.round(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

const t=$("txt");
const presets=[
  ["Kundalik","Ertaga ertalab do‘stlarim bilan bozorga boramiz, keyin uyda birgalikda ovqatlanamiz."],
  ["Biznes","Kompaniyamizning choraklik hisobotlarini tahlil qilib, xarajatlarni kamaytirish bo‘yicha takliflar tayyorlang."],
  ["Davlat xizmati","Fuqarolarning murojaatlarini o‘z vaqtida ko‘rib chiqish uchun hujjatlaringizni yuklang."]
];
function run(){
  const{g,u,pieces}=tokenize(t.value);const max=Math.max(g,u,1);
  count($("ng"),g);count($("nu"),u);
  $("fg").style.width=(g/max*100)+"%";$("fu").style.width=(u/max*100)+"%";
  $("save").textContent=g?Math.max(0,Math.round((1-u/g)*100))+"%":"0%";
  $("chips").innerHTML=pieces.flat().map(chip).join("");
}
$("pre").innerHTML=presets.map((p,i)=>'<button type="button" aria-pressed="false" data-i="'+i+'">'+p[0]+'</button>').join("");
$("pre").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  $("pre").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  t.value=presets[b.dataset.i][1];run();
});
t.addEventListener("input",run);
run();

const lines=["Kitoblarimizdan foydalanamiz.","Hujjatlaringizni tahlil qiladi.","Agentlarimiz vazifalarni bajaradi.","Sun’iy intellektni o‘rgatyapmiz."];
let li=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function loop(){
  for(;;){
    const s=lines[li];$("lvl").textContent=(li+1)+" / "+lines.length;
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
loop();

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

const steps=[
  ["1-bosqich","Korpus va tokenizer","O‘zbekcha matnlar korpusi, yangi lotin alifbosiga moslangan lug‘at.",1],
  ["2-bosqich","Ochiq tokenizer","Tokenizer va o‘lchov natijalarini e’lon qilish.",0],
  ["3-bosqich","ufq modeli va API","Arzon, tez model va dasturchilar uchun API.",0],
  ["4-bosqich","AI agent","Vositalar bilan ishlaydigan, vazifalarni bajaradigan agent.",0]
];
$("steps").innerHTML=steps.map(s=>'<div class="step'+(s[3]?' on':'')+'"><small>'+s[0]+'</small><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>').join("");

const t0form=Date.now();
const msgs={email:"Email manzil noto‘g‘ri ko‘rinadi. Tekshirib, qayta yuboring.",rate:"Juda ko‘p urinish. Bir necha daqiqadan keyin qayta urinib ko‘ring.",def:"Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring."};
$("f").addEventListener("submit",async e=>{
  e.preventDefault();
  const ok=$("ok"),sb=$("sb"),em=$("em");
  if(!em.checkValidity()){ok.textContent=msgs.email;em.focus();return}
  sb.disabled=true;ok.textContent="Yuborilmoqda…";
  try{
    const r=await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email:em.value.trim(),role:$("role").value,website:$("website").value,t:Date.now()-t0form})});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&d.ok){ok.textContent="Rahmat! Siz ro‘yxatdasiz. Tokenizer ochilganda xabar beramiz.";$("f").reset();}
    else ok.textContent=msgs[d.error]||msgs.def;
  }catch(_){ok.textContent=msgs.def}
  sb.disabled=false;
});
}
