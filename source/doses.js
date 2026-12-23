// DOSES SELON LE REIN, adulte. médicament | forme et indication | seuil=dose;... (seuil = DFG minimal inclus) | F ou U
// F : OMEDIT Pays de la Loire, V2.3, avril 2026 (RCP, SiteGPR-SPILF, ePOPI), adulte non dialysé
// U : Northwestern Medicine, août 2026 (États-Unis)
const DOS=lines(`
amox|Amoxicilline orale|30=1 g/8h;15=1 g puis 500 mg/8h;0=1 g puis 750 mg/24h|F
amox|Amoxicilline orale, schéma 2 prises|30=1 g/12h;15=1 g puis 500 mg/12h;0=1 g puis 500 mg/24h|F
amox|Amoxicilline IV|30=100 mg/kg/24h en 4 injections;15=50 mg/kg/24h;0=25 mg/kg/24h|F
amox|Amoxicilline IV forte dose|30=200 mg/kg/24h en 6 injections;15=100 mg/kg/24h;0=50 mg/kg/24h|F
amoxclav|Orale (dose en amoxicilline)|30=1 g/8h;15=1 g puis 500 mg/8h;0=1 g puis 750 mg/24h|F
amoxclav|IV (dose en amoxicilline)|30=1 g/8h;15=1 g puis 500 mg/8h;0=1 g puis 750 mg/24h|F
amoxclav|IV forte dose (dose en amoxicilline)|30=2 g/8h;15=3 g/24h;0=1,5 g/24h|F
ampsulb|IV usuelle (dose en ampicilline)|30=1 à 2 g/6 à 12h;10=1 g puis 500 mg/12h;0=1 g puis 250 mg/12h|F
ampsulb|IV, infection à Acinetobacter (dose en ampicilline)|30=3 g/6 à 8h;15=3 g/12h;0=3 g/24h|F
penig|Pénicilline G sodique IV|50=12 à 24 MUI/j en 6 injections ou en continu;45=3 MUI/4h;30=2 MUI/4h;15=1 MUI/4h;0=0,5 MUI/6h|F
penig|Benzathine benzylpénicilline IM, dose hebdomadaire|50=2,4 MUI tous les 8 jours;15=1,8 MUI tous les 8 jours;0=Aucune donnée|F
penig|Benzathine benzylpénicilline IM, prévention|50=1,2 MUI toutes les 3 à 4 semaines;15=0,9 MUI toutes les 3 à 4 semaines;0=Aucune donnée|F
cloxa|Cloxacilline IV|30=100 à 200 mg/kg/24h en 6 perfusions, ou 2 g puis même dose en continu;0=Aucune donnée|F
cloxa|Oxacilline IV|0=100 à 200 mg/kg/24h en 6 perfusions, ou 2 g puis même dose en continu : pas d'adaptation|F
cloxa|Cloxacilline orale|30=50 mg/kg/24h en 3 prises, maximum 4 g/24h;0=Aucune donnée|F
piptazo|IV (dose en pipéracilline)|40=4 g/6 à 8h;20=4 g/8h;0=4 g/12h|F
pivme|Orale|30=400 mg/8 à 12h;15=400 mg puis 200 mg/8 à 12h;0=400 mg puis 200 mg/24h|F
temo|IV discontinue|60=2 g/8 à 12h;30=1 g/12h;15=1 g/24h;0=500 mg/24h|F
temo|IV continue|60=2 g puis 6 g/24h en continu;0=Aucune donnée|F
aztreo|IV, infection peu sévère|30=2 g puis 1 à 2 g/8h;15=2 g puis 500 mg à 1 g/8h;0=2 g puis 250 à 500 mg/8h|F
aztreo|IV, infection sévère|30=2 g/6h ou 8 g/24h en continu;15=2 g puis 1 g/6h, ou 4 g/24h en continu;0=2 g puis 500 mg/6h, ou 2 g/24h en continu|F
cefaz|Céfazoline IV, infection peu sévère (tableau français)|60=60 à 80 mg/kg/24h en 4 à 6 injections;30=500 mg puis 125 à 250 mg/12h;15=500 mg puis 125 à 250 mg/24h;0=500 mg puis 125 à 250 mg/48h|F
cefaz|Céfazoline IV, infection sévère (tableau français)|60=80 à 100 mg/kg/24h en 3 perfusions, ou 2 g puis même dose en continu;30=500 mg puis 250 mg/6h ou 500 mg/12h;15=500 mg puis 250 mg/12h ou 500 mg/24h;0=500 mg puis 500 mg/48 à 72h|F
cefaz|Céfazoline IV, dose standard (tableau américain)|31=2 g/8h;10=2 g/12h;0=2 g/24h|U
cefaz|Céfalexine orale|60=1 g/12h;30=500 mg/12h;15=500 mg/24h;0=250 mg/12 à 24h|F
cefaz|Céfadroxil oral|40=1 g/12h;20=500 mg/12h;0=500 mg/24h|F
cefep|IV, infection respiratoire communautaire, pyélonéphrite simple|50=1 g/12h;30=1 g/24h;10=0,5 g/24h;0=0,25 g/24h|F
cefep|IV, infection sévère|50=2 g/12h;30=2 g/24h;10=1 g/24h;0=0,5 g/24h|F
cefep|IV, infection très sévère|50=2 g/8h;30=1 g/8h;10=1 g/12h;0=1 g/24h|F
cefido|IV|120=2 g/6h;60=2 g/8h;30=1,5 g/8h;15=1 g/8h;0=0,75 g/12h|F
cefix|Céfixime oral|20=200 mg/12h;0=200 mg/24h|F
cefix|Cefpodoxime oral|60=100 à 200 mg/12h;30=100 à 200 mg/12 à 24h;0=100 à 200 mg/24h|F
c3g|Ceftriaxone IV ou IM|0=1 à 2 g/24h, 2 à 4 g/24h si sévère : pas d'adaptation. Méningite : 75 à 100 mg/kg/24h, aucune donnée chez l'insuffisant rénal|F
c3g|Céfotaxime IV, standard|60=1 à 2 g/8h;30=1 à 2 g/12h;15=750 à 1500 mg/12h;0=750 à 1500 mg/24h|F
c3g|Céfotaxime IV, os et articulations|60=100 à 150 mg/kg/24h en 4 à 6 injections;30=75 à 112,5 mg/kg/24h;15=50 à 75 mg/kg/24h;0=25 à 37,5 mg/kg/24h|F
c3g|Céfotaxime IV, méningite|60=200 à 300 mg/kg/24h en 4 à 6 injections;30=150 à 225 mg/kg/24h;15=100 à 150 mg/kg/24h;0=50 à 75 mg/kg/24h|F
cefox|Céfoxitine IV, infection peu grave|50=1 à 2 g/8h;30=1 à 2 g/8 à 12h;10=1 à 2 g/12 à 24h;0=0,5 à 1 g/24 à 48h|F
cefox|Céfoxitine IV, infection grave|60=8 g/24h en continu;0=Aucune donnée|F
cefox|Céfuroxime IV|90=2 à 6 g/24h;30=2 g/24h;15=1 g/24h;0=1 g/24 à 48h|F
cefox|Céfuroxime orale|30=250 à 500 mg/12h;15=250 à 500 mg/24h;0=250 à 500 mg/48h|F
ceftaro|Ceftaroline IV|50=600 mg/12h;30=400 mg/12h;15=300 mg/12h;0=200 mg/12h|F
ceftaro|Ceftobiprole IV|50=500 mg/8h (1 g/8h si sévère);30=500 mg/12h;15=250 mg/12h;0=250 mg/24h|F
cefta|IV discontinue|60=2 g/8h;30=2 g/12h;15=2 g/24h;0=1 g/24h|F
cefta|IV continue|60=2 g puis 6 g/24h en continu;30=2 g puis 3 g/24h en continu;15=2 g puis 1 g/24h en continu;0=Aucune donnée|F
cazavi|IV (dose en ceftazidime)|50=2 g/8h en 2 h;30=1 g/8h;15=0,75 g/12h;0=0,75 g/24h|F
ceftolo|IV (dose en ceftolozane)|50=1 g/8h;30=500 mg/8h;15=250 mg/8h;0=500 mg puis, 8 h après, 100 mg/8h|F
ceftolo|IV, pneumonie nosocomiale (dose en ceftolozane)|50=2 g/8h;30=1 g/8h;15=500 mg/8h;0=1500 mg puis, 8 h après, 300 mg/8h|F
erta|IV|30=1 g/24h;0=500 mg/24h|F
imi|IV, si dose normale 500 mg/6h|70=500 mg/6h;40=500 mg/8h;20=250 mg/6h;0=250 mg/12h|F
imi|IV, si dose normale 1 g/8h|70=1 g/8h;40=500 mg/6h;20=500 mg/8h;0=500 mg/12h|F
imi|IV, si dose normale 1 g/6h|70=1 g/6h;40=750 mg/8h;20=500 mg/6h;0=500 mg/12h|F
imirel|IV (dose en imipénème)|90=500 mg/6h;60=400 mg/6h;30=300 mg/6h;15=200 mg/6h;0=Aucune donnée|F
mero|IV|50=1 à 2 g/8h;25=1 à 2 g/12h;0=0,5 à 1 g/12h|F
merovab|IV (dose en méropénème)|40=2 g/8h en 3 h;20=1 g/8h;10=1 g/12h;0=0,5 g/12h|F
amik|IV|90=15 à 30 mg/kg/j;0=15 à 30 mg/kg par injection, dose unitaire à ne pas diminuer. Une injection suffit le plus souvent ; sinon doser le résiduel et espacer|F
genta|Gentamicine ou tobramycine IV, IM|90=3 à 8 mg/kg/j;0=3 à 8 mg/kg par injection, dose unitaire à ne pas diminuer. Une injection suffit le plus souvent ; sinon doser le résiduel et espacer|F
cipro|Ciprofloxacine orale|60=500 à 750 mg/12h;30=250 à 500 mg/12h;0=250 à 500 mg/24h|F
cipro|Ciprofloxacine IV|60=400 mg/8 à 12h;30=400 mg/12h;0=400 mg/24h|F
levo|Lévofloxacine IV ou orale|60=500 mg/12 à 24h;30=500 mg puis 250 mg/12 à 24h;15=500 mg puis 250 mg/24 à 48h;0=500 mg puis 125 à 250 mg/48h|F
levo|Ofloxacine, dose usuelle|50=200 mg/12h;20=200 mg/24h;0=200 mg/48h|F
levo|Ofloxacine, infection sévère|50=400 mg/12h;20=400 mg/24h;0=200 mg/24h ou 400 mg/48h|F
moxi|IV ou orale|0=400 mg/24h : pas d'adaptation|F
dalba|IV, une perfusion|30=1500 mg en une fois;0=1000 mg en une fois|F
dalba|IV, deux perfusions|30=1000 mg puis 500 mg à J8;0=750 mg puis 375 mg à J8|F
teico|IV ou IM, infection peu sévère|60=6 mg/kg/12h les 3 premières injections, puis 6 mg/kg/24h;30=6 mg/kg/12h les 3 premières injections, puis 3 mg/kg/24h ou 6 mg/kg/48h;0=6 mg/kg/12h les 3 premières injections, puis 2 mg/kg/24h ou 6 mg/kg/72h|F
teico|IV ou IM, infection sévère|60=12 mg/kg/12h les 3 à 5 premières injections, puis 12 mg/kg/24h;30=12 mg/kg/12h les 3 à 5 premières injections, puis 6 mg/kg/24h ou 12 mg/kg/48h;0=12 mg/kg/12h les 3 à 5 premières injections, puis 4 mg/kg/24h ou 12 mg/kg/72h|F
vanco|IV|90=30 mg/kg en 2 h, puis 20 à 40 mg/kg/j;0=30 mg/kg en 2 h, puis adapter selon le taux sanguin à l'équilibre|F
vanco|Orale, C. difficile|0=125 mg/6h, jusqu'à 500 mg/6h si sévère : pas d'adaptation|F
metro|IV|15=500 mg/8h;0=250 mg/8h|F
metro|Orale|15=500 mg/8h;0=250 mg/8h|F
azithro|Azithromycine orale|0=Pas d'adaptation : 500 mg/j 3 jours, ou 500 mg puis 250 mg/j jusqu'à J5, ou 1 g dose unique selon l'indication|F
azithro|Clarithromycine|30=500 mg/12h;0=500 mg/24h|F
azithro|Érythromycine|15=1 g/8 à 12h;0=500 à 750 mg/8 à 12h|F
azithro|Spiramycine IV|0=1,5 à 3 MUI/8h : pas d'adaptation|F
clinda|IV ou orale|0=600 mg/6 à 8h : pas d'adaptation|F
sxt|IV ou orale, dose standard|30=800/160 mg/12h;15=800/160 mg/24h;0=Contre-indiqué|F
sxt|Pneumocystose, dose en triméthoprime (tableau américain)|31=5 mg/kg/8h;10=5 mg/kg/12h;0=5 mg/kg/24h, seulement avec avis spécialisé|U
doxy|Doxycycline|0=200 mg/24h (moins de 60 kg : 200 mg puis 100 mg/24h) : pas d'adaptation|F
doxy|Minocycline|0=200 mg/j en 2 prises : pas d'adaptation|F
tige|IV|0=100 mg puis 50 mg/12h ; si sévère 200 mg puis 100 mg/12h : pas d'adaptation|F
fusid|IV ou orale|0=500 mg/8 à 12h : pas d'adaptation|F
colis|IV, colistiméthate|50=9 MUI puis 9 MUI/24h en 2 ou 3 fois;30=9 MUI puis 5,5 à 7,5 MUI/24h en 2 fois;10=9 MUI puis 4,5 à 5,5 MUI/24h en 2 fois;0=9 MUI puis 3,5 MUI/24h en 2 fois|F
dapto|IV, infection non sévère|30=6 à 8 mg/kg/24h;0=6 à 8 mg/kg/48h|F
dapto|IV, infection sévère|30=10 à 12 mg/kg/24h;0=Aucune donnée au-delà de 10 mg/kg/48h|F
fidaxo|Orale|0=200 mg/12h : pas d'adaptation|F
fosfot|Orale, cystite simple|0=3 g en prise unique : pas d'adaptation|F
fosfo|IV|60=8 à 16 g/24h en 2 à 4 perfusions;30=4 g/12 à 24h;15=4 g/36 à 48h;0=2 g/48h|F
linez|Linézolide IV ou oral|30=600 mg/12h;0=600 mg/24h selon ce tableau. Le tableau américain n'adapte pas : surveiller les plaquettes, avis|F
linez|Tédizolide|0=200 mg/24h : pas d'adaptation|F
nitro|Orale|60=100 mg/8h;30=Déconseillé;0=Contre-indiqué|F
emb|Éthambutol|90=15 à 20 mg/kg/24h (maximum 25 mg/kg/j);70=15 mg/kg/24h;0=10 mg/kg/24h|F
inh|Isoniazide|90=4 à 5 mg/kg/24h, maximum 300 mg/j;30=3 à 5 mg/kg/24h;0=3 à 5 mg/kg/24h, maximum 200 mg/j|F
pza|Pyrazinamide|30=30 mg/kg/24h;0=30 mg/kg/48h|F
rifam|Tuberculose|0=8 à 12 mg/kg/24h : pas d'adaptation|F
rifam|Autres infections|60=20 à 30 mg/kg/24h;30=20 à 30 mg/kg/24h, espacer si besoin selon le taux sanguin de J2 ou J3;0=Espacement des prises indispensable, avis spécialisé|F
bedaq|Bédaquiline|30=400 mg/j 2 semaines, puis 200 mg 3 fois par semaine;0=Aucune donnée|F
aciclo|Aciclovir IV, encéphalite ou forme grave|51=10 mg/kg/8h;31=10 mg/kg/12h;10=10 mg/kg/24h;0=5 mg/kg/24h|U
aciclo|Aciclovir IV, forme cutanéomuqueuse|51=5 mg/kg/8h;31=5 mg/kg/12h;10=5 mg/kg/24h;0=2,5 mg/kg/24h|U
aciclo|Valaciclovir, zona ou forme étendue|51=1 g/8h;31=1 g/12h;10=1 g/24h;0=500 mg/24h|U
aciclo|Valaciclovir, premier épisode d'herpès|31=1 g/12h;10=1 g/24h;0=500 mg/24h|U
gancic|Ganciclovir IV, attaque|70=5 mg/kg/12h;50=5 mg/kg puis 2,5 mg/kg/12h;25=5 mg/kg puis 2,5 mg/kg/24h;10=5 mg/kg puis 1,25 mg/kg/24h;0=Avis spécialisé (dose de dialyse ci-dessous)|U
gancic|Valganciclovir, attaque|60=900 mg/12h;40=450 mg/12h;25=450 mg/24h;10=450 mg/48h;0=Avis spécialisé (dose de dialyse ci-dessous)|U
oselta|Oseltamivir, traitement|60=75 mg/12h;31=75 mg puis 30 mg/12h;10=30 mg/24h;0=30 mg/48h|U
fluco|Fluconazole, infection invasive|51=800 mg puis 400 mg/24h;31=800 mg puis 200 à 400 mg/24h;10=800 mg puis 200 mg/24h;0=100 mg/24h|U
fluco|Fluconazole, candidose œsophagienne|51=400 mg/24h;10=200 mg/24h;0=100 mg/24h|U
ampho|Amphotéricine B|0=Pas d'adaptation de la dose, mais toxicité rénale à surveiller|U
echino|Micafungine|0=Pas d'adaptation|U
vorico|Voriconazole, isavuconazole|0=Pas d'adaptation. Forme IV du voriconazole : prudence si DFG inférieur à 50, solvant accumulé|U
`).map(r=>({a:r[0],t:r[1],b:r[2].split(';').reduce((l,x)=>{const m=x.match(/^(\d+)=(.*)$/);if(m)l.push([+m[1],m[2]]);else l[l.length-1][1]+=';'+x;return l},[]),s:r[3]}));
// HÉMODIALYSE INTERMITTENTE (source U) : donner après la séance les jours de dialyse
const HD=Object.fromEntries(lines(`
aciclo|Aciclovir IV 5 mg/kg/24h si grave, 2,5 mg/kg/24h si cutanéomuqueux. Valaciclovir 500 mg/24h
amox|Orale 500 mg/12h. Ampicilline IV 2 g/24h ; 2 g/12h si endocardite ou méningite
amoxclav|Orale 500 mg/12h (dose en amoxicilline)
ampsulb|3 g/24h ; 3 g/12h si Acinetobacter résistant (dose totale ampicilline avec sulbactam)
aztreo|2 g/24h ; 1 g/24h si infection peu sévère
cefaz|1 g/24h, ou 2 g, 2 g puis 3 g après les 3 séances de la semaine. Céfalexine 1 g/24h
cefep|1 g/24h, ou 2 g après chaque séance 3 fois par semaine
cefido|750 mg/12h
cefox|Céfoxitine 1 g/24h. Céfuroxime IV 1,5 g/24h
cefix|Cefpodoxime 400 mg/24h. Céfixime : non renseigné dans cette source
cefta|1 g/24h, ou 2 g après chaque séance 3 fois par semaine
ceftaro|Ceftaroline 200 mg/12h ; 200 mg/8h si infection sévère
cazavi|0,94 g/24h (dose totale ceftazidime avec avibactam)
ceftolo|2,25 g puis 450 mg/8h ; urines : 750 mg puis 150 mg/8h (dose totale ceftolozane avec tazobactam)
c3g|Ceftriaxone : pas d'adaptation. Céfotaxime : non renseigné dans cette source
cipro|IV 400 mg/24h. Orale 500 mg/24h si sévère, sinon 250 mg/24h
azithro|Azithromycine : pas d'adaptation. Clarithromycine 500 mg/24h
colis|1,5 mg/kg/48h de colistine base : unités différentes des MUI françaises, avis obligatoire
dapto|6 mg/kg (8 si sévère, 10 si entérocoque résistant) après chaque séance 3 fois par semaine
dalba|1500 mg en une fois ; os ou forme sévère : 1500 mg par semaine, 2 fois
erta|500 mg/24h, ou 1 g après chaque séance 3 fois par semaine
emb|15 ou 25 mg/kg après chaque séance 3 fois par semaine
fluco|Invasif : 400 mg après chaque séance 3 fois par semaine. Œsophage : 200 mg
gancic|Ganciclovir : 5 mg/kg puis 1,25 mg/kg après chaque séance. Valganciclovir : 450 mg après chaque séance 3 fois par semaine (attaque)
imi|250 mg/12h ; 500 mg/12h si infection sévère
imirel|500 mg/6h (dose totale des trois composants)
levo|750 mg puis 500 mg/48h
mero|500 mg/24h ou 1 g après chaque séance ; si sévère ou méninges : 1 g/24h ou 2 g après chaque séance
merovab|1 g/12h (dose totale méropénème avec vaborbactam)
oselta|30 mg puis 30 mg après chaque séance 3 fois par semaine
penig|Pénicilline G IV 2 MUI/8h
piptazo|4,5 g/12h (dose totale pipéracilline avec tazobactam)
sxt|Infection générale 2,5 mg/kg/24h de triméthoprime ; pneumocystose 5 mg/kg/24h. Contre-indiqué sans dialyse sous 15 mL/min selon le tableau français : avis spécialisé
vanco|20 mg/kg une fois, puis redoser selon le taux avant séance
clinda|Pas d'adaptation
doxy|Pas d'adaptation
linez|Pas d'adaptation ; plaquettes à surveiller
metro|Pas d'adaptation
rifam|Pas d'adaptation
tige|Pas d'adaptation
fosfot|Pas d'adaptation
ampho|Pas d'adaptation
echino|Pas d'adaptation (micafungine)
vorico|Pas d'adaptation ; préférer la voie orale
nitro|Contre-indiqué
amik|Une dose, puis redoser seulement selon le taux sanguin : avis
genta|Une dose, puis redoser seulement selon le taux sanguin : avis
`).map(r=>[r[0],r[1]]));
const NOTE={cefaz:'Les deux tableaux sont très différents : les doses françaises sont bien plus faibles en insuffisance rénale. Dans une infection grave, risque de sous-dosage : décider avec le senior ou le pharmacien.',imi:'Le tableau américain le déconseille sous 15 mL/min hors dialyse : risque de convulsions.',emb:'Le tableau américain espace plutôt les prises (3 fois par semaine sous 30 mL/min) au lieu de réduire la dose. Suivre le programme national et surveiller la vision.',cefep:'Risque d\'encéphalopathie : recalculer la clairance chaque jour.',mero:'En dialyse, préférer la dose après la séance.',sxt:'Surveiller potassium et créatinine.',colis:'Exprimé en MUI de colistiméthate. Ne pas confondre avec les mg de colistine base.',antim:'À éviter en insuffisance rénale : pas de dose vérifiée ici.'};
