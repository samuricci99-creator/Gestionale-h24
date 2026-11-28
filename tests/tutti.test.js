const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Marco";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Area Operatore: l'account dell'area vede tutti gli operatori; uno solo se scelto.
const A=globalThis.__auth;
const ck=(c,l)=>{if(!c){console.log("FAIL",l);process.exit(1)}};
const txt=()=>el("notif").innerHTML.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
(async()=>{
  const a=await A.Auth.signIn("operatore","demo-operatore");
  ck(a&&a.ruolo==="operatore"&&a.tutti===true,"l'account dell'area Operatore non è legato a un singolo operatore");
  ck(!A.ACCOUNTS.some(x=>x.user==="marco.nord"),"nessun accesso come singolo operatore per ora");
  globalThis.__clock(1,660,0);
  el("op").value="";(el("op").handlers.change||[]).forEach(f=>f({}));
  ck(el("opname").textContent==="Tutti gli operatori"&&/3 operatori · 5 distributori/.test(el("opzone").textContent),"intestazione: tutti gli operatori");
  const all=txt();
  ck(/D-001/.test(all)&&/D-003/.test(all)&&/D-005/.test(all),"con «Tutti» si vedono le segnalazioni di tutte le zone");
  ck(/D-001[^]*?Marco/.test(all)&&/D-003[^]*?Giulia/.test(all)&&/D-005[^]*?Luca/.test(all),"ogni segnalazione mostra il suo operatore");
  el("op").value="Giulia";(el("op").handlers.change||[]).forEach(f=>f({}));
  const g=txt();
  ck(el("opname").textContent==="Giulia"&&/D-003/.test(g)&&!/D-001/.test(g)&&!/D-005/.test(g),"scegliendo Giulia si vedono solo i suoi distributori");
  console.log("TUTTI OK");
})();
