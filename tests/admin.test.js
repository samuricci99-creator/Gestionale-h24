const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Marco";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Amministratore: vede tutte le aree (cliente, titolare, operatore, centro, regia); gli altri ruoli no.
const A=globalThis.__auth;
const ck=(c,l)=>{if(!c){console.log("FAIL",l);process.exit(1)}};
(async()=>{
  const a=await A.Auth.signIn("admin","demo-admin");
  ck(a&&a.ruolo==="admin"&&a.nome==="Amministratore","l'account admin entra come Amministratore");
  for(const v of ["regia","titolare","operatore","centro","campo"])ck(A.canSee("admin",v),"admin vede "+v);
  ck(A.ROLES.admin.viste[0]==="cliente"&&A.ROLES.admin.viste.includes("cliente"),"l'Amministratore ha anche la scheda Cliente");
  ck(A.ROLES.admin.viste.join()==="cliente,titolare,operatore,centro,regia","ordine del menu: cliente, titolare, operatore, centro, regia");
  // Gli altri ruoli non vedono la Regia né le aree degli altri.
  ck(!A.canSee("titolare","regia")&&!A.canSee("operatore","regia")&&!A.canSee("centro","regia"),"Regia riservata a regia e admin");
  ck(!A.canSee("centro","titolare")&&!A.canSee("operatore","titolare"),"Titolare riservato a titolare e admin");
  console.log("ADMIN OK");
})();
