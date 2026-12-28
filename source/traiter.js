// FAUT-IL TRAITER ? GB, CRP, PCT, lactates et clinique lus ensemble. Page #traiter
const TRAITER=(()=>{
const fr=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
const F=[['gb','GB','/mm³ (15 000 ou 15)'],['crp','CRP','mg/L'],['pct','Procalcitonine','µg/L (= ng/mL)'],['lac','Lactate','mmol/L'],['temp','Température','°C'],['pnn','Neutrophiles','%'],['lym','Lymphocytes','%'],['plq','Plaquettes','/mm³ (150 000 ou 150)']];
const G=[['hypo','Hypotension ou choc'],['marb','Marbrures'],['conf','Confusion récente'],['fr','FR ≥ 22/min'],['oli','Oligurie']];
const O=[['f0','Aucun trouvé'],['f1','Suspecté, à confirmer'],['f2','Bactérien identifié'],['f3','Tableau viral']];
const T=[['tot','Début < 12 h'],['age','≥ 75 ans'],['imm','Immunodéprimé'],['spl','Splénectomie'],['cor','Corticoïdes'],['atp','Antipyrétique ou AINS'],['atb','Antibiotique déjà pris'],['mat','Valve ou matériel'],['ren','Insuffisance rénale ou dialyse'],['ope','Chirurgie, trauma, brûlure'],['gro','Grossesse']];
const E={'Corticoïdes, sans fièvre':{gb:'16 500',crp:'6',pct:'0,05',temp:'36,9',pnn:'84',lym:'10',on:['cor','f0']},'Rachialgie sans fièvre':{gb:'12 800',crp:'94',pct:'0,18',temp:'37,2',pnn:'76',lym:'16',on:['age','f1']},'Choc fébrile':{gb:'2 900',crp:'240',pct:'18',lac:'4,6',temp:'39,4',plq:'88 000',on:['hypo','conf','f1']}};
let S={v:{},on:[]},R=null;
const num=x=>{let s=String(x??'').replace(/[\s\u00a0\u202f]/g,'').replace(',','.');return /^\d+(\.\d+)?$/.test(s)?+s:null};
const has=k=>S.on.includes(k);
function read(){
 const x={};F.forEach(([k])=>x[k]=num(S.v[k]));
 if(x.gb!=null&&x.gb<100)x.gb*=1000;
 if(x.plq!=null&&x.plq<2000)x.plq*=1000;
 x.abs=x.gb!=null&&x.pnn!=null?x.gb*x.pnn/100:null;
 x.nlr=x.pnn!=null&&x.lym>0?x.pnn/x.lym:null;return x}

function verdict(x){
 const fev=x.temp!=null&&x.temp>=38,froid=x.temp!=null&&x.temp<36,neu=(x.abs!=null&&x.abs<500)||(x.gb!=null&&x.gb<500);
 const choc=has('hypo')||has('marb')||(x.lac!=null&&x.lac>=4),grav=has('conf')||has('fr')||has('oli')||froid||(x.lac!=null&&x.lac>2);
 const frag=['age','imm','spl','cor','mat','ren'].some(has)||neu;
 const haut=(x.gb!=null&&(x.gb>11000||x.gb<4000))||(x.crp!=null&&x.crp>=50)||(x.pct!=null&&x.pct>=.5);
 const any=F.some(([k])=>x[k]!=null)||S.on.some(k=>k!=='f0');
 if(!any)return['','Saisissez les données',['Entrez au moins une valeur, puis cochez les signes présents.']];
 if(choc)return['r','Antibiotiques dans l’heure',['Choc ou hypoperfusion : si une infection est possible, ne pas attendre la CRP ni la procalcitonine.','Hémocultures avant, si elles ne retardent pas la première dose.','Remplissage, lactate répété, avis réanimation.','Chercher et contrôler la source : drainage, ablation de matériel.','Chercher en parallèle un choc non infectieux : cardiogénique, hémorragique, embolie, anaphylaxie.']];
 if(neu&&(fev||froid||grav))return['r','Antibiotiques dans l’heure',['Neutropénie < 500/mm³ avec fièvre ou signe de gravité : urgence, même sans foyer.','Hémocultures, puis bêta-lactamine à large spectre anti-Pseudomonas selon le protocole local.','CRP et procalcitonine ne doivent pas retarder la dose.']];
 if(has('spl')&&(fev||froid||grav))return['r','Antibiotiques sans attendre',['Splénectomie et fièvre ou signe de gravité : risque d’infection fulminante, surtout à pneumocoque.','Hémocultures puis céphalosporine de 3e génération selon le protocole local.','Hospitaliser et surveiller.']];
 if(grav&&has('f2'))return['r','Antibiotiques dans l’heure',['Foyer bactérien et signe de gravité : sepsis probable.','Hémocultures et prélèvement du foyer avant, sans retarder.','Mesurer le lactate et contrôler la source.']];
 if(grav)return['o','Bilan rapide, décision avant 3 h',['Signe de gravité sans foyer certain : sepsis possible.','Hémocultures, lactate, gaz du sang, ECBU si signes, radio du thorax, imagerie orientée.','Si la suspicion d’infection persiste : antibiotiques dans les 3 h.','Chercher un diagnostic non infectieux : embolie, infarctus, pancréatite, acidocétose.']];
 if(has('f2'))return['y','Prélever, puis traiter ce foyer',['L’indication vient du foyer, pas des GB ni de la CRP.','Prélèvement avant la première dose, puis traitement ciblé sur le site.','Abcès : le drainage prime.','Réévaluer à 48-72 h avec les cultures.']];
 if(has('f1'))return['y','Confirmer avant de traiter',['Patient stable : prélever et imager le foyer suspecté d’abord.',(frag||fev||haut)?'Hémocultures avant tout antibiotique, même sans fièvre.':'Hémocultures si fièvre, frissons ou aggravation.','Rachis, os, endocardite subaiguë : documenter avant de traiter si l’état le permet.','Méningite, infection nécrosante, arthrite septique : urgence, ne pas attendre.']];
 if(has('f3'))return['n','Pas d’antibiotique d’emblée',['Tableau viral stable : traitement symptomatique.','Réévaluer si fièvre au-delà de 3 à 5 jours, reprise fébrile ou signe focal.',frag?'Terrain fragile : contrôle clinique à 24 h.':'Contrôler les marqueurs seulement si l’évolution est anormale.']];
 if(fev||haut)return['n','Pas d’antibiotique d’emblée',['Patient stable, sans foyer : chercher la cause d’abord.','Examen complet : peau, pieds, rachis, dents, souffle, points de ponction.',(fev||frag)?'Hémocultures avant tout antibiotique.':'Hémocultures si fièvre, frissons ou CRP qui monte.','Formule et frottis, radio du thorax, bilan hépatique, lipase et ECG selon les signes.',frag?'Terrain à risque : revoir dans les 24 h, seuil bas pour hospitaliser.':'Contrôle clinique, NFS et CRP à 24-48 h.']];
 return['n','Pas d’argument pour traiter',['Rien dans les données saisies n’impose un antibiotique.',(frag||has('tot'))?'Terrain fragile ou début récent : refaire l’examen et le bilan à 12-24 h.':'Réévaluer si un signe nouveau apparaît.']];
}
function lines(x){const L=[],a=(t,d)=>L.push([t,d]);
 if(x.gb!=null){const n='GB '+fr(x.gb)+'/mm³ : ';
  if(x.gb>100000)a(n+'hémopathie jusqu’à preuve du contraire','Frottis et avis hématologique en urgence, risque de leucostase.');
  else if(x.gb>50000)a(n+'réaction leucémoïde ou hémopathie','Frottis. Penser à C. difficile, abcès profond, G-CSF.');
  else if(x.gb>30000)a(n+'très élevés','Rare pour une cause bénigne. Frottis, C. difficile, foyer profond.');
  else if(x.gb>11000)a(n+'élevés',has('gro')&&x.gb<=17000?'Peut être normal au 3e trimestre (jusqu’à 17 000).':has('cor')?'Les corticoïdes peuvent suffire, avec un pic vers 48 h. Hausse nette sous faible dose : chercher une infection.':'Signe peu spécifique : stress, tabac, médicament, inflammation ou infection.');
  else if(x.gb<4000)a(n+'bas','Sepsis sévère, typhoïde, brucellose, virose, paludisme, médicament ou hémopathie.');
  else a(n+'normaux','N’exclut pas une bactériémie.');}
 if(x.abs!=null&&x.abs<1500)a('Neutrophiles '+fr(Math.round(x.abs))+'/mm³ : neutropénie',x.abs<500?'Profonde : toute fièvre est une urgence.':'Surveiller et chercher la cause.');
 if(x.nlr!=null)a('Rapport neutrophiles/lymphocytes '+fr(x.nlr),(x.nlr>10?'Au-dessus de 10 : oriente vers une bactériémie, sans la prouver.':'Pas d’argument fort.')+(has('cor')?' Faussé par les corticoïdes.':''));
 if(x.crp!=null){const n='CRP '+fr(x.crp)+' mg/L : ';
  if(x.crp<10)a(n+'basse',has('tot')?'Trop tôt pour rassurer : refaire à 24 h.':has('imm')||has('cor')?'Peut être freinée par le terrain ou le traitement.':'Infection bactérienne invasive moins probable, non exclue.');
  else if(x.crp<100)a(n+'élevée','Zone grise : viral, bactérien, inflammatoire ou postopératoire. Suivre la tendance.');
  else a(n+'très élevée',(has('ope')?'Le geste ou le traumatisme peut l’expliquer : c’est la remontée secondaire qui alerte.':'L’infection est la première cause à l’hôpital. Cancer et maladie inflammatoire restent possibles.'));}
 if(x.pct!=null){const n='Procalcitonine '+fr(x.pct)+' µg/L : ';
  let d=x.pct<.1?['infection bactérienne systémique très peu probable','']:x.pct<.25?['infection bactérienne peu probable','']:x.pct<.5?['zone grise','Redoser à 24 h. ']:x.pct<2?['infection bactérienne probable','']:['forte suspicion d’infection bactérienne systémique','Risque d’évolution vers un sepsis grave. '];
  let e=d[1];if(x.pct<.5)e+='Ne rassure pas pour un abcès, une ostéite, une endocardite subaiguë, une tuberculose ou un début récent.';
  if(x.pct>=.25&&has('ren'))e+=' Insuffisance rénale : le taux de base peut atteindre 0,25 à 1 sans infection.';
  if(x.pct>=.25&&has('ope'))e+=' Chirurgie, traumatisme et brûlure l’élèvent : elle doit baisser les jours suivants.';
  a(n+d[0],e.trim()||'À confronter à la clinique.');}
 if(x.lac!=null)a('Lactate '+fr(x.lac)+' mmol/L',x.lac>=4?'Très élevé : hypoperfusion jusqu’à preuve du contraire.':x.lac>2?'Élevé : chercher un sepsis ou une autre hypoperfusion. Aussi metformine, convulsion, insuffisance hépatique.':'Normal. N’exclut pas un sepsis.');
 if(x.plq!=null)a('Plaquettes '+fr(x.plq)+'/mm³',x.plq<150000?'Basses : sepsis, CIVD, paludisme, dengue, cirrhose, médicament. Nouveau chez un infecté : signe de gravité.':x.plq>450000?'Élevées : inflammation, carence en fer, hémopathie.':'Normales.');
 if(x.temp!=null)a('Température '+fr(x.temp)+' °C',x.temp<36?'Hypothermie : signe de gravité si une infection est possible.':x.temp<38?'Pas de fièvre'+(has('atp')||has('cor')||has('age')||has('imm')?', mais elle peut être masquée ici.':'. Près d’un bactériémique sur cinq est apyrétique.'):'Fièvre.');
 return L}
const CA=[['Tabac, obésité',10,13,'Chronique et stable. Usage.'],['Acidocétose',10,15,'Le plus souvent. Plus de 25 000 avec déviation gauche : infection.'],['Infarctus, embolie pulmonaire',11,15,'Rarement plus de 20 000. Usage.'],['Lithium, splénectomie',12,15,'Usage.'],['Grossesse, 3e trimestre',5,17,'Intervalle normal.'],['Chirurgie, trauma, convulsions',12,20,'Baisse en heures à jours. Usage.'],['Pancréatite',12,20,'Usage.'],['Corticoïdes',11,20,'Hausse moyenne de 300 à 4 800 selon la dose ; plus de 20 000 décrits.'],['G-CSF',20,50,'Parfois plus de 50 000. Usage.']];
const SRCS=[['Surviving Sepsis Campaign 2026','https://www.sccm.org/survivingsepsiscampaign/guidelines/adult-patients'],['AAFP 2015, hyperleucocytose','https://www.aafp.org/pubs/afp/issues/2015/1201/p1004.html'],['Corticoïdes et GB, J Hosp Med 2025','https://epocrates.com/online/article/how-high-can-wbc-counts-rise-with-corticosteroid-therapy'],['Fièvre et GB dans la bactériémie','https://clinician.nejm.org/EM201205110000001'],['Rapport neutrophiles/lymphocytes, Crit Care 2010','https://link.springer.com/article/10.1186/cc9309'],['Procalcitonine, revue 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11864458/']];
const q=s=>R.querySelector(s),ul=l=>`<ul>${l.map(i=>`<li>${i}</li>`).join('')}</ul>`;
const ch=a=>`<div class="chips">${a.map(([k,l])=>`<button data-tk="${k}" aria-pressed="false">${l}</button>`).join('')}</div>`;
function warnsOf(x,c){const w=[],bad=F.filter(([k])=>String(S.v[k]??'').trim()&&num(S.v[k])==null).map(f=>f[1]);
 if(bad.length)w.push('Valeur illisible, non prise en compte : '+bad.join(', ')+'.');
 if(x.temp!=null&&(x.temp<30||x.temp>43))w.push('Vérifie la température saisie.');
 if(x.pnn!=null&&x.lym!=null&&x.pnn+x.lym>100)w.push('Neutrophiles et lymphocytes dépassent 100 % : vérifie la formule.');
 if(c){if(!G.some(([k])=>has(k)))w.push('Aucun signe de gravité coché : la conduite suppose que tu les as cherchés.');if(x.temp==null)w.push('Température non renseignée.');if(!O.some(([k])=>has(k)))w.push('Foyer non renseigné : lu comme « aucun trouvé ».')}
 if(x.crp>=50&&x.pct!=null&&x.pct<.25)w.push('CRP haute et PCT basse : penser virose, maladie inflammatoire, infection localisée, tuberculose ou brucellose.');
 if(x.pct>=.5&&x.crp!=null&&x.crp<20)w.push('PCT haute et CRP basse : infection très récente, insuffisance rénale, choc ou insuffisance hépatique.');
 if(has('atb'))w.push('Antibiotique déjà pris : cultures et marqueurs peuvent être faussement rassurants.');return w}
function draw(){const x=read(),[c,h,l]=verdict(x),w=warnsOf(x,c),L=lines(x);
 R.querySelectorAll('[data-tk]').forEach(b=>b.setAttribute('aria-pressed',has(b.dataset.tk)));
 q('#tr-v').className='trv '+c;
 q('#tr-v').innerHTML=`<h2>${h}</h2>${ul(l)}${c=='r'||c=='o'?'<p><a href="#sepsis">Choisir l\'antibiotique : sepsis guidé</a></p>':c=='y'?'<p><a href="#recherche">Chercher la maladie et son traitement</a></p>':''}`;
 q('#tr-r').innerHTML=(w.length?`<div class="alert">${ul(w)}</div>`:'')+(L.length?'<h2>Valeur par valeur</h2>'+L.map(([a,b])=>`<div class="q"><b>${a}</b><br>${b}</div>`).join(''):'')}
const fill=()=>F.forEach(([k])=>q('#tr-'+k).value=S.v[k]??'');
function mount(el){el.innerHTML=`<div id="tr"><style>
#tr .trf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px}#tr .trf small{font-weight:400}@media(min-width:620px){#tr .trf{grid-template-columns:repeat(4,minmax(0,1fr))}}
#tr .trv{border-radius:14px;padding:16px;margin-top:24px;color:#fff;background:#5b4c72}#tr .trv h2{margin:0 0 6px;font-size:26px}#tr .trv a{color:#fff;font-weight:700}#tr .r{background:#b3123f}#tr .o{background:#a34700}#tr .y{background:#735600}#tr .n{background:#1d5a80}
#tr .trb{height:12px;border-radius:6px;background:var(--soft);position:relative;margin:7px 0 4px}#tr .trb i{position:absolute;inset-block:0;border-radius:6px;background:var(--vio)}#tr summary{min-height:44px;padding:10px 0;cursor:pointer}</style>
<p>Adulte. Entre ce que tu as, coche les signes, puis lis la conduite.</p>
<div class="trf">${F.map(([k,l,u])=>`<label for="tr-${k}">${l}<input id="tr-${k}" inputmode="decimal" autocomplete="off"><small>${u}</small></label>`).join('')}</div>
<h2>Signes de gravité</h2>${ch(G)}<h2>Foyer</h2>${ch(O)}<h2>Terrain et contexte</h2>${ch(T)}
<div id="tr-v" class="trv" aria-live="polite"></div><div class="row"><button data-tr="raz">Tout effacer</button><a class="btn xl" href="#bilans">Interpréter mes chiffres</a></div>
<div id="tr-r"></div>
<h2>Cas pour essayer</h2><div class="chips">${Object.keys(E).map(k=>`<button data-te="${k}">${k}</button>`).join('')}</div><small>Cas fictifs. Ils remplacent les données saisies.</small>
<h2>Repères</h2>
<details><summary><b>Taux de GB sans infection</b></summary>${CA.map(([n,a,b,d])=>`<div class="q"><b>${n}</b> : ${a} 000 à ${b} 000/mm³<div class="trb"><i style="left:${a*2}%;width:${(b-a)*2}%"></i></div><small>${d}</small></div>`).join('')}<p class="mut" style="margin-top:8px">Barres de 0 à 50 000/mm³. « Usage » : ordre de grandeur courant, sans source citée. Au-delà de 100 000 : presque toujours une hémopathie.</p></details>
<details><summary><b>CRP élevée sans infection</b></summary>${ul(['Postopératoire, traumatisme, brûlure','Pancréatite, infarctus, embolie pulmonaire, thrombose','Goutte, polyarthrite, vascularite, Horton, MICI','Cancer, lymphome'])}</details>
<details><summary><b>Sans fièvre : foyers à chercher</b></summary>${ul(['Pied diabétique, ostéite, infection de prothèse','Spondylodiscite, dont brucellose et tuberculose','Endocardite subaiguë','Abcès profond, cholécystite, sigmoïdite','Infection de cathéter'])}<p>Fièvre masquée : paracétamol, AINS, corticoïdes, antibiotique, sujet âgé, dialysé, cirrhotique, dénutri, immunodéprimé.</p></details>
<details><summary><b>VS, ferritine et IL-6</b></summary>${ul(['VS : monte en 24 à 48 h, redescend lentement. Normale : âge ÷ 2 chez l\'homme, (âge + 10) ÷ 2 chez la femme. Utile pour l\'os, l\'endocardite et le Horton.','Ferritine très haute : activation macrophagique, maladie de Still.','IL-6 : monte tôt, peu disponible, ne décide pas seule.'])}</details>
<details><summary><b>Sources et limites</b></summary><ul>${SRCS.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul><p>Synthèse des recommandations et de la pratique courante, pas un score validé. À valider avec le senior. Sources consultées le 28 décembre 2026.</p></details></div>`;
 R=el.firstElementChild;fill();
 R.addEventListener('input',e=>{if(e.target.id.startsWith('tr-')){S.v[e.target.id.slice(3)]=e.target.value;draw()}});
 R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tr){S={v:{},on:[]};fill();scrollTo(0,0)}
  else if(d.te){const {on,...v}=E[d.te];S={v,on:[...on]};fill();draw();q('#tr-v').scrollIntoView();return}
  else if(d.tk){const k=d.tk,h=has(k),f=/^f\d$/;S.on=S.on.filter(i=>f.test(k)?!f.test(i):i!==k);if(!h)S.on.push(k)}
  draw()});
 draw()}
return{mount}})();
