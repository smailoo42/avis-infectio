// Mise à jour (version hors ligne seulement). AVIS_VER est ajouté par pack.py. Aucune donnée personnelle n'est envoyée.
(function(){var A='maj:',g=function(k){try{return localStorage.getItem(A+k)}catch(e){return null}},s=function(k,v){try{v==null?localStorage.removeItem(A+k):localStorage.setItem(A+k,v);return true}catch(e){return false}};
var V=window.AVIS_VER,B=window.AVIS_BASE||'https://raw.githubusercontent.com/smailoo42/avis-infectio/main/',info=null;try{info=JSON.parse(g('info')||'null')}catch(e){}
var html=info&&g('html'),n=+(g('essai')||0);
// 1. Une version plus récente est gardée dans le téléphone : la lancer
if(html&&info.v>V.v&&!window.AVIS_LANCE){if(n>=3){s('bad',info.v);s('html',null);s('info',null);s('essai',null);info=null}else{s('essai',n+1);window.AVIS_LANCE=1;document.write('<plaintext style="display:none">');document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){document.open();document.write(html);document.close()},0)});return}}
else if(html&&info.v<=V.v&&!window.AVIS_LANCE){s('html',null);s('info',null);info=null}
// 2. Démarrage réussi : on garde cette version
window.addEventListener('load',function(){setTimeout(function(){if(document.querySelector('#nav a')&&!/^Chargement/.test((document.querySelector('#main')||{}).textContent||''))s('essai',null)},300)});
// Empreinte SHA-256, pour refuser un fichier abîmé
function sha(t){var b=new TextEncoder().encode(t),l=b.length,N=((l+8>>6)+1)*64,m=new Uint8Array(N),d=new DataView(m.buffer);m.set(b);m[l]=128;d.setUint32(N-8,Math.floor(l/536870912));d.setUint32(N-4,l<<3>>>0);
var P=[],K=[],H=[],i,j;for(i=2;P.length<64;i++){for(j=0;j<P.length&&i%P[j];j++);if(j==P.length){P.push(i);var c=Math.cbrt(i),q=Math.sqrt(i);K.push((c-Math.floor(c))*4294967296|0);if(H.length<8)H.push((q-Math.floor(q))*4294967296|0)}}
var w=new Int32Array(64),r=function(x,y){return x>>>y|x<<32-y};for(var o=0;o<N;o+=64){for(i=0;i<16;i++)w[i]=d.getInt32(o+i*4);for(;i<64;i++){var x=w[i-15],y=w[i-2];w[i]=w[i-16]+(r(x,7)^r(x,18)^x>>>3)+w[i-7]+(r(y,17)^r(y,19)^y>>>10)|0}
var h=H.slice();for(i=0;i<64;i++){var a=h[0],e=h[4],t1=h[7]+(r(e,6)^r(e,11)^r(e,25))+(e&h[5]^~e&h[6])+K[i]+w[i]|0,t2=(r(a,2)^r(a,13)^r(a,22))+(a&h[1]^a&h[2]^h[1]&h[2])|0;h=[t1+t2|0,a,h[1],h[2],h[3]+t1|0,e,h[5],h[6]]}for(i=0;i<8;i++)H[i]=H[i]+h[i]|0}
return H.map(function(x){return(x>>>0).toString(16).padStart(8,'0')}).join('')}
var M=window.AVIS_MAJ={ver:V,prete:null,dernier:+(g('vu')||0),etat:'',auto:g('auto')!='0',
regler:function(b){M.auto=b;s('auto',b?null:'0')},
verifier:async function(force){if(!force&&(!M.auto||Date.now()-M.dernier<864e5))return M.prete;try{
var j=await(await F(B+'version.json?t='+Date.now())).json();M.dernier=Date.now();s('vu',M.dernier);
if(!(j.v>V.v)){M.etat='Tu as la dernière version.';return null}
if(+g('bad')==j.v&&!force){M.etat='La version '+j.nom+' n\'a pas démarré sur ce téléphone.';return null}
var t=await(await F(B+j.fichier+'?v='+j.v)).text();if(j.sha256!=sha(t)){M.etat='Fichier reçu incomplet : ignoré. Réessaie plus tard.';return null}
if(!s('html',t)){M.etat='Pas assez de place dans le téléphone. Ta version actuelle est gardée.';return null}
if(!s('info',JSON.stringify(j))){s('html',null);s('info',null);M.etat='Pas assez de place dans le téléphone.';return null}
s('bad',null);M.prete=j;M.etat='Version '+j.nom+' téléchargée.';return j}catch(e){M.etat=e&&e.lent?'Connexion trop lente. Réessaie plus tard.':'Pas de connexion, ou service indisponible. L\'app continue sans Internet.';return null}},
appliquer:function(){location.reload()},
origine:function(){s('html',null);s('info',null);s('essai',null);s('bad',V.v);M.regler(false);location.reload()},maj:!!window.AVIS_LANCE};
async function F(u){var c=new AbortController(),k=setTimeout(function(){c.abort()},60000);try{var r=await fetch(u,{cache:'no-store',signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error(r.status);var b=await r.blob();return{json:async function(){return JSON.parse(await b.text())},text:function(){return b.text()}}}catch(e){if(e.name=='AbortError')e.lent=1;throw e}finally{clearTimeout(k)}}
})();
