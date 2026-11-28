const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Zona Nord";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Un operatore con la zona bloccata (selettore disabilitato) non deve cambiare zona
// quando una segnalazione arriva da una macchina di un'altra zona.
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
const send=(mac)=>{
  el("mac").value=mac;(el("mac").handlers.change||[]).forEach(f=>f({}));
  click("cust",{k:"prob",v:"Soldi trattenuti"});click("cust",{k:"pay",v:"Carta"});click("cust",{k:"err",v:"No, nessun messaggio"});
  click("cust",{act:"next"});click("cust",{k:"amt",v:"1.5"});click("cust",{act:"next"});click("cust",{act:"next"});
  click("cust",{k:"refund",v:"Rimborso sull'app"});
  (el("cust").handlers.input||[]).forEach(f=>f({target:{dataset:{k:"cn"},value:"333 123 4567",type:"text",selectionStart:12}}));
  (el("cust").handlers.change||[]).forEach(f=>f({target:{dataset:{k:"priv"},checked:true,type:"checkbox"}}));
  click("cust",{act:"send"});};
const ck=(c,l)=>{if(!c){console.log("FAIL",l);process.exit(1)}};
globalThis.__clock(1,660,0);
el("op").value="Zona Nord";el("op").disabled=true;
send("2"); // D-003, Zona Centro
ck(el("op").value==="Zona Nord","operatore bloccato: resta su Zona Nord");
el("op").disabled=false;
console.log("ZONA OK");
