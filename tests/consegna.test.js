const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Zona Nord";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Consegna immediata: una segnalazione fuori orario arriva subito all'operatore della zona.
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
const ck=(c,l)=>{if(!c){console.log("FAIL",l,el("notif").innerHTML.replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,300));process.exit(1)}};
globalThis.__clock(5,22*60,0); // sabato 22:00, assistenza chiusa
el("op").value="Zona Nord";
el("mac").value="0"; // D-001, Zona Nord (Marco)
(el("mac").handlers.change||[]).forEach(f=>f({}));
click("cust",{k:"prob",v:"Prodotto non erogato"});click("cust",{k:"pay",v:"Carta"});click("cust",{k:"err",v:"No, nessun messaggio"});
click("cust",{act:"next"});click("cust",{k:"amt",v:"1.5"});click("cust",{act:"next"});click("cust",{act:"next"});
click("cust",{k:"refund",v:"Rimborso sull'app"});
(el("cust").handlers.input||[]).forEach(f=>f({target:{dataset:{k:"cn"},value:"333 123 4567",type:"text",selectionStart:12}}));
(el("cust").handlers.change||[]).forEach(f=>f({target:{dataset:{k:"priv"},checked:true,type:"checkbox"}}));
click("cust",{act:"send"});
const op=el("notif").innerHTML;
ck(/n\. 7/.test(op)&&/D-001/.test(op),"la segnalazione n. 7 di D-001 è subito nella vista di Marco, anche di notte");
ck(!/dopo la chiusura/.test(op),"nessun avviso di coda");
ck(/Notte/.test(op),"resta l'etichetta Notte");
// Un operatore di un'altra zona non la vede.
el("op").value="Zona Sud";(el("op").handlers.change||[]).forEach(f=>f({}));
ck(!/n\. 7/.test(el("notif").innerHTML),"Luca (Zona Sud) non vede la segnalazione di Zona Nord");
console.log("CONSEGNA OK");
