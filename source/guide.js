// SEPSIS GUIDÉ : sites, diffusion, portes d'entrée
const SITE={U:'reins et urines',P:'poumon',M:'méninges et cerveau',O:'os et articulations',E:'valves et sang',A:'abdomen, foie, rate',K:'peau et muscles',Y:'œil',R:'prostate'};
// Diffusion par site dans l'ordre U P M O E A K Y R : 2 bonne, 1 possible (forte dose ou association), 0 à éviter
const DIF=Object.fromEntries(lines(`
penig|222221211
amox|222221211
amoxclav|220212201
cloxa|121221210
cefaz|220221201
c3g|222222212
cefix|200000000
cefta|222212221
cefep|222222211
ceftaro|121111200
cazavi|221112101
ceftolo|221112101
cefido|221111101
aztreo|221112101
piptazo|220212201
ampsulb|220112201
temo|210011001
cefox|210102101
imi|220212211
mero|222222211
erta|220112201
imirel|220112101
merovab|221112101
vanco|111221210
teico|110211200
dalba|100210200
dapto|100221210
linez|122211221
tige|000102200
doxy|011110211
cipro|211212122
levo|221211222
moxi|022211221
sxt|212211212
azithro|020001101
clinda|020201210
metro|012212111
chlor|112101120
genta|200111100
amik|200111100
rifam|111211111
fosfo|212211111
colis|210011100
fosfot|200000000
nitro|200000000
pivme|200000000
fusid|000200200
`).map(r=>[r[0],Object.fromEntries([...'UPMOEAKYR'].map((k,i)=>[k,+r[1][i]]))]));
const ADJ=['genta','amik','strepto','rifam','fusid','fosfo','colis','metro','bedaq'],ORALU=['fosfot','nitro','pivme','cefix'],STATIC=['linez','tige','doxy','clinda','azithro','chlor'];
// PORTES D'ENTRÉE : k site, l choix de base par ordre, an anaérobes, add ajouts fixes, ex examens, src contrôle de la source, du durée, ref schéma lu dans un guide
const SRC=[
{id:'urine',n:'Urinaire',k:'U',g:'entero blse efaecalis pyo',l:['c3g','cefep','mero'],ex:'ECBU, échographie ou scanner en urgence',src:'Lever un obstacle, changer la sonde',du:'7 à 10 j ; 14 j si prostatite',f:'pyelo',ref:1},
{id:'poumonc',n:'Poumon, acquis en ville',k:'P',noag:1,g:'pneumo haemo legio sams',l:['c3g','cefep','mero'],mac:1,ex:'Radiographie ou scanner, antigènes urinaires, PCR respiratoires',src:'Drainer une pleurésie purulente',du:'5 à 7 j si évolution favorable',f:'pac',ref:1},
{id:'poumonn',n:'Poumon, hôpital ou ventilation',k:'P',nos:1,g:'pyo entero blse sams sarm',l:['cefep','piptazo','mero'],ex:'Prélèvement respiratoire avant antibiotique',src:'Drainer une pleurésie purulente',du:'7 j',f:'pavm'},
{id:'abdo',n:'Abdomen, péritonite',k:'A',sevl:['piptazo','cefep','mero'],an:1,g:'entero blse bacte efaecalis',l:['c3g','piptazo','cefep','mero'],ex:'Scanner, prélèvements opératoires',src:'Chirurgie ou drainage sans délai',du:'4 j après contrôle de la source, plus si lié aux soins',f:'peritonite',ref:1},
{id:'bile',n:'Voies biliaires',k:'A',an:1,g:'entero blse efaecalis bacte',l:['c3g','piptazo','cefep','mero'],ex:'Échographie, bili-IRM ou scanner',src:'Drainage biliaire urgent',du:'3 j après drainage',f:'angiocholite',ref:1},
{id:'necro',n:'Peau avec nécrose',k:'K',an:1,tox:1,g:'strepA sams entero anaer',l:['piptazo','mero'],ex:'Aucun examen ne doit retarder le bloc',src:'Exploration chirurgicale immédiate',du:'Selon chirurgie',f:'necrosante',ref:1},
{id:'peau',n:'Peau sans nécrose, abcès',k:'K',sevl:['piptazo','mero'],stox:1,g:'strepA sams sarm',l:['cefaz','piptazo','mero'],ex:'Prélever le pus, échographie',src:'Drainer toute collection',du:'7 j environ',f:'erysipele'},
{id:'kt',n:'Cathéter',k:'E',mrsa:1,nos:1,g:'scn sams sarm entero pyo candida',l:['cefep','piptazo','mero'],ex:'Hémocultures simultanées cathéter et périphérie',src:'Retirer le cathéter',du:'3 j si staphylocoque à coagulase négative et cathéter retiré ; 7 j si bacille Gram négatif ; 14 j au moins si S. aureus ou Candida',f:'infcath',ref:1},
{id:'endo',n:'Endocardite',k:'E',endo:1,g:'sams strepO efaecalis scn',l:['cefaz','cloxa'],ex:'Trois paires d\'hémocultures, ETO, imagerie des emboles',src:'Avis chirurgical précoce',du:'4 à 6 semaines',f:'endocardite'},
{id:'men',n:'Méninges',k:'M',men:1,g:'pneumo meningo listeria haemo',l:['c3g','cefep','mero'],ex:'PL si possible, sans retarder le traitement',src:'Drainer un empyème ou un abcès',du:'Selon le germe : 7 à 21 j',f:'meningite',ref:1},
{id:'os',n:'Os, articulation, rachis',k:'O',g:'sams strepA scn entero',l:['cefaz','cefep','mero'],ex:'Ponction articulaire, IRM, hémocultures',src:'Lavage articulaire, avis chirurgical',du:'4 à 6 semaines',f:'arthrite',ref:1},
{id:'gyneco',n:'Gynécologique ou obstétricale',k:'A',an:1,g:'strepA entero bacte',l:['c3g','piptazo','mero'],ex:'Échographie, prélèvements, test de grossesse',src:'Évacuation utérine ou drainage',du:'7 à 14 j selon le foyer',f:'endometrite'},
{id:'orl',n:'ORL ou dentaire',k:'K',noag:1,an:1,g:'strepO strepA anaer sams',l:['c3g','piptazo','mero'],ex:'Scanner cou et thorax injecté',src:'Drainage, traitement de la dent',du:'7 à 14 j selon drainage',f:'cellcerv'},
{id:'neutro',n:'Neutropénie sans foyer',k:'E',neu:1,g:'pyo entero blse sams strepO',l:['piptazo','cefep','mero'],ex:'Hémocultures cathéter et périphérie, scanner si foyer',src:'Retirer un cathéter infecté',du:'Selon évolution',f:'neutrofeb',ref:1},
{id:'inc',n:'Inconnue',k:'',g:'entero blse sams pneumo',l:['c3g','piptazo','cefep','mero'],ex:'Scanner corps entier à discuter, ECBU, peau, valves',src:'Chercher sans relâche un foyer à drainer',du:'Selon le foyer, souvent 7 j',f:'sepsis'}];
// FOYERS SECONDAIRES : site, nom, à faire, durée
const SEC=[['P','Poumon (emboles, pneumonie)','Scanner thoracique. Emboles septiques : chercher endocardite du cœur droit ou thrombophlébite.','Souvent 4 semaines ou plus si emboles septiques'],['M','Méninges ou cerveau','PL si possible, IRM. Doses méningées.','10 à 21 j selon le germe, 6 semaines ou plus si abcès'],['O','Os, articulation ou rachis','IRM, ponction ou biopsie, avis chirurgical.','Environ 6 semaines'],['E','Valve (endocardite)','ETO, imagerie des emboles, avis cardiochirurgical.','4 à 6 semaines'],['A','Foie, rate ou abdomen','Scanner, drainage si abcès accessible.','4 à 6 semaines si abcès'],['U','Rein ou urines','ECBU, scanner. Urines à S. aureus : penser d\'abord à une bactériémie.','2 à 4 semaines si abcès du rein'],['K','Peau ou muscle','Échographie ou IRM, drainage.','2 à 4 semaines si pyomyosite'],['Y','Œil','Avis ophtalmologique immédiat, injection dans le vitré à discuter.','Avis spécialisé'],['R','Prostate','Échographie si abcès suspecté.','14 j ou plus']];
const CTX=[['choc','Choc septique'],['soins','Lié aux soins'],['blse','Risque de BLSE'],['sarm','Risque de SARM'],['pyo','Risque de Pseudomonas'],['neu','Neutropénie'],['list','Risque de Listeria (plus de 50 ans, grossesse, immunodépression)'],['cand','Risque de Candida']];
const GM=['allergie','allergieret','grossesse','irc','hepat','epilepsie','myasthenie','qt','g6pd'];
const PENI=['penig','amox','amoxclav','cloxa','piptazo','ampsulb','temo','pivme'];
// AUTRES TRAITEMENTS DU PATIENT
const COM=[['valpro','Valproate'],['avk','AVK (acénocoumarol, warfarine)'],['aod','Anticoagulant oral direct'],['statine','Statine'],['amiod','Amiodarone ou autre antiarythmique'],['isrs','Antidépresseur ISRS, IRSNA, tramadol'],['imao','IMAO'],['mtx','Méthotrexate'],['cni','Ciclosporine, tacrolimus'],['aza','Azathioprine'],['contra','Contraception hormonale'],['digox','Digoxine'],['ains','AINS'],['furo','Furosémide'],['ieca','IEC, ARA2 ou spironolactone'],['sulfu','Insuline ou sulfamide hypoglycémiant'],['theo','Théophylline'],['fer','Fer, calcium, antiacides'],['antiep','Carbamazépine, phénytoïne, phénobarbital'],['colch','Colchicine'],['benzo','Midazolam ou benzodiazépine'],['metha','Méthadone'],['arvm','Antirétroviraux'],['tizan','Tizanidine'],['neurol','Neuroleptique'],['curare','Curare, bloc opératoire'],['iodé','Produit de contraste iodé, autre toxique rénal'],['cort','Corticoïdes'],['allop','Allopurinol'],['clopi','IPP']];
// INTERACTIONS : sélecteur | traitements | ci=contre-indiqué, ev=à éviter, su=surveiller | texte
const IT=lines(`
#carba|valpro|ev|chute rapide du valproate et risque de convulsions. Choisir un autre antibiotique ; si le carbapénème est vital, changer d'antiépileptique avec le neurologue. Augmenter le valproate ne suffit pas.
sxt|mtx|ci|toxicité grave sur la moelle.
#bl|mtx|su|élimination du méthotrexate réduite, surtout avec pénicillines et fortes doses. Surveiller NFS et rein.
#fq|mtx|su|élimination du méthotrexate possiblement réduite avec la ciprofloxacine.
sxt|avk|ev|INR très augmenté : autre choix, ou INR rapproché.
metro|avk|ev|INR augmenté : INR rapproché.
#fq|avk|su|INR augmenté : contrôle rapproché.
azithro|avk|su|INR augmenté : contrôle rapproché.
#bl|avk|su|INR instable en cas d'infection et d'antibiotique.
#cyc|avk|su|INR augmenté : contrôle rapproché.
#azo|avk|ev|INR très augmenté : INR rapproché.
rifam|avk|ev|effet anticoagulant effondré, puis rebond à l'arrêt.
rifam|aod|ev|anticoagulant inefficace : risque de thrombose. Relais par héparine à discuter.
azithro|aod|su|concentration augmentée, surtout avec la clarithromycine.
#azo|aod|ev|risque de saignement.
fusid|statine|ci|rhabdomyolyse. Arrêter la statine pendant le traitement et 7 jours après.
azithro|statine|ev|clarithromycine et érythromycine contre-indiquées avec simvastatine ; azithromycine préférable.
dapto|statine|ev|toxicité musculaire additionnée : suspendre la statine ou CPK rapprochées.
#azo|statine|ev|rhabdomyolyse, surtout avec simvastatine et atorvastatine.
rifam|statine|su|statine moins efficace.
#fq|amiod|ev|allongement du QT, surtout avec la moxifloxacine : contre-indiquée.
azithro|amiod|ev|allongement du QT ; érythromycine IV contre-indiquée.
#azo|amiod|ev|allongement du QT.
sofo|amiod|ci|bradycardie grave.
bedaq|amiod|ev|allongement du QT.
antim|amiod|ev|allongement du QT.
linez|isrs|ev|syndrome sérotoninergique. Si indispensable : surveillance rapprochée.
linez|imao|ci|crise hypertensive ou syndrome sérotoninergique.
linez|curare|su|prudence avec les vasopresseurs : débuter à faible dose.
#fq|isrs|su|QT avec citalopram et escitalopram.
#mac|isrs|su|QT avec citalopram et escitalopram.
azithro|cni|ev|clarithromycine et érythromycine augmentent fortement les taux ; dosages.
#azo|cni|ev|taux très augmentés : réduire et doser.
rifam|cni|ev|taux effondrés, risque de rejet : avis du centre de greffe.
#ag|cni|ev|toxicité rénale additionnée.
ampho|cni|ev|toxicité rénale additionnée.
sxt|cni|su|toxicité rénale et potassium.
#gly|cni|su|toxicité rénale : dosages.
sxt|aza|su|cytopénie : NFS rapprochée.
gancic|aza|ev|cytopénie additionnée.
rifam|contra|ev|contraception inefficace pendant et un mois après : méthode mécanique.
#mac|digox|su|digoxine augmentée, surtout avec la clarithromycine.
ampho|digox|su|hypokaliémie et toxicité de la digoxine.
#ag|ains|ev|toxicité rénale.
#gly|ains|ev|toxicité rénale.
#fq|ains|su|risque de convulsions.
ampho|ains|ev|toxicité rénale.
#ag|furo|ev|toxicité rénale et auditive : hydrater et doser.
#gly|furo|su|toxicité rénale et auditive.
colis|furo|ev|toxicité rénale.
ampho|furo|su|hypokaliémie.
sxt|ieca|ev|hyperkaliémie grave, surtout chez le sujet âgé ou insuffisant rénal.
sxt|sulfu|su|hypoglycémie.
#fq|sulfu|su|hypoglycémie ou hyperglycémie.
#azo|sulfu|su|hypoglycémie avec les sulfamides.
rifam|sulfu|su|glycémie moins bien contrôlée.
cipro|theo|ev|théophylline augmentée : convulsions.
azithro|theo|su|théophylline augmentée avec érythromycine et clarithromycine.
rifam|theo|su|théophylline diminuée.
#fq|fer|su|absorption orale bloquée : espacer de plusieurs heures.
#cyc|fer|su|absorption orale bloquée : espacer de plusieurs heures.
doxy|antiep|su|doxycycline diminuée.
rifam|antiep|ev|taux diminués : dosages.
#azo|antiep|ev|azolé inefficace ; voriconazole contre-indiqué avec carbamazépine et phénobarbital.
sxt|antiep|su|phénytoïne augmentée.
inh|antiep|su|carbamazépine et phénytoïne augmentées.
azithro|colch|ci|clarithromycine et érythromycine : intoxication mortelle. Prudence avec l'azithromycine.
#azo|colch|ev|colchicine augmentée.
azithro|benzo|su|sédation prolongée avec clarithromycine et érythromycine.
#azo|benzo|su|sédation prolongée.
rifam|benzo|su|effet diminué.
rifam|metha|ev|syndrome de sevrage : adapter la dose.
#fq|metha|su|allongement du QT.
#azo|metha|su|allongement du QT et surdosage.
rifam|arvm|ev|interactions majeures : vérifier chaque molécule et adapter le dolutégravir.
#azo|arvm|su|interactions fréquentes : vérifier.
cipro|tizan|ci|hypotension et sédation graves.
#fq|neurol|ev|allongement du QT.
#mac|neurol|ev|allongement du QT ; pimozide contre-indiqué.
#azo|neurol|ev|allongement du QT.
#ag|curare|su|bloc neuromusculaire prolongé.
colis|curare|su|bloc neuromusculaire prolongé.
clinda|curare|su|bloc neuromusculaire prolongé.
#ag|iodé|ev|toxicité rénale additionnée.
#gly|iodé|su|toxicité rénale additionnée.
ampho|iodé|ev|toxicité rénale additionnée.
colis|iodé|ev|toxicité rénale additionnée.
#fq|cort|su|rupture tendineuse, surtout après 60 ans.
ampho|cort|su|hypokaliémie.
rifam|cort|ev|corticoïde moins efficace : augmenter la dose si vital.
amox|allop|su|éruption plus fréquente.
#azo|clopi|su|absorption de certains azolés réduite ; voriconazole augmenté par les IPP.
#cyc|contra|su|pas de perte d'efficacité démontrée ; prudence si vomissements ou diarrhée.
metro|cni|su|taux possiblement augmentés.
vanco|curare|su|hypotension si perfusion rapide avec les anesthésiques.
`);
// FICHE DÉTAILLÉE : id | effets indésirables | contre-indications | rein | surveillance | relais oral
const DXT=lines(`
penig|Allergie ; convulsions à forte dose ; potassium ou sodium apportés ; veinite ; réaction de Jarisch-Herxheimer dans la syphilis|Allergie aux pénicillines|Élimination rénale : espacer si clairance basse, risque de convulsions|Ionogramme, conscience|Amoxicilline selon l'indication
amox|Éruption, diarrhée, C. difficile ; cristaux urinaires à forte dose ; convulsions en surdosage|Allergie aux pénicillines ; éviter si mononucléose|Adapter surtout si clairance inférieure à 30 mL/min ; bien hydrater|Diurèse et créatinine à forte dose|Même molécule, très bonne absorption
amoxclav|Diarrhée, C. difficile, hépatite cholestatique parfois retardée, éruption|Allergie aux pénicillines ; antécédent d'hépatite avec ce médicament|Adapter si clairance inférieure à 30 mL/min ; ne pas dépasser la dose d'acide clavulanique|Bilan hépatique si long|Même molécule
cloxa|Hépatite, néphrite interstitielle, veinite, cytopénie, hypokaliémie, éruption|Allergie aux pénicillines ; voie intrathécale|Prudence si insuffisance sévère, surtout avec atteinte du foie|Créatinine, foie, NFS, veine|Céfalexine, clindamycine, ou lévofloxacine avec rifampicine selon le site
cefaz|Allergie rare, C. difficile, convulsions en surdosage|Allergie à la céfazoline ; avis si réaction grave aux bêta-lactamines|À adapter : élimination rénale|Créatinine, conscience|Céfalexine dans les infections simples
c3g|C. difficile, boue biliaire (ceftriaxone), encéphalopathie, cytopénie, anémie hémolytique rare|Allergie aux céphalosporines ; ceftriaxone chez le nouveau-né ictérique ou recevant du calcium IV|Céfotaxime : réduire si insuffisance sévère. Ceftriaxone : en général pas d'adaptation, prudence si rein et foie sont atteints|Conscience, NFS si long, voies biliaires|Selon antibiogramme : cotrimoxazole ou fluoroquinolone ; le céfixime est mal absorbé
cefix|Diarrhée, C. difficile, éruption|Allergie aux céphalosporines|À adapter si insuffisance sévère|Tolérance digestive|Déjà oral
cefta|Encéphalopathie, convulsions, C. difficile, éruption|Allergie à la ceftazidime (croisée avec aztréonam et céfidérocol)|À adapter impérativement|Créatinine, conscience, dosage si possible|Ciprofloxacine si sensible
cefep|Encéphalopathie, myoclonies, état de mal non convulsif ; C. difficile|Allergie grave aux céphalosporines|À adapter impérativement et à réévaluer chaque jour|Conscience, créatinine, dosage si possible ; EEG au moindre doute|Selon antibiogramme
ceftaro|Digestifs, éruption, neutropénie si traitement long|Allergie grave aux céphalosporines|À adapter|NFS si plus de 7 jours|Pas de forme orale
cazavi|Digestifs, encéphalopathie, test de Coombs positif|Allergie à la ceftazidime|À adapter|Créatinine, conscience ; résistance émergente|Selon antibiogramme
ceftolo|Nausées, céphalées, encéphalopathie|Allergie grave aux bêta-lactamines|À adapter|Créatinine|Selon antibiogramme
cefido|Digestifs, foie, réaction au site|Allergie à la ceftazidime ou aux céphalosporines|À adapter ; dose plus élevée si clairance augmentée|Créatinine, antibiogramme répété|Pas de forme orale
aztreo|Éruption, foie, veinite|Allergie à l'aztréonam ou à la ceftazidime|À adapter|Bilan hépatique|Pas de forme orale courante
piptazo|Hypokaliémie, encéphalopathie, cytopénie si long, C. difficile, hausse de créatinine avec vancomycine|Allergie aux pénicillines|À adapter|Potassium, créatinine, NFS si plus de 10 jours|Amoxicilline-acide clavulanique si sensible
ampsulb|Diarrhée, éruption, foie|Allergie aux pénicillines|À adapter|Foie, créatinine|Amoxicilline-acide clavulanique
temo|Diarrhée, éruption, sodium apporté|Allergie aux pénicillines|À adapter|Créatinine|Selon antibiogramme
cefox|Digestifs, C. difficile, éruption|Allergie grave aux bêta-lactamines|À adapter|Créatinine|Selon antibiogramme
imi|Convulsions, nausées, C. difficile, cytopénie|Allergie grave aux carbapénèmes ; éviter si épilepsie ou méningite ; valproate|À adapter impérativement : convulsions|Conscience, créatinine|Selon antibiogramme
mero|Convulsions rares, foie, diarrhée, thrombocytose|Allergie grave aux carbapénèmes ; valproate|À adapter|Créatinine, foie|Cotrimoxazole ou fluoroquinolone si sensible
erta|Encéphalopathie, surtout si rein altéré ; convulsions, diarrhée|Allergie grave aux carbapénèmes ; valproate|À adapter si clairance inférieure à 30 mL/min ; encéphalopathie possible même à dose réduite|Conscience|Cotrimoxazole ou fluoroquinolone si sensible
imirel|Convulsions, digestifs, foie|Allergie grave aux bêta-lactamines ; valproate|À adapter|Conscience, créatinine|Selon antibiogramme
merovab|Céphalées, diarrhée, convulsions|Allergie grave aux bêta-lactamines ; valproate|À adapter|Créatinine|Selon antibiogramme
vanco|Toxicité rénale, réaction rouge si perfusion rapide, neutropénie ou thrombopénie, oreille, veinite|Allergie vraie aux glycopeptides ; prudence si rein ou audition altérés|À adapter sur dosages ; la dose de charge ne dépend pas du rein|Taux sanguin ou aire sous la courbe, créatinine, NFS|Linézolide, cotrimoxazole ou clindamycine selon le germe
teico|Thrombopénie, fièvre, éruption, rein moins souvent|Allergie à la teicoplanine|Adapter après la phase de charge|Taux résiduel, plaquettes|Linézolide selon le germe
dalba|Nausées, céphalées, réaction à la perfusion, foie|Allergie aux glycopeptides graves : prudence|Adapter si insuffisance sévère sans dialyse|Foie, tolérance|Sans objet : très longue durée d'action
dapto|CPK, rhabdomyolyse, pneumopathie à éosinophiles, neuropathie|Allergie ; pneumonie bactérienne|Espacer si clairance inférieure à 30 mL/min|CPK chaque semaine, plus souvent si statine ou rein altéré ; toux ou fièvre nouvelle|Linézolide ou autre selon antibiogramme
linez|Thrombopénie, anémie, acidose lactique, neuropathie et névrite optique si long, hypoglycémie|IMAO ; hypertension non contrôlée, phéochromocytome|Pas d'adaptation habituelle, mais thrombopénie plus fréquente|NFS chaque semaine, lactate, vision si plus de 28 jours|Même molécule, absorption excellente
genta|Toxicité rénale, toxicité auditive et vestibulaire irréversible, bloc neuromusculaire|Myasthénie ; cirrhose avancée ; allergie|Première dose pleine dans le choc, puis espacer selon le résiduel|Résiduel, créatinine, audition ; arrêt en 48-72 h|Pas de relais : arrêt
amik|Toxicité rénale, toxicité auditive et vestibulaire irréversible, bloc neuromusculaire|Myasthénie ; cirrhose avancée ; allergie|Première dose pleine dans le choc, puis espacer selon le résiduel|Pic si réanimation, résiduel, créatinine ; arrêt en 48-72 h|Pas de relais : arrêt
strepto|Vertiges et surdité irréversibles, rein, paresthésies|Grossesse, myasthénie, allergie|Espacer et doser|Audition, équilibre, créatinine|Pas de relais
cipro|Tendinopathie, QT, confusion, convulsions, photosensibilité, dysglycémie, neuropathie, anévrisme de l'aorte|Antécédent de tendinopathie avec quinolone ; tizanidine ; éviter si anévrisme aortique, grossesse, enfant|À adapter si clairance inférieure à 30 mL/min|ECG si risque, douleur du tendon, glycémie|Même molécule, bonne absorption
levo|Tendinopathie, QT, confusion, convulsions, dysglycémie, neuropathie, anévrisme de l'aorte|Antécédent de tendinopathie avec quinolone ; épilepsie ; grossesse ; enfant|À adapter dès 50 mL/min|ECG si risque, tendon, glycémie|Même molécule, absorption excellente
moxi|QT le plus long de la classe, hépatite grave, tendon, confusion|QT long, bradycardie, insuffisance cardiaque ; foie sévère ; grossesse ; enfant|Pas d'adaptation|ECG, foie|Même molécule
sxt|Toxidermie grave, hyperkaliémie, cytopénie, hausse de créatinine, hépatite, méningite aseptique|Allergie aux sulfamides ; déficit en G6PD ; insuffisance hépatique sévère ; méthotrexate ; nouveau-né|Réduire si clairance inférieure à 30 mL/min ; éviter en dessous de 15 sans avis|NFS, potassium, créatinine, peau|Même molécule, absorption excellente
doxy|Photosensibilité, ulcère de l'œsophage, nausées, hypertension intracrânienne|Rétinoïdes oraux ; grossesse (2e et 3e trimestres) ; enfant en général avant 8 ans|Pas d'adaptation|Protection solaire, prise debout avec de l'eau|Même molécule
tige|Nausées, vomissements, pancréatite, foie, fibrinogène bas|Allergie aux cyclines ; grossesse ; éviter en monothérapie du sepsis|Pas d'adaptation|Fibrinogène, foie, lipase|Pas de forme orale
azithro|Digestifs, QT, foie, audition à forte dose|Allergie aux macrolides ; insuffisance hépatique sévère ; colchicine (clarithromycine, érythromycine)|Pas d'adaptation habituelle ; prudence si sévère|ECG si risque, foie|Même molécule
clinda|C. difficile, diarrhée, éruption, foie|Allergie aux lincosamides|Pas d'adaptation|Transit|Même molécule, bonne absorption
metro|Goût métallique, neuropathie, encéphalopathie cérébelleuse si long, effet antabuse discuté|Allergie aux imidazolés ; syndrome de Cockayne|Pas d'adaptation habituelle|Signes neurologiques si plus de 10 jours|Même molécule, absorption excellente
rifam|Hépatite, coloration orange, thrombopénie immunoallergique, syndrome grippal si prise irrégulière|Porphyrie ; certains antirétroviraux et antiviraux directs ; allergie|Pas d'adaptation habituelle|Foie, NFS, toutes les ordonnances|Même molécule, à jeun
fosfo|Surcharge en sodium, hypokaliémie, veinite, digestifs|Allergie ; prudence si insuffisance cardiaque|À adapter|Potassium, sodium, volémie|Pas de relais systémique par le trométamol
fosfot|Diarrhée, nausées|Allergie|Prudence si insuffisance sévère|Aucune particulière|Déjà oral
nitro|Fibrose pulmonaire, hépatite, neuropathie, hémolyse|Insuffisance rénale marquée ; G6PD ; traitement prolongé|Contre-indiquée si clairance basse (seuil selon RCP)|Toux, foie ; cure courte|Déjà oral
pivme|Digestifs, candidose, carence en carnitine|Allergie aux pénicillines ; porphyrie ; déficit en carnitine|Prudence si sévère|Aucune particulière|Déjà oral
fusid|Hépatite, ictère, veinite, rhabdomyolyse avec statine|Statine ; insuffisance hépatique|Pas d'adaptation|Foie, CPK|Même molécule
colis|Toxicité rénale fréquente, paresthésies, vertiges, bloc neuromusculaire|Myasthénie ; allergie|Dose de charge pleine, entretien à adapter|Créatinine quotidienne, signes neurologiques|Pas de relais oral
chlor|Dépression médullaire dose-dépendante, aplasie rare et imprévisible, syndrome gris|Antécédent de cytopénie médicamenteuse ; nouveau-né ; grossesse proche du terme ; allaitement|Prudence si sévère (thiamphénicol à adapter)|NFS rapprochée|Selon disponibilité
fidaxo|Nausées, constipation|Allergie ; prudence si allergie aux macrolides|Pas d'adaptation|Tolérance|Déjà oral
inh|Hépatite, neuropathie, troubles psychiques, lupus induit|Insuffisance hépatique sévère|Pas d'adaptation habituelle ; vitamine B6|Transaminases, neuropathie|Même molécule
pza|Hépatite, hyperuricémie, goutte, arthralgies|Insuffisance hépatique ; goutte aiguë ; porphyrie|Espacer si clairance inférieure à 30 mL/min|Foie, acide urique|Même molécule
emb|Névrite optique, trouble des couleurs|Névrite optique|Espacer si clairance inférieure à 30 mL/min : risque pour la vision|Acuité et couleurs avant et chaque mois|Même molécule
bedaq|QT, foie ; prétomanide : foie, neuropathie avec linézolide|QT long ; inducteurs dont rifampicine|Prudence si insuffisance sévère|ECG, foie, potassium, NFS|Même molécule
fluco|Foie, QT, alopécie si long, éruption|QT avec certains médicaments ; grossesse|À adapter si clairance inférieure à 50 mL/min|Foie, ECG, interactions|Même molécule, absorption excellente
vorico|Troubles visuels, hallucinations, foie, QT, photosensibilité, cancer cutané si long|Rifampicine, carbamazépine, phénobarbital ; grossesse|Oral : pas d'adaptation. IV : éviter si clairance basse (solvant)|Taux sanguin, foie, ECG|Même molécule, à jeun
echino|Foie, réaction à la perfusion, hypokaliémie|Allergie|Pas d'adaptation|Foie|Fluconazole si sensible
ampho|Toxicité rénale, hypokaliémie, hypomagnésémie, réaction à la perfusion, anémie|Allergie|Pas d'adaptation de dose, mais prévenir la toxicité par hydratation|Créatinine, potassium, magnésium|Selon le champignon
aciclo|Cristaux rénaux, confusion, veinite|Allergie|À adapter impérativement, hydrater, perfuser lentement|Créatinine, conscience|Valaciclovir
gancic|Neutropénie, thrombopénie, rein, stérilité|Cytopénie profonde ; grossesse|À adapter impérativement|NFS deux fois par semaine, créatinine|Valganciclovir
oselta|Nausées, troubles du comportement|Allergie|À adapter|Tolérance|Déjà oral
arv|Selon molécule : rein et os (ténofovir), poids, sommeil, réaction immunitaire|Selon interactions|Adapter ténofovir et lamivudine|Charge virale, créatinine, VHB|Déjà oral
tenof|Rein, os|Allergie ; ne pas arrêter brutalement|À adapter|Créatinine, phosphore|Déjà oral
sofo|Fatigue, céphalées ; bradycardie avec amiodarone|Amiodarone ; rifampicine et inducteurs|Avis si insuffisance sévère|Réactivation du VHB|Déjà oral
artes|Hémolyse retardée, réticulocytes bas|Allergie|Pas d'adaptation|NFS chaque semaine pendant 4 semaines|Combinaison à base d'artémisinine complète
act|QT, vertiges, digestifs|QT long ; médicaments allongeant le QT|Pas d'adaptation habituelle|Parasitémie à J3, ECG si risque|Même molécule, avec un repas gras
albend|Hépatite, cytopénie, alopécie, digestifs|Grossesse au 1er trimestre|Pas d'adaptation|Foie et NFS si long|Avec un repas gras
prazi|Vertiges, douleurs abdominales, somnolence|Cysticercose oculaire ; rifampicine|Pas d'adaptation|Tolérance|Déjà oral
iverm|Prurit, vertiges, réaction à la mort des parasites|Prudence si loase avec forte microfilarémie|Pas d'adaptation|Tolérance|Déjà oral
antim|QT, pancréatite, hépatite, arthralgies, rein|Insuffisance cardiaque, rénale ou hépatique sévère ; QT long ; grossesse|Contre-indiqué si insuffisance sévère|ECG, lipase, foie, créatinine|Pas de forme orale
flucyt|Cytopénie, foie, digestifs|Grossesse ; déficit en DPD ; antiviraux apparentés|À adapter impérativement|Taux sanguin, NFS, foie|Même molécule
terbi|Goût, digestifs, hépatite, toxidermie, lupus cutané|Maladie du foie active ; insuffisance rénale sévère|Éviter si insuffisance sévère|Foie avant et pendant|Déjà oral
`);
const DX=Object.fromEntries(DXT.map(r=>[r[0],r]));
S.push(['allergieret','Allergie retardée grave (Lyell, DRESS)','Stevens-Johnson toxidermie bêta-lactamines','t']);
A.forEach(a=>{if(PENI.includes(a[0]))a[2]+=' peni'});
W.splice(W.findIndex(w=>w[0]=='allergie'),1,['allergie','#peni','contre-indiquée après une réaction immédiate grave aux pénicillines.'],['allergie','#bl','réaction immédiate grave aux pénicillines : pas de pénicilline. Une céphalosporine à chaîne latérale différente, un carbapénème ou l\'aztréonam sont discutés avec un avis spécialisé et sous surveillance.'],['allergieret','#bl','contre-indiquée après une toxidermie grave aux bêta-lactamines.'],['grossesse','fosfo','données limitées : avis spécialisé.']);
CMP.push(['sepsis','choctox','Éruption diffuse rouge, conjonctivite, diarrhée et desquamation secondaire : choc toxique, ajouter un antibiotique antitoxine et chercher tampon, plaie ou post-partum.']);
