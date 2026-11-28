const fs=require('fs');
const els={};
function el(id){return els[id]||(els[id]={id,innerHTML:"",value:"",textContent:"",style:{},handlers:{},addEventListener(t,f){(this.handlers[t]=this.handlers[t]||[]).push(f)}});}
el("mac").value="0";el("op").value="Marco";el("zf").value="";el("sf").value="";el("ff").value="";
global.document={getElementById:el,querySelector:()=>el(".sim")};
global.navigator={language:'it-IT'};global.T=eval(fs.readFileSync(''+__dirname+'/../i18n.js','utf8')+';T');el('lg').value='it';global.documentElement={};global.document.documentElement={};const js=fs.readFileSync(''+__dirname+'/.check.js','utf8');
global.setInterval=f=>{global.__tick=f;return 0};eval(js);el('lg').value='it';(el('lg').handlers.change||[]).forEach(f=>f({}));
function click(id,attrs){const btn={dataset:attrs,closest:s=>s==="button"||s==="[data-q]"&&attrs.q!==undefined?btn:null};
  (el(id).handlers.click||[]).forEach(f=>f({target:btn}));}
// Sala regia: nuovo operatore con scelta manuale dei distributori, anche di zone diverse.
const R=globalThis.__regia;
const ck=(c,l)=>{if(!c){console.log("FAIL",l);process.exit(1)}};
const RG=el("regia");
const tap=(d)=>{const b={dataset:d,closest:()=>b};(RG.handlers.click||[]).forEach(f=>f({target:b}));};
const tick=(code,on)=>(RG.handlers.change||[]).forEach(f=>f({target:{dataset:{rc:code},checked:on}}));
const nm=i=>R.M[i][3];
// 1) Aperto il modulo, i distributori sono elencati per zona, tutti non spuntati.
tap({ra:"open"});
let html=RG.innerHTML;
ck(/Distributori da assegnare/.test(html),"il modulo ha la sezione dei distributori");
const zi=z=>html.indexOf('data-rzall="'+z+'"');
ck(zi("Zona Nord")>0&&zi("Zona Nord")<zi("Zona Centro")&&zi("Zona Centro")<zi("Zona Sud"),"zone elencate in ordine");
const pos=c=>html.indexOf('data-rc="'+c+'"');
ck(pos("D-001")>zi("Zona Nord")&&pos("D-002")<zi("Zona Centro"),"D-001 e D-002 sotto Zona Nord");
ck(pos("D-003")>zi("Zona Centro")&&pos("D-004")<zi("Zona Sud"),"D-003 e D-004 sotto Zona Centro");
ck(pos("D-005")>zi("Zona Sud"),"D-005 sotto Zona Sud");
ck(!/ checked/.test(html)&&/0 distributori selezionati/.test(html),"all'inizio nessuno è spuntato");
// 2) Spunto distributori di zone diverse + tutta la Zona Sud.
tick("D-001",true);tick("D-003",true);
tap({rzall:"Zona Sud"});
html=RG.innerHTML;
ck(/data-rc="D-001" checked/.test(html)&&/data-rc="D-003" checked/.test(html)&&/data-rc="D-005" checked/.test(html),"selezione mantenuta dopo «tutta la zona»");
ck(!/data-rc="D-002" checked/.test(html)&&!/data-rc="D-004" checked/.test(html),"gli altri restano non spuntati");
ck(/3 distributori selezionati/.test(html)&&/Deseleziona la zona/.test(html),"contatore e testo del pulsante");
// 3) Compilo le credenziali e salvo.
el("r_nome").value="Teo";el("r_user").value="teo.mix";el("r_pass").value="demo-teo";
tap({ra:"save"});
ck(R.OPS.includes("Teo"),"Teo è stato aggiunto");
ck(nm(0)==="Teo"&&nm(2)==="Teo"&&nm(4)==="Teo","D-001 (Nord), D-003 (Centro) e D-005 (Sud) sono di Teo");
ck(nm(1)==="Marco"&&nm(3)==="Giulia","gli altri distributori non cambiano");
ck(R.OVR["D-001"]==="Teo"&&R.OVR["D-003"]==="Teo"&&R.OVR["D-005"]==="Teo","assegnati come eccezioni fuori zona");
ck(R.zonesOf("Teo").length===0&&R.zoneOp("Zona Nord")==="Marco","Teo non ha zone: le zone restano agli altri");
ck(/Teo aggiunto con 3 distributori assegnati/.test(RG.innerHTML),"messaggio di conferma");
// 4) Se la validazione fallisce, la selezione resta nel modulo.
tap({ra:"open"});tick("D-002",true);
el("r_nome").value="Teo";el("r_user").value="altro";el("r_pass").value="demo-altro";
tap({ra:"save"});
ck(/Esiste già un operatore/.test(RG.innerHTML)&&/data-rc="D-002" checked/.test(RG.innerHTML),"errore: la scelta dei distributori resta");
ck(nm(1)==="Marco","con l'errore non viene assegnato nulla");
// 5) Annulla svuota il modulo; operatore senza distributori resta valido.
tap({ra:"cancel"});tap({ra:"open"});
ck(!/ checked/.test(RG.innerHTML),"dopo Annulla la selezione è vuota");
el("r_nome").value="Zoe";el("r_user").value="zoe";el("r_pass").value="demo-zoe";tap({ra:"save"});
ck(R.OPS.includes("Zoe")&&/Zoe aggiunto\. Ora assegnagli/.test(RG.innerHTML),"operatore senza distributori: aggiunto, nessuna assegnazione");
// 6) regAssign ignora operatori e codici inesistenti.
ck(R.regAssign("Fantasma",["D-002"])===0&&R.regAssign("Zoe",["XX-999"])===0&&nm(1)==="Marco","operatore o codice inesistente ignorati");
console.log("REGIA2 OK");
