// FEUILLES DE TRAITEMENT : modèles d'adulte, sans aucune donnée de patient
const FS={S:'SPILF, méningites, 2018-2019',A:'ANSM, aminosides',P:'ANSM, paracétamol injectable, 2024-2026',O:'OMEDIT Centre-Val de Loire, 2024',T:'Tableau de comprimés de l\'app (programme algérien)',U:'Recommandations américaines (pneumocystose)',K:'Connaissances générales, à vérifier au RCP'};
const FE=[
{id:'menenc',n:'Méningo-encéphalite, germe inconnu',s:'Céfotaxime, amoxicilline, gentamicine, aciclovir',d:['meningite','encephherp','listeriose'],
 o:[['c3g','Céphalosporine',[['ctx','Céfotaxime (Claforan)'],['cro','Ceftriaxone, si céfotaxime en rupture']]],['lis','Risque de Listeria ?',[['o','Oui : âge, grossesse, immunodépression, début progressif, rhombencéphalite'],['n','Non']]],['hsv','Encéphalite possible ?',[['o','Oui : confusion, convulsions, déficit'],['n','Non']]]],
 v:['Conscience (Glasgow), convulsions, raideur','Température, TA, pouls, saturation, diurèse','Créatinine et ionogramme à J0, puis au moins toutes les 48 h (gentamicine et aciclovir abîment le rein)','Résultats du LCR, hémocultures, PCR HSV : arrêter ce qui ne sert plus'],
 w:['Rupture de céphalosporine : la remplacer le jour même. Amoxicilline et gentamicine seules ne couvrent pas bien le pneumocoque de sensibilité diminuée ni Haemophilus.','Énoxaparine et ponction lombaire : attendre au moins 12 h après une dose préventive, puis au moins 4 h après la ponction avant la dose suivante.','Dexaméthasone : l\'arrêter si Listeria est confirmée.','Aciclovir : bien hydrater, 1 h de perfusion, jamais en direct.'],so:'SOK'},
{id:'pcp',n:'Pneumocystose',s:'Cotrimoxazole à forte dose, injectable ou comprimés',d:['pneumocystose'],
 o:[['sxt','Forme',[['iv','Injectable (ampoules à 80 mg de triméthoprime)'],['po','Comprimés 960 mg, si rupture ou forme peu grave']]],['cor','PaO2 inférieure à 70 mmHg ?',[['o','Oui : ajouter la prednisone'],['n','Non ou inconnue']]],['pyo','Surinfection à Pseudomonas possible ?',[['n','Non'],['o','Oui : ajouter la ceftazidime']]]],
 v:['Saturation, fréquence respiratoire, température, TA','Glycémie capillaire (corticoïdes, et hypoglycémie possible sous cotrimoxazole)','Kaliémie, créatinine, NFS, transaminases 2 à 3 fois par semaine','Peau : éruption, surtout entre J8 et J12'],
 w:['Gaz du sang à faire : c\'est la PaO2 qui décide des corticoïdes, à débuter dans les 72 h.','Compter l\'eau : 125 mL par ampoule. Avec 12 ampoules, 1,5 L par jour avant toute autre perfusion.','Test VIH et CD4 si non faits. G6PD si possible.','Après 21 jours : passer à la dose préventive, ne pas arrêter net.'],so:'UOK'},
{id:'pyo',n:'Infection à Pseudomonas suspectée ou prouvée',s:'Ceftazidime et amikacine',d:['pavm','infcath'],
 o:[['ami','Ajouter l\'amikacine ?',[['o','Oui : sepsis, choc ou germe résistant possible'],['n','Non']]]],
 v:['Température, TA, pouls, diurèse','Créatinine avant l\'amikacine, puis toutes les 48 h','Taux résiduel d\'amikacine avant la 3e dose si traitement de plus de 5 jours, ou dès la 1re réinjection si rein altéré','Antibiogramme à 48 h : désescalade'],
 w:['Amikacine : une seule injection par jour, pas deux. Le pic fait l\'efficacité.','Durée : souvent 1 à 3 jours, 5 au plus.','Sujet âgé ou rein altéré : garder la première dose, puis espacer selon le taux résiduel.','Ceftazidime : inactive sur l\'entérocoque, les anaérobies et presque inactive sur S. aureus.','Jamais les deux dans la même poche : rincer entre les deux.'],so:'AOK'},
{id:'tb',n:'Tuberculose pulmonaire, début',s:'RHZE en comprimés',d:['tuberculose'],o:[],
 v:['Poids chaque semaine, température','Transaminases à J0, puis à J15 et si nausées, ictère ou douleur du foie','Vision des couleurs et acuité avant l\'éthambutol, puis chaque mois','Crachats : contrôle à la fin du 2e mois'],
 w:['Écrire le nombre de comprimés et l\'heure, pas seulement « RHZE ».','Isolement respiratoire, masque FFP2 pour le personnel, déclaration, enquête autour du cas.','Test VIH, créatinine, uricémie si goutte.','Rifampicine : contraception orale, anticoagulants, antirétroviraux et corticoïdes perdent leur effet.','Vitamine B6 si grossesse, alcool, diabète, VIH, dénutrition ou neuropathie.'],so:'TPK'},
{id:'sympt',n:'Douleur et fièvre seules',s:'Paracétamol, et précautions avec les anti-inflammatoires',d:[],o:[['ains','Ajouter le diclofénac ?',[['n','Non'],['o','Oui, infection écartée ou bien couverte']]]],
 v:['Température avant chaque dose','Douleur de 0 à 10, avant et 1 h après','Créatinine si anti-inflammatoire'],
 w:['Diclofénac en infectiologie : il cache la fièvre et peut aggraver une infection de la peau, des poumons ou de la gorge.','Contre-indiqué : grossesse à partir de 24 semaines d\'aménorrhée, ulcère, insuffisance rénale, cardiaque ou hépatique, dengue possible.','Injection IM : pas chez un patient sous anticoagulant.','Chez une femme jeune : test de grossesse d\'abord.'],so:'PK'}];
// Relire une dose : id | nom | cible basse | cible haute (mg/kg/j) | dose fixe max par jour (mg) | note | source
const FV=[
['ctx','Céfotaxime, méningite',300,300,0,'Dose si germe inconnu ou pneumocoque ; 200 mg/kg/j pour le méningocoque','S'],
['cro','Ceftriaxone, méningite',100,100,4000,'Dose si germe inconnu ou pneumocoque ; 75 mg/kg/j pour le méningocoque','S'],
['amox','Amoxicilline, Listeria ou méningite',200,200,0,'','S'],
['genta','Gentamicine, une fois par jour',5,8,0,'Listeria : 5 mg/kg/j. Sepsis : 6 à 8 mg/kg/j','A'],
['amik','Amikacine, une fois par jour',15,30,0,'Sepsis : 25 à 30 mg/kg/j','A'],
['aciclo','Aciclovir, encéphalite',30,30,0,'10 mg/kg toutes les 8 h','K'],
['sxt','Cotrimoxazole, pneumocystose (compter le triméthoprime)',15,20,0,'80 mg par ampoule, 160 mg par comprimé de 960','U'],
['para','Paracétamol injectable',0,60,4000,'3 g par jour au plus si 50 kg ou moins, ou si foie fragile','P']];
// Surveillance par médicament (connaissances générales, à vérifier au RCP)
const FSU=Object.fromEntries(lines(`
genta amik strepto|Créatinine avant, puis toutes les 48 h ; taux résiduel si rein altéré ou plus de 5 jours ; audition et équilibre
vanco|Créatinine toutes les 48 h ; taux sanguin de vancomycine
teico|Taux résiduel de téicoplanine ; créatinine
aciclo|Créatinine toutes les 48 h ; hydratation et diurèse si voie IV
gancic|NFS 2 fois par semaine ; créatinine
sxt|Kaliémie, créatinine et NFS ; peau (éruption)
colis|Créatinine tous les 2 jours ; signes neurologiques
ampho|Créatinine, kaliémie et magnésémie toutes les 48 h
dapto|CPK chaque semaine ; douleurs musculaires
linez|NFS et plaquettes chaque semaine ; antidépresseurs associés
cipro levo moxi|ECG (QT) si facteur de risque ; tendons ; confusion chez le sujet âgé
azithro|ECG (QT) si facteur de risque
fluco vorico|Transaminases ; ECG (QT)
echino terbi albend|Transaminases
rifam|Transaminases ; interactions avec tous les autres traitements
inh pza|Transaminases à J0, J15, puis si signe digestif ou ictère
emb|Vision des couleurs et acuité avant, puis chaque mois
cefep cefta|Conscience : confusion ou myoclonies, surtout si rein altéré
imi imirel mero merovab erta|Convulsions ; pas d'acide valproïque avec un carbapénème
penig cloxa amox|Peau, NFS si traitement long ; convulsions si forte dose et rein altéré
piptazo|Kaliémie ; créatinine, surtout avec la vancomycine
fosfo|Kaliémie et natrémie
metro|Neuropathie si traitement long ; pas d'alcool
clinda|Diarrhée : penser à C. difficile
artes|Glycémie, parasitémie, puis NFS à J7, J14, J21 et J28
act|Parasitémie à J3 ; ECG si facteur de risque
antim|ECG, lipase, transaminases et créatinine 1 à 2 fois par semaine
flucyt chlor|NFS 2 fois par semaine
arv tenof|Créatinine ; charge virale
bedaq|ECG (QT) ; transaminases
fusid tige|Bilan du foie
`).flatMap(([k,t])=>k.split(' ').map(x=>[x,t])));
// Existent en IV et par la bouche : la voie est à choisir
const FIO='amox amoxclav cipro levo moxi sxt doxy linez clinda metro azithro fluco vorico rifam inh fusid cefox'.split(' ');
