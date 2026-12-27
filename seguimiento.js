/* SEGUIMIENTO · una sola vez para todo el sitio.
   Añade esta línea al final de CUALQUIER página (antes de </body>):
     en la carpeta principal:  <script src="seguimiento.js"></script>
     dentro de una carpeta:    <script src="../seguimiento.js"></script>
   Cambia aquí el nombre del alumno y listo. */
(()=>{
const ALUMNO='Martinš';
const EMAIL=atob('dXVsaWFAaG90bWFpbC5jb20=');
const pathParts=decodeURIComponent(location.pathname).split('/').filter(Boolean);
const file=(pathParts.pop()||'index.html');
const UNIT=file==='index.html'&&!pathParts.length?'Menú principal':(pathParts.length?pathParts[pathParts.length-1]:file.replace(/\.html?$/,''));
const SEG=window.SEG={alumno:ALUMNO,email:EMAIL,unit:UNIT,
 post(o,beacon){try{fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',keepalive:!!beacon,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({_template:'table',_captcha:'false',alumno:ALUMNO},o))}).catch(()=>{})}catch(e){}}};
/* páginas con su propio registro detallado (p. ej. unidad1.html) solo usan SEG.post */
if(document.documentElement.hasAttribute('data-seg-own'))return;

const T0=Date.now();let ev=[],sentAt=0,active=0,lastAct=Date.now(),n=0;
const clip=(t,k)=>String(t||'').replace(/\s+/g,' ').trim().slice(0,k||70);
const mm=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const label=el=>{const own=clip(el.getAttribute('aria-label')||el.innerText||el.value||el.alt||el.title,60);
 const box=el.closest('.card,li,tr,section,article');const head=box&&box!==el&&box.querySelector('h1,h2,h3,legend,b');
 const h=head?clip(head.textContent,50):'';return (h&&h!==own?h+' › ':'')+(own||'<'+el.tagName.toLowerCase()+(el.className?'.'+clip(el.className,25).replace(/ /g,'.'):'')+'>')};
const add=(sym,txt)=>{n++;if(ev.length<600)ev.push(mm(Date.now()-T0)+' '+sym+' '+txt)};
const touch=()=>{lastAct=Date.now()};

document.addEventListener('click',e=>{touch();const el=e.target.closest('button,a,[role=button],label,select,summary,.opt,.tile,.card,[onclick],[data-say]');if(!el)return;
 if(el.matches('input,textarea'))return;
 add(el.tagName==='A'?'🔗':'👆',label(el)+(el.tagName==='A'&&el.getAttribute('href')?'  → '+el.getAttribute('href'):''))},true);
document.addEventListener('change',e=>{touch();const el=e.target;if(!el.matches('input,textarea,select')||el.type==='password')return;
 const v=el.type==='checkbox'||el.type==='radio'?(el.checked?'marcado':'desmarcado'):clip(el.value,120);
 add('✍️',(clip(el.getAttribute('aria-label')||el.placeholder||el.name||el.id,40)||'campo')+' = «'+v+'»')},true);
['keydown','pointerdown','touchstart'].forEach(k=>document.addEventListener(k,touch,{passive:true,capture:true}));

/* acierto/error: lo detectamos si la página marca los botones con clases típicas (best effort) */
const OK=/(^|\s)(ok|correct|right|good|bien|acierto|correcto)(\s|$)/i,BAD=/(^|\s)(no|wrong|incorrect|bad|mal|error|fail|incorrecto)(\s|$)/i,seen=new WeakMap;
try{new MutationObserver(ms=>ms.forEach(m=>{const el=m.target;if(!(el instanceof Element)||!el.closest('main,#stage,body'))return;
 const c=typeof el.className==='string'?el.className:'';const st=OK.test(c)?'ok':BAD.test(c)?'no':'';
 if(!st||seen.get(el)===st||/^(HTML|BODY)$/.test(el.tagName))return;seen.set(el,st);
 add(st==='ok'?'✔':'✘','(auto) '+label(el))})).observe(document.body,{attributes:true,attributeFilter:['class'],subtree:true})}catch(e){}

setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<6e4)active+=5},5000);

let cut=0;
function flush(why){const fresh=ev.slice(cut);if(!fresh.length&&active<20)return;if(!fresh.length&&sentAt)return;
 const body={_subject:'Progreso de '+ALUMNO+' · '+UNIT+' · '+clip(document.title,50),fecha:new Date().toLocaleString('es-ES'),
  unidad:UNIT,pagina:location.pathname.replace(/^\//,'')||'index.html',titulo:clip(document.title,80),
  minutos_activos:Math.round(active/6)/10,acciones_nuevas:fresh.length,motivo_envio:why,
  detalle:fresh.join('\n')||'(solo estuvo en la página, sin pulsar nada)',navegador:navigator.userAgent.slice(0,110)};
 cut=ev.length;sentAt=Date.now();SEG.post(body,why!=='control periódico')}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush('salió o cambió de pestaña')});
addEventListener('pagehide',()=>flush('cerró la página'));
setInterval(()=>{if(ev.length>cut)flush('control periódico')},4*60*1000);
})();
