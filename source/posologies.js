// DOSES NORMALES, adulte, fonction rénale normale : médicament | posologie standard | forte posologie (si différente) | source
const POS=Object.fromEntries(lines(`
penig|Pénicilline G IV : 3 MUI/6h|Pénicilline G IV : 4 MUI toutes les 4 à 6 h|S
amox|Orale : 1 g/8h. IV : 50 à 100 mg/kg/j en 3 à 4 perfusions|IV : 100 à 200 mg/kg/j en 6 perfusions, ou en continu après 2 g|S
amoxclav|Orale : 1 g/8h (dose en amoxicilline). IV : 1 g toutes les 6 à 8 h|IV : 2 g/8h (dose en amoxicilline, flacon 2 g/200 mg)|S
ampsulb|Dépend de la situation. Acinetobacter peu grave : 3 g/4h (2 g d'ampicilline et 1 g de sulbactam)|Acinetobacter : 9 g/8h en perfusion de 4 h (6 g d'ampicilline et 3 g de sulbactam)|S
cloxa|IV : 100 à 200 mg/kg/j en 6 perfusions, ou en continu après 2 g||S
piptazo|4 g/6h en 30 min, ou 4 g/8h en 4 h (dose en pipéracilline)|4 g/6h en perfusion de 3 h, ou 12 g/j en continu après 4 g (dose en pipéracilline)|S
temo|2 g/12h (urines sans gravité seulement)|2 g/8h, ou 6 g/j en continu après 2 g|S
pivme|400 mg/12h||S
cefaz|Céfazoline IV : 80 à 100 mg/kg/j en 3 perfusions, ou en continu après 2 g. Céfalexine orale : 50 mg/kg/j en 3 prises|Céfazoline IV : 80 à 100 mg/kg/j en 3 perfusions, ou en continu après 2 g|S
c3g|Ceftriaxone : 1 à 2 g/24h. Céfotaxime : 1 g/8h|Ceftriaxone : 2 g/12h. Céfotaxime : 2 g/8h, ou 4 g/j en continu après 2 g|S
cefix|Céfixime : 200 mg/12h. Cefpodoxime : 100 à 200 mg/12h||S
cefox|Céfoxitine : 2 g/6h en 4 h, ou 8 à 12 g/j en continu après 2 g. Céfuroxime IV : 750 mg/8h ; orale : 250 mg/12h|Céfuroxime IV : 1,5 g/8h ; orale : 500 mg/12h|S
cefta|1 g/8h|2 g/8h, ou 4 g/j en continu après 2 g|S
cefep|1 g/8h|2 g/8h, ou 4 g/j en continu après 2 g. Pseudomonas : 2 g/8h en 4 h, ou 6 g/j en continu|S
ceftaro|Ceftaroline : 600 mg/12h. Ceftobiprole : 500 mg/8h|Ceftaroline : 600 mg/8h|S
cazavi|2 g/8h en 2 h (dose en ceftazidime)||S
ceftolo|1 g/8h ; pneumonie nosocomiale 2 g/8h (dose en ceftolozane)||S
cefido|2 g/8h en 3 h, ou 6 g/j en continu après 2 g||S
aztreo|1 g/8h|2 g/6h ; Pseudomonas : 2 g/6h en 3 h|S
imi|500 mg/6h ou 1 g/8h|1 g/6h (maximum 4 g/j)|S
imirel|500 mg/6h (dose en imipénème)||S
mero|1 g/8h en 30 min|2 g/8h en perfusion de 3 à 8 h|S
merovab|2 g/8h en 3 h (dose en méropénème)||S
erta|1 g/24h||S
vanco|Charge : 20 à 30 mg/kg en 1 à 2 h, puis 20 à 40 mg/kg/j en 2 à 4 perfusions ou en continu. Doser : résiduel 15 à 20 mg/L, ou plateau 20 à 25 mg/L||S
teico|12 mg/kg/12h pour 3 à 5 injections, puis 12 mg/kg/24h. Résiduel 20 à 30 mg/L||S
dalba|1 g à J1, puis 500 mg à J8 si besoin (peau et tissus mous)||S
dapto|8 à 12 mg/kg/24h||S
linez|Linézolide : 600 mg/12h, orale ou IV. Tédizolide : 200 mg/24h||S
genta|6 à 7 mg/kg en une injection par jour||S
amik|25 à 30 mg/kg en une injection par jour||S
cipro|Orale : 500 mg/12h. IV : 400 mg/12h|Orale : 750 mg/12h. IV : 400 mg/8h|S
levo|500 mg/24h, orale ou IV|500 mg/12h, orale ou IV|S
moxi|400 mg/24h||S
sxt|800/160 mg/12h (1 comprimé fort 2 fois par jour)|1600/320 mg/12h|S
doxy|200 mg/j en 1 à 2 prises||S
tige|100 mg puis 50 mg/12h|Carbapénémase ou Acinetobacter : 200 mg puis 100 mg/12h|S
azithro|Azithromycine : 500 mg/24h||S
clinda|600 mg toutes les 6 à 8 h, ou 900 mg/8h||S
metro|500 mg/8h, orale ou IV||S
rifam|Staphylocoque : 600 à 1200 mg/j en 1 ou 2 prises. Tuberculose : 10 mg/kg/j||S
fosfo|4 g toutes les 6 à 8 h||S
fosfot|3 g en dose unique. À risque de complication : 3 g à J1, J3 et J5||S
nitro|100 mg/8h||S
fusid|500 mg toutes les 8 à 12 h||S
colis|9 MUI, puis 4,5 MUI/12h||S
fidaxo|200 mg/12h||S
inh|4 à 5 mg/kg/j, maximum 300 mg/j||F
pza|25 mg/kg/j (20 à 30)||B
emb|15 mg/kg/j (15 à 20)||B
strepto|15 mg/kg/j||K
chlor|Avis d'expert||S
bedaq|400 mg/j 2 semaines, puis 200 mg 3 fois par semaine||F
fluco|800 mg à J1, puis 400 mg/24h (infection invasive)||A
vorico|Voriconazole IV : 6 mg/kg/12h 2 doses, puis 4 mg/kg/12h ; orale : 200 mg/12h. Isavuconazole : 200 mg/8h pendant 48 h, puis 200 mg/24h||R
echino|Caspofungine : 70 mg à J1, puis 50 mg/24h (70 mg si plus de 80 kg). Micafungine : 100 mg/24h||A
ampho|Forme LIPOSOMALE seulement : 3 mg/kg/24h. Forme CLASSIQUE (Fungizone) : 0,7 à 1 mg/kg/24h, jamais plus||R
flucyt|25 mg/kg/6h||N
terbi|250 mg/24h||T
aciclo|Aciclovir IV : 10 mg/kg/8h si grave, 5 mg/kg/8h si cutanéomuqueux. Valaciclovir : 1 g/8h||U
gancic|Ganciclovir IV : 5 mg/kg/12h. Valganciclovir : 900 mg/12h||U
oselta|75 mg/12h pendant 5 j||A
arv|1 comprimé par jour : dolutégravir 50 mg, lamivudine 300 mg, ténofovir 300 mg||W
tenof|Ténofovir disoproxil : 245 mg/24h (comprimé dit de 300 mg), ou ténofovir alafénamide : 25 mg/24h, ou entécavir : 0,5 mg/24h (1 mg si cirrhose décompensée ou résistance à la lamivudine)||D
sofo|Sofosbuvir-velpatasvir 400/100 mg : 1 comprimé par jour, 12 semaines||W
artes|2,4 mg/kg IV à H0, H12, H24, puis toutes les 24 h||W
act|Artéméther-luméfantrine : 80/480 mg à H0, H8, H24, H36, H48 et H60, au repas||A
albend|400 mg, une ou deux fois par jour selon le parasite||W
prazi|40 mg/kg en dose unique (bilharziose) ; 5 à 10 mg/kg (ténia)||W
iverm|200 µg/kg en dose unique, à jeun||W
antim|20 mg d'antimoine/kg/j pendant 28 à 30 j||W
`).map(r=>[r[0],{s:r[1],h:r[2],o:r[3]}]));
const PSN={L:'Instruction algérienne, tuberculose latente',B:'Manuel algérien antituberculeux 2011',I:'SPILF, fiches 2025-2026',S:'SPILF, SFPT et CA-SFM 2025',E:'ESC 2023',M:'SPILF, méningites 2018',A:'AP-HP Nord 2025',F:'OMEDIT 2026',U:'Northwestern 2026',W:'OMS, MSF ou CDC',N:'NIH, infections opportunistes',R:'revues récentes',H:'HAS et SPILF 2025',K:'dose usuelle NON VÉRIFIÉE dans mes sources : confirmer au RCP'};
// DOSES PAR SITE : méninges et cerveau (M), valves (E)
const PSITE={M:{c3g:['Céfotaxime : 50 mg/kg, puis 300 mg/kg/j en 4 perfusions ou en continu. Ou ceftriaxone : 100 mg/kg/j en 1 ou 2 perfusions','M'],amox:['200 mg/kg/j en 4 à 6 perfusions, ou en continu','M'],genta:['5 mg/kg/j en une injection, 5 jours','M'],mero:['2 g/8h','M'],vanco:['30 mg/kg en 1 h, puis 40 à 60 mg/kg/j en continu','M'],sxt:['Triméthoprime 10 à 20 mg/kg/j en 4 perfusions','M'],aciclo:['Aciclovir IV : 10 mg/kg/8h','A'],cloxa:['200 mg/kg/j en 6 perfusions, ou en continu (haut de la fourchette)','S'],cefaz:['Passe mal dans le cerveau : avis avant de l\'utiliser ici','K']},
E:{amox:['200 mg/kg/j IV en 4 à 6 fois','E'],c3g:['Ceftriaxone : 4 g/j en 2 fois','E'],cloxa:['12 g/j IV en 4 à 6 fois','E'],cefaz:['100 mg/kg/j IV en 3 fois ou en continu après 2 g','I'],genta:['Départ, seulement si sepsis : 5 mg/kg/j en une injection. Ensuite, selon le germe : 3 mg/kg/j, maximum 240 mg/j, 2 semaines','I'],vanco:['30 mg/kg/j en 2 fois, à adapter au dosage','E'],dapto:['10 mg/kg/j en une fois','E'],rifam:['900 à 1200 mg/j en 2 ou 3 fois','E']}};
const PG={M:'meningite meninvirale encephherp abcescer listeriose neurosyph empyemesd thrombocer neurobruc meningnoso',E:'endocardite',H:'epidurite aureus sepsis purpuraf asplenique choctox phlebite infstim aortite absplen neutrofeb infcath osteoaig osteochr spondylo arthrite prothinf materiel sacroil necrosante ecthyma otitemal peritpost mediastinite enteroneut fievregreffe pancinf psoas pyomyo brulinf pyelemph hemocneg_d diphterie endophtalmie orbite'};
const PGS=Object.fromEntries(Object.entries(PG).flatMap(([g,l])=>l.split(' ').map(x=>[x,g])));
// DOSES PROPRES À UNE MALADIE : maladie[#ligne].médicament | dose | source
const PD=Object.fromEntries(lines(`
endocardite#0.amox|200 mg/kg/j IV en 4 à 6 fois ou en continu, maximum 12 g/j|I
endocardite#0.cefaz|100 mg/kg/j IV en 3 fois ou en continu après 2 g|I
endocardite#0.genta|5 mg/kg/j en une injection, seulement si sepsis|I
endocardite#1.dapto|12 mg/kg/j en une fois|I
endocardite#1.vanco|Charge de 20 à 30 mg/kg, puis 30 mg/kg/j en continu, à adapter au dosage|I
endocardite#1.cefep|6 g/j en continu après 2 g|I
endocardite#1.genta|5 mg/kg/j en une injection, seulement si sepsis|I
legionellose.levo|500 mg, une à deux fois par jour, orale ou IV|I
cdiff_d#2.fidaxo|200 mg/12h 10 j ; ou 200 mg/12h de J1 à J5, puis 200 mg un jour sur deux de J7 à J25|I
cdiff_d#2.vanco|ORALE : 125 mg/6h 10 j ; ou dégressif : 125 mg/6h 14 j, puis /12h 7 j, puis /24h 7 j, puis tous les 2 jours 7 j, puis tous les 3 jours 7 j|I
cdiff_d#3.vanco|ORALE : 125 mg/6h ; schéma dégressif à discuter|I
pyelo#3.piptazo|4 g/8h en 30 min (dose en pipéracilline)|I
pyelo#3.temo|2 g/8h, ou 6 g/j en continu après 2 g|I
pyelo#3.cefox|Céfoxitine : 2 g/6h en 4 h|I
pyelo#4.erta|1 g/24h|I
pyelo#4.mero|1 g/8h en 3 h|I
prostatite#2.piptazo|4 g/8h en 30 min (dose en pipéracilline)|I
prostatite#2.temo|2 g/8h, ou 6 g/j en continu après 2 g|I
prostatite#2.cefox|Céfoxitine : 2 g/6h en 4 h|I
prostatite#3.erta|1 g/24h|I
prostatite#3.mero|1 g/8h en 3 h|I
pyeloh#3.piptazo|4 g/8h en 30 min (dose en pipéracilline)|I
pyeloh#3.temo|2 g/8h, ou 6 g/j en continu après 2 g|I
pyeloh#3.cefox|Céfoxitine : 2 g/6h en 4 h|I
pyeloh#4.erta|1 g/24h|I
pyeloh#4.mero|1 g/8h en 3 h|I
cystiteh.fosfot|3 g à J1, J3 et J5|I
cystiteh.amox|Orale : 1 g/8h|I
pyeloh#0.c3g|Ceftriaxone : 1 g/24h. Céfotaxime : 1 g/8h|I
pyeloh#0.cipro|Orale : 500 mg/12h|I
pyeloh#1.c3g|Ceftriaxone : 2 g/24h. Céfotaxime : 2 g/8h en 4 h|I
pyeloh.amik|30 mg/kg en dose unique|I
pyeloh#2.mero|2 g/8h en 3 à 8 h|I
pyeloh#2.imi|1 g/8h en 30 min|I
endocardite#2.amox|200 mg/kg/j IV en 4 à 6 fois, 6 semaines|E
endocardite#2.c3g|Ceftriaxone : 4 g/j en 2 fois, 6 semaines|E
endocardite#3.cloxa|12 g/j IV en 4 à 6 fois, 4 à 6 semaines|E
endocardite#3.cefaz|6 g/j IV en 3 fois, 4 à 6 semaines|E
endocardite#4.rifam|900 mg/j en 3 fois, au moins 6 semaines|E
endocardite#5.vanco|30 à 60 mg/kg/j en 2 à 3 fois, 4 à 6 semaines|E
endocardite#5.dapto|10 mg/kg/j, associée à une autre molécule (cloxacilline, ceftaroline ou fosfomycine)|E
endocardite#6.penig|12 à 18 MUI/j en 4 à 6 fois ou en continu|E
endocardite#6.amox|100 à 200 mg/kg/j en 4 à 6 fois|E
endocardite#6.c3g|Ceftriaxone : 2 g/j en une fois|E
hemocneg_d#0.doxy|100 mg/12h, avec hydroxychloroquine 200 mg/8h|K
hemocneg_d#1.genta|3 mg/kg/j|K
fievreq#1.doxy|100 mg/12h, avec hydroxychloroquine 200 mg/8h : avis spécialisé|K
neurosyph.penig|4 MUI toutes les 4 à 6 h|S
neurosyph.c3g|Ceftriaxone : 1 à 2 g/24h|S
purpuraf.c3g|Ceftriaxone : 1 à 2 g IV ou IM tout de suite|A
abcescer.metro|500 mg/8h|S
pac#0.amox|Orale : 1 g/8h|H
pac#1.amoxclav|1 g/8h (dose en amoxicilline)|H
pac#1.c3g|Ceftriaxone : 1 g/24h, ou céfotaxime : 1 g/8h|H
pac#2.c3g|Ceftriaxone : 1 à 2 g/24h, ou céfotaxime : 1 à 2 g/8h|S
pac.azithro|500 mg à J1, puis 250 mg/j jusqu'à J5. IV : 500 mg/24h. Autre macrolide IV : spiramycine 1,5 à 3 MUI/8h|A
angine.amox|1 g/12h pendant 6 j|A
raa.penig|Benzathine benzylpénicilline IM : prévention 1,2 MUI toutes les 3 à 4 semaines|F
raa.amox|1 g/12h|S
diphterie.penig|Pénicilline G IV : 4 MUI toutes les 4 à 6 h|S
otite.amox|Orale : 1 g/8h (jusqu'à 2 g/8h)|A
erysipele.amox|Orale : 50 mg/kg/j en 3 prises, maximum 6 g/j|K
lymphangite.amox|Orale : 50 mg/kg/j en 3 prises, maximum 6 g/j|K
actinomyc.penig|12 à 24 MUI/j en 6 injections ou en continu|F
tetanos.metro|500 mg/8h|S
pneumocystose.sxt|Triméthoprime 15 mg/kg/j en 3 fois, 21 j (maximum 12 ampoules/j)|A
toxocer.sxt|Triméthoprime 5 mg/kg par prise, 2 fois par jour|N
choriotoxo.sxt|Triméthoprime 5 mg/kg par prise, 2 fois par jour|K
toxoplgang.sxt|Triméthoprime 5 mg/kg par prise, 2 fois par jour|K
vih.sxt|Prévention : 1 comprimé 800/160 ou 400/80 mg par jour|N
nocardiose.sxt|Triméthoprime 15 mg/kg/j en 3 à 4 fois|K
nocardiose.amik|15 mg/kg/j|K
mycetome.amik|15 mg/kg/j|K
mycetome.vorico|200 mg/12h, orale|K
mucormyc.ampho|5 à 10 mg/kg/24h|K
cryptomen.ampho|3 à 4 mg/kg/24h, avec flucytosine 25 mg/kg/6h, 2 semaines|N
cryptomen.fluco|400 mg/24h 8 semaines, puis 200 mg/24h|N
histo_d.ampho|3 mg/kg/24h 2 semaines, puis itraconazole 200 mg/8h 3 j, puis 200 mg/12h|N
leish.ampho|3 à 4 mg/kg à J0, J1, J2, J3, J4 et J10 (total 18 à 24 mg/kg)|W
leishcut.antim|Général : 20 mg d'antimoine/kg/j|W
leishcut.ampho|Avis spécialisé, 3 mg/kg par injection|K
aspchron.vorico|200 mg/12h, orale, à adapter au dosage|K
candoeso.fluco|200 mg/24h (400 mg si sensibilité réduite)|A
candvag.fluco|150 mg en dose unique|A
candidurie.fluco|200 mg/24h|K
mac_d.azithro|500 à 600 mg/24h|N
mac_d.emb|15 mg/kg/j|N
mntpoum.azithro|250 à 500 mg/24h|K
mntpoum.emb|15 mg/kg/j|K
mntpoum.rifam|10 mg/kg/j, maximum 600 mg|K
lepre.rifam|600 mg une fois par mois, avec clofazimine et dapsone selon le programme|K
tbmdr.linez|600 mg/24h|K
herpesgen.aciclo|Valaciclovir : 500 mg/12h, 5 à 10 j. Récidive : 2 g/12h un jour|A
zona#0.aciclo|Valaciclovir : 1 g/8h pendant 7 j|U
zona#1.aciclo|Aciclovir IV : 10 mg/kg/8h|U
varicelle.aciclo|Grave : aciclovir IV 10 mg/kg/8h. Sinon valaciclovir 1 g/8h|U
infmatfoet.aciclo|Valaciclovir : 1 g/8h ; forme grave : aciclovir IV 10 mg/kg/8h|U
keratite.aciclo|Dose fixée avec l'ophtalmologue|K
infmatfoet.penig|Benzathine benzylpénicilline : 2,4 MUI IM, une ou 3 injections selon l'ancienneté|A
syphilis.penig|2,4 MUI IM une fois ; tardive : 3 injections à une semaine d'intervalle|A
syphilis.doxy|100 mg/12h, 14 j ; tardive : 28 j|A
uretrite.c3g|Ceftriaxone : 1 g IM en dose unique|A
uretrite.doxy|100 mg/12h pendant 7 j|A
uretrite.azithro|1 g en dose unique|A
igh.c3g|Ceftriaxone : 1 g IM ou IV en dose unique|A
igh.doxy|100 mg/12h pendant 10 j|A
igh.metro|500 mg, 2 à 3 fois par jour selon le protocole, 10 j|A
orchite#0.c3g|Ceftriaxone : 1 g IM en dose unique|A
orchite.doxy|100 mg/12h pendant 10 j|A
arthrite#2.c3g|Ceftriaxone : 1 à 2 g/24h, 7 j|S
conjonct.c3g|Ceftriaxone : 1 g IM en dose unique, avis ophtalmologue|K
chancre.azithro|1 g en dose unique|K
chancre.c3g|Ceftriaxone : 250 mg IM en dose unique|K
chancre.doxy|100 mg/12h pendant 21 j|A
mgen.azithro|500 mg à J1, puis 250 mg/j jusqu'à J5|K
trichomo.metro|500 mg/12h pendant 7 j, ou 2 g en dose unique|A
vaginose.metro|500 mg/12h pendant 7 j|K
vaginose.clinda|Crème vaginale à 2 %, un applicateur le soir, 7 j|K
giardiase.metro|250 mg/8h pendant 5 j, ou tinidazole 2 g en dose unique|K
hpylori.amox|1 g/12h|S
hpylori.metro|Selon la spécialité : quadrithérapie bismuthée 3 gélules 4 fois par jour, 10 j|K
cdiff_d#0.vanco|ORALE : 125 mg/6h, 10 j|A
cdiff_d#1.vanco|ORALE : jusqu'à 500 mg/6h ; rectale selon avis|F
cholera.doxy|300 mg en dose unique|K
cholera.azithro|1 g en dose unique|K
dysenterie.azithro|1 g en dose unique, ou 500 mg/24h 3 j|A
gastroent.azithro|1 g en dose unique, ou 500 mg/24h 3 j|A
typhoide.azithro|1 g à J1, puis 500 mg à 1 g/24h|K
typhoide.c3g|Ceftriaxone : 2 g/24h|S
griffechat.azithro|500 mg à J1, puis 250 mg/j jusqu'à J5|K
lyme.c3g|Ceftriaxone : 2 g/24h|S
whipple.c3g|Ceftriaxone : 2 g/24h|S
tuberculose.inh|5 mg/kg/j (4 à 6)|B
tuberculose.rifam|10 mg/kg/j (8 à 12)|B
tuberculose.pza|25 mg/kg/j (20 à 30), 2 mois|B
tuberculose.emb|15 mg/kg/j (15 à 20), 2 mois|B
miliaire_d.inh|5 mg/kg/j (4 à 6)|B
miliaire_d.rifam|10 mg/kg/j (8 à 12)|B
miliaire_d.pza|25 mg/kg/j (20 à 30), 2 mois|B
miliaire_d.emb|15 mg/kg/j (15 à 20), 2 mois|B
pleuretb.inh|5 mg/kg/j (4 à 6)|B
pleuretb.rifam|10 mg/kg/j (8 à 12)|B
pleuretb.pza|25 mg/kg/j (20 à 30), 2 mois|B
pleuretb.emb|15 mg/kg/j (15 à 20), 2 mois|B
peritb.inh|5 mg/kg/j (4 à 6)|B
peritb.rifam|10 mg/kg/j (8 à 12)|B
peritb.pza|25 mg/kg/j (20 à 30), 2 mois|B
peritb.emb|15 mg/kg/j (15 à 20), 2 mois|B
tburo.inh|5 mg/kg/j (4 à 6)|B
tburo.rifam|10 mg/kg/j (8 à 12)|B
tburo.pza|25 mg/kg/j (20 à 30), 2 mois|B
tburo.emb|15 mg/kg/j (15 à 20), 2 mois|B
mening_tb.inh|5 mg/kg/j (4 à 6)|B
mening_tb.rifam|10 mg/kg/j (8 à 12)|B
mening_tb.pza|25 mg/kg/j (20 à 30), 2 mois|B
mening_tb.emb|15 mg/kg/j (15 à 20), 2 mois|B
pericard.inh|5 mg/kg/j (4 à 6)|B
pericard.rifam|10 mg/kg/j (8 à 12)|B
pericard.pza|25 mg/kg/j (20 à 30), 2 mois|B
pericard.emb|15 mg/kg/j (15 à 20), 2 mois|B
pott.inh|5 mg/kg/j (4 à 6)|B
pott.rifam|10 mg/kg/j (8 à 12)|B
pott.pza|25 mg/kg/j (20 à 30), 2 mois|B
pott.emb|15 mg/kg/j (15 à 20), 2 mois|B
tbgang.inh|5 mg/kg/j (4 à 6)|B
tbgang.rifam|10 mg/kg/j (8 à 12)|B
tbgang.pza|25 mg/kg/j (20 à 30), 2 mois|B
tbgang.emb|15 mg/kg/j (15 à 20), 2 mois|B
tbosseuse.inh|5 mg/kg/j (4 à 6)|B
tbosseuse.rifam|10 mg/kg/j (8 à 12)|B
tbosseuse.pza|25 mg/kg/j (20 à 30), 2 mois|B
tbosseuse.emb|15 mg/kg/j (15 à 20), 2 mois|B
itl.inh|5 mg/kg/j|L
itl.rifam|10 mg/kg/j, 3 mois|L
brucellose.rifam|600 à 900 mg/j en une prise|W
brucellose.doxy|100 mg/12h|W
brucellose.genta|5 mg/kg/j en une injection, 2 semaines|W
sacroil#0.rifam|600 à 900 mg/j en une prise|W
sacroil#0.doxy|100 mg/12h|W
sacroil#0.genta|5 mg/kg/j en une injection, 2 semaines|W
neurobruc.rifam|600 à 900 mg/j en une prise|W
neurobruc.doxy|100 mg/12h|W
hemocneg_d#2.rifam|600 à 900 mg/j en une prise|W
hemocneg_d#2.doxy|100 mg/12h|W
hemocneg_d#2.genta|5 mg/kg/j en une injection, 2 semaines|W
brucellose.strepto|1 g/j IM en une injection, 2 semaines|W
neurobruc.c3g|Ceftriaxone : 2 g/12h|K
tularemie.genta|5 mg/kg/j en une injection|K
peste.genta|5 mg/kg/j en une injection|K
charbon.cipro|500 mg/12h, orale|S
hydatique.albend|10 à 15 mg/kg/j en 2 prises, maximum 800 mg/j, au repas|W
neurocyst.albend|15 mg/kg/j en 2 prises|W
trichinel.albend|400 mg/12h pendant 10 à 15 j|W
toxocarose.albend|400 mg/12h|K
crypsporid.albend|400 mg/12h|K
helmint.albend|400 mg en dose unique (ascaris, oxyure, ankylostome) ; 3 jours pour trichocéphale|W
helmint.prazi|Ténia : 5 à 10 mg/kg en dose unique|W
bilharziose.prazi|40 mg/kg en dose unique, ou 20 mg/kg 2 fois à 4 h d'intervalle|W
anguillulose#1.iverm|200 µg/kg par jour, durée selon avis|W
gale_d.iverm|200 µg/kg, à répéter à J7-J14|K
perdp.cefaz|Dans le dialysat : protocole du centre de dialyse|K
perdp.vanco|Dans le dialysat : protocole du centre de dialyse|K
perdp.cefta|Dans le dialysat : protocole du centre de dialyse|K
perdp.cefep|Dans le dialysat : protocole du centre de dialyse|K
endophtalmie.vanco|Injection dans le vitré : dose préparée avec l'ophtalmologue|K
endophtalmie.cefta|Injection dans le vitré : dose préparée avec l'ophtalmologue|K
colurinaire.amox|Orale : 1 g/8h|S
infcath.cefep|1 à 2 g/8h|A
neutrofeb.cefep|1 à 2 g/8h, plutôt 2 g|A
`).map(r=>[r[0],[r[1],r[2]]]));
// Traitements associés qui ne sont pas des anti-infectieux
const PLUS={mening_tb:'Corticoïde dès le début : dexaméthasone 0,4 mg/kg/j IV, puis dose dégressive, 6 à 8 semaines au total.',pericard:'Péricardite tuberculeuse : corticoïde à discuter avec le cardiologue.',miliaire_d:'Corticoïde si miliaire avec hypoxie, ou si méningite.',meningite:'Dexaméthasone : 10 mg IV/6h pendant 4 jours, avant ou avec la première dose. À arrêter si Listeria.',pneumocystose:'Si PaO2 inférieure à 70 mmHg : prednisone 40 mg/12h J1 à J5, 40 mg/24h J6 à J10, 20 mg/24h J11 à J21.',toxocer:'Schéma de référence : pyriméthamine 200 mg, puis 50 à 75 mg/j, sulfadiazine 1 à 1,5 g/6h et acide folinique 10 à 25 mg/j.'};
