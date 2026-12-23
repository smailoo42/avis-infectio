// Stockage local pour la version hors ligne : mêmes appels que la version en ligne
window.AVIS_LOCAL=true;
{const K='avis:',W=[];let ok=true;try{localStorage.setItem(K+'t','1');localStorage.removeItem(K+'t')}catch{ok=false}
const all=()=>Object.keys(localStorage).filter(k=>k.startsWith(K)).map(k=>k.slice(K.length));
const snap=p=>({id:p.split('/').pop(),exists:true,data:()=>JSON.parse(localStorage.getItem(K+p))});
const list=c=>({metadata:{fromCache:false},docs:all().filter(p=>p.startsWith(c+'/')&&p.split('/').length==c.split('/').length+1).map(snap)});
const fire=()=>W.forEach(([c,f])=>f(list(c)));
const db={doc:p=>({set:async d=>{localStorage.setItem(K+p,JSON.stringify(d));fire()},delete:async()=>{localStorage.removeItem(K+p);fire()}}),collection:c=>({onSnapshot:f=>{W.push([c,f]);setTimeout(()=>f(list(c)),0)}})};
window.claude={use:async n=>!ok?null:n=='db'?db:n=='user'?{id:async()=>'moi'}:null};}
