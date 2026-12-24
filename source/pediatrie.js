// DOSES DE L'ENFANT (1 mois et plus) : médicament | nom | usage | voie | mg/kg/j bas | haut | prises | plafond mg/j (0 = non donné) | âge min (mois) | âge max (mois, 0 = sans) | durée ou note | source | maladies
const PEDS={W:'MSF, guide clinique',G:'GPIP, guide pédiatrique 2024',S:'SURFAST, hôpitaux d\'Île-de-France 2026',K:'NON VÉRIFIÉE dans mes sources : confirmer au RCP'};
const PED=lines(`
amox|Amoxicilline|Otite, sinusite|orale|80|100|2|3000|1|0|Otite : 10 j avant 2 ans, 5 j après. Sinusite : 10 j|G|otite sinusite
amox|Amoxicilline|Pneumonie|orale|80|100|2|3000|1|0|5 j|G|pac
amox|Amoxicilline|Angine à streptocoque A, scarlatine|orale|50|50|2|2000|1|0|6 j|G|angine scarlatine
amox|Amoxicilline|Abcès dentaire, érythème migrant de Lyme|orale|50|50|2-3|3000|1|0|Lyme : 14 j|G|abcesdent lyme
amox|Amoxicilline|Relais oral os et articulation, germe sensible|orale|80|100|3|0|3|0|Selon l'évolution|G|arthrite osteoaig spondylo
amox|Amoxicilline|Méningite à Listeria ou streptocoque B|IV|200|200|4|0|1|0|Avec gentamicine. Listeria 14 à 21 j|G|meningite listeriose
amox|Amoxicilline|Mastoïdite|IV|150|200|3-4|8000|1|0|Avis ORL|G|mastoidite
amox|Amoxicilline|Infection urinaire à entérocoque|IV|100|100|3|3000|1|0|Avec gentamicine|G|iu_enfant pyelo
amoxclav|Amoxicilline-acide clavulanique (dose en amoxicilline)|Peau, morsure, adénite, échec d'otite|orale|80|80|2-3|3000|1|0|Peau 7 j, épidermolyse 10 j, morsure 3 à 7 j, adénite 10 j|G|morsured impetigo abcespeau erysipele epidermolyse otite griffechat ecthyma cellcerv
amoxclav|Amoxicilline-acide clavulanique (dose en amoxicilline)|Cystite|orale|80|80|2|3000|1|0|5 j|G|cystite
amoxclav|Amoxicilline-acide clavulanique (dose en amoxicilline)|Pneumonie d'inhalation|IV|100|100|3|0|1|0|7 j|G|inhal
amoxclav|Amoxicilline-acide clavulanique (dose en amoxicilline)|Infection grave : fasciite, pleuropneumonie, abdomen|IV|150|150|3|6000|1|0|Plafond de 4 g/j pour la sphère ORL|S|necrosante pleuretb empyeme peritonite choctox orbite retroph periamyg appendicite
cefaz|Céfazoline|Os et articulation|IV|150|150|4|0|3|0|IV 3 j, puis relais oral si bonne évolution|G|arthrite osteoaig spondylo aureus
cefaz|Céfazoline|Poumon à staphylocoque sensible|IV|100|100|3|6000|1|0||G|pac empyeme
cefaz|Céfalexine|Peau|orale|50|50|2|2000|1|0|7 j|G|impetigo abcespeau erysipele epidermolyse ecthyma
cefaz|Céfalexine|Relais oral os et articulation|orale|150|150|3|0|3|0|Surtout avant 6 ans|G|arthrite osteoaig spondylo
c3g|Ceftriaxone|Pyélonéphrite, diarrhée invasive|IV ou IM|50|50|1|2000|1|0|Relais dès que possible|G|iu_enfant pyelo gastroent dysenterie typhoide angiocholite
c3g|Ceftriaxone|Méningite|IV|75|75|1-2|4000|1|0|Le guide préfère le céfotaxime si pneumocoque possible|G|meningite purpuraf
c3g|Céfotaxime|Pyélonéphrite de l'enfant hospitalisé|IV|150|150|3|6000|1|0|2 à 4 j, puis relais, 10 j au total|G|iu_enfant pyelo
c3g|Céfotaxime|Infection ORL grave, épiglottite|IV|200|200|3-4|12000|1|0|Épiglottite 5 à 7 j|G|epiglottite orbite retroph cellcerv
c3g|Céfotaxime|Méningite à méningocoque, Haemophilus, abcès cérébral|IV|200|200|4|12000|1|0|Méningocoque 5 à 7 j, Haemophilus 7 j|G|meningite abcescer purpuraf
c3g|Céfotaxime|Méningite à pneumocoque, os et drépanocytose|IV|300|300|4|12000|1|0|Pneumocoque 10 à 14 j. Au-delà de 40 kg : schéma adulte|G|meningite arthrite osteoaig
cefix|Céfixime|Relais de pyélonéphrite, cystite|orale|8|8|2|400|3|0|10 j au total, cystite 5 j|G|iu_enfant pyelo cystite
cefix|Cefpodoxime|Otite, angine, sinusite si allergie à la pénicilline|orale|8|8|2|400|1|0|Angine 5 j. Pas si allergie immédiate grave|G|otite sinusite angine scarlatine
azithro|Azithromycine|Angine et scarlatine si allergie, atypique, diarrhée invasive|orale|20|20|1|500|1|0|3 j|G|angine scarlatine pneumatyp dysenterie gastroent coqueluche
azithro|Azithromycine|Lyme si allergie|orale|20|20|1|500|1|0|10 j|G|lyme
azithro|Clarithromycine|Pneumonie atypique, peau si allergie|orale|15|15|2|1000|1|0|Poumon 5 j, peau 7 j|G|pneumatyp impetigo coqueluche
clinda|Clindamycine|Peau, plus de 6 ans|orale|30|30|3|1800|72|0|7 j|G|abcespeau impetigo erysipele
clinda|Clindamycine|Effet antitoxine, os|IV|40|40|3-4|2400|1|0|Toujours en association dans les formes toxiniques|S|necrosante choctox arthrite osteoaig epidermolyse empyeme
sxt|Cotrimoxazole (dose en sulfaméthoxazole)|Urines, peau|orale|30|30|2|1600|1|0|Cystite 5 j, peau 7 j|G|iu_enfant cystite pyelo abcespeau impetigo
sxt|Cotrimoxazole (dose en sulfaméthoxazole)|Os et articulation|orale ou IV|60|60|2|0|6|0|Avis spécialisé|G|arthrite osteoaig spondylo
doxy|Doxycycline|Lyme, morsure si allergie|orale|4|4|2|200|96|0|Lyme 14 à 21 j|G|lyme morsured
genta|Gentamicine|Pyélonéphrite à entérocoque, avec amoxicilline|IV en 30 min|5|5|1|320|1|0|Quelques jours|G|iu_enfant pyelo
genta|Gentamicine|Infection grave|IV en 30 min|7|8|1|0|1|0|1 à 3 j. Méningite à Listeria : 8 mg/kg/j|S|sepsis meningite listeriose
amik|Amikacine|Pyélonéphrite|IV en 30 min|20|30|1|1000|1|0||G|iu_enfant pyelo
amik|Amikacine|Infection grave|IV en 30 min|25|30|1|0|1|0|1 à 3 j|S|sepsis neutrofeb
vanco|Vancomycine|Infection à SARM, choc, méningite à pneumocoque|IV, 1 h au moins|60|60|4|0|1|0|Dose de charge : 15 mg/kg. Dosage sanguin indispensable|G|meningite arthrite osteoaig necrosante empyeme aureus
vanco|Vancomycine|Colite à C. difficile|orale|40|40|4|2000|1|0|10 j. Plafond non vérifié|G|cdiff_d
linez|Linézolide|SARM, moins de 12 ans|orale ou IV|30|30|3|1800|1|144|28 j au plus, NFS chaque semaine|G|empyeme arthrite osteoaig
linez|Linézolide|SARM, 12 ans et plus|orale ou IV|20|20|2|1200|144|0|28 j au plus, NFS chaque semaine|G|empyeme arthrite osteoaig
dapto|Daptomycine|1 à 6 ans|IV|12|12|1|0|12|84|Jamais pour le poumon. CPK|S|aureus
dapto|Daptomycine|7 à 17 ans|IV|10|10|1|0|84|216|Jamais pour le poumon. CPK|S|aureus
cloxa|Cloxacilline|Staphylocoque sensible|IV|200|200|4-6|12000|1|0||S|epidermolyse aureus arthrite osteoaig empyeme
piptazo|Pipéracilline-tazobactam (dose en pipéracilline)|Infection grave, soins|IV|300|400|4|16000|1|0||S|neutrofeb peritonite necrosante peritpost
imi|Imipénème|Germe résistant|IV|60|100|4|4000|1|0|Risque de convulsions|S|
mero|Méropénème|Germe résistant, méningite|IV|90|120|3|6000|1|0|Méningite : 120 mg/kg/j|S|meningite neutrofeb
metro|Métronidazole|Anaérobies, C. difficile|orale ou IV|30|30|3|1500|1|0|C. difficile 10 j|S|cdiff_d peritonite appendicite abcescer angiocholite
metro|Métronidazole|Giardiase|orale|30|40|3|1500|1|0|5 j|G|giardiase
metro|Métronidazole|Amibiase|orale|30|40|3|1500|1|0|7 à 10 j, puis amœbicide de contact|G|amibefoie dysenterie
cipro|Ciprofloxacine|Germe résistant, sur avis|orale|20|30|2|1500|1|0|Avis spécialisé|G|iu_enfant dysenterie typhoide
cipro|Ciprofloxacine|Germe résistant, sur avis|IV en 60 min|30|30|2-3|1200|1|0|Avis spécialisé|S|
levo|Lévofloxacine|6 mois à 5 ans, sur avis|orale ou IV|20|20|2|0|6|60|Avis spécialisé|S|
levo|Lévofloxacine|Plus de 5 ans, sur avis|orale ou IV|10|10|1|0|60|0|Avis spécialisé|S|
aciclo|Aciclovir|Encéphalite herpétique, 3 mois à 12 ans|IV en 1 h|30|45|3|0|3|144|14 à 21 j. Hydrater|K|encephherp
inh|Isoniazide|Tuberculose|orale|10|10|1|300|3|0|Fourchette OMS de 7 à 15 mg/kg/j. Vitamine B6. Méninges ou os : 12 mois au total|K|tuberculose miliaire_d pleuretb peritb tburo mening_tb pericard pott tbgang tbosseuse itl
rifam|Rifampicine|Tuberculose|orale|15|15|1|600|3|0|Fourchette OMS de 10 à 20 mg/kg/j|K|tuberculose miliaire_d pleuretb peritb tburo mening_tb pericard pott tbgang tbosseuse
pza|Pyrazinamide|Tuberculose|orale|35|35|1|0|3|0|Fourchette OMS de 30 à 40 mg/kg/j. 2 mois|K|tuberculose miliaire_d pleuretb peritb tburo mening_tb pericard pott tbgang tbosseuse
emb|Éthambutol|Tuberculose|orale|20|20|1|0|3|0|Fourchette OMS de 15 à 25 mg/kg/j. Vision|K|tuberculose miliaire_d pleuretb peritb tburo mening_tb pericard pott tbgang tbosseuse
sxt|Cotrimoxazole (dose en sulfaméthoxazole)|Brucellose avant 8 ans, avec rifampicine ou gentamicine|orale|40|40|2|1600|2|96|6 semaines|W|brucellose sacroil
doxy|Doxycycline|Brucellose à partir de 8 ans, avec rifampicine ou gentamicine|orale|4|4|2|200|96|0|6 semaines|W|brucellose sacroil
rifam|Rifampicine|Brucellose, toujours en association|orale|15|20|1|600|2|0|6 semaines|W|brucellose sacroil
genta|Gentamicine|Brucellose, toujours en association|IM|5|5|1|0|2|0|2 semaines|W|brucellose sacroil
`);
// Suspensions buvables de la nomenclature algérienne : mg par mL
const SIR={'Amoxicilline':[['125 mg/5 mL',25],['250 mg/5 mL',50],['500 mg/5 mL',100]],'Amoxicilline-acide clavulanique (dose en amoxicilline)':[['100 mg/12,5 mg par mL',100],['400 mg/57 mg par 5 mL',80],['600 mg/42,9 mg par 5 mL',120]],'Céfalexine':[['125 mg/5 mL',25],['250 mg/5 mL',50]],'Céfixime':[['40 mg/5 mL',8],['100 mg/5 mL',20]],'Cefpodoxime':[['40 mg/5 mL',8]],'Azithromycine':[['200 mg/5 mL',40]],'Clarithromycine':[['125 mg/5 mL',25],['250 mg/5 mL',50]],'Cotrimoxazole (dose en sulfaméthoxazole)':[['200 mg/40 mg par 5 mL',40]],'Métronidazole':[['125 mg/5 mL',25]]};
