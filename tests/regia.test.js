const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Marco";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Sala regia: operatori nuovi, zone di competenza e distributori affidati anche fuori zona.
const R=globalThis.__regia;
const ck=(c,l)=>{if(!c){console.log("FAIL",l);process.exit(1)}};
const nm=i=>R.M[i][3]; // operatore di una macchina: 0=D-001 .. 4=D-005
// 1) Stato iniziale: Marco ha D-001 e D-002 (Zona Nord).
ck(nm(0)==="Marco"&&nm(1)==="Marco"&&nm(2)==="Giulia"&&nm(4)==="Luca","assegnazioni iniziali per zona");
// 2) Nuovo operatore: controlli.
ck(R.regAddOp("S","sara.est","demo-sara")!=="","nome troppo corto rifiutato");
ck(R.regAddOp("marco","sara.est","demo-sara")!=="","nome già esistente rifiutato (senza distinguere maiuscole)");
ck(R.regAddOp("Sara","SARA EST","demo-sara")!=="","utente non valido rifiutato");
ck(R.regAddOp("Sara","operatore","demo-sara")!=="","utente già in uso rifiutato");
ck(R.regAddOp("Sara","sara.est","abc")!=="","password troppo corta rifiutata");
ck(R.regAddOp("Sara","Sara.Est","demo-sara")==="","operatore valido aggiunto");
ck(R.OPS.includes("Sara")&&R.ACCOUNTS.some(a=>a.user==="sara.est"&&a.ruolo==="operatore"&&a.nome==="Sara"),"Sara è tra gli operatori e può accedere");
ck(R.zonesOf("Sara").length===0,"Sara non ha ancora zone");
// 3) Zona affidata a Sara: i distributori della zona passano a lei.
ck(R.regSetZone(0,"Sara")===2&&nm(0)==="Sara"&&nm(1)==="Sara","Zona Nord a Sara: D-001 e D-002 passano a lei");
ck(R.zonesOf("Marco").length===0&&R.zonesOf("Sara").join()==="Zona Nord","zone di Marco e Sara aggiornate");
// 4) Eccezione: D-003 (Zona Centro, di Giulia) affidato a Sara, fuori zona.
ck(R.regSetMachine(2,"Sara")===1&&nm(2)==="Sara"&&R.OVR["D-003"]==="Sara","D-003 affidato a Sara fuori zona");
ck(R.zoneOp("Zona Centro")==="Giulia","la zona Centro resta di Giulia");
// 5) L'eccezione resiste al cambio zona; tornare «come la zona» la toglie.
R.regSetZone(1,"Luca");ck(nm(2)==="Sara","D-003 resta a Sara anche se la zona cambia operatore");
R.regSetMachine(2,"");ck(nm(2)==="Luca"&&R.OVR["D-003"]===undefined,"«Come la zona» toglie l'eccezione");
// 6) Affidare a chi è già l'operatore di zona non crea eccezioni.
R.regSetMachine(4,"Luca");ck(R.OVR["D-005"]===undefined,"stessa persona della zona: nessuna eccezione");
// 7) Operatore sconosciuto ignorato.
ck(R.regSetMachine(0,"Fantasma")===0&&nm(0)==="Sara","operatore inesistente ignorato");
// 8) La pagina di accesso mostra solo le aree principali, non gli operatori aggiunti.
R.demoList();
const demo=el("demo").innerHTML,nd=(demo.match(/data-demo=/g)||[]).length;
ck(nd===5&&/Sala regia/.test(demo)&&/Titolare/.test(demo)&&/Centro assistenza/.test(demo)&&/Operatore/.test(demo)&&/Amministratore/.test(demo),"accesso: solo le aree principali (4 + Amministratore)");
ck(!/sara\.est|Sara/.test(demo),"accesso: nessun operatore aggiunto nell'elenco");
// ...ma l'operatore aggiunto può comunque entrare con le sue credenziali.
(async()=>{const a=await globalThis.__auth.Auth.signIn("sara.est","demo-sara");ck(a&&a.ruolo==="operatore"&&a.nome==="Sara","Sara entra con le sue credenziali");console.log("REGIA OK");})();
