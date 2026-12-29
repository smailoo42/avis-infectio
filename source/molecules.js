// DOSES ADULTES PAR MOLÉCULE disponible en Algérie, fonction rénale normale
// nom (identique à MQ) | famille | dose usuelle | forte dose ou cas particulier | en pratique, avec les formes algériennes | attention | source (PSN)
MQ.push(...`
Lymécycline|doxy|Tetralysal = gélule 150 mg ~ Tetramax = gélule 150 mg
Céfradine|cefaz|Zeefra = gélule 500 mg
Ceftizoxime|c3g|Cetizal = injectable 1 g ~ Tizo 1000 = injectable 1 g
Nitroxoline||Nabyol Forte = comprimé 100 mg ~ Naxibiol = comprimé 100 mg ~ Naxolin = comprimé 50 mg, 100 mg ~ Neobiol = comprimé 100 mg ~ Nitroxal = comprimé 100 mg ~ Nolib = comprimé 100 mg
Ribavirine||Rebetol = gélule 200 mg ~ Ribavirine Beker = gélule 200 mg
Daclatasvir|sofo|Dacla = comprimé 60 mg
Létermovir||Prevymis = comprimé 240 mg, 480 mg ; injectable 240 mg
Pyrantel||Combantrin = comprimé 125 mg ; buvable 125 mg/2,5mL ~ Helmintox = comprimé 125 mg, 250 mg ; buvable 125 mg/2,5mL
`.trim().split('\n').map(l=>{const[n,i,b]=l.split('|');return{n,i,b:b.split(' ~ ').map(x=>x.split(' = '))}}));
{const by=Object.fromEntries(A.map(r=>[r[0],r]));MQ.slice(-8).forEach(m=>{const r=by[m.i];if(r)r[3]=(r[3]||'')+' '+m.n+' '+m.b.map(x=>x[0]).join(' ')})}
// Présents dans la liste de juin 2026, introuvables comme produits enregistrés dans la copie consultée en décembre 2026
const MQDOUTE=['Amikacine','Valaciclovir','Névirapine'];
Object.assign(PSN,{T:'RCP français (ANSM) ou avis HAS',D:'notice américaine (FDA)',G:'RCP européen (EMA ou agence nationale)'});
const MOF={pen:'Pénicillines',cep:'Céphalosporines',car:'Carbapénèmes',gp:'Anti-Gram positif',ag:'Aminosides et colistine',fq:'Fluoroquinolones',mac:'Macrolides et apparentés',imi:'Imidazolés',div:'Cyclines, cotrimoxazole, urinaires',fon:'Antifongiques',vir:'Antiviraux',arv:'VIH',par:'Antiparasitaires'};
const MOL=Object.fromEntries(lines(`
Pénicilline G|pen|IV : 3 MUI toutes les 6 h|IV : 4 MUI toutes les 4 à 6 h|Flacons de 1 MUI : 3 flacons par injection, 4 si forte dose.||S
Benzathine benzylpénicilline|pen|Syphilis précoce, IM : 2,4 MUI en dose unique|Syphilis tardive : 2,4 MUI par semaine, 3 semaines. Prévention du rhumatisme articulaire : 1,2 MUI toutes les 3 à 4 semaines|2,4 MUI = 2 flacons de 1,2 MUI, ou 4 flacons de 0,6 MUI.|IM profonde seulement, jamais IV.|T
Pénicilline V|pen|Orale : 1 MUI toutes les 6 à 8 h||1 comprimé de 1 MUI, 3 à 4 fois par jour.||S
Amoxicilline|pen|Orale : 1 g toutes les 8 h. IV : 50 à 100 mg/kg/j en 3 à 4 perfusions|IV : 100 à 200 mg/kg/j en 6 perfusions, ou en continu après 2 g|1 comprimé de 1 g, 3 fois par jour. Angine à streptocoque A et Helicobacter : 1 g, 2 fois par jour.|Méningite, endocardite : doses propres, voir la fiche.|S
Ampicilline|pen|IV : 1 à 2 g toutes les 6 à 8 h|Méningite : 2 g toutes les 4 h|Flacons de 1 g : 1 à 2 flacons par injection.|Relais oral par l'amoxicilline, pas par les gélules d'ampicilline.|W
Amoxicilline-acide clavulanique|pen|Orale : 1 g d'amoxicilline toutes les 8 h. IV : 1 g toutes les 6 à 8 h|IV : 2 g/200 mg toutes les 8 h|1 sachet de 1 g/125 mg, 3 fois par jour. Ou 2 comprimés de 500 mg/62,5 mg, 3 fois par jour.|Maximum 1,2 g d'acide clavulanique par jour. Les flacons algériens sont à 1 g/200 mg ou 500 mg/100 mg : pour la forte dose IV, voir le pharmacien, car doubler les flacons double aussi l'acide clavulanique.|S
Oxacilline|pen|IV : 100 à 200 mg/kg/j en 6 perfusions, ou en continu après 2 g||Flacons de 1 g. Pour 70 kg : 7 à 14 g par jour.|La dose des gélules à 500 mg n'est pas vérifiée ici.|S
Céfazoline|cep|IV : 80 à 100 mg/kg/j en 3 perfusions, ou en continu après 2 g||Pour 70 kg : 2 flacons de 1 g, 3 fois par jour.||S
Céfalexine|cep|Orale : 50 mg/kg/j en 3 prises||Pour 60 kg : 1 comprimé de 1 g, 3 fois par jour.||S
Céfadroxil|cep|Orale : 50 mg/kg/j en 3 prises||Pour 60 kg : 1 comprimé de 1 g, 3 fois par jour.||S
Céfradine|cep|Orale : 2 g par jour, en au moins 2 prises||2 gélules de 500 mg, matin et soir.||T
Céfuroxime|cep|Orale : 250 mg toutes les 12 h|Orale : 500 mg toutes les 12 h (toujours pour Haemophilus et Moraxella)|1 comprimé de 250 mg ou de 500 mg, matin et soir.|La nomenclature n'a que la forme orale.|S
Céfaclor|cep|Orale : 250 mg toutes les 8 h||Gélule de 500 mg : supérieure à la dose usuelle par prise. Le sirop à 250 mg/5 mL donne 5 mL, 3 fois par jour.|Infection plus sévère : la notice prévoit une dose plus forte. Forme MR (libération prolongée) : suivre sa notice.|D
Ceftriaxone|cep|IV ou IM : 1 à 2 g toutes les 24 h|IV : 2 g toutes les 12 h|1 à 2 flacons de 1 g par jour. Gonocoque non compliqué : 1 g IM en dose unique.|Solvant à la lidocaïne : IM seulement. Jamais avec du calcium IV.|S
Céfotaxime|cep|IV : 1 g toutes les 8 h|IV : 2 g toutes les 8 h, ou 4 g/j en continu après 2 g|1 à 2 flacons de 1 g, 3 fois par jour.|Méningite : doses bien plus fortes, voir la fiche.|S
Ceftizoxime|cep|IV ou IM : 1 à 2 g toutes les 8 à 12 h||1 à 2 flacons de 1 g par injection.|Peu de recommandations récentes : préférer ceftriaxone ou céfotaxime.|D
Céfixime|cep|Orale : 200 mg toutes les 12 h||1 comprimé de 200 mg, matin et soir. Gonocoque non compliqué : 400 mg en dose unique.||S
Cefpodoxime|cep|Orale : 100 à 200 mg toutes les 12 h||Sirop à 40 mg/5 mL seulement : 12,5 à 25 mL, matin et soir, au repas.||S
Cefdinir|cep|Orale : 600 mg par jour, en 1 ou 2 prises||2 gélules de 300 mg par jour. Pneumonie : 1 gélule matin et soir.|Espacer du fer et des antiacides.|D
Ceftazidime|cep|IV : 1 g toutes les 8 h|IV : 2 g toutes les 8 h, ou 4 g/j en continu après 2 g|1 à 2 flacons de 1 g, 3 fois par jour. Pseudomonas : toujours la forte dose.||S
Céfopérazone|cep|IV : 2 à 4 g par jour, en 2 fois|IV : jusqu'à 8 g par jour, en 2 fois|1 à 2 g, matin et soir.|Obstacle biliaire ou foie sévère : ne pas dépasser 2 g par jour sans dosage.|D
Ceftaroline|cep|IV : 600 mg toutes les 12 h, en 1 h|IV : 600 mg toutes les 8 h, en 2 h|1 flacon de 600 mg par perfusion.||S
Ceftazidime-avibactam|cep|IV : 2 g/0,5 g toutes les 8 h, en 2 h||1 flacon, 3 fois par jour.|Avec aztréonam si MBL.|S
Ceftolozane-tazobactam|cep|IV : 1 g/0,5 g toutes les 8 h, en 1 h|Pneumonie nosocomiale : 2 g/1 g toutes les 8 h|1 flacon par perfusion, 2 si pneumonie nosocomiale.||S
Imipénème-cilastatine|car|IV : 500 mg toutes les 6 h, ou 1 g toutes les 8 h|IV : 1 g toutes les 6 h|Flacons de 500 mg : 1 à 2 flacons par perfusion.|Maximum 4 g par jour. Pas de perfusion prolongée : produit peu stable.|S
Méropénème|car|IV : 1 g toutes les 8 h, en 30 min|IV : 2 g toutes les 8 h, en 3 à 8 h|1 à 2 flacons de 1 g, 3 fois par jour.|À 2 g, la perfusion doit être prolongée.|S
Vancomycine|gp|IV : charge de 20 à 30 mg/kg en 1 à 2 h, puis 20 à 40 mg/kg/j||Flacons de 500 mg. Pour 70 kg : charge de 1,5 à 2 g, soit 3 à 4 flacons.|Doser : résiduel 15 à 20 mg/L, ou plateau 20 à 25 mg/L en continu. Clostridioides difficile : voie orale, voir la fiche.|S
Teicoplanine|gp|IV ou IM : charge de 12 mg/kg/12h pour 3 à 5 injections, puis 12 mg/kg par jour||Pour 70 kg : environ 800 mg, soit 2 flacons de 400 mg.|Charge en IV. Résiduel : 20 à 30 mg/L.|S
Daptomycine|gp|IV : 8 à 12 mg/kg en une fois par jour||Pour 70 kg : 560 à 840 mg par jour, flacons de 350 ou 500 mg.|Jamais pour une pneumonie. CPK chaque semaine.|S
Linézolide|gp|Orale : 600 mg toutes les 12 h||1 comprimé de 600 mg, matin et soir.|NFS chaque semaine. Interactions avec les antidépresseurs.|S
Gentamicine|ag|IV : 6 à 7 mg/kg en une perfusion par jour, en 30 min|Streptocoque ou entérocoque, en association : 3 mg/kg/j|Ampoules de 40, 80 et 160 mg. Pour 70 kg : 420 à 490 mg par jour.|Lire les mg/mL sur l'ampoule. Doser.|S
Tobramycine|ag|IV : 6 à 7 mg/kg en une perfusion par jour, en 30 min||Pour 70 kg : 420 à 490 mg par jour.|Doser.|S
Amikacine|ag|IV : 25 à 30 mg/kg en une perfusion par jour, en 30 min||Ampoules de 500 mg. Pour 70 kg : 1750 à 2100 mg, soit environ 4 ampoules.|Doser.|S
Colistine|ag|IV : charge de 9 MUI, puis 4,5 MUI toutes les 12 h, en 1 h||Flacons de 1 MUI : 9 flacons pour la charge, puis 4,5 par perfusion.|Compter les flacons à deux. Surveiller le rein chaque jour.|S
Ciprofloxacine|fq|Orale : 500 mg toutes les 12 h. IV : 400 mg toutes les 12 h|Orale : 750 mg toutes les 12 h. IV : 400 mg toutes les 8 h|1 comprimé de 500 mg, matin et soir. Pseudomonas et staphylocoque : toujours la forte dose.|Espacer du fer, du calcium et des antiacides.|S
Norfloxacine|fq|Orale : 400 mg toutes les 12 h||1 comprimé de 400 mg, matin et soir.|Infection urinaire seulement : taux sanguin trop faible ailleurs.|D
Lévofloxacine|fq|Orale ou IV : 500 mg toutes les 24 h|Orale ou IV : 500 mg toutes les 12 h (toujours pour pneumocoque, staphylocoque, Pseudomonas)|1 comprimé de 500 mg, 1 à 2 fois par jour.|Espacer du fer, du calcium et des antiacides.|S
Gémifloxacine|fq|Orale : 320 mg toutes les 24 h, 5 à 7 jours||1 comprimé par jour.|Allonge le QT, éruptions fréquentes.|D
Cotrimoxazole|div|Orale ou IV : 800/160 mg toutes les 12 h|1600/320 mg toutes les 12 h ; Stenotrophomonas : toutes les 8 h|1 comprimé fort à 800/160 mg, ou 2 comprimés à 400/80 mg, matin et soir. Ampoule à 400/80 mg : 2 par perfusion.|Pneumocystose et système nerveux : dose au poids, voir la fiche. Potassium et NFS.|S
Doxycycline|div|Orale : 200 mg par jour, en 1 à 2 prises||1 comprimé de 100 mg, matin et soir.|Avaler assis, avec un grand verre d'eau.|S
Minocycline|div|Orale : 100 mg toutes les 12 h (forme classique)|200 mg toutes les 12 h : Acinetobacter, Stenotrophomonas|Pas d'équivalent simple avec les comprimés algériens.|Tetracne (65, 80, 105 mg) est une forme à libération prolongée : ne pas la convertir vers ces doses sans pharmacien.|S
Lymécycline|div|Orale : 600 mg par jour, en 2 prises|Acné : 300 mg par jour, au moins 3 mois|2 gélules de 150 mg, matin et soir. Acné : 1 gélule, matin et soir.||T
Tigécycline|div|IV : 100 mg, puis 50 mg toutes les 12 h|Carbapénémase ou Acinetobacter : 200 mg, puis 100 mg toutes les 12 h|2 flacons de 50 mg, puis 1 flacon par perfusion.|Pas seule dans une bactériémie.|S
Fosfomycine orale|div|Orale : 3 g en dose unique|Cystite à risque de complication : 3 g à J1, J3 et J5|1 sachet de 3 g.|Cystite seulement.|S
Nitroxoline|div|Orale : 600 mg par jour, en 3 prises, avant les repas||2 comprimés de 100 mg, 3 fois par jour.|Cystite seulement. Absente du tableau de doses SPILF 2025 : pas un premier choix.|T
Acide fusidique|gp|Orale : 500 mg toutes les 8 à 12 h||2 comprimés de 250 mg, 2 à 3 fois par jour.|Jamais seul. Jamais avec une statine.|S
Azithromycine|mac|Orale : 500 mg toutes les 24 h|Chlamydia : 1 g en dose unique|1 comprimé de 500 mg par jour, ou 2 de 250 mg.|Allonge le QT.|S
Clarithromycine|mac|Orale : 500 mg toutes les 12 h||1 comprimé de 500 mg, matin et soir.|Beaucoup d'interactions : statines, colchicine, anticoagulants.|S
Érythromycine|mac|Orale : 1 g toutes les 8 h||Sirop à 200 mg/5 mL seulement : 25 mL, 3 fois par jour. Peu pratique chez l'adulte.|Allonge le QT. Beaucoup d'interactions.|S
Roxithromycine|mac|Orale : 150 mg toutes les 12 h||1 comprimé de 150 mg, matin et soir.||S
Spiramycine|mac|Orale : 9 MUI par jour, en 2 à 3 prises||1 comprimé de 3 MUI, 3 fois par jour.||S
Spiramycine-métronidazole|mac|Orale : 2 à 3 comprimés à 1,5 MUI/250 mg par jour, en 2 ou 3 prises|Cas sévère : 4 comprimés par jour|Forme à 0,75 MUI/125 mg : doubler le nombre de comprimés.|Infections dentaires. Pas d'alcool.|T
Clindamycine|mac|Orale : 600 mg toutes les 6 à 8 h, ou 900 mg toutes les 8 h||Gélules de 150 mg seulement : 4 gélules par prise pour 600 mg, 6 pour 900 mg.|Risque de Clostridioides difficile.|S
Pristinamycine|mac|Orale : 1 g toutes les 8 à 12 h||2 comprimés de 500 mg, 2 à 3 fois par jour, au repas.||S
Métronidazole|imi|Orale ou IV : 500 mg toutes les 8 h||1 comprimé de 500 mg, ou 2 de 250 mg, 3 fois par jour.|Pas d'alcool. Augmente l'effet des antivitamines K.|S
Tinidazole|imi|Anaérobies : 2 g à J1, puis 1 g par jour|Trichomonas, Giardia, vaginose : 2 g en dose unique. Amibiase : 2 g par jour, 3 jours (foie : 5 jours)|4 comprimés de 500 mg pour 2 g.|Pas d'alcool.|W
Ornidazole|imi|Orale : 1 à 1,5 g par jour|Trichomonas : 1,5 g en dose unique le soir, ou 500 mg matin et soir 5 jours|2 à 3 comprimés de 500 mg par jour.||T
Secnidazole|imi|Orale : 2 g en dose unique|Amibiase du foie : 1,5 g par jour, 5 jours|1 dose de 2 g, au début du repas.|La forme à 2 g ne convient pas à l'amibiase du foie.|T
Bismuth, métronidazole, tétracycline|imi|Orale : 3 gélules, 4 fois par jour, 10 jours||Après chaque repas et au coucher. Ajouter oméprazole 20 mg, matin et soir.|Helicobacter pylori seulement. Pas pendant la grossesse.|T
Fluconazole|fon|Infection invasive : 800 mg à J1, puis 400 mg toutes les 24 h|Bouche : 200 mg à J1, puis 100 mg par jour, 2 semaines. Vagin : 150 mg en dose unique|800 mg = 16 gélules de 50 mg, ou 4 poches de 200 mg/100 mL. 400 mg = 8 gélules de 50 mg.|Allonge le QT. Beaucoup d'interactions.|AD
Voriconazole|fon|IV : 6 mg/kg toutes les 12 h le premier jour, puis 4 mg/kg toutes les 12 h|Orale, 40 kg et plus : 400 mg toutes les 12 h le premier jour, puis 200 mg toutes les 12 h|1 comprimé de 200 mg, matin et soir, loin des repas.|Doser. Beaucoup d'interactions. Allonge le QT.|G
Isavuconazole|fon|IV ou orale : 200 mg toutes les 8 h, 6 doses, puis 200 mg toutes les 24 h||2 gélules de 100 mg par dose.|Raccourcit le QT.|G
Itraconazole|fon|Orale : 100 à 200 mg par jour|Histoplasmose modérée : 200 mg 3 fois par jour 3 jours, puis 200 mg 1 à 2 fois par jour|1 à 2 gélules de 100 mg, au repas.|Contre-indiqué si insuffisance cardiaque, sauf infection grave.|WT
Posaconazole|fon|Suspension, traitement : 200 mg 4 fois par jour, ou 400 mg 2 fois par jour au repas|Suspension, prévention : 200 mg 3 fois par jour|Suspension à 40 mg/mL : 5 mL = 200 mg.|Doses de la suspension seulement : jamais les mêmes que les comprimés.|G
Caspofungine|fon|IV : 70 mg à J1, puis 50 mg toutes les 24 h|Plus de 80 kg : continuer à 70 mg|1 flacon de 70 mg, puis 1 flacon de 50 mg par jour.|Jamais dans du glucose.|A
Anidulafungine|fon|IV : 200 mg à J1, puis 100 mg toutes les 24 h||2 flacons de 100 mg, puis 1 par jour.||G
Amphotéricine B|fon|IV, forme classique : 0,7 à 1 mg/kg par jour, en 4 à 6 h||Pour 70 kg : 49 à 70 mg par jour, flacons de 50 mg, dans du glucose à 5 %.|Fungizone est la forme classique. La dose de 3 mg/kg est celle de la forme liposomale : avec la forme classique, c'est un surdosage mortel. Amphotret, Amphonex : lire la forme exacte sur la boîte avant de calculer.|W
Terbinafine|fon|Orale : 250 mg toutes les 24 h||1 comprimé par jour. Peau : 2 à 6 semaines. Ongles : 6 semaines à 3 mois, parfois plus pour le gros orteil.|Bilan hépatique avant.|T
Griséofulvine|fon|Orale : 500 mg à 1 g par jour, en 2 prises||2 à 4 comprimés de 250 mg par jour, au repas.|Contre-indiquée pendant la grossesse. Contraception nécessaire.|T
Aciclovir|vir|Herpès, orale : 200 mg 5 fois par jour. IV : 5 mg/kg toutes les 8 h|Encéphalite, IV : 10 mg/kg toutes les 8 h. Zona ou varicelle, orale : 800 mg 5 fois par jour, 7 jours|Zona : 4 comprimés de 200 mg, 5 fois par jour. Flacon IV de 250 mg : pour 70 kg à 10 mg/kg, 3 flacons par perfusion.|Perfuser en 1 h et hydrater : risque pour le rein.|TU
Valaciclovir|vir|Herpès : 500 mg toutes les 12 h|Zona : 1 g toutes les 8 h, 7 jours|1 comprimé de 500 mg matin et soir ; zona : 2 comprimés, 3 fois par jour.||T
Valganciclovir|vir|CMV, attaque : 900 mg toutes les 12 h, 21 jours|Entretien : 900 mg toutes les 24 h|2 comprimés de 450 mg par prise, au repas.|NFS deux fois par semaine. Toxique pour la grossesse.|D
Létermovir|vir|Prévention du CMV après greffe : 480 mg toutes les 24 h|Avec ciclosporine : 240 mg toutes les 24 h|1 comprimé de 480 mg, ou de 240 mg avec ciclosporine.|Prévention seulement, pas un traitement du CMV. Centre de greffe.|D
Oseltamivir|vir|Traitement de la grippe : 75 mg toutes les 12 h, 5 jours||1 gélule matin et soir.|À commencer dans les 48 h si possible.|A
Ténofovir disoproxil|vir|Orale : 300 mg par jour (soit 245 mg de ténofovir disoproxil)||1 comprimé par jour.|Surveiller rein et phosphore.|W
Ténofovir alafénamide|vir|Hépatite B : 25 mg par jour||1 comprimé par jour, au repas.|Déconseillé avec la rifampicine.|D
Entécavir|vir|Hépatite B : 0,5 mg par jour|Résistance à la lamivudine ou cirrhose décompensée : 1 mg par jour|1 comprimé par jour, à jeun.||D
Sofosbuvir|vir|Orale : 400 mg par jour||1 comprimé par jour.|Jamais seul. Jamais avec l'amiodarone.|D
Sofosbuvir-velpatasvir|vir|1 comprimé à 400/100 mg par jour, 12 semaines||1 comprimé par jour.|Jamais avec l'amiodarone. Dépister l'hépatite B avant.|W
Sofosbuvir-daclatasvir|vir|1 comprimé à 400/60 mg par jour||1 comprimé par jour.|Jamais avec l'amiodarone. Dépister l'hépatite B avant.|D
Sofosbuvir-lédipasvir|vir|1 comprimé à 400/90 mg par jour||1 comprimé par jour.|Selon le génotype. Jamais avec l'amiodarone. Dépister l'hépatite B avant.|D
Daclatasvir|vir|60 mg par jour, avec sofosbuvir||1 comprimé de 60 mg par jour.|Dose à adapter avec certains antirétroviraux.|D
Ribavirine|vir|Moins de 75 kg : 1000 mg par jour. À partir de 75 kg : 1200 mg par jour, en 2 prises||1000 mg = 2 gélules le matin et 3 le soir. 1200 mg = 3 matin et soir.|Anémie. Contre-indiquée pendant la grossesse, contraception des deux partenaires.|T
Immunoglobuline anti-hépatite B|vir|Hepatect, après exposition d'un sujet non immunisé : au moins 500 UI IV, au plus tôt|Greffe du foie : protocole du centre|Hepatect à 50 UI/mL : 500 UI = 10 mL.|Vacciner en même temps. Les autres marques sont IM : suivre leur notice.|G
Dolutégravir|arv|50 mg par jour|Avec rifampicine : 50 mg toutes les 12 h|1 comprimé par jour, avec deux autres molécules le plus souvent.|Espacer du fer et du calcium.|W
Dolutégravir-abacavir-lamivudine|arv|1 comprimé par jour||1 comprimé à 50/600/300 mg.|Seulement si HLA-B*5701 négatif et pas d'hépatite B.|W
Raltégravir|arv|400 mg toutes les 12 h|Avec rifampicine : 800 mg toutes les 12 h|1 comprimé, matin et soir.||W
Doravirine|arv|100 mg par jour||1 comprimé par jour.|Contre-indiquée avec la rifampicine.|D
Doravirine-lamivudine-ténofovir|arv|1 comprimé par jour||1 comprimé à 100/300/245 mg.|Contre-indiquée avec la rifampicine.|T
Emtricitabine-ténofovir|arv|1 comprimé à 200/300 mg par jour||Avec un troisième antirétroviral.|Surveiller le rein.|W
Éfavirenz-emtricitabine-ténofovir|arv|1 comprimé à 600/200/300 mg par jour||Au coucher, estomac vide.|Vertiges, cauchemars, troubles psychiques.|W
Éfavirenz|arv|400 à 600 mg par jour||1 comprimé de 600 mg au coucher.|Vertiges, cauchemars, troubles psychiques.|W
Lamivudine|arv|300 mg par jour, ou 150 mg toutes les 12 h||1 comprimé de 300 mg, ou 2 de 150 mg.|Jamais seule.|W
Lamivudine-zidovudine|arv|1 comprimé à 150/300 mg toutes les 12 h||1 comprimé, matin et soir.|Anémie : NFS.|W
Zidovudine|arv|300 mg toutes les 12 h||1 comprimé, matin et soir.|Anémie : NFS. Accouchement : dose IV propre, voir la page VIH.|W
Névirapine|arv|200 mg par jour 14 jours, puis 200 mg toutes les 12 h||1 comprimé par jour, puis matin et soir.|Hépatite et éruption graves : ne pas sauter la montée de dose.|W
Abacavir|arv|600 mg par jour, ou 300 mg toutes les 12 h||2 comprimés de 300 mg par jour.|Seulement si HLA-B*5701 négatif.|W
Darunavir|arv|600 mg avec ritonavir 100 mg, toutes les 12 h|Sans résistance : 800 mg avec ritonavir 100 mg, une fois par jour|1 comprimé de 600 mg matin et soir. Les comprimés de 600 mg ne permettent pas la dose de 800 mg.|Toujours avec ritonavir, au repas. Pas avec la rifampicine.|W
Ritonavir|arv|100 mg avec chaque dose de darunavir||1 comprimé de 100 mg.|Sert à renforcer l'antiprotéase. Très nombreuses interactions.|W
Lopinavir-ritonavir|arv|400/100 mg toutes les 12 h|Avec rifampicine : 800/200 mg toutes les 12 h, sous surveillance|2 comprimés de 200/50 mg, matin et soir.|Très nombreuses interactions.|W
Artésunate|par|IV : 2,4 mg/kg à H0, H12, H24, puis toutes les 24 h||Pour 70 kg : 168 mg, soit 3 flacons de 60 mg par injection.|Relais oral par un traitement combiné complet. NFS jusqu'à 4 semaines : hémolyse retardée.|W
Chloroquine|par|En chloroquine base : 10 mg/kg à J1 et J2, puis 5 mg/kg à J3||Comprimé de 500 mg de phosphate = environ 310 mg de base. Pour 60 kg : 2 comprimés à J1, 2 à J2, 1 à J3.|Maximum 600 mg de base par jour, 300 à J3. Pas pour Plasmodium falciparum. Allonge le QT.|W
Hydroxychloroquine|par|Fièvre Q chronique : 200 mg toutes les 8 h, avec doxycycline 100 mg toutes les 12 h, au moins 18 mois||1 comprimé de 200 mg, 3 fois par jour.|Fond d'œil et ECG avant. Déficit en G6PD à rechercher.|W
Albendazole|par|400 mg en dose unique (ascaris, oxyure, ankylostome)|Kyste hydatique : 10 à 15 mg/kg/j en 2 prises, maximum 800 mg/j, au repas|1 comprimé de 400 mg. Kyste hydatique : 1 comprimé, matin et soir.|Contre-indiqué au début de la grossesse. Traitement long : NFS et foie.|W
Flubendazole|par|Oxyure : 100 mg en dose unique, à refaire à 15-20 jours|Ascaris, trichocéphale, ankylostome : 100 mg matin et soir, 3 jours|1 comprimé de 100 mg, ou 5 mL.|Traiter aussi l'entourage.|T
Mébendazole|par|Oxyure : 100 mg en dose unique, à refaire à 3 semaines|Ascaris, trichocéphale, ankylostome : 100 mg matin et soir, 3 jours|1 comprimé de 100 mg, ou 5 mL.|Traiter aussi l'entourage.|D
Pyrantel|par|10 à 12 mg/kg en dose unique||Moins de 75 kg : 6 comprimés de 125 mg en une prise. Oxyure : à refaire 2 à 3 semaines après.||T
Antimoniate de méglumine|par|IM ou IV : 20 mg/kg/j d'antimoine, 28 à 30 jours||Lire sur l'ampoule la quantité d'antimoine, différente des 1,5 g de sel.|ECG, lipase et foie avant et pendant.|W
`).map(r=>[r[0],{f:r[1],s:r[2],h:r[3],p:r[4],w:r[5],o:r[6]}]));
