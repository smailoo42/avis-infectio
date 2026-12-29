// FEUILLES DE TRAITEMENT, adulte, rein normal. Aucune donnée de patient.
// Doses reprises de posologies.js ; dilutions de perfusions.js. Écriture courte, comme sur une fiche de service.
// PR : code | médicament de l'app | nom écrit | dose | rythme | voie | préparation | fin
// dose : texte ; k10 = mg/kg par prise ; K300/4 = mg/kg/j divisé par 4 ; puis :arrondi:plafond par prise (mg)
// préparation : texte ; c5 = volume calculé pour 5 mg/mL au plus
const PR=Object.fromEntries(lines(`
cro1|c3g|Ceftriaxone|1 g|/24h|IVL|dans 100 cc de SSI, en 30 min|
cro2|c3g|Ceftriaxone|2 g|/24h|IVL|dans 100 cc de SSI, en 30 min|
cro4|c3g|Ceftriaxone|2 g|/12h|IVL|dans 100 cc de SSI, en 30 min|
croM|c3g|Ceftriaxone|K100/2:500:2000|/12h|IVL|dans 100 cc de SSI, en 30 min|
croU|c3g|Ceftriaxone|2 g|tout de suite, une fois|IV ou IM||
croim|c3g|Ceftriaxone|1 g|dose unique|IM||
croim2|c3g|Ceftriaxone|250 mg|dose unique|IM||
croiv1|c3g|Ceftriaxone|1 g|dose unique|IM ou IV||
ctx1|c3g|Céfotaxime (Claforan)|1 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
ctx2|c3g|Céfotaxime (Claforan)|2 g|/08h|IVL|dans 100 cc de SSI, en 30 à 60 min|
ctxM|c3g|Céfotaxime (Claforan)|K300/4:500:6000|/06h|IVL|c20, en 60 min|
cefix|cefix|Céfixime|200 mg|/12h|per os||
cefox|cefox|Céfoxitine|2 g|/06h|IVL|dans 100 cc de SSI, en 4 h|
amoxpo|amox|Amoxicilline|1 g|/08h|per os||
amoxp2|amox|Amoxicilline|1 g|/12h|per os||
amox50|amox|Amoxicilline|K50/3:500:2000|/08h|per os||
amoxiv|amox|Amoxicilline|K100/4:500:2000|/06h|IVL|dans 100 cc de SSI, en 30 à 60 min|
amoxM|amox|Amoxicilline|K200/6:500:2500|/04h|IVL|c20, en 30 à 60 min|
amoxE|amox|Amoxicilline|K200/6:500:2000|/04h|IVL|dans 100 cc de SSI, en 30 à 60 min|
augpo|amoxclav|Amoxicilline-acide clavulanique (Augmentin)|1 g|/08h|per os||
augiv|amoxclav|Amoxicilline-acide clavulanique|1 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
cloxa|cloxa|Cloxacilline|K150/6:500:2000|/04h|IVL|dans 100 cc de SSI, en 1 h|
cloxaE|cloxa|Cloxacilline|2 g|/04h|IVL|dans 100 cc de SSI, en 1 h|
cefaz|cefaz|Céfazoline|K100/3:500:4000|/08h|IVL|dans 100 cc de SSI, en 30 à 60 min|
cefazE|cefaz|Céfazoline|2 g|/08h|IVL|dans 100 cc de SSI, en 30 à 60 min|
cefal|cefaz|Céfalexine|K50/3:500:2000|/08h|per os||
cefta1|cefta|Ceftazidime (Fortum)|1 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
cefta2|cefta|Ceftazidime (Fortum)|2 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
fep1|cefep|Céfépime|1 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
fep2|cefep|Céfépime|2 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
taz|piptazo|Pipéracilline-tazobactam|4 g|/06h|IVL|dans 100 cc de SSI, en 30 min|
tazH|piptazo|Pipéracilline-tazobactam|4 g|/06h|IVL|dans 100 cc de SSI, en 3 h|
taz8|piptazo|Pipéracilline-tazobactam|4 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
temo|temo|Témocilline|2 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
mero1|mero|Méropénème|1 g|/08h|IVL|dans 100 cc de SSI, en 30 min|
mero2|mero|Méropénème|2 g|/08h|IVL|dans 100 cc de SSI, en 3 h|
imi1|imi|Imipénème|1 g|/08h|IVL|dans 200 cc de SSI, en 1 h|
erta|erta|Ertapénème|1 g|/24h|IVL|dans 50 cc de SSI, en 30 min|
peni3|penig|Pénicilline G|4 MUI|/04h|IVL|dans 100 cc de SSI, en 1 à 2 h|
peni2|penig|Pénicilline G|3 MUI|/04h|IVL|dans 100 cc de SSI, en 1 à 2 h|
benz|penig|Benzathine benzylpénicilline (Extencilline)|2,4 MUI|une injection|IM profonde, jamais en IV||tardive : 3 injections à 1 semaine d'intervalle
benz12|penig|Benzathine benzylpénicilline (Extencilline)|1,2 MUI|toutes les 3 à 4 semaines|IM profonde, jamais en IV||
vanC|vanco|Vancomycine, dose de charge|k25:250:2500|une fois|IVL|c5, @van|
vanE|vanco|Vancomycine, ensuite|K30/2:250|/12h|IVL|c5, @van|taux résiduel avant la 4e dose
vanMC|vanco|Vancomycine, dose de charge|k30:250:2500|une fois|IVL|c5, @van|
vanM|vanco|Vancomycine, ensuite|K50/1:500|/24h|IV continue|c5, sur 24 h|taux sanguin à 24 h
vanpo|vanco|Vancomycine|125 mg|/06h|per os||10 jours
vanpo5|vanco|Vancomycine|500 mg|/06h|per os ou sonde||
dapto|dapto|Daptomycine|k10:50|/24h|IVL|dans 50 cc de SSI, en 30 min|
linez|linez|Linézolide|600 mg|/12h|IVL ou per os|flacon prêt, en 1 h|
linez24|linez|Linézolide|600 mg|/24h|per os||
genta6|genta|Gentamicine|k6:20|/24h|IVL|dans 100 cc de SSI, en 30 min|une seule injection par jour, 1 à 3 jours, 5 au plus
genta5|genta|Gentamicine|k5:20|/24h|IVL|dans 100 cc de SSI, en 30 min|une seule injection par jour, 5 jours
genta5b|genta|Gentamicine|k5:20|/24h|IVL|dans 100 cc de SSI, en 30 min|une seule injection par jour, 2 semaines
genta3|genta|Gentamicine|k3:20:240|/24h|IVL|dans 100 cc de SSI, en 30 min|une seule injection par jour, 2 semaines
genta5t|genta|Gentamicine|k5:20|/24h|IVL|dans 100 cc de SSI, en 30 min|une seule injection par jour
strep|strepto|Streptomycine|1 g|/24h|IM||2 semaines
amik|amik|Amikacine|k25:50|/24h|IVL|c20, en 30 min|une seule injection par jour, 1 à 3 jours, 5 au plus
amik30|amik|Amikacine|k30:50|dose unique|IVL|c20, en 30 min|
amik15|amik|Amikacine|k15:50|/24h|IVL|c20, en 30 min|une seule injection par jour
cipo|cipro|Ciprofloxacine|500 mg|/12h|per os||
cipoH|cipro|Ciprofloxacine|750 mg|/12h|per os||
cipiv|cipro|Ciprofloxacine|400 mg|/08h|IVL|flacon prêt, en 60 min|
levo|levo|Lévofloxacine|500 mg|/24h|per os||
levo2|levo|Lévofloxacine|500 mg|/12h|per os||
levoiv|levo|Lévofloxacine|500 mg|/12h|IVL|flacon prêt, en plus de 60 min|
moxi|moxi|Moxifloxacine|400 mg|/24h|per os||
sxt|sxt|Cotrimoxazole (Bactrim forte 960)|1 cp|/12h|per os||
sxtprev|sxt|Cotrimoxazole (Bactrim forte 960)|1 cp|/24h|per os||
sxtpcp|sxt|Cotrimoxazole (Bactrim injectable)|@sxtiv|||dans du G5 %|21 jours
sxtpcpo|sxt|Cotrimoxazole (Bactrim forte 960)|@sxtpo||per os||21 jours
sxtM|sxt|Cotrimoxazole (Bactrim injectable)|@sxtiv|||dans du G5 %|
sxttox|sxt|Cotrimoxazole (Bactrim forte 960)|@sxttox|/12h|per os||
doxy|doxy|Doxycycline|100 mg|/12h|per os, au repas||
doxy300|doxy|Doxycycline|300 mg|dose unique|per os||
azi|azithro|Azithromycine|500 mg|/24h|per os||
azi5|azithro|Azithromycine|500 mg|J1, puis 250 mg/24h de J2 à J5|per os||
azi1|azithro|Azithromycine|1 g|dose unique|per os||
azity|azithro|Azithromycine|1 g|J1, puis 500 mg/24h|per os||
azimac|azithro|Azithromycine|500 mg|/24h|per os||
spira|azithro|Spiramycine|3 MUI|/08h|IVL|dans 100 cc de G5 %, en 1 h|
clinda|clinda|Clindamycine|600 mg|/08h|IVL|dans 50 cc de SSI, en 20 min|
clindaH|clinda|Clindamycine|900 mg|/08h|IVL|dans 100 cc de SSI, en 30 min|
clindapo|clinda|Clindamycine|600 mg|/08h|per os||
clindav|clinda|Clindamycine crème à 2 %|1 applicateur|le soir|voie vaginale||7 jours
metro|metro|Métronidazole (Flagyl)|500 mg|/08h|IVL|flacon prêt, en 30 à 60 min|
metropo|metro|Métronidazole (Flagyl)|500 mg|/08h|per os||
metro12|metro|Métronidazole (Flagyl)|500 mg|/12h|per os||7 jours
metro12b|metro|Métronidazole (Flagyl)|500 mg|/12h|per os||10 jours
metro250|metro|Métronidazole (Flagyl)|250 mg|/08h|per os||5 jours
bismuth|metro|Quadrithérapie bismuthée|3 gélules|4 fois par jour|per os, avec un IPP||10 jours
rif6|rifam|Rifampicine|600 mg|/24h|per os, à jeun||
rifE|rifam|Rifampicine|300 mg|/08h|per os||
rif10|rifam|Rifampicine|k10:150:600|/24h|per os, à jeun||
rifmens|rifam|Rifampicine|600 mg|une fois par mois|per os||
rhze|rifam|RHZE 150/75/400/275 mg|@tb|en une prise|per os, à jeun||2 mois, puis RH même nombre de cp
rh3|rifam|RH 150/75 mg|@itl|en une prise|per os, à jeun||3 mois
inh|inh|Isoniazide|k5:50:300|/24h|per os, à jeun||6 mois
emb|emb|Éthambutol|k15:100|/24h|per os||
bedaq|bedaq|Bédaquiline|400 mg|/24h 2 semaines, puis 200 mg 3 fois par semaine|per os||
fosfot|fosfot|Fosfomycine-trométamol (Monuril)|3 g|dose unique|per os||
fosfot3|fosfot|Fosfomycine-trométamol (Monuril)|3 g|à J1, J3 et J5|per os||
nitro|nitro|Nitrofurantoïne|100 mg|/08h|per os||
pivme|pivme|Pivmécillinam|400 mg|/12h|per os||
fidaxo|fidaxo|Fidaxomicine|200 mg|/12h|per os||10 jours
caspo|echino|Caspofungine|70 mg|à J1, puis 50 mg/24h|IVL|dans 250 cc de SSI, en 1 h|
fluco|fluco|Fluconazole|800 mg|à J1, puis 400 mg/24h|IVL ou per os|flacon prêt|
fluco2|fluco|Fluconazole|200 mg|/24h|per os||
flucou|fluco|Fluconazole|150 mg|dose unique|per os||
voriv|vorico|Voriconazole|k6:50|/12h, 2 doses, puis @voriv2 /12h|IVL|c5, en 2 h|
voripo|vorico|Voriconazole|200 mg|/12h|per os, à jeun||
ambi3|ampho|Amphotéricine B LIPOSOMALE (AmBisome)|k3:10|/24h|IVL|c2, dans du G5 % seulement, en 1 h|
ambi5|ampho|Amphotéricine B LIPOSOMALE (AmBisome)|k5:10|/24h|IVL|c2, dans du G5 % seulement, en 1 à 2 h|jusqu'à 10 mg/kg/j si besoin
ambil|ampho|Amphotéricine B LIPOSOMALE (AmBisome)|k3:10|/24h de J0 à J4, puis une dose à J10|IVL|c2, dans du G5 % seulement, en 1 h|
flucyt|flucyt|Flucytosine|k25:250|/06h|per os||2 semaines
terbi|terbi|Terbinafine|250 mg|/24h|per os||
aciv|aciclo|Aciclovir|k10:50|/08h|IVL|c5, en 1 h|
valaci|aciclo|Valaciclovir|1 g|/08h|per os||7 jours
valherp|aciclo|Valaciclovir|500 mg|/12h|per os||5 à 10 jours
ganci|gancic|Ganciclovir|k5:25|/12h|IVL|c10, en 1 h|
oselta|oselta|Oseltamivir (Tamiflu)|75 mg|/12h|per os||5 jours
tld|arv|Dolutégravir-lamivudine-ténofovir 50/300/300|1 cp|/24h|per os||
tenof|tenof|Ténofovir|1 cp (245 mg)|/24h|per os||
sofo|sofo|Sofosbuvir-velpatasvir 400/100|1 cp|/24h|per os||12 semaines
artes|artes|Artésunate|k2,4:1|à H0, H12, H24, puis /24h|IVD lente|c10, avec le bicarbonate fourni puis du G5 % ou SSI|puis relais oral complet
act|act|Artéméther-luméfantrine 20/120 mg|4 cp|à H0, H8, H24, H36, H48 et H60|per os, au repas||
albhy|albend|Albendazole|K15/2:200:400|/12h|per os, au repas||
alb400|albend|Albendazole|400 mg|dose unique|per os||
alb12|albend|Albendazole|400 mg|/12h|per os, au repas||
prazi|prazi|Praziquantel|k40:300|dose unique|per os, au repas||
prazit|prazi|Praziquantel|k10:150|dose unique|per os||
iverm|iverm|Ivermectine 3 mg|@iver|dose unique|per os, à jeun||
iverm2|iverm|Ivermectine 3 mg|@iver|dose unique, à répéter à J7-J14|per os, à jeun||
ivermp|iverm|Ivermectine 3 mg|@iver|/24h|per os||durée selon avis
antim|antim|Antimoniate de méglumine (Glucantime)|@antim|/24h|IM profonde||28 à 30 jours
hcq||Hydroxychloroquine (Plaquenil)|200 mg|/08h|per os||
dexa||Dexaméthasone|10 mg|/06h|IVD||4 jours, 1re dose avant ou avec l'antibiotique
dexatb||Dexaméthasone|k0,4:1|/24h|IVL||puis dose dégressive, 6 à 8 semaines
dexacov||Dexaméthasone|6 mg|/24h|IVD ou per os||10 jours au plus
predpcp||Prednisone, si PaO2 inférieure à 70|40 mg|/12h J1-J5, 40 mg/24h J6-J10, 20 mg/24h J11-J21|per os||
tricla||Triclabendazole|k10:250|2 prises à 12 h d'intervalle|per os, au repas||
spirapo|azithro|Spiramycine|3 MUI|/08h|per os||avis spécialisé dès la confirmation
lovcov||Énoxaparine (Lovenox)|0,4 cc|/24h|SC||
`).map(r=>[r[0],r]));
// Schémas : maladie#ligne=codes. « / » = au choix. « T: » = ligne écrite telle quelle
const SC=Object.fromEntries(`
meningite#0=dexa ctxM/croM
meningite#1=dexa ctxM/croM amoxM genta5
meningite#2=mero2 vanMC+vanM/linez
meninvirale#1=aciv
mening_tb#0=rhze dexatb
encephherp#0=aciv
abcescer#0=ctxM/croM metro
abcescer#1=mero2 vanMC+vanM/linez
listeriose#0=amoxM genta5
listeriose#1=sxtM
neurosyph#0=peni3
neurosyph#1=cro2
tetanos#0=metro T:Immunoglobulines_antitétaniques_IM,_dose_selon_le_protocole T:Parage_et_nettoyage_de_la_plaie T:Vaccin_antitétanique,_autre_site
aureus#0=cloxaE/cefaz
aureus#1=vanC+vanE/dapto
endocardite#0=amoxE cefaz
endocardite#1=vanC+vanE/dapto fep2
endocardite#2=amoxE cro4
endocardite#3=cloxaE/cefazE
endocardite#4=cloxaE/cefazE rifE genta3
endocardite#5=vanC+vanE/dapto
endocardite#6=peni2/amoxE/cro2
pericard#1=rhze
pericard#2=cro2 vanC+vanE
sepsis#0=cro4/ctx2 amik/genta6
sepsis#1=mero2 amik
sepsis#2=mero2/cro4 vanC+vanE
sepsis#3=cro4 amoxM genta6
purpuraf#0=croU
asplenique#0=cro4 vanC+vanE
choctox#0=cefaz clindaH/linez
phlebite#0=vanC+vanE fep2
angine#0=amoxp2
angine#1=azi
periamyg#0=augiv
cellcerv#0=augiv/cro2+metro
lemierre#0=cro2 metro
diphterie#0=T:Antitoxine_diphtérique_tout_de_suite,_dose_selon_la_forme peni3/amoxiv/azi
epiglottite#0=cro2
otite#0=amoxpo
otite#1=augpo
mastoidite#0=cro2 metro
otitemal#0=cefta2 cipiv
sinusite#0=amoxpo
sinusite#1=augpo
orbite#0=cro4 metro vanC+vanE
endophtalmie#0=T:Vancomycine_et_ceftazidime_dans_le_vitré,_par_l'ophtalmologue
mucormyc#0=ambi5
pac#0=amoxpo
pac#1=augpo/cro1/ctx1
pac#2=cro2/ctx2 spira/azi5
pac#3=azi5/doxy
legionellose#0=azi
legionellose#1=levoiv
pneumatyp#0=azi/doxy
tuberculose#0=rhze
miliaire_d#0=rhze
pleuretb#0=rhze
empyeme#0=augiv/cro2+metro
abcespoum#0=augiv
abcespoum#1=cro2 metro
inhal#0=augiv
bpco_d#0=augpo
bpco_d#1=cefta2/cipoH
grippe#0=oselta
coqueluche#0=azi5
coqueluche#1=sxt
pneumocystose#0=sxtpcp/sxtpcpo
pneumocystose#1=sxtpcp/sxtpcpo predpcp
aspergillose#0=voriv
aspergillose#1=ambi3
nocardiose#0=sxtM imi1/linez
pavm#0=cro2/augiv
pavm#1=fep2/tazH
pavm#2=mero2 amik
pavm#3=linez/vanC+vanE
appendicite#0=cro2+metro/augiv
peritonite#0=cro2 metro
peritonite#1=augiv genta6
peritonite#2=taz genta6/amik
peritpost#0=tazH amik
peritpost#1=mero2/imi1 amik vanC+vanE
peritpost#2=tazH caspo
angiocholite#0=cro2 metro
angiocholite#1=cro2+metro/taz amik
cholecystite#0=cro2+metro/augiv
diverticulite#1=augpo
diverticulite#2=cro2 metro
abcesfoiep#0=cro2 metro
amibefoie#0=metro/metropo
ila#0=ctx1/cro2 T:Albumine_20_%_IV,_dose_selon_le_protocole
ila#1=taz/mero1
peritb#0=rhze
gastroent#1=azi1
dysenterie#0=azi1/cro2
dysenterie#1=metropo
typhoide#0=cro2/azity
cholera#1=doxy300/azi1 T:Réhydratation_:_SRO_ou_Ringer_lactate_selon_les_pertes
cdiff_d#0=fidaxo/vanpo
cdiff_d#1=vanpo5 metro
cdiff_d#2=fidaxo/vanpo
cdiff_d#3=vanpo/fidaxo
giardiase#0=metro250
hepvirale#1=tenof
hepvirale#2=sofo
hydatique#0=albhy
whipple#0=cro2
cystite#0=fosfot
cystite#1=pivme/nitro
pyelo#0=cro1/ctx1
pyelo#1=cro2/ctx2/mero2 amik
pyelo#2=sxt/cipo/cefix
pyelo#3=taz8/temo/cefox
pyelo#4=erta/mero1
prostatite#0=cro1/ctx1
prostatite#1=sxt/cipo/levo
prostatite#2=taz8/temo/cefox
prostatite#3=erta/mero1
iusonde#0=fep2/taz/mero1
colurinaire#1=amoxpo/fosfot/pivme
abcesrein#0=cro2/mero1 amik
tburo#0=rhze
bilharziose#0=prazi
uretrite#0=croim doxy
uretrite#1=croim azi1
igh#0=croiv1 doxy metro12b
syphilis#0=benz
syphilis#1=doxy
herpesgen#0=valherp
chancre#0=azi1/croim2
chancre#1=doxy
orchite#0=croim doxy
orchite#1=cro1/ctx1
chorio#0=cro2/amoxiv genta6
endometrite#0=augiv genta6
mastite#0=augpo/cloxa
erysipele#0=amox50/amoxiv
erysipele#1=clindapo/clinda
erysipele#2=cefaz
necrosante#0=tazH clindaH
necrosante#1=tazH clindaH vanC+vanE/linez
necrosante#2=mero2 amik clindaH
gazgang#0=peni3/taz clindaH
abcespeau#1=clindapo/sxt/cefal
impetigo#1=augpo/cefal
zona#0=valaci
zona#1=aciv
varicelle#0=aciv/valaci
morsured#0=augpo
morsured#1=doxy
griffechat#0=azi5
pied#0=augpo/cefal
pied#1=taz vanC+vanE
leishcut#0=antim
leishcut#1=antim/ambi3
charbon#0=cipo/doxy
gale_d#0=iverm2
arthrite#0=cefaz/cloxa
arthrite#1=fep2/cro4 amik
arthrite#2=cro2
arthrite#3=levo2+rif6/clindapo
spondylo#1=vanC+vanE/dapto tazH/fep2
spondylo#2=levo2 rif6
pott#0=rhze
osteoaig#0=cefaz/cloxa
osteoaig#1=cro4 cefaz
osteochr#0=levo2+rif6/clindapo
prothinf#0=vanC+vanE fep2/tazH
prothinf#1=levo2 rif6
sacroil#0=doxy genta5b/rif6
sacroil#1=cefaz/cloxa
actinomyc#0=peni3/amoxpo
brucellose#0=doxy genta5b/strep
brucellose#1=doxy rif6
brucellose#2=rif6 sxt
brucellose#3=doxy rif6 genta5b
boutonneuse#0=doxy
boutonneuse#1=azi
fievreq#0=doxy
fievreq#1=doxy hcq
leptospirose#0=cro2
leptospirose#1=amoxpo/doxy
palu#0=act
palu#1=artes
leish#0=ambil
leish#1=antim
lyme#0=doxy
lyme#1=amoxpo
lyme#2=cro2
rougeole_d#1=augpo
anguillulose#0=iverm
anguillulose#1=ivermp cro2
tbgang#0=rhze
toxoplgang#1=sxttox
primovih#0=tld
vih#0=tld
vih#1=tld sxtprev
toxocer#0=sxttox
cryptomen#0=ambi3 flucyt
cmv_d#0=ganci
candoeso#0=fluco2
mac_d#0=azimac emb
neutrofeb#0=fep2/tazH
neutrofeb#1=mero2 amik
neutrofeb#2=fep2/tazH vanC+vanE
neutrofeb#3=mero2/tazH caspo/ambi3
infcath#0=vanC+vanE fep2/mero2
infcath#1=caspo
candidemie#0=caspo
candidemie#1=fluco
isosite#1=taz vanC+vanE
meningnoso#0=mero2/fep2/cefta2 vanMC+vanM/linez
mediastinite#0=vanC+vanE fep2/tazH
cystiteh#0=pivme/nitro/fosfot3/amoxpo
cystiteh#1=fosfot3/nitro/pivme
pyeloh#0=cro1/ctx1/cipo/levo
pyeloh#1=cro2/ctx2 amik30
pyeloh#2=mero2/imi1 amik30
pyeloh#3=taz8/temo/cefox
pyeloh#4=erta/mero1
pyeloh#5=sxt/cipo/levo
epidurite#0=vanC+vanE fep2/cro4
epidurite#1=cloxaE/cefaz
empyemesd#0=ctxM/croM metro
thrombocer#0=ctxM/croM metro
neurobruc#0=cro4 doxy rif6
neurocyst#0=albhy T:Corticoïde_et_antiépileptique_:_doses_du_neurologue
lemp#0=tld
raa#0=benz12/amoxp2
raa#1=azi
infstim#0=vanC+vanE
infstim#1=vanC+vanE fep2
aortite#0=cro4 vanC+vanE/dapto
hemocneg_d#0=doxy hcq
hemocneg_d#1=doxy genta3
hemocneg_d#2=doxy rif6 genta5b
bactgn#0=cro2/ctx2
bactgn#1=mero2 amik
bactgn#2=fep2/cefta2
conjonct#2=croim
keratite#1=T:Aciclovir_:_forme_et_dose_de_l'ophtalmologue
choriotoxo#0=sxttox
abcesdent#1=amoxpo
abcesdent#2=augpo
parotidite#0=augpo/augiv
retroph#0=augiv/cro2+metro
ddb#0=augpo
ddb#1=cipoH/cefta2
tbmdr#0=bedaq linez24 moxi T:Prétomanide_selon_le_centre_spécialisé
itl#0=rh3
itl#1=inh
aspchron#0=voripo
mntpoum#0=azimac emb rif10
psittacose#0=doxy
psittacose#1=azi
hpylori#0=bismuth
hpylori#1=amoxp2 T:Deuxième_antibiotique_selon_antibiogramme,_avec_un_IPP
colamib#0=metropo
yersinio#1=cipo/cro2
pancinf#0=mero2/imi1/tazH
absplen#0=tazH/cro4+metro
psoas#0=cro4 metro cefaz
abcanal#1=augpo
hepbchron#0=tenof
hepcchron#0=sofo
helmint#0=alb400
helmint#1=prazit
crypsporid#0=tld
crypsporid#1=alb12
perdp#0=T:Céfazoline_ou_vancomycine_avec_ceftazidime_ou_céfépime_dans_le_dialysat_:_protocole_du_centre_de_dialyse
pyelemph#0=mero2 amik
candidurie#1=fluco2
cystrecid#0=fosfot/pivme
prostchr#0=sxt/cipo/levo
vaginose#0=metro12
vaginose#1=clindav
candvag#1=flucou
trichomo#0=metro12
mgen#0=azi5
mgen#1=moxi
bartho#1=augpo
infmatfoet#0=valaci/aciv
infmatfoet#2=benz
lymphangite#0=amox50/cefaz
pyomyo#0=cefaz/cloxa
pyomyo#1=vanC+vanE
phlegmonmain#0=augiv
escinf#0=taz vanC+vanE
brulinf#0=tazH/fep2/mero2 vanC+vanE
ecthyma#0=fep2/cefta2/mero2 amik
teigne#0=terbi
mycetome#0=sxt amik15
mycetome#1=voripo
lepre#0=rifmens T:Clofazimine_et_dapsone_selon_le_programme
arthreact#1=doxy
bursite#0=cefaz/cloxa
tbosseuse#0=rhze
materiel#0=vanC+vanE fep2/tazH
materiel#1=levo2 rif6
fievrerec#0=doxy
fievrerec#1=cro2
typhusm#0=doxy
tularemie#0=doxy/cipo
tularemie#1=genta5t
peste#0=genta5t/cipoH/levo
peste#1=doxy
trichinel#0=alb12
toxocarose#0=alb12
iris#0=tld
kaposi#0=tld
histo_d#0=ambi3
enteroneut#0=tazH/fep2+metro
enteroneut#1=mero2
fievregreffe#0=mero2/tazH
fievregreffe#1=ganci
fasciolose#0=tricla
toxogross#0=spirapo
covid_d#0=dexacov lovcov
`.trim().split('\n').map(l=>{const i=l.indexOf('=');return[l.slice(0,i),l.slice(i+1)]}));
// Schéma en plus, vu souvent en service
const SCX={meningite:[["Méningo-encéphalite, germe inconnu","dexa ctxM/croM amoxM genta5 aciv"]],encephherp:[["Germe inconnu : couvrir aussi la méningite","dexa ctxM/croM amoxM genta5 aciv"]],pneumocystose:[["Avec surinfection à Pseudomonas possible","sxtpcp/sxtpcpo cefta2"]],pavm:[["Pseudomonas suspecté","cefta2 amik"]]};
// Lignes habituelles : id | bouton | texte
const SUP=[['ssi','Sérum salé'],['para','Perfalgan'],['ond','Zophren'],['lov','Lovenox'],['ipp','Oméprazole'],['dic','Diclofénac']];
// Surveillance courte par médicament (connaissances générales, à vérifier au RCP)
const FSU=Object.fromEntries(lines(`
genta amik strepto|Créatinine /48h, audition
vanco|Créatinine /48h, taux de vancomycine
aciclo|Créatinine /48h, bien hydrater
gancic|NFS 2 fois par semaine, créatinine
sxt|Kaliémie, créatinine, NFS, peau
ampho|Créatinine, kaliémie, magnésémie /48h
dapto|CPK chaque semaine
linez|NFS et plaquettes chaque semaine
cipro levo moxi|ECG si risque de QT long, tendons
fluco vorico|Transaminases, ECG
echino terbi albend|Transaminases
rifam|Transaminases à J0 et J15, interactions
inh|Transaminases
emb|Vision des couleurs avant et chaque mois
cefep|Conscience (surtout si rein altéré)
imi mero erta|Convulsions ; pas d'acide valproïque
piptazo|Kaliémie, créatinine
artes|Glycémie, parasitémie, NFS à J7 J14 J21 J28
act|Parasitémie à J3
antim|ECG, lipase, transaminases, créatinine chaque semaine
flucyt|NFS 2 fois par semaine, créatinine
arv tenof|Créatinine
bedaq|ECG, transaminases
clinda|Diarrhée (C. difficile)
`).flatMap(([k,t])=>k.split(' ').map(x=>[x,t])));
// Relire une dose : id | nom | cible basse | cible haute (mg/kg/j) | maximum par jour (mg) | note | source
const FS={S:'SPILF, méningites, 2018-2019',A:'ANSM, aminosides',P:'ANSM, paracétamol injectable, 2024-2026',U:'Recommandations américaines (pneumocystose)',K:'Connaissances générales, à vérifier au RCP'};
const FV=[
['ctx','Céfotaxime, méningite',300,300,0,'Dose si germe inconnu ou pneumocoque ; 200 mg/kg/j pour le méningocoque','S'],
['cro','Ceftriaxone, méningite',100,100,4000,'Dose si germe inconnu ou pneumocoque ; 75 mg/kg/j pour le méningocoque','S'],
['amox','Amoxicilline, Listeria ou méningite',200,200,0,'','S'],
['genta','Gentamicine, une fois par jour',5,8,0,'Listeria : 5 mg/kg/j. Sepsis : 6 à 8 mg/kg/j','A'],
['amik','Amikacine, une fois par jour',15,30,0,'Sepsis : 25 à 30 mg/kg/j','A'],
['aciclo','Aciclovir, encéphalite',30,30,0,'10 mg/kg toutes les 8 h','K'],
['sxt','Cotrimoxazole, pneumocystose (compter le triméthoprime)',15,20,0,'80 mg par ampoule, 160 mg par comprimé de 960','U'],
['para','Paracétamol injectable',0,60,4000,'3 g par jour au plus si 50 kg ou moins, ou si foie fragile','P']];
// REIN : code | seuil=dose et rythme écrits sur la fiche. N = dose normale. !texte = pas d'ordonnance sans avis.
// Repris des tableaux de doses.js (F : OMEDIT Pays de la Loire V2.3, avril 2026 ; U : Northwestern, août 2026).
// Quand le tableau donne une fourchette, une dose de la fourchette ; quand il donne une dose par jour, le nombre de prises est proposé ici.
const RN=Object.fromEntries(lines(`
ctx1|F|60=N;30=1 g /12h;15=750 mg /12h;0=750 mg /24h
ctx2|F|60=N;30=2 g /12h;15=1,5 g /12h;0=1,5 g /24h
ctxM|F|60=N;30={K225/4:250} /06h;15={K150/4:250} /06h;0={K75/3:250} /08h
cefix|F|20=N;0=200 mg /24h
cefox|F|50=N;30=2 g /12h;10=2 g /24h;0=1 g /24h
amoxpo|F|30=N;15=1 g puis 500 mg /08h;0=1 g puis 750 mg /24h
amox50|F|30=N;15=1 g puis 500 mg /08h;0=1 g puis 750 mg /24h
amoxp2|F|30=N;15=1 g puis 500 mg /12h;0=1 g puis 500 mg /24h
amoxiv|F|30=N;15={K50/3:250} /08h;0={K25/2:250} /12h
amoxM|F|30=N;15={K100/4:250} /06h;0={K50/3:250} /08h
amoxE|F|30=N;15={K100/4:250} /06h;0={K50/3:250} /08h
augpo|F|30=N;15=1 g puis 500 mg /08h;0=1 g puis 750 mg /24h
augiv|F|30=N;15=1 g puis 500 mg /08h;0=1 g puis 750 mg /24h
cloxa|F|30=N;0=!aucune donnée sous 30 mL/min. Choisir l'autre médicament, ou avis
cloxaE|F|30=N;0=!aucune donnée sous 30 mL/min. Choisir l'autre médicament, ou avis
cefaz|U|60=N;31=2 g /08h;10=2 g /12h;0=2 g /24h
cefazE|U|60=N;31=2 g /08h;10=2 g /12h;0=2 g /24h
cefal|F|60=N;30=500 mg /12h;15=500 mg /24h;0=250 mg /24h
cefta2|F|60=N;30=2 g /12h;15=2 g /24h;0=1 g /24h
fep2|F|50=N;30=1 g /08h;10=1 g /12h;0=1 g /24h
taz|F|40=N;20=4 g /08h;0=4 g /12h
tazH|F|40=N;20=4 g /08h;0=4 g /12h
taz8|F|20=N;0=4 g /12h
temo|F|60=N;30=1 g /12h;15=1 g /24h;0=500 mg /24h
mero1|F|50=N;25=1 g /12h;0=500 mg /12h
mero2|F|50=N;25=2 g /12h;0=1 g /12h
imi1|F|70=N;40=500 mg /06h;20=500 mg /08h;0=500 mg /12h
erta|F|30=N;0=500 mg /24h
peni3|F|50=N;45=3 MUI /04h;30=2 MUI /04h;15=1 MUI /04h;0=0,5 MUI /06h
peni2|F|45=N;30=2 MUI /04h;15=1 MUI /04h;0=0,5 MUI /06h
benz|F|50=N;15=1,8 MUI une injection;0=!aucune donnée sous 15 mL/min, avis
benz12|F|50=N;15=0,9 MUI toutes les 3 à 4 semaines;0=!aucune donnée sous 15 mL/min, avis
vanE|F|60=N;0=~pas de rythme fixe, dose suivante selon le taux sanguin de vancomycine
vanM|F|60=N;0=~pas de rythme fixe, dose suivante selon le taux sanguin de vancomycine
dapto|F|30=N;0={k10:50} /48h
genta6|F|60=N;0={k6:20} UNE injection, puis seulement selon le taux résiduel
genta5|F|60=N;0={k5:20} UNE injection, puis seulement selon le taux résiduel
genta5b|F|60=N;0={k5:20} UNE injection, puis seulement selon le taux résiduel
genta5t|F|60=N;0={k5:20} UNE injection, puis seulement selon le taux résiduel
genta3|F|60=N;0={k3:20:240} UNE injection, puis seulement selon le taux résiduel
amik|F|60=N;0={k25:50} UNE injection, puis seulement selon le taux résiduel
amik15|F|60=N;0={k15:50} UNE injection, puis seulement selon le taux résiduel
cipo|F|30=N;0=500 mg /24h
cipoH|F|60=N;30=500 mg /12h;0=500 mg /24h
cipiv|F|60=N;30=400 mg /12h;0=400 mg /24h
levo|F|60=N;30=500 mg puis 250 mg /24h;15=500 mg puis 250 mg /48h;0=500 mg puis 125 mg /48h
levo2|F|60=N;30=500 mg puis 250 mg /12h;15=500 mg puis 250 mg /24h;0=500 mg puis 250 mg /48h
levoiv|F|60=N;30=500 mg puis 250 mg /12h;15=500 mg puis 250 mg /24h;0=500 mg puis 250 mg /48h
sxt|F|30=N;15=1 cp /24h;0=!contre-indiqué sous 15 mL/min
sxtprev|F|15=N;0=!contre-indiqué sous 15 mL/min
sxtpcp|U|31=N;10=@amp /12h;0=!dose réduite seulement avec avis spécialisé
sxtM|U|31=N;10=@amp /12h;0=!dose réduite seulement avec avis spécialisé
sxtpcpo|U|31=N;10=@cp /12h;0=!dose réduite seulement avec avis spécialisé
metro|F|15=N;0=250 mg /08h
metropo|F|15=N;0=250 mg /08h
inh|F|30=N;0={k5:50:200} /24h
emb|F|70=N;0={k10:100} /24h
nitro|F|60=N;30=!déconseillé sous 60 mL/min. Choisir l'autre médicament;0=!contre-indiqué
pivme|F|30=N;15=400 mg puis 200 mg /12h;0=400 mg puis 200 mg /24h
fluco|U|31=N;10=800 mg à J1, puis 200 mg /24h;0=100 mg /24h
aciv|U|51=N;31={k10:50} /12h;10={k10:50} /24h;0={k5:50} /24h
valaci|U|51=N;31=1 g /12h;10=1 g /24h;0=500 mg /24h
ganci|U|70=N;50={k5:25} puis {k2,5:25} /12h;25={k5:25} puis {k2,5:25} /24h;10={k5:25} puis {k1,25:5} /24h;0=!avis spécialisé
oselta|U|60=N;31=75 mg puis 30 mg /12h;10=30 mg /24h;0=30 mg /48h
`).map(r=>[r[0],{s:r[1],b:r[2].split(';').map(x=>{const i=x.indexOf('=');return[+x.slice(0,i),x.slice(i+1)]})}]));
// Sans adaptation dans le tableau
const RN0='cro1 cro2 cro4 croU croim croim2 croiv1 vanC vanMC vanpo vanpo5 amik30 moxi doxy doxy300 azi azi5 azi1 azity azimac spira spirapo clinda clindaH clindapo clindav fosfot fosfot3 fidaxo caspo rif10 rifmens ambi3 ambi5 ambil voripo bedaq'.split(' ');
// Sous 30 mL/min, l'association fixe ne convient plus : comprimés séparés
Object.assign(PR,Object.fromEntries(lines(`
inhR|inh|Isoniazide|k5:50:200|/24h|per os, à jeun||
pzaR|pza|Pyrazinamide|k30:100|/48h|per os||2 mois
embR|emb|Éthambutol|k10:100|/24h|per os||2 mois
`).map(r=>[r[0],r])));RN0.push('inhR','pzaR','embR');
// INJECTION DIRECTE possible (perfusions.js, OMEDIT Centre-Val de Loire 2024) : médicament | dose maximale par injection (mg) | volume par gramme (cc) | volume minimal | solvant | durée
const DVD=Object.fromEntries(lines(`
ctx1 ctx2|2000|5|4|d'eau PPI|3 à 5 min
cro1 cro2 cro4|2000|10|10|d'eau PPI (solvant IV fourni)|5 min
amoxiv amoxM amoxE|1000|20|10|d'eau PPI|3 à 4 min
cefaz cefazE|2000|5|10|d'eau PPI|3 à 5 min
cefta1 cefta2|2000|5|10|d'eau PPI|5 min
fep1 fep2|2000|5|10|d'eau PPI|3 à 5 min
temo|2000|10|10|d'eau PPI|3 à 4 min
mero1|1000|20|10|d'eau PPI|5 min
dapto|1000|20|7|de NaCl 0,9 %|2 min
`).flatMap(r=>r[0].split(' ').map(c=>[c,r])));
const JAM=/^(amik|vanco|clinda|sxt|aciclo|gancic|ampho|azithro|vorico|echino)$/;
// Urgences où la première dose n'attend pas un test
const NTST='meningite meningnoso purpuraf sepsis neutrofeb asplenique epiglottite necrosante gazgang choctox empyemesd abcescer'.split(' ');
// POURQUOI diluer : médicament ou code | raison | V = vérifié en ligne (RCP, notice, OMEDIT, MSF), K = connaissances générales
const PQ=Object.fromEntries(lines(`
vanco|Trop vite, elle libère de l'histamine : visage et cou rouges, chute de tension, rarement arrêt cardiaque. Trop concentrée, elle brûle la veine. Donc 5 mg/mL au plus et 10 mg/min au plus.|V
aciclo|Trop vite ou trop concentré, il forme des cristaux dans les tubules du rein et peut bloquer le rein. Donc 5 mg/mL au plus, en 1 h, avec une bonne hydratation.|V
sxt|L'ampoule est un concentré très basique, avec de l'alcool et du propylène glycol. Peu diluée, elle précipite et irrite la veine. Donc 125 cc par ampoule ; jeter si trouble.|V
genta amik|Une forte dose passe en une seule fois : 30 min évitent un pic trop brutal, avec un risque de paralysie des muscles, surtout si myasthénie ou curares. MSF accepte la gentamicine en IV lente de 3 min ; le tableau français préfère la perfusion.|K
clinda|En injection rapide, elle peut faire chuter la tension et arrêter le cœur. Donc 18 mg/mL au plus et 30 mg/min au plus.|K
gancic|Il est très basique et brûle la veine. Un passage rapide augmente aussi sa toxicité.|K
ampho|Passée vite, elle donne fièvre, frissons, chute de tension et troubles du rythme. Dans le sérum salé, elle précipite : G5 % seulement.|K
azithro|Trop vite, risque de trouble du rythme (QT long) et veine irritée.|K
vorico|Trop vite, malaise, rougeur et troubles de la vision. Donc 3 mg/kg par heure au plus.|K
echino|Trop vite, elle libère de l'histamine : rougeur, démangeaisons, chute de tension.|K
imi|Trop vite, nausées et vomissements ; à forte dose, convulsions.|K
penig|À forte dose, elle irrite la veine, et un pic trop haut peut donner des convulsions.|K
cloxa|Elle irrite beaucoup les veines : diluer et passer en 1 h limite la veinite.|K
piptazo|Dose de 4 g, trop concentrée pour une injection directe. Une perfusion plus longue agit aussi plus longtemps sur le germe.|K
erta|La notice prévoit une perfusion de 30 min, et seulement dans du sérum salé.|K
mero2|Pour 2 g, la perfusion de 3 h garde plus longtemps un taux efficace dans le sang.|K
ctxM|La dose dépasse 2 g : trop concentrée pour passer en direct sans risque pour la veine et le cœur.|K
amox|Au-dessus de 1 g par injection, il faut perfuser : risque de cristaux dans les urines et de convulsions.|K
amoxclav|La stabilité est courte et la veine s'irrite vite. Sérum salé seulement, à passer tout de suite.|K
cefox|La perfusion de 4 h garde un taux efficace plus longtemps contre une BLSE.|K
croM|Pour une dose de méningite, la perfusion de 30 min est préférée à l'injection directe.|K
metro cipro levo linez fluco|Le fabricant l'a déjà dilué. Ne rien ajouter, mais respecter la durée de passage.|V
ivd|Ce produit reste stable et bien supporté en petit volume. La perfusion fatigue moins la veine ; le direct est utile en urgence ou si l'eau est limitée.|K
`).flatMap(r=>r[0].split(' ').map(c=>[c,r])));
// TRAITEMENT PROBABILISTE : germe inconnu. Choix selon gravité, antibiotique déjà reçu et risque de résistance
const PBC={ch:'Choc ou défaillance d\'organe',bl:'BLSE connue (moins de 3 mois)',no:'Infection liée aux soins',py:'Pseudomonas possible',sa:'SARM possible',ls:'Listeria possible',en:'Encéphalite possible',pr:'Pneumocoque résistant aux C3G possible',nc:'Post-neurochirurgie ou dérivation'};
const PBA=[['','Non, ou je ne sais pas'],['aug','Amoxicilline-acide clavulanique'],['c3g','C2G ou C3G'],['fq','Fluoroquinolone'],['taz','Pipéracilline-tazobactam ou céfépime, ceftazidime'],['carb','Carbapénème'],['van','Vancomycine']];
const PBH={py:'BPCO sévère, dilatation des bronches, colonisation connue, neutropénie, hospitalisation longue',sa:'Colonisation connue, cathéter, dialyse, chirurgie ou hospitalisation récente',ls:'Âge avancé, grossesse, immunodépression, alcool, début progressif, rhombencéphalite',bl:'Prélèvement ou portage positif dans les 3 derniers mois'};
const am=['amik','Couvre la plupart des BLSE et tue vite. Pour 1 à 3 jours seulement.'],vq=(w)=>['vanC+vanE',w||'Pour le SARM. À arrêter si les prélèvements sont négatifs.'];
const PBS=[
{id:'sepsis',n:'Sepsis sans foyer évident',d:'sepsis',ch:'Choc septique',x:'ch bl no py sa ls',f:o=>{const L=[],car=o.bl||(o.ch&&(o.r||o.no))||o.at=='taz';
 if(car)L.push(['mero2/imi1',o.bl?'BLSE connue : la C3G ne marcherait pas.':o.at=='taz'?'Déjà traité par une molécule à large spectre : changer de classe. Avis.':'Choc avec risque de résistance : une erreur de spectre serait trop grave.']);else if(o.py)L.push(['fep2/tazH','Actif sur Pseudomonas, ce que la ceftriaxone et le céfotaxime ne font pas.']);else L.push(['ctx2/cro4','Couvre pneumocoque, streptocoques et entérobactéries sans BLSE.']);
 if(o.ch||(o.r&&!car&&!o.ls))L.push(o.ch?am:['amik','Antibiotique récent sans choc : l\'ajouter couvre une BLSE possible sans donner un carbapénème.']);if(o.sa)L.push(vq());if(o.ls)L.push(['amoxM','Listeria résiste à toutes les céphalosporines.'],...(o.ch?[]:[['genta5','En association sur Listeria. Un seul aminoside : jamais avec l\'amikacine.']]));return L},
 no:o=>[!o.sa&&'Vancomycine : pas sans risque de SARM.',!o.bl&&!o.ch&&'Carbapénème : pas sans choc ni BLSE connue.','Métronidazole : pas sans foyer digestif, gynécologique ou nécrosant.','Antifongique : pas de façon systématique.']},
{id:'meningite',n:'Méningite de l\'adulte',d:'meningite',x:'ls en pr bl nc',f:o=>{if(o.nc)return[['mero2','Couvre les bacilles liés aux soins, dont Pseudomonas, et passe dans le LCR.'],['vanMC+vanM/linez','Pour les staphylocoques du matériel, souvent résistants.']];const L=[['dexa','Avant ou avec la première dose. L\'arrêter si Listeria.'],o.bl?['mero2','BLSE connue : la C3G ne marcherait pas.']:['ctxM/croM','Dose méningée : couvre méningocoque et pneumocoque, même de sensibilité diminuée.']];
 if(o.pr)L.push(['vanMC+vanM','Seulement si un pneumocoque résistant aux C3G est à craindre. Avis dès la première dose.']);if(o.ls)L.push(['amoxM','Listeria résiste à toutes les céphalosporines.'],['genta5','En association avec l\'amoxicilline sur Listeria.']);if(o.en)L.push(['aciv','Pour l\'herpès, sans attendre la PCR.']);return L},
 no:o=>[!o.pr&&!o.nc&&'Vancomycine : la SPILF ne la recommande plus d\'emblée. Le guide européen (ESCMID) l\'ajoute là où plus de 1 % des pneumocoques résistent aux C3G : demande le chiffre à ton laboratoire.',!o.ls&&!o.nc&&'Amoxicilline et gentamicine : seulement si Listeria est possible.',!o.bl&&!o.nc&&'Carbapénème : pas dans une méningite communautaire.'],
 at:'Le LCR peut être stérile (méningite décapitée). Garder la dose méningée, demander PCR et antigène pneumocoque, ne pas élargir pour cette seule raison.'},
{id:'pacg',n:'Pneumonie communautaire grave',d:'pac',x:'ch bl py sa',f:o=>{const L=[];if(o.bl||o.at=='taz')L.push([o.py||o.ch?'mero2':'mero1',o.bl?'BLSE connue.':'Déjà traité par une molécule à large spectre : changer de classe. Avis.']);else if(o.py||(o.ch&&o.at=='c3g'))L.push(['fep2/tazH',o.py?'Pseudomonas possible : céfotaxime et ceftriaxone sont inactifs.':'Choc après une C3G récente : ne pas reprendre la même.']);else L.push(['ctx2/cro2','Couvre le pneumocoque et Haemophilus.']);L.push([o.at=='fq'?'spira/azi':'spira/levoiv','Pour les Legionella et autres atypiques, que les bêta-lactamines ne touchent pas.']);if(o.ch&&(o.py||o.bl||o.at=='taz'))L.push(am);if(o.sa)L.push(['linez/vanC+vanE','Pour le SARM. Jamais de daptomycine dans le poumon.']);return L},
 no:o=>[!o.sa&&'Linézolide ou vancomycine : pas sans risque de SARM.',!o.py&&'Pipéracilline-tazobactam ou céfépime : pas sans risque de Pseudomonas.','Métronidazole : pas utile, même en cas d\'inhalation, sauf abcès.'],
 at:'Échec d\'une bêta-lactamine bien dosée : penser d\'abord atypique, épanchement, abcès ou tuberculose. Pas de quinolone si elle a déjà été donnée ou si une tuberculose est possible.'},
{id:'pavmp',n:'Pneumonie nosocomiale',d:'pavm',x:'ch bl py sa',f:o=>{const L=[],car=o.bl||o.at=='taz';if(car)L.push(['mero2',o.bl?'BLSE connue.':'Déjà traité par une molécule à large spectre : changer de classe. Avis.']);else if(o.py||o.ch||o.r)L.push(['fep2/tazH','Risque de résistance ou de Pseudomonas : la C3G simple ne suffit plus.']);else L.push(['ctx2/augiv','Précoce, sans risque : spectre étroit suffisant.']);if(o.ch)L.push(am);if(o.sa)L.push(['linez/vanC+vanE','Pour le SARM.']);return L},
 no:o=>[!o.sa&&'Linézolide ou vancomycine : pas sans risque de SARM.',!o.ch&&'Amikacine : pas sans choc ni germe résistant.',!o.bl&&o.at!='taz'&&'Carbapénème : le caractère nosocomial seul ne suffit pas.']},
{id:'urin',n:'Pyélonéphrite ou sepsis urinaire',d:'pyelo',x:'ch bl py',f:o=>{const L=[],car=o.bl||(o.ch&&o.r)||o.at=='taz';if(car)L.push([o.ch?'mero2/imi1':'mero1/imi1',o.bl?'BLSE connue. Si l\'ancienne souche était sensible : pipéracilline-tazobactam avec amikacine possible.':o.at=='taz'?'Déjà traité par une molécule à large spectre : changer de classe. Avis.':'Choc et antibiotique dans les 3 mois : carbapénème d\'emblée (HAS).']);else if(o.py)L.push(['cefta2/fep2','Actif sur Pseudomonas.']);else L.push([o.ch?'ctx2/cro2':'ctx1/cro1','Couvre E. coli sans BLSE.']);if(o.ch)L.push(am);return L},
 no:o=>[!o.ch&&'Amikacine : pas sans signe de gravité ni geste sur les voies urinaires.',!o.bl&&!o.ch&&'Carbapénème : pas sans choc ni BLSE connue.','Quinolone : pas si elle a été prise dans les 6 mois.','Vancomycine et métronidazole : inutiles.'],
 at:o=>o.r&&!o.ch&&!o.bl?'Sans choc, la HAS garde la C3G même après un antibiotique récent, sauf BLSE connue. Relire l\'ECBU à 48 h.':'',plus:'Obstacle : drainer en urgence. Cocci à Gram positif dans les urines : penser à l\'entérocoque, que la C3G ne couvre pas.'},
{id:'abdo',n:'Péritonite ou infection biliaire',d:'peritonite',x:'ch bl no',f:o=>{const L=[],car=o.bl||(o.ch&&o.r)||o.at=='taz';if(car)L.push(['mero2/imi1',o.bl?'BLSE connue. Couvre aussi les anaérobies.':o.at=='taz'?'Déjà traité par une molécule à large spectre : changer de classe. Couvre aussi les anaérobies.':'Choc et antibiotique récent. Couvre aussi les anaérobies.']);else if(o.ch||o.no||o.r)L.push(['tazH','Plus large que la C3G. Couvre aussi les anaérobies et E. faecalis.']);else L.push(['cro2/ctx2','Couvre les entérobactéries sans BLSE.'],['metro','Pour les anaérobies, que la C3G ne couvre pas.']);if(o.ch)L.push(am);if(o.no&&o.ch)L.push(vq('Pour E. faecium et le SARM après chirurgie, si choc.'));return L},
 no:o=>[(o.ch||o.no||o.r||o.bl||o.at=='taz')&&'Métronidazole : inutile avec la pipéracilline-tazobactam ou un carbapénème, qui couvrent déjà les anaérobies.',!(o.no&&o.ch)&&'Vancomycine : pas dans une infection communautaire.','Antifongique : seulement si levures vues ou choc après chirurgie digestive haute.'],
 plus:'La chirurgie ou le drainage passe avant l\'antibiotique idéal.'},
{id:'necro',n:'Fasciite nécrosante',d:'necrosante',x:'ch bl sa',f:o=>{const car=o.bl||(o.ch&&o.r)||o.at=='taz',L=[[car?'mero2':'tazH',car?'Risque de résistance dans une infection très grave.':'Couvre streptocoque, entérobactéries et anaérobies.'],['clindaH','Bloque la production de toxines du streptocoque et du staphylocoque.']];if(car&&o.ch)L.push(am);if(o.sa)L.push(['vanC+vanE/linez','Pour le SARM.']);return L},
 no:o=>[!o.sa&&'Vancomycine : pas sans risque de SARM.','Métronidazole : inutile, les anaérobies sont déjà couverts.'],plus:'Chirurgie immédiate.'},
{id:'kt',n:'Infection de cathéter',d:'infcath',x:'ch bl py',f:o=>{const L=[vq('Pour les staphylocoques, souvent résistants à la méticilline sur cathéter.')];if(o.bl||(o.ch&&(o.r||o.at=='taz'))||(o.py&&o.at=='taz'))L.push(['mero2','Bacille résistant à craindre.']);else if(o.ch||o.py)L.push(['fep2','Pour les bacilles à Gram négatif, dont Pseudomonas.']);if(o.ch)L.push(am);return L},
 no:o=>[!o.ch&&!o.py&&!o.bl&&'Céfépime ou carbapénème : pas sans choc, neutropénie ni bacille suspecté.','Antifongique : seulement si levures, ou choc avec risque de Candida.'],plus:'Retirer le cathéter si choc, S. aureus, Candida ou Pseudomonas.'},
{id:'neutro',n:'Neutropénie fébrile',d:'neutrofeb',x:'ch bl sa',f:o=>{const car=o.bl||o.ch||o.at=='taz',L=[car?['mero2',o.bl?'BLSE connue.':o.ch?'Choc : ne prendre aucun risque sur le spectre.':'Déjà traité par une molécule à large spectre : changer de classe. Avis.']:['fep2/tazH','Couvre Pseudomonas et les entérobactéries.']];if(o.ch)L.push(am);if(o.sa)L.push(vq('Pour le cathéter, la peau ou un SARM connu.'));return L},
 no:o=>[!o.sa&&'Vancomycine : pas de façon systématique, même si la fièvre dure.',!o.ch&&'Amikacine : pas sans choc.',!o.bl&&!o.ch&&o.at!='taz'&&'Carbapénème : pas en premier sans choc ni BLSE.','Antifongique : à discuter après 4 à 7 jours de fièvre.']}
];
