// PRÉPARATION DES PERFUSIONS (adulte) : médicament | nom | reconstitution | solvants | volume | conc. max mg/mL | durée | débit max mg/min | conservation | attention
const PFS={O:'OMEDIT Centre-Val de Loire, 2024',C:'SPILF et SFPC, 2025'};
const PF=lines(`
aciclo|Aciclovir|250 mg : 10 mL. 500 mg : 20 mL d'eau PPI ou NaCl 0,9 %|NaCl 0,9 %|50 mL pour 250 mg, 100 mL pour 500 mg|5|1 h|0|Tout de suite. Ne pas mettre au frigo|Cristaux dans le rein : hydrater. Jeter si trouble
amik|Amikacine|250 mg : 2 mL. 500 mg : 4 mL. 1 g : 5 mL d'eau PPI|NaCl 0,9 % ou G5 %|5 mL pour 50 mg|20|30 min, jamais en direct|0|Dilué : tout de suite|Jamais dans la même poche qu'une bêta-lactamine
amox|Amoxicilline|20 mL d'eau PPI par gramme|NaCl 0,9 % de préférence, ou G5 %|50 mL par gramme|20|30 à 60 min, 2 g au plus. Direct : 1 g au plus en 3 à 4 min|0|NaCl : 6 h. G5 % : 1 h au plus|Pas avec un aminoside, du sang ou des lipides
amoxclav|Amoxicilline-acide clavulanique|1 g ou 2 g : 20 mL d'eau PPI|NaCl 0,9 % seulement|100 mL pour 1 g ou 2 g|20|30 à 40 min|0|Tout de suite|200 mg d'acide clavulanique au plus par dose, 1,2 g par jour. Pas avec un aminoside
ampho|Amphotéricine B liposomale (AmBisome)|50 mg : 12 mL d'eau PPI, agiter 30 s (4 mg/mL)|G5 % seulement|Pour obtenir 0,2 à 2 mg/mL, avec filtre de 5 µm|2|30 à 60 min, 2 h si gêne|0|Dilué : 7 j au frigo|JAMAIS de NaCl. Rincer la ligne au G5 %
ampho|Amphotéricine B classique (Fungizone)|50 mg : 10 mL d'eau PPI|G5 % seulement|500 mL|0.1|2 à 6 h, après une dose test de 1 mg en 20 à 30 min|0|Reconstitué : 24 h au frigo|JAMAIS de NaCl. 0,1 mg/mL sur veine périphérique, 0,5 sur voie centrale. Doses différentes d'AmBisome : ne pas confondre
ampsulb|Ampicilline-sulbactam|1 g/500 mg : 3,2 mL|NaCl 0,9 % ou eau PPI|50 mL|0|15 à 30 min. Direct : 3 min|0|Tout de suite|Solvant à la lidocaïne : IM seulement
artes|Artésunate|60 mg : 1 mL de bicarbonate fourni, puis 5 mL de G5 % ou NaCl 0,9 %|G5 % ou NaCl 0,9 %|6 mL à 10 mg/mL|0|IV directe à 3 mL/min, pas de perfusion|0|Tout de suite, 6 h au plus|Seul. NFS à J7, J14, J21, J28 (hémolyse)
aztreo|Aztréonam|1 g : 3 mL d'eau PPI|NaCl 0,9 % ou G5 %|50 à 100 mL par gramme|100|20 à 60 min. Direct : 3 à 5 min|0|48 h à moins de 25 °C, 7 j au frigo|Seul dans la ligne
penig|Pénicilline G sodique|1 MUI : 2 mL. 5 MUI : 5 mL d'eau PPI|NaCl 0,9 % de préférence, ou G5 %|10 mL pour 1 MUI, 50 mL pour 5 MUI|0|1 à 2 h|0|12 h à moins de 25 °C, 24 h au frigo|Tenir compte du sodium. Benzathine : IM profonde, JAMAIS en IV
echino|Caspofungine|10,5 mL d'eau PPI|NaCl 0,9 % ou Ringer lactate|250 mL, 100 mL possible pour 35 ou 50 mg|0|1 h|0|24 h à 25 °C, 48 h au frigo|JAMAIS de glucose
echino|Micafungine|5 mL de NaCl 0,9 % ou G5 %, sans agiter|NaCl 0,9 % ou G5 %|100 mL|0|1 h|0|96 h à moins de 25 °C, à l'abri de la lumière|Plus vite : réaction à l'histamine
cefaz|Céfazoline|5 à 10 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|50 à 100 mL|100|30 à 60 min. Direct : 3 à 5 min|0|Dilué : tout de suite|
cefep|Céfépime|500 mg : 5 mL. 1 g et 2 g : 10 mL|NaCl 0,9 % ou G5 %|Pour obtenir 100 mg/mL au plus|100|30 min. Direct : 3 à 5 min|0|4 h à 25 °C, 24 h au frigo|Pas avec métronidazole, vancomycine, gentamicine. Ambre normal
cefido|Céfidérocol|1 g : 10 mL pris dans la poche|NaCl 0,9 % ou G5 %|100 mL|0|3 h|0|6 h à 25 °C, 24 h au frigo|Rincer la ligne avant et après
c3g|Céfotaxime|1 g : 4 mL. 2 g : 10 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|40 à 50 mL en 20 min, 100 mL en 50 à 60 min|20|20 à 60 min. Direct : 3 à 5 min|0|24 h à 25 °C au plus|Pas avec un aminoside ni du bicarbonate
c3g|Ceftriaxone|Solvant fourni (eau PPI pour l'IV)|NaCl 0,9 % ou G10 %|Pour obtenir 50 mg/mL au plus|50|30 min. Direct : 5 min|0|12 h à moins de 25 °C|JAMAIS avec du calcium (Ringer). Solvant à la lidocaïne : IM seulement
cefox|Céfoxitine|10 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|Pour obtenir 100 mg/mL au plus|100|30 à 60 min. Direct : 3 à 5 min|0|Tout de suite|
cefox|Céfuroxime|750 mg : 6 mL. 1,5 g : 15 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|50 à 100 mL|0|30 à 60 min. Direct : 5 min|0|5 h (750 mg) ou 24 h (1,5 g) à 25 °C|Pas avec un aminoside
ceftaro|Ceftaroline|600 mg : 20 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|50 à 250 mL|12|5 à 60 min, 2 h si forte dose|0|6 h à 25 °C, 12 h au frigo|Tout préparer en 30 min
cefta|Ceftazidime|1 g et 2 g : 10 mL|NaCl 0,9 % ou G5 %|50 mL|80|15 à 30 min. Direct : 5 min|0|8 h à moins de 25 °C, 24 h au frigo|Pas avec vancomycine, aminoside ni bicarbonate
cazavi|Ceftazidime-avibactam|2 g/0,5 g : 10 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|50 à 250 mL pour 2 g|0|2 h|0|Tout de suite, préparer en 30 min|
ceftolo|Ceftolozane-tazobactam|1 g/500 mg : 10 mL (11,4 mL au total)|NaCl 0,9 % ou G5 %|100 mL|0|1 h|0|24 h à moins de 25 °C|Pas avec vancomycine, caspofungine, amphotéricine B
cipro|Ciprofloxacine|Prête à l'emploi (2 mg/mL)|Aucun|100 mL pour 200 mg, 200 mL pour 400 mg|0|200 mg en 30 min, 400 mg en 60 min|0|24 h à moins de 25 °C, sans lumière|Pas avec pénicilline, héparine, solution alcaline
azithro|Clarithromycine|500 mg : 10 mL d'eau PPI|NaCl 0,9 % ou G5 %|250 mL|0|1 h, jamais en direct|0|6 h à moins de 25 °C, 24 h au frigo|Veinite, QT
azithro|Érythromycine|500 mg : 10 mL. 1 g : 20 mL d'eau PPI|NaCl 0,9 % ou G5 %|100 mL pour 500 mg, 250 mL pour 1 g|0|1 h au moins, jamais en direct|0|12 h à moins de 25 °C|QT
azithro|Spiramycine|1,5 MUI : 4 mL d'eau PPI|G5 % seulement|100 mL au moins|0|1 h|0|12 h à moins de 25 °C|QT
clinda|Clindamycine|Solution prête à diluer|NaCl 0,9 % ou G5 %|600 mg : 50 mL. 900 mg : 50 à 100 mL|18|600 mg en 20 min, 900 mg en 30 min|30|Tout de suite|Jamais en direct. Pas avec ceftriaxone ni ciprofloxacine
cloxa|Cloxacilline|1 g : 16 mL. 2 g : 32 mL|NaCl 0,9 % ou G5 %|100 à 200 mL|50|1 h|0|Tout de suite|Pas avec sang, lipides, acides aminés
cloxa|Oxacilline|1 g : 5 mL d'eau PPI fournie|NaCl 0,9 % ou G5 %|Pour obtenir 50 mg/mL au plus|50|30 à 60 min|0|6 h à moins de 25 °C|
colis|Colistine|1 ou 3 MUI : 3 à 10 mL, sans secouer|NaCl 0,9 %|50 mL|0|30 à 60 min|0|Dilué : tout de suite|Mousse
dalba|Dalbavancine|500 mg : 25 mL d'eau PPI|G5 % seulement|100 à 500 mL, pour 1 à 5 mg/mL|5|30 min|0|48 h à moins de 25 °C|JAMAIS de NaCl
dapto|Daptomycine|350 mg : 7 mL. 500 mg : 10 mL de NaCl 0,9 %|NaCl 0,9 % seulement|50 mL|50|30 min, ou direct en 2 min|0|12 h à moins de 25 °C, 24 h au frigo|JAMAIS de glucose. Ne pas secouer
doxy|Doxycycline|Ampoule prête à diluer|NaCl 0,9 % ou G5 %|250 à 500 mL|0|1 h au moins, jamais en direct|0|Tout de suite|
erta|Ertapénème|1 g : 10 mL|NaCl 0,9 % seulement|50 mL|20|30 min|0|6 h à moins de 25 °C, 24 h au frigo|JAMAIS de glucose
emb|Éthambutol|Ampoule prête à diluer|G5 % seulement|250 à 500 mL|0|2 h au moins|0|Tout de suite|
fluco|Fluconazole|Prêt à l'emploi (2 mg/mL)|Aucun|100 mL pour 200 mg|0|10 mL/min au plus|20|24 h au frigo|
fosfo|Fosfomycine|20 mL de G5 %|G5 % ou G10 %|50 mL pour 2 g, 100 mL pour 4 g|40|15 à 60 min|0|24 h à moins de 25 °C, sans lumière|JAMAIS de NaCl. Beaucoup de sodium, kaliémie à suivre
fusid|Acide fusidique|500 mg : 10 mL du solvant fourni|NaCl 0,9 % ou G5 %|250 à 500 mL|0|2 h au moins, grosse veine|0|Tout de suite|Pas avec une statine
gancic|Ganciclovir|500 mg : 10 mL d'eau PPI|NaCl 0,9 %, G5 % ou Ringer lactate|100 mL|10|1 h|0|Reconstitué : 12 h, jamais au frigo|Toxique : gants et lunettes. Jamais en IM ou SC
genta|Gentamicine|Prête à diluer|NaCl 0,9 % ou G5 %|50 à 200 mL|10|30 min, jamais en direct|0|Tout de suite|Jamais dans la même poche qu'une bêta-lactamine ou l'héparine
genta|Tobramycine|Prête à diluer|NaCl 0,9 % ou G5 %|100 mL|0|30 min|0|Tout de suite|Même règle que la gentamicine
imi|Imipénème|10 mL pris dans la poche, deux fois|NaCl 0,9 % de préférence, ou G5 %|100 mL pour 500 mg|8|500 mg : 20 à 30 min. 1 g : 40 à 60 min|0|2 h au plus, perfusion comprise|Nausée : ralentir. Pas avec Ringer lactate
imirel|Imipénème-relébactam|20 mL pris dans la poche|NaCl 0,9 % de préférence, ou G5 %|100 mL|0|30 min|0|2 h au plus, perfusion comprise|Pas avec propofol
inh|Isoniazide|Prêt à diluer|NaCl 0,9 % ou G5 %|125 mL pour 300 mg au plus|2.4|1 h environ pour 500 mg|0|Tout de suite|
levo|Lévofloxacine|Prête à l'emploi (5 mg/mL)|Aucun|100 mL pour 500 mg|0|500 mg : plus de 60 min. 250 mg : plus de 30 min|0|Tout de suite|Pas avec héparine
linez|Linézolide|Prêt à l'emploi (2 mg/mL)|Aucun|300 mL pour 600 mg|0|30 à 120 min|0|24 h après ouverture|Seul. Pas avec ceftriaxone, amphotéricine B, cotrimoxazole
mero|Méropénème|Perfusion : dissoudre dans le solvant. Direct : 10 mL d'eau PPI pour 500 mg|NaCl 0,9 % de préférence, ou G5 %|50 mL pour 1 g|20|30 min pour 1 g|0|3 h à moins de 25 °C, 12 h au frigo|
merovab|Méropénème-vaborbactam|1 g/1 g : 20 mL de NaCl|NaCl 0,9 % seulement|250 mL|8|3 h|0|4 h à 25 °C, 22 h au frigo|
metro|Métronidazole|Prêt à l'emploi (5 mg/mL)|Aucun|100 mL pour 500 mg|0|30 à 60 min pour 500 mg|0|24 h au frigo|
moxi|Moxifloxacine|Prête à l'emploi|Aucun|250 mL pour 400 mg|0|1 h|0|Tout de suite|QT
piptazo|Pipéracilline-tazobactam|2 g : 10 mL. 4 g : 20 mL|NaCl 0,9 % ou G5 %|50 à 150 mL|0|30 min|0|Reconstitué : 12 h au frigo|Pas avec un aminoside, du sang ou du bicarbonate
rifam|Rifampicine|600 mg : 10 mL du solvant fourni|G5 %|250 mL|0|1 h 30, jamais en direct|0|Tout de suite|Seule. Colore les urines et les larmes
sxt|Cotrimoxazole|Ampoule 400 mg/80 mg prête à diluer|G5 % ou NaCl 0,9 %|125 mL par ampoule de 5 mL|0|1 h, 1 h 30 au plus|0|6 h au plus|Jeter si trouble ou cristaux
teico|Téicoplanine|200 ou 400 mg : 3 mL, sans mousse|NaCl 0,9 % ou G5 %|50 à 100 mL|40|30 min. Direct : 3 à 5 min|0|24 h à moins de 25 °C|
temo|Témocilline|1 g : 10 mL. 2 g : 20 mL|NaCl 0,9 % ou G5 %|50 à 150 mL|80|30 à 40 min. Direct : 3 à 4 min|0|24 h à moins de 25 °C|Pas avec un aminoside
tige|Tigécycline|50 mg : 5,3 mL, prélever 5 mL|NaCl 0,9 % ou G5 %|100 mL|0|30 à 60 min|0|Tout de suite|Pas avec amphotéricine B ni oméprazole
vanco|Vancomycine|500 mg : 10 mL. 1 g : 20 mL d'eau PPI|NaCl 0,9 % ou G5 %|100 à 250 mL selon la dose|5|1 h au moins|10|24 h à moins de 25 °C, 96 h au frigo|5 mg/mL sur veine périphérique, 80 mg/mL sur voie centrale. Jamais en direct ni en IM. Pas avec une bêta-lactamine
vorico|Voriconazole|200 mg : 19 mL (10 mg/mL)|NaCl 0,9 % ou G5 %|50 à 250 mL pour 200 mg|5|1 à 3 h, 3 mg/kg/h au plus|0|24 h au frigo|Seul, même par rapport au sang et à la nutrition
arv|Zidovudine|Prête à diluer|G5 %|50 à 100 mL, pour 2 à 4 mg/mL|4|1 h|0|48 h à 25 °C au plus|Jamais en IM. Accouchement : débit continu, voir VIH
`);
// Perfusions prolongées ou continues, après une dose de charge
const PC=lines(`
amox|Amoxicilline|NaCl 0,9 % seulement|20|8 g/j : 4 g dans 200 à 250 mL sur 12 h, 2 fois par jour;12 g/j : 6 g dans 300 à 500 mL sur 12 h, 2 fois par jour;16 g/j : 8 g dans 400 à 500 mL sur 12 h, 2 fois par jour
aztreo|Aztréonam|NaCl 0,9 % ou G5 %|125|6 g/j : 6 g dans 48 mL sur 24 h;Prolongée : 2 g dans 48 mL sur 3 à 4 h, 3 ou 4 fois par jour
cefaz|Céfazoline|NaCl 0,9 % ou G5 %|125|6 g/j : 6 g dans 48 mL sur 24 h;8 g/j : 4 g dans 48 mL sur 12 h, 2 fois par jour
cefep|Céfépime|NaCl 0,9 % ou G5 %|125|4 g/j : 4 g dans 48 mL sur 24 h;6 g/j : 6 g dans 48 mL sur 24 h;Prolongée : 2 g dans 48 mL sur 3 à 4 h, 3 fois par jour
cefido|Céfidérocol|NaCl 0,9 % ou G5 %|62.5|6 g/j : 3 g dans 48 mL sur 12 h, 2 fois par jour;Prolongée : 2 g dans 48 mL sur 3 à 4 h, 3 fois par jour
c3g|Céfotaxime|NaCl 0,9 %|50|12 g/j : 12 g dans 250 mL sur 24 h;16 g/j : 16 g dans 500 mL sur 24 h
cefox|Céfoxitine|G5 %|125|8 g/j : 4 g dans 36 mL sur 12 h, 2 fois par jour
cefta|Ceftazidime|NaCl 0,9 %|125|4 g/j : 2 g dans 48 mL sur 12 h, 2 fois par jour;6 g/j : 3 g dans 48 mL sur 12 h, 2 fois par jour;Prolongée : 2 g dans 48 mL sur 3 à 4 h, 3 fois par jour
cazavi|Ceftazidime-avibactam|NaCl 0,9 % ou G5 %|125|6 g/j : 2 g dans 48 mL sur 8 h, 3 fois par jour
ceftolo|Ceftolozane-tazobactam|NaCl 0,9 % ou G5 %|62.5|6 g/j : 3 g dans 48 mL sur 12 h, 2 fois par jour
cloxa|Cloxacilline|NaCl 0,9 % ou G5 %|125|8 g/j : 4 g dans 48 mL sur 12 h, 2 fois par jour;12 g/j : 6 g dans 48 mL sur 12 h, 2 fois par jour
cloxa|Oxacilline|NaCl 0,9 %|100|8 g/j : 4 g dans 48 mL sur 12 h, 2 fois par jour;12 g/j : 12 g dans 250 mL sur 24 h
fosfo|Fosfomycine|G5 %|40|Prolongée : 4 g dans 500 mL sur 3 à 4 h, 3 ou 4 fois par jour
mero|Méropénème|NaCl 0,9 %|41.7|6 g/j : 2 g dans 48 mL sur 8 h, 3 fois par jour
merovab|Méropénème-vaborbactam|NaCl 0,9 %|8|Prolongée : 2 g dans 250 mL sur 3 à 4 h, 3 fois par jour
piptazo|Pipéracilline-tazobactam|NaCl 0,9 % ou G5 %|200|12 g/j : 6 g dans 48 mL sur 12 h, 2 fois par jour;16 g/j : 8 g dans 48 mL sur 12 h, 2 fois par jour;Prolongée : 4 g dans 48 mL sur 3 à 4 h, 3 ou 4 fois par jour
temo|Témocilline|NaCl 0,9 % ou G5 %|125|6 g/j : 6 g dans 48 mL sur 24 h
`);
