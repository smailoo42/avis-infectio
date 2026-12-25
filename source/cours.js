// COURS COMPLETS. @id|titre|groupe|résumé|synonymes|fiches liées
// # partie, - puce, + ligne de tableau (la première est l'en-tête), ! piège, **gras**, [[fiche|texte]]
const COURS_TXT=[];
COURS_TXT.push(String.raw`
@sepsis|Sepsis et choc septique|Urgences et sang|Reconnaître, prélever, traiter dans l'heure, contrôler la source|sepsis choc septique bactériémie sofa lactate|sepsis,purpuraf,choctox,bactgn,asplenique
# L'essentiel
- Sepsis : une infection avec une **dysfonction d'organe** qui menace la vie, due à une réponse dérégulée de l'hôte.
- Choc septique : besoin de vasopresseurs pour garder une PAM de 65 mmHg **et** lactate au-dessus de 2 mmol/L malgré le remplissage.
- Quatre gestes en parallèle : hémocultures, antibiotique, remplissage et vasopresseurs, contrôle de la source.
# Définitions et épidémiologie
Définition Sepsis-3 : infection suspectée ou prouvée avec une hausse du score SOFA de 2 points ou plus. La mortalité hospitalière est d'environ 10 % ou plus dans le sepsis, et dépasse 40 % dans le choc septique.
Terrains à risque : âges extrêmes, diabète, cirrhose, cancer, immunodépression, asplénie, insuffisance rénale, chirurgie récente, matériel invasif.
# Physiopathologie
Les motifs microbiens (lipopolysaccharide des Gram négatif, peptidoglycane et toxines des Gram positif) activent l'immunité innée. Suivent :
- **Vasodilatation** par le monoxyde d'azote : hypotension.
- **Fuite capillaire** : hypovolémie relative, œdèmes, SDRA.
- **Coagulation activée** : microthromboses, CIVD.
- **Atteinte mitochondriale et cardiaque** : les cellules utilisent mal l'oxygène, le lactate monte.
- **Immunoparalysie** secondaire : surinfections, réactivations virales.
# Foyers et germes
+ Foyer|Part|Germes principaux
+ Poumon|Le plus fréquent|Pneumocoque, légionelle, grippe ; BGN et S. aureus à l'hôpital
+ Abdomen, voies biliaires|Fréquent|Entérobactéries, anaérobes, entérocoque
+ Urines|Fréquent, meilleur pronostic|E. coli, autres entérobactéries
+ Peau, tissus mous|Moins fréquent|Streptocoque A, S. aureus, anaérobes
+ Cathéter, matériel|Lié aux soins|Staphylocoques, BGN, Candida
+ Méninges, valves|Rare et grave|Méningocoque, pneumocoque, S. aureus
# Clinique
- Alerte : polypnée, confusion, marbrures, temps de recoloration de plus de 3 secondes, oligurie, hypotension.
- La fièvre peut manquer. Une **hypothermie** est de mauvais pronostic.
- Au début, la peau peut être chaude et la pression encore normale.
- Signes qui donnent la cause : purpura, douleur cutanée intense, souffle, défense abdominale, douleur lombaire, sonde ou cathéter.
! Le qSOFA est peu sensible : un score normal n'élimine pas un sepsis. Utiliser aussi NEWS2 et le jugement clinique.
# Examens
- **Lactate** : à répéter s'il est au-dessus de 2 mmol/L.
- **Deux paires d'hémocultures** avant l'antibiotique, si cela ne le retarde pas. ECBU et prélèvement du foyer.
- NFS, plaquettes, TP, fibrinogène, créatinine, ionogramme, bilirubine, gaz du sang, glycémie, CRP.
- Radiographie du thorax, puis scanner orienté. Un obstacle urinaire ou biliaire se cherche tout de suite.
# Traitement
**1. Antibiotique.** Choc septique ou sepsis probable : immédiatement, au plus tard dans l'heure. Sepsis seulement possible et sans choc : évaluation rapide, et antibiotique dans les 3 heures si le doute persiste.
- Choisir selon le foyer, le lien avec les soins, une colonisation à BLSE, l'allergie.
- **Première dose pleine**, même si le rein est altéré.
- Aminoside en une dose si choc ou risque de résistance.
- Pas d'anaérobies couverts par habitude : seulement si le foyer le demande.
- Bêta-lactamine : après la dose de charge, préférer une perfusion prolongée.
**2. Remplissage.** Cristalloïdes, 30 mL/kg dans les 3 premières heures, par paliers et en réévaluant à chaque fois. Prudence si insuffisance cardiaque ou œdème pulmonaire.
**3. Vasopresseur.** Noradrénaline en premier, par voie périphérique si besoin, sans attendre la voie centrale. Cible : PAM 65 mmHg ; 60 à 65 mmHg chez le sujet de 65 ans ou plus. Vasopressine en second.
**4. Corticoïde.** Hydrocortisone 200 mg/j si la noradrénaline reste nécessaire.
**5. Source.** Drainer, déboucher, retirer le matériel, opérer : le plus tôt possible, dans les premières heures.
# Réévaluation et durée
- À 48-72 h : cultures, clinique, puis spectre le plus étroit possible. Arrêter si ce n'était pas une infection.
- Le plus souvent 7 jours ou moins si la source est contrôlée. Plus long : S. aureus, endocardite, os, abcès non drainé.
- Pas d'amélioration : source non contrôlée, germe résistant, dose trop faible, autre foyer, autre diagnostic.
# Formes à ne pas rater
- **Purpura fulminans** : ceftriaxone sur place, avant tout examen.
- **Choc toxique** : éruption, diarrhée, défaillances. Ajouter clindamycine ou linézolide.
- **Asplénique** : pneumocoque, évolution en quelques heures.
- **Paludisme grave** : tout retour des tropiques.
# À retenir
- Confusion, polypnée ou marbrures chez un infecté : c'est un sepsis jusqu'à preuve du contraire.
- L'antibiotique sans contrôle de la source échoue.
- On élargit au début, on resserre à 48 h.
@aureus|Bactériémies, cathéters et candidémies|Urgences et sang|Hémoculture positive : contaminant ou infection, bilan, durée|hémoculture staphylocoque doré cathéter candida bactériémie|aureus,infcath,candidemie,bactgn,phlebite
# L'essentiel
- **S. aureus et Candida** dans une seule hémoculture : toujours une vraie infection.
- Staphylocoque blanc, Corynebacterium, Cutibacterium dans un seul flacon : contaminant probable.
- Toute bactériémie à S. aureus : hémocultures de contrôle, échocardiographie, recherche de foyers.
# Physiopathologie
S. aureus adhère au fibrinogène et à la fibronectine des plaies, des valves et du matériel. Sur un matériel il forme un **biofilm**, où les bactéries au ralenti résistent aux antibiotiques. Des formes internalisées expliquent les rechutes tardives.
Portes d'entrée du cathéter : la peau au point de ponction (cathéter récent) ou le raccord (cathéter ancien). Plus rarement par voie sanguine ou par une perfusion contaminée.
# Lire une hémoculture positive
+ Examen direct|Penser à|Premier réflexe
+ Cocci Gram + en amas|S. aureus ou staphylocoque blanc|Traiter comme S. aureus si signes ou matériel, compter les flacons
+ Cocci Gram + en chaînettes|Streptocoque, entérocoque|Chercher endocardite, foyer digestif ou dentaire
+ Bacille Gram −|Entérobactérie, Pseudomonas|Urines, bile, abdomen, cathéter
+ Bacille Gram +|Listeria ou contaminant|Méninges, grossesse, immunodépression
+ Levure|Candida|Toujours traiter, retirer le cathéter
# Bactériémie à S. aureus
- **Clinique** : fièvre, douleur du rachis ou d'une articulation, souffle nouveau, emboles, abcès.
- **Compliquée** si : hémocultures encore positives à 48-72 h, fièvre persistante à 72 h, matériel, endocardite, foyer secondaire.
- **Bilan** : hémocultures toutes les 24 à 48 h jusqu'à négativation. Échographie transthoracique pour tous, transœsophagienne si risque (VIRSTA de 3 ou plus, prothèse, bactériémie prolongée). Imagerie orientée par la douleur.
- **Traitement** : cloxacilline ou céfazoline si SAMS ; vancomycine ou daptomycine si SARM.
- **Durée** : au moins 14 jours si non compliquée, 4 à 6 semaines sinon, comptés depuis la première hémoculture négative.
# Infection liée au cathéter
- Y penser devant fièvre, frissons pendant la perfusion, ou signes au point de ponction.
- **Délai différentiel** : l'hémoculture du cathéter pousse au moins 2 heures avant celle prélevée en périphérie, au même moment et au même volume.
- **Retirer tout de suite** si : choc, S. aureus, Candida, Pseudomonas, tunnellite, thrombophlébite, endocardite.
- Conservation possible d'un cathéter de longue durée avec un staphylocoque blanc et un patient stable : verrou antibiotique et traitement général, avis spécialisé.
- Fièvre qui persiste après le retrait : thrombose infectée, endocardite, autre foyer.
# Candidémie
- Terrain : réanimation, chirurgie digestive, nutrition parentérale, antibiotiques larges, neutropénie.
- **Échinocandine** en premier, puis fluconazole si la souche est sensible et le patient stable.
- Retirer les cathéters, hémocultures chaque jour, fond d'œil, échocardiographie.
- 14 jours après la première hémoculture négative, sans foyer profond.
# Bactériémie à bacille Gram négatif
Chercher la porte d'entrée. 7 jours suffisent si l'évolution est bonne et la source contrôlée. Les hémocultures de contrôle ne sont pas systématiques.
# Prévention
Hygiène des mains, pose stérile, chlorhexidine alcoolique, réévaluer chaque jour l'utilité du cathéter, l'enlever dès que possible.
! Ne jamais garder la vancomycine sur un SAMS : la bêta-lactamine fait mieux.
# À retenir
- Une seule hémoculture à S. aureus suffit pour traiter et bilanter.
- La durée se compte depuis la première hémoculture négative.
- Fièvre et cathéter : prélever les deux sites en même temps.
@endocardite|Endocardite infectieuse|Cœur|Hémocultures, écho, Duke 2023, traitement, chirurgie|endocardite valve souffle végétation duke prothèse|endocardite,hemocneg_d,infstim,aortite
# L'essentiel
- Fièvre et souffle, ou fièvre et embolie : **endocardite jusqu'à preuve du contraire**.
- Trois paires d'hémocultures **avant** tout antibiotique, puis échographie transthoracique et souvent transœsophagienne.
- Décision à plusieurs : cardiologue, chirurgien, infectiologue, microbiologiste.
# Épidémiologie et terrain
- Risque élevé : **antécédent d'endocardite, prothèse valvulaire, cardiopathie congénitale cyanogène**, assistance ventriculaire.
- Risque intermédiaire : rhumatisme articulaire aigu ancien, bicuspidie, valvulopathie dégénérative, stimulateur.
- Autres : hémodialyse, cathéter, injection de drogues (valve tricuspide).
# Physiopathologie
Une lésion de l'endocarde forme un dépôt de fibrine et de plaquettes. Une bactériémie le colonise : c'est la **végétation**. Le germe y est protégé, d'où des bactéricides à forte dose et longtemps. Trois conséquences : destruction de la valve, embolies, réaction immunitaire (glomérulonéphrite, faux panaris d'Osler).
# Germes
+ Contexte|Germes
+ Valve native|S. aureus, streptocoques oraux, S. gallolyticus, entérocoques
+ Prothèse de moins d'un an|Staphylocoque blanc, S. aureus, BGN, Candida
+ Prothèse de plus d'un an|Comme une valve native
+ Hémodialyse, cathéter|S. aureus, entérocoque
+ Hémocultures négatives|Antibiotique déjà donné, Coxiella, Bartonella, Brucella, HACEK, Tropheryma
En Algérie, penser à Brucella, Coxiella et Bartonella devant des hémocultures négatives.
# Clinique
- Fièvre, sueurs, amaigrissement. Forme aiguë avec sepsis si S. aureus.
- Souffle nouveau ou modifié, insuffisance cardiaque.
- Peau et œil : purpura pétéchial, faux panaris d'Osler, taches de Janeway, taches de Roth.
- **Embolies** : cerveau, rate, rein, rachis ; poumon si cœur droit.
- AVC fébrile, spondylodiscite, lombalgie fébrile : écouter le cœur.
# Diagnostic : Duke 2023 et ESC 2023
- **Majeurs** : hémocultures positives à un germe typique ou répétées ; imagerie positive (écho, scanner cardiaque, TEP-scanner) ; constat pendant la chirurgie dans Duke-ISCVID.
- **Mineurs** : terrain, fièvre de 38 °C ou plus, signe vasculaire, signe immunologique, argument microbiologique ou d'imagerie moins fort, souffle nouveau.
- **Certaine** : 2 majeurs, ou 1 majeur et 3 mineurs, ou 5 mineurs. **Possible** : 1 majeur et 1 mineur, ou 3 mineurs.
- Écho négative mais forte suspicion : la refaire 5 à 7 jours après.
- ECG répété : un **PR qui s'allonge** évoque un abcès de l'anneau aortique.
- Scanner du corps, IRM cérébrale : cherchent les emboles et changent la décision.
# Traitement antibiotique
- Patient stable : attendre les hémocultures. Sepsis : traiter après les prélèvements.
- Streptocoque sensible : pénicilline G, amoxicilline ou ceftriaxone.
- E. faecalis : amoxicilline avec ceftriaxone.
- SAMS sur valve native : cloxacilline ou céfazoline, **sans gentamicine**.
- Staphylocoque sur prothèse : ajouter rifampicine et gentamicine. Débuter la rifampicine après quelques jours, une fois la bactériémie contrôlée.
- Durée : 4 à 6 semaines sur valve native, 6 semaines et plus sur prothèse. Après chirurgie avec culture de valve positive, on repart de zéro.
- **Relais oral** possible après au moins 10 jours IV (et 7 jours après une chirurgie) chez un patient stable, germe adapté, écho transœsophagienne rassurante, décision d'équipe.
# Chirurgie
+ Raison|Exemples|Délai
+ Insuffisance cardiaque|Œdème pulmonaire, choc cardiogénique|Très urgent, dans les 24 h
+ Infection non contrôlée|Abcès, fistule, hémocultures qui restent positives, champignon|Urgent, en quelques jours
+ Risque d'embolie|Végétation de 10 mm ou plus, surtout après une embolie|Urgent, en quelques jours
Un AVC ischémique ne contre-indique pas toujours une chirurgie urgente. Une hémorragie cérébrale fait en général attendre environ un mois.
# Surveillance et prévention
- Température, souffle, ECG, hémocultures jusqu'à négativation, créatinine, écho de contrôle.
- Traiter la porte d'entrée : dents, côlon (coloscopie si S. gallolyticus), cathéter.
- Prophylaxie avant un geste dentaire à risque : seulement les patients à haut risque. Hygiène dentaire pour tous.
! Première cause d'hémocultures négatives : un antibiotique donné trop tôt.
# À retenir
- Pas d'antibiotique « pour voir » devant une fièvre avec valvulopathie.
- Insuffisance cardiaque : première cause de décès, c'est elle qui presse la chirurgie.
@meningites|Méningites|Neurologie|PL, lecture du LCR, traitement dans l'heure, contacts|méningite lcr ponction lombaire méningocoque listeria tuberculose|meningite,meninvirale,mening_tb,listeriose,cryptomen,meningnoso,neurobruc
# L'essentiel
- Fièvre, céphalée, raideur, trouble de conscience : deux de ces signes suffisent à y penser.
- Ponction lombaire tout de suite, sauf contre-indication. Antibiotique **dans l'heure**.
- **Purpura fébrile** : ceftriaxone avant tout examen.
# Physiopathologie
Le germe colonise le nez et la gorge, passe dans le sang, puis franchit la barrière méningée. Il se multiplie dans le LCR, pauvre en anticorps et en complément. L'inflammation cause œdème, vascularite et hypertension intracrânienne. La lyse bactérienne sous antibiotique l'aggrave : c'est la raison de la **dexaméthasone avant ou avec la première dose**.
# Germes selon l'âge et le terrain
+ Terrain|Germes
+ Nouveau-né|Streptocoque B, E. coli, Listeria
+ Nourrisson et enfant|Pneumocoque, méningocoque, Haemophilus si non vacciné
+ Adolescent, adulte jeune|Méningocoque, pneumocoque
+ Plus de 50 ans, alcool, grossesse, immunodépression|Pneumocoque, **Listeria**
+ Brèche ostéoméningée|Pneumocoque
+ Neurochirurgie|Staphylocoques, BGN dont Pseudomonas et Acinetobacter
# Clinique
- Triade complète (fièvre, raideur, trouble de conscience) dans moins de la moitié des cas.
- Sujet âgé : confusion fébrile. Nourrisson : fontanelle bombée, refus de téter, hypotonie.
- Signes de gravité : purpura, coma, déficit, convulsions, choc.
- Orientation : otite ou sinusite (pneumocoque), arthralgies et purpura (méningocoque), atteinte des nerfs crâniens et du tronc cérébral (Listeria), installation sur des semaines (tuberculose, Brucella, cryptocoque).
# Scanner avant la PL ?
Seulement si : **signe de localisation, crise persistante, trouble de conscience sévère avec signes d'engagement**. Dans ce cas : hémocultures, dexaméthasone et antibiotique, puis scanner, puis PL si possible.
Autres contre-indications : choc non contrôlé, infection au point de ponction, trouble majeur de l'hémostase.
# Lire le LCR
+ |Bactérienne|Virale|Tuberculeuse
+ Aspect|Trouble|Clair|Clair
+ Cellules/mm³|Souvent plus de 1 000|10 à 1 000|50 à 500
+ Type|Polynucléaires|Lymphocytes|Lymphocytes
+ Protéines|Au-dessus de 1 g/L|Moins de 1 g/L|Au-dessus de 1 g/L
+ Glucose LCR/sang|Moins de 0,4|Normal|Moins de 0,5
+ Lactate|Au-dessus de 3,5 mmol/L|Bas|Élevé
- Liquide clair avec glucose bas : **tuberculose, Listeria, cryptocoque, Brucella, bactérienne déjà traitée**.
- Toujours : examen direct, culture, glycémie simultanée. PCR selon le contexte.
# Traitement
- **Direct négatif** : céfotaxime ou ceftriaxone à dose méningée, avec dexaméthasone. Ajouter amoxicilline et gentamicine si Listeria est possible.
- **Diplocoque Gram +** : C3G et dexaméthasone. **Diplocoque Gram −** : C3G. **Bacille Gram +** : amoxicilline et gentamicine.
- Dexaméthasone : 4 jours si pneumocoque ou Haemophilus. À arrêter si Listeria.
- **Virale** : symptomatique. Trouble de conscience ou du comportement : aciclovir en attendant la PCR.
- **Tuberculeuse** : quadrithérapie et corticoïdes dès la suspicion.
# Durée
Méningocoque 4 à 5 jours, Haemophilus 7 jours, pneumocoque 10 à 14 jours, Listeria et E. coli 21 jours, tuberculose 12 mois.
# Évolution et suivi
- Pas de PL de contrôle si l'évolution est bonne. La refaire à 48-72 h si échec ou pneumocoque de sensibilité diminuée.
- Complications : hydrocéphalie, abcès, empyème, thrombose veineuse, épilepsie, **surdité** (audition à contrôler).
# Contacts et prévention
- Méningocoque : isolement gouttelettes 24 h après le début de la C3G, déclaration, prophylaxie rapide des contacts proches, vaccination selon le sérogroupe.
- Pneumocoque : pas de prophylaxie des contacts. Chercher une brèche, vacciner.
! Ne jamais attendre l'imagerie pour donner l'antibiotique.
# À retenir
- Listeria est naturellement résistante à toutes les C3G.
- Un LCR lymphocytaire avec glucose bas n'est pas viral jusqu'à preuve du contraire.
@encephalites|Encéphalites et abcès du cerveau|Neurologie|Aciclovir sans attendre, IRM, abcès : ponction et durée longue|encéphalite herpès abcès cerveau empyème|encephherp,abcescer,empyemesd,thrombocer,epidurite,westnile,toxocer
# L'essentiel
- Fièvre avec trouble du comportement, de la conscience, aphasie ou crise : **encéphalite herpétique**, aciclovir IV tout de suite.
- Fièvre avec déficit ou céphalée progressive : abcès, IRM avec diffusion, **pas de PL**.
# Encéphalites : causes
- Virales : **HSV-1** (la première à traiter), VZV, entérovirus, West Nile (fin d'été), rage, rougeole, VIH.
- Bactériennes : Listeria (tronc cérébral), tuberculose, Mycoplasma, Brucella, syphilis.
- Auto-immunes : anticorps anti-récepteur NMDA, parfois après une encéphalite herpétique.
# Physiopathologie
HSV-1 gagne les lobes **temporaux et frontaux internes**, souvent par réactivation. Il y provoque une nécrose hémorragique. D'où les signes : troubles de la mémoire et du langage, hallucinations olfactives, crises.
# Diagnostic d'une encéphalite
- PL : lymphocytes, protéines un peu hautes, glucose normal, parfois hématies. Elle peut être normale au tout début.
- PCR HSV et VZV dans le LCR. **Négative très tôt** : la refaire vers J3-J4 et continuer l'aciclovir.
- IRM : hypersignal temporal. EEG : activité temporale périodique.
- Test VIH, sérologies selon la saison et l'exposition.
# Traitement d'une encéphalite
- Aciclovir IV, 14 à 21 jours, hydratation et surveillance de la créatinine.
- Ajouter amoxicilline si Listeria reste possible.
- Antiépileptique si crise. Réanimation si coma.
- Sans aciclovir, la mortalité atteint environ 70 %. Le délai au traitement décide des séquelles.
# Abcès du cerveau : origine et germes
+ Porte d'entrée|Siège habituel|Germes
+ Sinus, dents|Frontal|Streptocoques du groupe milleri, anaérobes
+ Oreille|Temporal, cervelet|Streptocoques, anaérobes, entérobactéries
+ Voie sanguine (valve, poumon, shunt)|Multiples|S. aureus, streptocoques
+ Neurochirurgie, traumatisme|Près de la plaie|Staphylocoques, BGN
+ Immunodépression|Variable, souvent multiples|Toxoplasme, Nocardia, tuberculose, Aspergillus
# Abcès : diagnostic
- Triade fièvre, céphalée, déficit : souvent incomplète. Fièvre absente une fois sur deux.
- IRM : prise de contraste en anneau, centre **très brillant en diffusion**. Une tumeur nécrosée ne l'est en général pas.
- **Ponction neurochirurgicale** avant antibiotique si le patient est stable. Hémocultures.
- Chercher la source : dents, sinus, oreilles, cœur, poumon.
# Abcès : traitement
- C3G à forte dose avec métronidazole. Après neurochirurgie : méropénème avec vancomycine ou linézolide.
- Drainer si l'abcès est gros (environ 2,5 cm ou plus), près d'un ventricule, ou en cas d'engagement.
- 6 semaines en général. Imagerie de contrôle régulière.
- Antiépileptique si crise. Corticoïdes seulement si œdème menaçant.
# Autres suppurations
- **Empyème sous-dural** : après sinusite, évolution en heures, chirurgie urgente.
- **Thrombophlébite septique** : sinus caverneux (œil rouge, ophtalmoplégie) ou latéral (oreille).
- **Abcès épidural rachidien** : douleur du rachis, fièvre, puis déficit. IRM et chirurgie en urgence.
! Une PL chez un patient avec abcès peut provoquer un engagement.
# À retenir
- Tout trouble du comportement fébrile reçoit de l'aciclovir.
- VIH et lésions en anneau : traitement d'épreuve de la toxoplasmose.
`);
COURS_TXT.push(String.raw`
@orl|Infections ORL|ORL|Angine, otite, sinusite, cellulites cervicales|angine otite sinusite pharyngite cellulite épiglottite|angine,periamyg,cellcerv,lemierre,diphterie,epiglottite,otite,mastoidite,otitemal,sinusite,orbite,abcesdent,mucormyc
# L'essentiel
- La plupart des infections ORL sont **virales** et guérissent sans antibiotique.
- Quatre urgences : épiglottite, cellulite cervicale, cellulite orbitaire, mucormycose.
# Angine
- Virale dans la grande majorité des cas. Bactérienne : streptocoque A, surtout entre 5 et 15 ans.
- **Test rapide** : positif, amoxicilline 6 jours ; négatif, pas d'antibiotique. Chez l'adulte, le faire si le score de Mac Isaac est de 2 ou plus.
+ Aspect|Penser à
+ Érythémateuse ou à points blancs|Virus, streptocoque A
+ Fausses membranes|Mononucléose, **diphtérie** (débordent la luette, adhérentes)
+ Ulcération d'un seul côté|Angine de Vincent, syphilis, cancer, hémopathie
+ Vésicules|Herpès, entérovirus
- Complications du streptocoque A : phlegmon, cellulite, rhumatisme articulaire aigu, glomérulonéphrite. Le rhumatisme articulaire aigu existe encore au Maghreb : traiter une angine à streptocoque confirmée.
- Mononucléose : éviter l'amoxicilline, qui provoque une éruption.
# Phlegmon et cellulite cervicale
- **Phlegmon périamygdalien** : trismus, voix étouffée, luette déviée. Ponction ou incision, amoxicilline-acide clavulanique.
- **Cellulite cervicale** : placard rouge du cou, crépitation, douleur thoracique si médiastinite. Scanner injecté cou et thorax, chirurgie, réanimation. Les AINS sont souvent retrouvés.
- **Syndrome de Lemierre** : angine puis frissons, douleur du cou et emboles du poumon. Fusobacterium necrophorum, thrombose de la jugulaire. Amoxicilline-acide clavulanique ou C3G avec métronidazole, 3 à 6 semaines.
# Épiglottite
Dysphagie, hypersalivation, position assise penchée en avant, stridor. **Ne pas allonger, ne pas examiner la gorge** hors bloc. Voies aériennes d'abord, puis C3G.
# Diphtérie
- Fausses membranes adhérentes et grisâtres, cou « proconsulaire », pâleur.
- La toxine bloque la synthèse des protéines : myocardite, paralysies.
- **Antitoxine sans attendre la culture**, macrolide ou pénicilline, isolement, déclaration, contacts, vaccination. L'infection n'immunise pas toujours.
# Otite moyenne aiguë
- Pneumocoque, Haemophilus, Moraxella. Tympan bombé et opaque.
- Avant 2 ans : amoxicilline. Après 2 ans : surveiller 48 à 72 h si la forme est peu bruyante.
- Otite avec conjonctivite purulente : Haemophilus, donc amoxicilline-acide clavulanique.
- Complications : **mastoïdite** (oreille décollée), méningite, thrombose du sinus latéral, abcès, paralysie faciale.
# Otite externe nécrosante
Diabétique âgé, douleur nocturne, tissu de granulation dans le conduit, atteinte du nerf facial. **Pseudomonas**. Scanner et IRM, biopsie, deux antibiotiques actifs, au moins 6 semaines, équilibre du diabète.
# Sinusite
- Maxillaire : traiter si douleur qui persiste après 48 h de traitement simple, unilatérale, pulsatile, plus forte tête penchée, ou qui dure plus de 10 jours.
- **Frontale, ethmoïdale, sphénoïdale** : toujours traiter, risque de complication dans l'œil et le cerveau.
- Alerte : œdème de la paupière, ophtalmoplégie, baisse de vision, céphalée intense. Scanner urgent.
# Mucormycose
Diabète avec acidocétose, hémopathie. Douleur de la face, croûte noire du nez ou du palais, ophtalmoplégie. Biopsie : filaments larges, peu cloisonnés, à angle droit. **Chirurgie et amphotéricine B liposomale en urgence**. Le voriconazole est inactif.
! AINS et corticoïdes masquent et peuvent aggraver une infection profonde du cou.
# À retenir
- Trismus : la porte d'une infection profonde.
- Gonflement de la paupière avec un œil qui bouge mal : orbite, donc scanner.
@pac|Pneumonies communautaires, pleurésies, abcès|Poumon|Gravité, choix initial, stabilité à J3, complications|pneumonie pneumocoque légionelle pleurésie empyème abcès poumon|pac,legionellose,pneumatyp,inhal,empyeme,abcespoum,bpco_d,bronchite,psittacose
# L'essentiel
- Trois questions : est-ce grave ? y a-t-il une comorbidité ? est-ce une légionelle ?
- Le **pneumocoque** passe toujours en premier.
- Patient stable à J3 : 3 jours d'antibiotique suffisent.
# Physiopathologie
Le germe arrive par micro-inhalation ou par aérosol (légionelle). Quand il déborde les macrophages, l'alvéole se remplit de polynucléaires et de fibrine : c'est la condensation. Le sang traverse une zone non ventilée : **shunt**, donc hypoxémie.
# Germes
+ Germe|Indices
+ Pneumocoque|Début brutal, frisson, point de côté, crachat rouillé
+ Legionella|Voyage, eau chaude, tabac ; diarrhée, confusion, hyponatrémie, cytolyse
+ Mycoplasma|Jeune, début progressif, toux sèche, cas groupés, anémie hémolytique
+ Haemophilus|BPCO, tabac
+ S. aureus|Après une grippe, lésions excavées, hémoptysie (toxine PVL)
+ Virus|Épidémie, atteinte bilatérale
+ Klebsiella|Alcool, diabète
+ Coxiella, C. psittaci|Bétail ; oiseaux
+ Tuberculose|Semaines, sueurs, amaigrissement, sommets
# Clinique et gravité
- Toux, fièvre, dyspnée, douleur, crépitants en foyer. Sujet âgé : confusion ou chute.
- **CURB-65** : confusion, urée au-dessus de 7 mmol/L, fréquence respiratoire de 30 ou plus, pression basse, 65 ans ou plus. À partir de 2 : discuter l'hôpital.
- Réanimation : choc, ventilation, ou plusieurs signes mineurs (fréquence de 30 ou plus, confusion, atteinte de plusieurs lobes, hypothermie, leucopénie, thrombopénie).
# Examens
- Radiographie du thorax. Scanner si doute ou complication.
- À l'hôpital, selon la gravité : hémocultures, crachats, antigènes urinaires légionelle et pneumocoque, PCR des virus en saison.
- Test VIH, et recherche de tuberculose si l'évolution est lente.
# Traitement
- **Sans comorbidité** : amoxicilline.
- **Avec comorbidité** : amoxicilline-acide clavulanique, ou C3G injectable.
- **Suspicion d'atypique** : azithromycine ou doxycycline.
- **Grave** : C3G avec macrolide. Hydrocortisone tôt dans la forme grave, hors grippe.
- Première dose dans les heures qui suivent, dans l'heure si choc.
# Réévaluer à J3
**Stable** si température de 37,8 °C ou moins, pression systolique de 90 mmHg ou plus, fréquence cardiaque de 100 ou moins, fréquence respiratoire de 24 ou moins, saturation correcte en air ambiant.
- Stable à J3 : 3 jours. Stable entre J3 et J5 : 5 jours. Sinon : 7 jours.
- Plus de 7 jours : seulement si abcès, pleurésie ou autre complication.
- **Échec à 72 h** : pleurésie, abcès, légionelle, tuberculose, germe résistant, embolie pulmonaire, cancer.
# Pleurésie purulente
- Ponctionner tout épanchement de plus de 10 mm environ.
- **Drainer** si : pus, germe au direct ou en culture, pH sous 7,20, glucose bas, épanchement cloisonné ou étendu.
- Exsudat (Light) : protéines plèvre/sang au-dessus de 0,5, LDH plèvre/sang au-dessus de 0,6, ou LDH pleurales au-dessus des deux tiers de la normale du sang.
- Amoxicilline-acide clavulanique, ou C3G avec métronidazole. Fibrinolytiques ou chirurgie si échec. Kinésithérapie.
# Abcès et inhalation
- **Inhalation** : trouble de conscience, déglutition, mauvais état dentaire ; lobe inférieur droit. L'inhalation chimique des 48 premières heures ne demande pas d'antibiotique.
- **Abcès** : niveau hydroaérique, haleine fétide. Éliminer tuberculose et cancer. Amoxicilline-acide clavulanique, 3 à 6 semaines.
# Prévention
Vaccins contre le pneumocoque et la grippe, arrêt du tabac, soins dentaires. Radiographie de contrôle à 2 mois environ chez le fumeur de plus de 50 ans.
! Éviter les fluoroquinolones si la tuberculose est possible : elles la masquent.
# À retenir
- Une pneumonie qui ne répond pas à une bêta-lactamine : légionelle ou pleurésie.
- L'âge seul n'impose pas d'élargir le spectre.
@pavm|Pneumonies nosocomiales et sous ventilation|Poumon|Quand traiter, quoi couvrir, 7 jours|pavm pneumonie hôpital réanimation pseudomonas|pavm
# L'essentiel
- Nosocomiale : apparue 48 h ou plus après l'admission. PAVM : 48 h ou plus après l'intubation.
- Prélever **avant** l'antibiotique, réévaluer à 48-72 h, s'arrêter à 7 jours.
# Physiopathologie
L'oropharynx se colonise en quelques jours avec des BGN. Les sécrétions stagnent au-dessus du ballonnet puis passent dans la trachée. La sonde se couvre d'un biofilm, supprime la toux et abîme le tapis mucociliaire.
# Germes
+ Situation|Germes
+ Précoce, avant 5 jours, sans risque|Pneumocoque, Haemophilus, SAMS, entérobactéries sensibles
+ Tardive ou antibiotiques récents|Pseudomonas, BLSE, AmpC, SARM, Acinetobacter, Stenotrophomonas
**Facteurs de résistance** : antibiotique dans les 90 jours, 5 jours d'hôpital ou plus, choc, SDRA, dialyse aiguë, colonisation connue.
# Diagnostic
- Image nouvelle ou qui progresse **et** au moins deux signes : fièvre ou hypothermie, leucocytose ou leucopénie, sécrétions purulentes, oxygénation qui baisse.
- Aspiration trachéale (seuil 10⁶ UFC/mL), LBA (10⁴) ou brosse (10³). Hémocultures.
- Pièges : atélectasie, œdème pulmonaire, embolie, SDRA. Des sécrétions colonisées sans signe ne se traitent pas.
# Traitement
- Précoce sans risque : C3G ou amoxicilline-acide clavulanique.
- Risque de résistance : céfépime ou pipéracilline-tazobactam.
- BLSE connue ou choc : méropénème, avec amikacine.
- SARM : linézolide ou vancomycine. **Jamais la daptomycine.**
- BGN très résistants : choix selon la carbapénémase, avis spécialisé.
- Perfusions prolongées et dosages chez le patient de réanimation, dont les volumes et la clairance changent.
# Durée et échec
- 7 jours, même pour Pseudomonas si l'évolution est bonne.
- Échec à 72 h : mauvais germe, dose trop faible, empyème, abcès, autre foyer, cause non infectieuse.
# Prévention
Tête relevée à 30-45°, sédation légère et sevrage précoce, aspiration sous-glottique, pression du ballonnet, hygiène des mains, brossage des dents.
! Une sécrétion positive sans signe clinique est une colonisation.
# À retenir
- Connaître l'écologie de sa réanimation vaut mieux qu'un protocole copié.
- Désescalader dès l'antibiogramme.
@tuberculose|Tuberculose|Poumon|De l'infection latente à la méningite : diagnostic, RHZE, suivi|tuberculose BK rifampicine isoniazide pott pleurésie latente|tuberculose,miliaire_d,pleuretb,mening_tb,tbgang,pott,peritb,tburo,itl,tbmdr
# L'essentiel
- Toux de plus de 2 semaines, sueurs, amaigrissement : crachats et isolement air.
- **PCR avec résistance à la rifampicine** et culture pour tous. Test VIH pour tous.
- Quadrithérapie 2 mois, puis bithérapie 4 mois. Toujours plusieurs médicaments actifs.
# Épidémiologie
Première cause de mort par un seul agent infectieux dans le monde. L'Algérie est un pays de transmission intermédiaire, où les formes **extrapulmonaires**, surtout ganglionnaires et pleurales, sont devenues majoritaires.
Risque de maladie après infection : environ 5 à 10 % au cours de la vie, dont la moitié dans les 2 ans. Il monte beaucoup avec le VIH, les anti-TNF, la dialyse, la greffe, le diabète, la dénutrition, la silicose.
# Physiopathologie
- Transmission par de fines gouttelettes qui restent dans l'air.
- Le bacille survit dans le macrophage. Les lymphocytes T forment le **granulome** : infection latente, sans signe ni contagion.
- Si l'immunité baisse : le caséum se liquéfie, une **caverne** s'ouvre dans les bronches, le patient devient contagieux.
- Dissémination par le sang : miliaire, méninges, os, rein.
# Clinique
- **Pulmonaire** : toux, hémoptysie, fièvre du soir, sueurs, amaigrissement. Infiltrats et cavernes des sommets.
- **Ganglionnaire** : adénopathie cervicale froide, qui peut s'ouvrir en fistule.
- **Pleurale** : exsudat lymphocytaire, protéines hautes, ADA élevée.
- **Méningée** : céphalée et confusion sur des semaines, nerfs crâniens, hyponatrémie.
- **Mal de Pott** : douleur du rachis, disque pincé, abcès froid du psoas.
- **Miliaire** : fièvre, grains fins au scanner. Chercher la méningite.
- Autres : péritoine, rein (leucocyturie sans germe), péricarde, surrénales.
# Diagnostic
- Crachats 2 à 3 fois : microscopie, **PCR (Xpert)**, culture avec antibiogramme. Sinon crachat induit, tubage gastrique ou fibroscopie.
- Formes extrapulmonaires : ponction ou **biopsie**, avec histologie, PCR et culture.
- Une PCR négative n'élimine pas, surtout dans la plèvre et les méninges.
- IDR et IGRA disent « infecté », pas « malade ». Ils peuvent être négatifs dans les formes graves.
# Traitement
- **2 mois RHZE, puis 4 mois RH.** En une prise le matin à jeun, comprimés combinés selon le poids.
- Méninges : 12 mois et corticoïdes. Pott : 6 mois au moins, souvent 9 à 12. Enfant : 12 mois pour l'os.
- Péricardite et forme paradoxale sévère : corticoïde à discuter.
- VIH : antirétroviraux dans les 2 semaines, mais plus tard si méningite. **La rifampicine baisse le dolutégravir** : adapter la dose.
# Effets indésirables
+ Médicament|Effets|Surveiller
+ Rifampicine|Urines orange, foie, interactions (contraception, AVK, corticoïdes)|Bilan hépatique, traitements associés
+ Isoniazide|Foie, neuropathie|Bilan hépatique ; vitamine B6 si dénutrition, grossesse, alcool, VIH
+ Pyrazinamide|Foie, acide urique haut|Bilan hépatique
+ Éthambutol|Névrite optique|Vision des couleurs et acuité
Foie : arrêter si les transaminases dépassent **5 fois** la normale, ou **3 fois** avec des signes ou un ictère. Réintroduire un par un après normalisation, avec avis.
# Suivi
- Crachats à 2, 5 et 6 mois. Poids à chaque visite, observance.
- Positifs à 2 mois : culture et antibiogramme. Positifs à 5 mois : échec.
- Ne **jamais ajouter un seul médicament** à un traitement en échec.
# Tuberculose résistante
Résistance à la rifampicine : centre spécialisé, schéma oral de 6 mois (bédaquiline, prétomanide, linézolide, moxifloxacine) si éligible.
# Infection latente et prévention
- Chercher chez : contacts, VIH, avant anti-TNF ou greffe. Éliminer d'abord la maladie.
- Isoniazide avec rifampicine 3 mois, ou isoniazide seul 6 mois.
- BCG à la naissance : protège l'enfant de la méningite et de la miliaire.
- Déclaration, enquête autour du cas, isolement air.
! Une fluoroquinolone donnée pour une « pneumonie » négative les cultures et retarde le diagnostic.
# À retenir
- Un ganglion qui grossit sous traitement n'est pas toujours un échec.
- Penser aux interactions de la rifampicine à chaque ordonnance.
@urinaire|Infections urinaires|Rein et urines|Cystite, pyélonéphrite, prostatite, sonde, BLSE|cystite pyélonéphrite prostatite ecbu sonde blse|cystite,pyelo,cystiteh,pyeloh,prostatite,iusonde,colurinaire,abcesrein,pyelemph,cystrecid,candidurie,iu_enfant
# L'essentiel
- Des bactéries **sans signe** ne se traitent pas, sauf grossesse et geste urologique.
- Fièvre ou douleur lombaire : ce n'est plus une cystite.
- Fièvre et **obstacle** : drainage en urgence.
# Classification
- **Simple** : femme sans facteur de risque.
- **À risque de complication** : anomalie des voies urinaires, homme, grossesse, insuffisance rénale sévère, immunodépression grave, sujet très âgé ou fragile.
- **Grave** : sepsis, choc, ou besoin d'un drainage.
# Physiopathologie
Les bactéries du tube digestif colonisent le périnée, remontent l'urètre, puis la vessie et parfois le rein. **E. coli** s'accroche par ses fimbriae, dont les fimbriae P pour le rein. Ce qui favorise : urètre court, rapports, ménopause, résidu, calcul, sonde, reflux.
# Germes
E. coli 75 à 85 %, puis Klebsiella, Proteus (calculs, pH alcalin), S. saprophyticus (femme jeune), entérocoques. À l'hôpital : BLSE, Pseudomonas, Enterobacter, Candida.
# Lire l'ECBU
- Leucocyturie : 10⁴/mL ou plus.
- Bactériurie : 10³ UFC/mL ou plus pour E. coli et S. saprophyticus ; chez la femme 10⁴ pour les autres entérobactéries et l'entérocoque ; chez l'homme 10³.
- Leucocytes sans germe : antibiotique déjà pris, urétrite, **tuberculose**, calcul.
- Germes sans leucocytes : contamination ou colonisation.
# Cystite
- Brûlures, envies fréquentes, urgences, sang possible. Bandelette : nitrites et leucocytes.
- Simple : **fosfomycine-trométamol en dose unique**. Sinon pivmécillinam ou nitrofurantoïne.
- À risque : ECBU, attendre l'antibiogramme si possible.
- Récidives, 4 ou plus par an : boire, vider la vessie après un rapport, œstrogène local après la ménopause, canneberge.
# Pyélonéphrite
- Fièvre, frissons, douleur lombaire, vomissements. ECBU toujours.
- Échographie ou scanner : douleur très forte, risque de complication, sepsis, ou fièvre après 72 h.
- C3G injectable. Choc : ajouter l'amikacine, et un carbapénème si risque de BLSE.
- Relais selon l'antibiogramme. 7 jours avec fluoroquinolone ou bêta-lactamine injectable, sinon 10 jours.
# Homme et prostate
- Fièvre et signes urinaires : prostatite ou pyélonéphrite. Pas de dosage du PSA.
- Le toucher rectal peut être normal. Rétention : drainer.
- Prostatite : 14 jours, avec une molécule qui **diffuse** dans la prostate (fluoroquinolone, cotrimoxazole).
- Échec : abcès de la prostate.
# Sonde
La bactériurie est constante après quelques semaines. Ne traiter que si fièvre, douleur ou sepsis sans autre cause. **Changer la sonde**, puis ECBU sur la nouvelle. Meilleure prévention : l'enlever.
# BLSE
- Cystite : fosfomycine, nitrofurantoïne, pivmécillinam restent souvent actifs.
- Pyélonéphrite : pipéracilline-tazobactam, témocilline ou céfoxitine selon l'antibiogramme. Carbapénème si grave.
# Grossesse
ECBU chaque mois si risque. Traiter une bactériurie même sans signe. Pyélonéphrite : hôpital, C3G, avis obstétrical. Éviter les fluoroquinolones et les aminosides ; cotrimoxazole déconseillé au 1er trimestre et près du terme.
! Chez le sujet âgé, une confusion avec une bandelette positive n'est pas une preuve d'infection urinaire.
# À retenir
- Pas de contrôle de l'ECBU si tout va bien.
- Pyélonéphrite qui dure après 72 h : imagerie, pour chercher abcès ou obstacle.
@abdomen|Infections de l'abdomen et des voies biliaires|Ventre et foie|Péritonite, angiocholite, abcès du foie, ascite|péritonite angiocholite cholécystite diverticulite abcès foie ascite|peritonite,peritpost,angiocholite,cholecystite,diverticulite,appendicite,abcesfoiep,amibefoie,ila,pancinf,hydatique
# L'essentiel
- Le geste (chirurgie, drainage) guérit, l'antibiotique aide.
- Couvrir **entérobactéries et anaérobes**. L'entérocoque et Candida : seulement si soins ou gravité.
- Durée courte si la source est contrôlée.
# Types de péritonite
+ Type|Mécanisme|Germes
+ Primaire|Infection de l'ascite, sans perforation|Un seul germe : E. coli, Klebsiella, streptocoque
+ Secondaire|Perforation d'un organe creux|Plusieurs : entérobactéries, Bacteroides, streptocoques
+ Postopératoire|Lâchage de suture|BLSE, entérocoque, Pseudomonas, Candida
+ Tertiaire|Persiste après un bon traitement|Germes résistants, levures
# Physiopathologie
La charge en bactéries passe de moins de 10³ dans l'estomac à 10¹¹ par gramme dans le côlon, où les anaérobes dominent. Plus la perforation est basse, plus l'infection est grave. Entérobactéries et anaérobes s'aident : les premières donnent le choc, les seconds les abcès.
# Péritonite
- Douleur brutale, contracture, arrêt du transit. Signes discrets chez le sujet âgé ou sous corticoïdes.
- Scanner injecté. Ne pas retarder le bloc si le ventre est chirurgical.
- Communautaire sans gravité : C3G avec métronidazole. Grave : pipéracilline-tazobactam avec aminoside.
- 3 à 4 jours après le contrôle de la source. Postopératoire : environ 8 jours.
# Voies biliaires
- **Cholécystite** : douleur, fièvre, signe de Murphy, **pas d'ictère**. Chirurgie précoce.
- **Angiocholite** : douleur, fièvre, ictère (Charcot). Avec choc et confusion : pentade de Reynolds.
- Angiocholite : hémocultures souvent positives, échographie puis bili-IRM, **drainage par CPRE**, urgent si choc.
- En Algérie : penser au **kyste hydatique rompu** dans les voies biliaires, et à la fasciolose.
# Diverticulite
Scanner. Non compliquée chez un patient sans risque : souvent sans antibiotique. Abcès de plus de 3 à 5 cm : drainage. Péritonite : chirurgie.
# Abcès du foie
+ |À pyogènes|Amibien
+ Terrain|Âgé, bile, côlon, diabète|Jeune, zone d'endémie
+ Nombre|Un ou plusieurs|Souvent un seul, foie droit
+ Test|Hémocultures, ponction|Sérologie presque toujours positive
+ Traitement|C3G avec métronidazole et drainage|Métronidazole puis amoebicide de contact
Klebsiella hypervirulente, surtout diabétique : chercher une atteinte de l'œil et du cerveau.
**Avant toute ponction** : échographie et sérologie pour éliminer un kyste hydatique.
# Infection de l'ascite
- Cirrhose avec fièvre, douleur, encéphalopathie, insuffisance rénale, ou sans signe : **ponctionner toute ascite à l'admission**.
- 250 polynucléaires/mm³ ou plus : traiter sans attendre la culture.
- C3G et **albumine** (prévient l'insuffisance rénale). Prophylaxie ensuite.
- Plusieurs germes ou glucose très bas : penser à une perforation.
# Pancréatite
Pas d'antibiotique préventif. Nécrose infectée : gaz au scanner ou aggravation après 7 à 10 jours. Antibiotique qui pénètre (carbapénème), drainage le plus tard possible et par étapes.
! Un carbapénème, l'amoxicilline-acide clavulanique ou la pipéracilline-tazobactam couvrent déjà les anaérobes : ajouter le métronidazole est inutile.
# À retenir
- Fièvre après une chirurgie digestive : scanner.
- Fièvre et ictère : la voie biliaire doit être drainée.
@diarrhees|Diarrhées infectieuses, typhoïde et C. difficile|Ventre et foie|Déshydratation d'abord, antibiotique rarement|diarrhée gastroentérite shigella salmonella typhoïde choléra clostridioides|gastroent,dysenterie,typhoide,cholera,cdiff_d,tiac,shu,giardiase,colamib,yersinio,crypsporid
# L'essentiel
- Le danger immédiat est la **déshydratation**.
- La plupart guérissent sans antibiotique. Traiter : dysenterie fébrile, terrain fragile, forme grave.
- Retour de voyage et fièvre : éliminer le paludisme.
# Trois mécanismes
+ Mécanisme|Selles|Germes
+ Toxine (sécrétion)|Très liquides, peu de fièvre|Choléra, E. coli entérotoxinogène, virus, S. aureus, Bacillus cereus
+ Invasion de la muqueuse|Glaires, sang, fièvre, faux besoins|Shigella, Campylobacter, E. coli entéro-invasif, amibe
+ Passage dans le sang|Fièvre au premier plan|Salmonella Typhi, Salmonella, Yersinia
# Évaluer
- Déshydratation : soif, pli cutané, yeux creux, pouls rapide, oligurie, perte de poids.
- Interroger : repas partagé, délai, antibiotique récent, voyage, animaux, VIH.
- Délai court (1 à 6 h) et vomissements : toxine de S. aureus ou B. cereus.
# Examens
Aucun dans la forme simple. Coproculture si : fièvre avec sang, terrain fragile, plus de 3 jours, cas groupés. Parasitologie si plus de 7 jours ou voyage. Toxine de C. difficile si antibiotique ou hôpital dans les 3 mois.
# Traitement
- Soluté de réhydratation orale ; voie IV si choc ou vomissements.
- Lopéramide : interdit si fièvre ou sang.
- Antibiotique : azithromycine en premier ; ceftriaxone si forme grave.
- **E. coli à shigatoxine** (sang, peu de fièvre, cas groupés) : pas d'antibiotique ni de ralentisseur, surveiller plaquettes et créatinine pendant 7 jours. Risque de **syndrome hémolytique et urémique**.
# Fièvre typhoïde
- Eau ou aliments souillés. Le bacille traverse l'intestin, se multiplie dans les cellules du foie, de la rate et de la moelle.
- Semaine 1 : fièvre en plateau croissant, céphalée, constipation, pouls dissocié. Semaine 2 : tuphos, taches rosées, grosse rate, diarrhée.
- Leucocytes normaux ou bas. **Hémocultures** surtout la 1re semaine, coproculture ensuite. Le Widal est peu fiable.
- Ceftriaxone ou azithromycine. La fièvre met 4 à 7 jours à tomber : ce n'est pas un échec.
- Complications de la 3e semaine : **hémorragie et perforation** de l'intestin, myocardite, encéphalopathie.
- Déclaration. Porteur chronique : vésicule biliaire.
# Choléra
Selles « eau de riz », sans fièvre, choc en quelques heures. **Réhydratation massive**, doxycycline ou azithromycine en dose unique. Déclaration immédiate, isolement entérique.
# C. difficile
- Antibiotique (C3G, fluoroquinolone, clindamycine), âge, hôpital. Les toxines A et B détruisent la muqueuse.
- Tester seulement des selles liquides. Un porteur sans diarrhée ne se traite pas.
- **Grave** : leucocytes de 15 000/mm³ ou plus, ou créatinine au-dessus de 150 µmol/L environ. **Fulminante** : choc, iléus, mégacôlon.
- Fidaxomicine, sinon vancomycine **orale**. Arrêter l'antibiotique en cause.
- Récidive, 20 % environ : fidaxomicine, puis transplantation de microbiote.
- Mains à l'**eau et au savon** : l'alcool ne tue pas les spores. Javel, isolement.
# Parasites
- **Giardia** : diarrhée grasse, ballonnements. Métronidazole.
- **Amibiase** : dysenterie sans fièvre. Métronidazole puis amoebicide de contact.
- **Cryptosporidium, microsporidies** : VIH avec CD4 bas.
! Pas de test de contrôle de C. difficile après guérison : il reste souvent positif.
# À retenir
- Du sang sans fièvre : penser à la shigatoxine avant de prescrire.
- Fièvre prolongée sans foyer en Algérie : typhoïde et brucellose.
`);
COURS_TXT.push(String.raw`
@peau|Infections de la peau et des tissus mous|Peau|Érysipèle, abcès, nécrose, morsures, gale|érysipèle cellulite fasciite nécrosante abcès furoncle morsure impétigo gale zona|erysipele,necrosante,gazgang,abcespeau,impetigo,morsured,zona,charbon,gale_d,phlegmonmain,escinf,pyomyo
# L'essentiel
- **Rouge et diffus** : streptocoque, donc amoxicilline. **Pus** : staphylocoque, donc incision.
- **Douleur plus forte que l'aspect** : fasciite nécrosante, chirurgien tout de suite.
# Par profondeur
+ Niveau|Maladie|Germe
+ Épiderme|Impétigo|S. aureus, streptocoque A
+ Follicule|Furoncle, anthrax|S. aureus, souvent toxine PVL
+ Derme et hypoderme|Érysipèle|Streptocoques A, C, G
+ Fascia|Fasciite nécrosante|Streptocoque A, ou plusieurs germes
+ Muscle|Myonécrose|Clostridium perfringens, streptocoque A
# Érysipèle
- Frissons, fièvre, puis placard rouge, chaud, bien limité, le plus souvent à une jambe.
- Facteurs : lymphœdème, insuffisance veineuse, obésité, **intertrigo entre les orteils**.
- Diagnostic clinique. Pas d'écho-doppler systématique.
- Amoxicilline 7 jours, repos jambe levée. La rougeur persiste après la fin de la fièvre : ce n'est pas un échec.
- Hôpital si signes généraux graves, doute sur une nécrose, ou aggravation à 24-48 h.
- Récidives : traiter l'intertrigo, compression, pénicilline au long cours si 2 épisodes ou plus par an.
- À distinguer : phlébite, dermite de stase (bilatérale), goutte, eczéma de contact.
# Fasciite nécrosante
- **Physiopathologie** : toxines, thrombose des petits vaisseaux, nécrose du fascia. La peau semble presque normale au début, puis devient insensible.
- **Alerte** : douleur intense, œdème au-delà de la rougeur, bulles, taches grises ou violettes, zone insensible, crépitation, choc.
+ Type|Germes|Terrain
+ 1|Plusieurs : entérobactéries, anaérobes, streptocoques|Diabète, périnée (Fournier), chirurgie
+ 2|Streptocoque A, parfois S. aureus|Sujet jeune, plaie minime, varicelle, AINS
+ 3|Clostridium|Traumatisme, chirurgie digestive
- **Le bloc fait le diagnostic.** L'imagerie ne doit pas retarder la chirurgie.
- Excision large, reprise à 24 h, réanimation. Pipéracilline-tazobactam avec **clindamycine** (bloque les toxines).
- Mortalité 20 à 30 %, et bien plus si la chirurgie tarde.
# Abcès et furoncle
Incision et drainage. Antibiotique si taille supérieure à 5 cm, fièvre, terrain fragile, visage ou main. Récidives : prélever, chercher la PVL, décoloniser le patient et la famille.
Furoncle de la face : ne pas presser, risque de staphylococcie maligne.
# Morsure
- Lavage abondant, exploration. Pas de suture d'emblée d'une plaie infectée ou à risque.
- Pasteurella (chat, chien) : douleur et rougeur en **moins de 24 h**. Capnocytophaga : sepsis chez l'asplénique.
- Amoxicilline-acide clavulanique. **Rage et tétanos** à vérifier à chaque fois.
# Charbon
Contact avec bétail ou peaux. Papule, puis **croûte noire indolore** avec gros œdème. Ne pas exciser. Ciprofloxacine ou doxycycline, déclaration.
# Zona
- Douleur puis vésicules sur un dermatome. Valaciclovir dans les 72 h, ou plus tard si ophtalmique ou immunodéprimé.
- Aile du nez touchée : risque pour l'œil. Sujet jeune : test VIH.
# Gale
Démangeaison la nuit, sillons entre les doigts, entourage atteint. Perméthrine ou ivermectine, **deux fois** à 7-14 jours, avec tous les contacts et le linge.
! Éviter les AINS devant une peau rouge et fébrile : ils masquent les signes de nécrose.
# À retenir
- Dessiner le contour de la rougeur au stylo et revoir à 24 h.
- Une peau insensible sur une zone rouge est un signe de nécrose.
@os|Arthrites, spondylodiscites, ostéomyélites|Os et articulations|Ponctionner, documenter, traiter longtemps|arthrite spondylodiscite ostéomyélite ostéite ponction|arthrite,spondylo,pott,osteoaig,osteochr,sacroil,bursite,tbosseuse
# L'essentiel
- Monoarthrite fébrile : **ponction avant antibiotique**.
- Patient stable : on attend le germe. Sepsis ou déficit neurologique : on traite après les prélèvements.
- S. aureus d'abord. En Algérie, toujours **Brucella et tuberculose** dans le rachis.
# Physiopathologie
- Voie sanguine le plus souvent. La synoviale n'a pas de membrane basale : les germes entrent facilement.
- Les enzymes des polynucléaires détruisent le cartilage **en quelques jours** : d'où l'urgence de drainer.
- Dans l'os, la pression et les thromboses créent un **séquestre** sans vaisseaux, que l'antibiotique n'atteint pas.
# Arthrite septique
- Genou une fois sur deux. Douleur, gonflement, mobilité impossible. Fièvre inconstante.
+ Liquide|Mécanique|Inflammatoire|Septique
+ Aspect|Clair|Trouble|Purulent
+ Cellules/mm³|Moins de 2 000|2 000 à 50 000|Souvent plus de 50 000
+ Polynucléaires|Moins de 50 %|Plus de 50 %|Plus de 90 %
- Germes : S. aureus, streptocoques, BGN (âgé, urines). **Gonocoque** : jeune, plusieurs articulations, ténosynovite, pustules.
- **Des cristaux n'excluent pas l'infection.**
- Lavage (ponctions, arthroscopie ou chirurgie) et céfazoline ou cloxacilline. Rééducation tôt.
# Spondylodiscite
- Douleur du rachis **qui ne cède pas au repos**, raideur. Fièvre une fois sur deux.
- IRM du rachis entier : disque et deux vertèbres, abcès.
- Démarche : hémocultures et sérologie Brucella, puis **biopsie** si négatif, avec culture tuberculose.
+ |Pyogène|Brucella|Tuberculose
+ Début|Jours à semaines|Semaines|Mois
+ Siège|Lombaire|Lombaire bas|Dorsal, dorsolombaire
+ Disque|Détruit tôt|Pincé modérément|Longtemps respecté
+ Destruction, déformation|Modérée|Faible|Forte, gibbosité
+ Abcès|Possible|Petit|Gros, calcifié, du psoas
- Gram positif : chercher une endocardite.
- 6 semaines si pyogène. Corset pour la douleur. Chirurgie si déficit, instabilité ou abcès compressif.
# Ostéomyélite aiguë
Enfant : métaphyse des os longs, boiterie fébrile. Radiographie normale les 10 à 15 premiers jours : IRM. **Drépanocytose** : penser à Salmonella. Kingella kingae avant 4 ans.
# Ostéite chronique
Fistule, séquestre, périodes calmes puis réveils. Biopsies osseuses multiples **après arrêt des antibiotiques 2 semaines**. La chirurgie est indispensable. Un prélèvement de fistule ne prouve pas le germe de l'os.
# Antibiotiques qui vont dans l'os
Fluoroquinolones, rifampicine, clindamycine, linézolide, cotrimoxazole, acide fusidique. **Rifampicine jamais seule**, et pas avant que la charge bactérienne soit réduite.
# Durée
- Arthrite : 6 semaines pour S. aureus et entérobactéries, 4 pour streptocoque, 7 jours pour gonocoque.
- Suivre la CRP et la douleur. L'IRM reste anormale longtemps : ne pas la répéter si tout va bien.
! Lombalgie et déficit d'une jambe ou des sphincters : IRM et chirurgien dans les heures.
# À retenir
- Une spondylodiscite sans germe : biopsie, puis deuxième biopsie.
- L'oral précoce est possible si la molécule est bien absorbée et le patient stable.
@prothese|Infections de prothèse, matériel et pied diabétique|Os et articulations|Biofilm, délais, prélèvements multiples|prothèse ostéosynthèse biofilm pied diabétique ostéite rifampicine|prothinf,materiel,pied,osteochr,isosite,mediastinite
# L'essentiel
- **Pas d'antibiotique avant les prélèvements**, sauf sepsis.
- Le délai décide : infection récente, on peut garder la prothèse ; ancienne, on la change.
- Une plaie de pied **sans signe d'infection** ne reçoit pas d'antibiotique.
# Biofilm
Les bactéries se fixent au matériel et s'entourent d'une matrice. Mûr en quelques semaines, le biofilm résiste aux antibiotiques et aux globules blancs. La **rifampicine** agit sur le staphylocoque du biofilm, les **fluoroquinolones** sur les BGN.
# Classer une infection de prothèse
+ Forme|Délai|Mécanisme|Chirurgie
+ Précoce|Premières semaines|Pendant l'opération|Lavage, on garde la prothèse
+ Chronique|Mois à 2 ans|Pendant l'opération, germe peu virulent|Changement en 1 ou 2 temps
+ Aiguë par voie sanguine|À tout moment, début brutal|Bactériémie|Lavage si pris tôt
Garder la prothèse : signes depuis **moins de 3 semaines**, prothèse stable, peau saine, germe accessible à un traitement actif sur le biofilm.
# Diagnostic
- Une **fistule** suffit. Prothèse douloureuse avec CRP haute : infection jusqu'à preuve du contraire.
- Ponction : dès environ 3 000 leucocytes/mm³ ou 80 % de polynucléaires, forte suspicion dans une forme chronique. Seuils plus bas que sur une articulation native.
- Au bloc : **5 prélèvements** ou plus, cultures longues (14 jours, pour Cutibacterium). Deux cultures au même germe confirment.
# Traitement
- Après prélèvements : vancomycine avec céfépime ou pipéracilline-tazobactam, puis cibler.
- Staphylocoque sensible : relais lévofloxacine avec rifampicine, cicatrice sèche et drains retirés.
- **12 semaines** en général. L'essai DATIPO a montré plus d'échecs avec 6 semaines, surtout si la prothèse est gardée.
- Chirurgie impossible : traitement suspensif au long cours.
# Matériel d'ostéosynthèse
Fracture non consolidée : garder le matériel stable, laver, traiter, l'enlever après consolidation. Fracture consolidée : retirer.
# Pied diabétique
- **Trois causes** : neuropathie, artériopathie, pression. L'infection vient après.
- Infection = au moins deux signes : gonflement, rougeur de plus de 0,5 cm, douleur, chaleur, pus.
+ Gravité|Critères|Germes
+ Légère|Superficielle, rougeur de moins de 2 cm|Staphylocoque, streptocoque
+ Modérée|Rougeur plus large ou atteinte profonde|Idem, avec BGN et anaérobes si ischémie ou plaie ancienne
+ Grave|Signes généraux|Large
- **Ostéite** : contact osseux à la sonde, plaie de plus de 2 cm², VS au-dessus de 70 mm/h. Radiographie à répéter, IRM.
- Prélever en profondeur après nettoyage, pas à l'écouvillon de surface.
- Décharge, débridement, **revascularisation**, équilibre du glucose, tétanos.
- 1 à 2 semaines pour les tissus mous, 6 semaines pour un os non réséqué, quelques jours si tout l'os infecté est enlevé.
! Fièvre et douleur sur un pied diabétique avec crépitation ou peau violette : urgence chirurgicale.
# À retenir
- Sans chirurgie bien faite, aucune durée d'antibiotique ne suffit.
- Vérifier les interactions de la rifampicine et l'absence de fluoroquinolone si QT long.
@ist|Infections sexuellement transmissibles|Génital|Syndromes, syphilis, partenaires|ist mst urétrite syphilis gonocoque chlamydia herpès|uretrite,igh,syphilis,neurosyph,herpesgen,chancre,mgen,trichomo,vaginose,candvag,condyl,mpox_d,orchite
# L'essentiel
- Une IST en cache une autre : **VIH, syphilis, hépatite B** (et C selon le risque) à chaque fois.
- Traiter le ou les partenaires. Rapports protégés jusqu'à la guérison.
- Beaucoup d'infections sont sans signe, surtout à Chlamydia.
- Accueil sans jugement et secret médical : c'est ce qui permet au patient de parler et de revenir.
# Approche par syndrome
+ Syndrome|Causes|Test
+ Urétrite, cervicite|Gonocoque, Chlamydia, M. genitalium, Trichomonas|PCR (1er jet d'urine ou vagin)
+ Ulcération|Syphilis, herpès, chancre mou, lymphogranulome, mpox|Sérologie syphilis, PCR
+ Pertes vaginales|Vaginose, Candida, Trichomonas|pH, examen direct
+ Douleur du pelvis|Infection génitale haute|Test de grossesse, PCR, échographie
+ Végétations|HPV, condylome plan de la syphilis|Clinique
# Urétrite et cervicite
- Gonocoque : pus épais, 2 à 5 jours. Chlamydia : discret, 1 à 3 semaines.
- **Ceftriaxone en une dose et doxycycline 7 jours.** Grossesse : azithromycine à la place de la doxycycline.
- Prélever pour culture le gonocoque : la résistance monte.
- Signes après traitement : M. genitalium, Trichomonas, recontamination.
# Infection génitale haute
Douleur du pelvis avec douleur à la mobilisation du col ou des annexes. Séquelles : stérilité, grossesse extra-utérine, douleurs. Ceftriaxone, doxycycline, métronidazole. Abcès de plus de 3 cm environ : drainer.
# Syphilis
+ Stade|Délai|Signes
+ Primaire|3 semaines environ|Chancre **indolore**, propre, induré, avec ganglion
+ Secondaire|6 semaines à 6 mois|Roséole, syphilides **paumes et plantes**, plaques muqueuses, alopécie
+ Latente|—|Sérologie seule ; précoce si moins d'un an
+ Tertiaire|Années|Gommes, aorte, système nerveux
- **Neurosyphilis, œil, oreille** : possibles à tous les stades.
+ Tréponémique|VDRL ou RPR|Lecture
+ +|+|Syphilis active, ou traitée récemment
+ +|−|Guérie, ou très précoce, ou très tardive
+ −|+|Souvent faux positif (lupus, grossesse, infections)
+ −|−|Pas de syphilis, ou incubation : refaire si doute
- Benzathine benzylpénicilline : 1 injection si précoce, 3 injections à une semaine d'intervalle si tardive. Neurosyphilis : pénicilline G IV 10 à 14 jours.
- **Réaction de Jarisch-Herxheimer** : fièvre dans les 24 h, bénigne ; prévenir le patient.
- Suivi : le VDRL doit être **divisé par 4** en 6 à 12 mois.
- Grossesse : pénicilline seulement ; désensibiliser si allergie.
# Herpès génital
Vésicules puis ulcérations **douloureuses**. Valaciclovir. Traitement continu si 6 poussées ou plus par an. Premier épisode près du terme : césarienne à discuter.
# Pertes vaginales
+ |Vaginose|Candidose|Trichomonose
+ Pertes|Grises, odeur de poisson|Blanches, épaisses|Verdâtres, mousseuses
+ Démangeaison|Peu|Forte|Oui
+ pH|Au-dessus de 4,5|Normal|Au-dessus de 4,5
+ Partenaire|Pas de traitement systématique|Non|**Oui**
! Une ulcération génitale est une syphilis jusqu'à preuve du contraire.
# À retenir
- Contrôle du VIH à 6 semaines après l'exposition.
- Vacciner contre l'hépatite B et le papillomavirus.
@zoonoses|Brucellose, rickettsioses, fièvre Q, leptospirose|Zoonoses et voyage|Fièvre et animaux en Algérie|brucellose rickettsiose boutonneuse fièvre q coxiella leptospirose lyme|brucellose,neurobruc,boutonneuse,typhusm,fievreq,leptospirose,lyme,tularemie,griffechat,fievrerec,peste
# L'essentiel
- Devant toute fièvre sans foyer, demander : **lait cru, bétail, tiques, eau douce, rongeurs, métier**.
- La **doxycycline** couvre rickettsies, Coxiella, Brucella (associée), leptospires et Borrelia.
- Prévenir le laboratoire si Brucella : risque pour le personnel.
# Brucellose
- **Contamination** : lait cru et fromage frais, contact avec chèvres, moutons, vaches, avortements. B. melitensis surtout.
- **Physiopathologie** : la bactérie survit dans le macrophage, gagne foie, rate, moelle, os. D'où la durée longue, l'association et les rechutes.
- **Aiguë** : fièvre ondulante, sueurs abondantes à odeur forte, douleurs diffuses, grosse rate. **Focalisée** : sacro-iliite, spondylodiscite, orchite, méningite, endocardite (première cause de décès).
- NFS souvent normale ou leucopénie avec lymphocytose. Cytolyse modérée.
- **Hémocultures**, Rose Bengale (dépistage), Wright (1/160 ou plus dans un contexte évocateur). Réactions croisées avec Yersinia O:9 et le vibrion.
- **Doxycycline 6 semaines avec aminoside 2 semaines** : moins de rechutes que doxycycline-rifampicine.
- Focalisée : trois médicaments, 3 mois ou plus.
- Rechute 5 à 10 %, surtout dans les 6 mois. Déclaration, contrôle vétérinaire, faire bouillir le lait.
# Fièvre boutonneuse méditerranéenne
- Rickettsia conorii, tique du chien, **été**. La bactérie infecte la paroi des petits vaisseaux : vascularite.
- Triade : **fièvre, escarre noire, éruption** maculopapuleuse qui touche paumes et plantes.
- Forme grave : diabète, âge, alcool, déficit en G6PD ; encéphalite, rein, choc.
- PCR sur l'escarre. **Doxycycline sans attendre**, y compris chez l'enfant si grave. Réponse en 48 h : sinon, revoir le diagnostic.
- Typhus murin : puce du rat, pas d'escarre.
# Fièvre Q
- Coxiella burnetii, bétail qui met bas, inhalation à distance.
- **Aiguë** : fièvre, pneumonie, **hépatite**. Souvent inaperçue. Anticorps de **phase II**.
- **Persistante** : endocardite sur valve abîmée, anévrisme, grossesse. IgG de **phase I** hautes.
- Aiguë : doxycycline 14 jours et échocardiographie. Endocardite : doxycycline avec hydroxychloroquine, 18 mois ou plus.
# Leptospirose
- Eau douce ou boue souillée par l'urine de rongeurs. Égoutier, agriculteur, baignade.
- Phase 1 : fièvre brutale, **myalgies des mollets**, œil rouge. Phase 2 : méningite, uvéite.
- **Maladie de Weil** : ictère avec peu de cytolyse, insuffisance rénale **avec potassium bas**, thrombopénie, hémorragie pulmonaire. CPK hautes.
- PCR sang la 1re semaine, urines ensuite ; sérologie MAT.
- Ceftriaxone si grave. Dialyse et ventilation précoces.
# Lyme
Tique Ixodes, zones humides. Érythème migrant : diagnostic clinique, pas de sérologie. Ensuite : paralysie faciale, méningoradicule, arthrite du genou. Doxycycline.
# Maladie des griffes du chat
Bartonella henselae. Ganglion près d'une griffure, 2 à 3 semaines après. Guérit souvent seule ; azithromycine. Endocardite possible.
+ Exposition|Penser à
+ Lait cru, bétail|Brucella, Coxiella
+ Tique, chien, été|Rickettsia conorii
+ Rat, eau, boue|Leptospira
+ Puce du rat|Typhus murin, peste
+ Chaton|Bartonella
+ Lièvre, tique|Tularémie
! Une fièvre avec éruption et escarre sous C3G qui s'aggrave : la C3G n'agit pas, donner la doxycycline.
# À retenir
- Jamais une monothérapie dans la brucellose.
- Lombalgie fébrile chez un éleveur : Brucella, avec IRM et échographie du cœur.
@voyage|Paludisme, dengue et fièvre au retour de voyage|Zoonoses et voyage|Paludisme d'abord, en urgence|paludisme malaria dengue arbovirose voyage fièvre artésunate|palu,dengue,fha,fievrejaune,typhoide,bilharziose,listsleep,mers_d
# L'essentiel
- Fièvre au retour d'une zone d'endémie : **paludisme jusqu'à preuve du contraire**, test dans les 2 heures.
- L'Algérie est certifiée sans paludisme par l'OMS depuis 2019 : les cas viennent surtout d'Afrique subsaharienne. Rester vigilant dans l'extrême sud.
- P. falciparum : presque toujours dans les **3 mois** après le retour.
# Paludisme : physiopathologie
Le moustique Anophèle injecte des sporozoïtes. Phase dans le foie, sans signe, 7 à 10 jours. Puis les mérozoïtes envahissent les globules rouges et les font éclater : fièvre, anémie. **P. falciparum** rend les globules collants : ils bouchent les petits vaisseaux du cerveau, du rein, du poumon.
P. vivax et P. ovale laissent des formes dormantes dans le foie : rechutes, à prévenir par la primaquine après dosage du G6PD.
# Paludisme : clinique et tests
- Fièvre, frissons, céphalée, courbatures, **diarrhée ou vomissements** (faux « embarras gastrique »). Thrombopénie presque constante.
- Frottis, **goutte épaisse**, test rapide, parasitémie. Négatifs : refaire à 12-24 h, puis 48 h.
# Paludisme grave
- Un seul signe suffit : trouble de conscience, crises répétées, détresse respiratoire, choc, ictère avec autre atteinte, saignement, hémoglobine sous 7 g/dL, **hypoglycémie**, acidose ou lactate haut, créatinine élevée, parasitémie élevée (4 % dans les critères français, 10 % pour l'OMS).
- **Artésunate IV** en réanimation, au moins 3 doses, puis relais oral par combinaison.
- Surveiller glycémie, parasitémie, et **anémie retardée** à J7, J14, J21, J28.
# Paludisme simple
Combinaison à base d'artémisinine, 3 jours. Hôpital si enfant, grossesse, vomissements, isolement. Contrôle du frottis à J3, J7 et J28.
# Dengue et arboviroses
+ |Dengue|Chikungunya|Zika
+ Vecteur|Aedes|Aedes|Aedes, sexuel
+ Dominant|Douleur derrière les yeux, courbatures|**Arthralgies** intenses, longues|Éruption, conjonctivite
+ Risque|Fuite plasmatique, choc|Rhumatisme chronique|Fœtus, Guillain-Barré
- Dengue, 3 phases : fièvre (J1-J3), **phase critique** à la chute de la fièvre (J4-J6), récupération.
- **Signes d'alarme** : douleur abdominale, vomissements, saignement des muqueuses, léthargie, gros foie, hématocrite qui monte pendant que les plaquettes chutent.
- Paracétamol, hydratation surveillée. **Ni aspirine ni AINS.**
- PCR ou NS1 jusqu'à J5-J7, IgM ensuite.
# Fièvre hémorragique
Fièvre et saignement, voyage de moins de 21 jours, tique ou bétail, contact d'un malade. **Isoler et appeler avant de prélever.** Crimée-Congo : tique et abattage. Fièvre de la vallée du Rift : bétail.
# Délais utiles
+ Incubation|Maladies
+ Moins de 10 jours|Dengue, chikungunya, rickettsiose, diarrhées, grippe, méningocoque
+ 10 à 21 jours|Paludisme, typhoïde, leptospirose, fièvre Q
+ Plus de 21 jours|Paludisme, hépatites, tuberculose, bilharziose invasive, leishmaniose, VIH
# Prévention
Répulsif, moustiquaire imprégnée, chimioprophylaxie selon la zone, vaccins (fièvre jaune, méningocoque, typhoïde, hépatite A), eau sûre.
! Un test négatif n'élimine pas un paludisme. Le répéter.
# À retenir
- Thrombopénie et fièvre après un voyage : paludisme ou dengue.
- Une prophylaxie prise n'exclut pas le paludisme.
@parasites|Leishmanioses, kyste hydatique et autres parasites|Zoonoses et voyage|Les parasitoses à connaître en Algérie|leishmaniose hydatique échinocoque douve helminthe anguillule éosinophilie|leish,leishcut,hydatique,fasciolose,anguillulose,neurocyst,toxocarose,trichinel,helmint,bilharziose,toxoplgang
# L'essentiel
- Fièvre longue, **grosse rate et pancytopénie** : leishmaniose viscérale.
- Kyste du foie dans une zone d'élevage : **ne pas ponctionner** sans avis.
- Avant tout corticoïde fort : penser à l'anguillulose.
# Leishmaniose viscérale
- L. infantum, phlébotome, réservoir chien. Nord de l'Algérie, enfant et immunodéprimé (VIH).
- Le parasite se multiplie dans les macrophages de la rate, du foie et de la moelle.
- **Triade** : fièvre irrégulière, pâleur, grosse rate. Pancytopénie, gammaglobulines très hautes, albumine basse.
- **Myélogramme** (corps de Leishman), PCR, sérologie (peut être négative avec le VIH).
- Amphotéricine B liposomale. Antimoniate selon le protocole : surveiller ECG, lipase, foie, rein.
- Complication : syndrome d'activation macrophagique. VIH : rechutes, prophylaxie secondaire.
# Leishmaniose cutanée
- **Zoonotique, L. major** : steppe et Sahara (Biskra, M'Sila). Ulcère humide, souvent multiple, guérit en 6 mois environ.
- **Sporadique du nord, L. infantum** : lésion unique du visage, petite, croûteuse, longue.
- L. tropica (L. killicki) : plus traînante.
- Indolore, bord infiltré, croûte adhérente. Frottis du **bord** de la lésion, PCR.
- Peu de lésions : surveiller, cryothérapie, antimoniate local. Multiples, visage, articulation, immunodépression : traitement général.
# Kyste hydatique
- Echinococcus granulosus. Chien parasité par des abats de mouton ; l'homme avale les œufs. **Endémique en Algérie.**
- Foie 60 à 70 %, poumon 20 à 30 %. Souvent découvert par hasard.
- Rupture : **anaphylaxie**, angiocholite, vomique, dissémination. Infection du kyste : abcès.
+ Stade OMS|Échographie|Conduite habituelle
+ CE1|Liquide, une seule cavité|Albendazole seul si moins de 5 cm, sinon ponction protocolée avec albendazole
+ CE2, CE3b|Cloisons, vésicules filles|Chirurgie ou drainage spécialisé
+ CE3a|Membrane décollée|Comme CE1
+ CE4, CE5|Solide, calcifié|Surveiller si pas de complication
- Sérologie : utile si positive, souvent négative dans le poumon.
- Albendazole : NFS et transaminases régulières, pas au 1er trimestre de grossesse.
- Prévention : vermifuger les chiens, enterrer les abats, surtout après l'**Aïd el-Adha**.
# Fasciolose
Cresson sauvage. Fièvre, douleur du foie, **éosinophilie massive**, lésions en trajets au scanner ; plus tard, obstruction biliaire. Sérologie. Triclabendazole.
# Anguillulose
Se réinfeste elle-même pendant des décennies. Sous corticoïdes : **forme maligne**, avec pneumonie et bactériémie à BGN ou méningite. Éosinophilie parfois absente. Ivermectine, avant l'immunosuppression.
# Éosinophilie : raisonner
- Aiguë avec fièvre : bilharziose invasive, trichinellose, fasciolose, toxocarose.
- Protozoaires (paludisme, amibe, Giardia) : **pas d'éosinophilie**.
- Non infectieux : médicament, allergie, hémopathie, vascularite.
! Fièvre, grosse rate et pancytopénie : faire le myélogramme avant de conclure à une hémopathie.
# À retenir
- Une plaie indolore du visage qui traîne en Algérie : chercher Leishmania.
- Un kyste du foie se classe à l'échographie avant toute décision.
`);
COURS_TXT.push(String.raw`
@vih|VIH et infections opportunistes|Immunodépression|Diagnostic, bilan, CD4, prophylaxies|vih sida cd4 pneumocystose toxoplasmose cryptocoque iris|primovih,vih,pneumocystose,toxocer,cryptomen,cmv_d,candoeso,mac_d,lemp,kaposi,iris
# L'essentiel
- Proposer le test devant : IST, tuberculose, zona du sujet jeune, candidose buccale, pneumonie qui traîne, amaigrissement.
- Traiter **tous** les patients, le plus tôt possible.
- Charge virale indétectable au long cours : **pas de transmission sexuelle**.
# Physiopathologie
Le virus entre dans le lymphocyte CD4 par le récepteur CD4 et CCR5 ou CXCR4. La transcriptase inverse copie l'ARN en ADN, l'intégrase l'insère dans le génome : un **réservoir** se forme en quelques jours, qui empêche la guérison. Sans traitement, les CD4 baissent en environ 10 ans.
# Primo-infection
- 2 à 4 semaines après le contact : fièvre, angine, éruption, adénopathies, ulcérations, méningite.
- Test Ag/Ac de 4e génération positif vers 2 à 4 semaines, à confirmer par immunoblot. Charge virale dès 10 jours environ.
- Test négatif 6 semaines après l'exposition : infection exclue (12 semaines après un traitement post-exposition).
# Bilan initial
CD4, charge virale, génotype de résistance, **HBV**, HCV, HAV, syphilis, toxoplasmose, CMV, IGRA ou IDR, radiographie du thorax, créatinine, foie, glycémie, lipides, NFS, frottis du col, test de grossesse. Antigène cryptocoque si CD4 sous 100-200.
# Traitement
- Dolutégravir avec ténofovir et lamivudine (ou emtricitabine). Prise à vie.
- **Hépatite B associée** : garder le ténofovir ; ne pas arrêter brutalement.
- Interactions : rifampicine, antiacides (calcium, magnésium, fer), certains antiépileptiques, metformine.
- Charge virale à 1 mois, puis tous les 3 à 6 mois. Objectif : indétectable à 6 mois.
- **Différer** en cas de méningite tuberculeuse ou à cryptocoque (4 à 6 semaines).
# Infections selon les CD4
+ CD4/mm³|Maladies
+ Tous|Tuberculose, pneumocoque, zona, Kaposi, lymphome
+ Moins de 200|Pneumocystose, candidose de l'œsophage
+ Moins de 100|Toxoplasmose, cryptocoque, cryptosporidies
+ Moins de 50|CMV, mycobactéries atypiques, LEMP
# Pneumocystose
Dyspnée qui s'installe sur des semaines, toux sèche, auscultation normale, désaturation à l'effort. Scanner : verre dépoli. LDH hautes. LBA. Cotrimoxazole 21 jours ; corticoïdes si PaO2 sous 70 mmHg.
# Lésions du cerveau
+ |Toxoplasmose|Lymphome|LEMP
+ Lésions|Plusieurs, en anneau|Une ou peu, près des ventricules|Substance blanche
+ Effet de masse|Oui|Oui|Non
+ Indice|IgG positives, pas de prophylaxie|EBV dans le LCR|Virus JC dans le LCR
Traitement d'épreuve de la toxoplasmose ; pas d'amélioration à 10-14 jours : biopsie.
# Cryptococcose
Céphalée et fièvre progressives, peu de raideur. Antigène, encre de Chine. **Mesurer la pression** : ponctions évacuatrices si elle dépasse 25 cmH2O.
# Prophylaxies
- CD4 sous 200 : cotrimoxazole (pneumocystose et toxoplasmose).
- Arrêt quand les CD4 dépassent 200 pendant plus de 3 mois sous traitement efficace.
- Vaccins : pneumocoque, hépatite B, grippe. **Vaccins vivants interdits** si CD4 sous 200.
# Syndrome de restauration immunitaire
Aggravation dans les semaines qui suivent les antirétroviraux. Éliminer échec et nouvelle infection. Continuer les antirétroviraux ; corticoïdes si grave, surtout tuberculose.
# Après exposition
Traitement post-exposition le plus tôt possible, au mieux dans les 4 heures, **au plus tard 48 heures**, pendant 28 jours. Les recommandations de l'OMS vont jusqu'à 72 heures.
! Une candidose de la bouche sans cause chez un adulte impose un test VIH.
# À retenir
- Plusieurs infections opportunistes peuvent coexister.
- Test systématique devant toute tuberculose.
@hepatites|Hépatites virales|Ventre et foie|A, B, C, D, E : marqueurs, gravité, traitement|hépatite vhb vhc vha vhe ictère marqueurs|hepvirale,hepbchron,hepcchron
# L'essentiel
- Hépatite aiguë : surveiller le **TP** et la conscience, pas la hauteur des transaminases.
- TP sous 50 % : forme sévère. Avec encéphalopathie : **fulminante**, centre de greffe.
- Hépatite C : guérie dans plus de 95 % des cas. Hépatite B : contrôlée, rarement guérie.
# Comparer les virus
+ |A|B|C|D|E
+ Transmission|Aliments, eau|Sang, sexe, mère|Sang|Sang, avec B|Eau, porc
+ Chronique|Non|5 % adulte, 90 % nouveau-né|70 %|Oui|Rare, immunodéprimé
+ Vaccin|Oui|Oui|Non|Celui de B|Peu disponible
+ À craindre|Adulte âgé|Cirrhose, cancer|Cirrhose, cancer|Forme la plus sévère|**Grossesse**
# Physiopathologie
Ces virus tuent peu les hépatocytes par eux-mêmes : c'est la **réponse des lymphocytes T** qui les détruit. Le VHB laisse dans le noyau un ADN circulaire (cccDNA) : il explique les **réactivations** sous corticoïdes, rituximab ou chimiothérapie.
# Hépatite aiguë
- Phase préictérique : fièvre, fatigue, arthralgies, urticaire. Puis ictère, urines foncées.
- ALAT souvent au-dessus de 10 fois la normale.
- Bilan : IgM VHA, AgHBs et **IgM anti-HBc**, sérologie et ARN VHC, IgM VHE. TP, bilirubine.
- Autres causes : paracétamol et médicaments, plantes, auto-immune, Wilson, ischémie, fièvre Q, leptospirose, EBV, CMV.
- Pas de médicament toxique pour le foie, pas de corticoïde. Hépatite B sévère : ténofovir ou entécavir.
# Marqueurs du VHB
+ AgHBs|Anti-HBs|Anti-HBc|Lecture
+ +|−|IgM +|Hépatite aiguë
+ +|−|IgG +|Hépatite chronique
+ −|+|+|Guérie : peut se réactiver
+ −|+|−|Vacciné
+ −|−|+|Guérie ancienne, ou forme occulte : ADN VHB
# Hépatite B chronique
- AgHBs pendant plus de 6 mois. Mesurer : AgHBe, ADN, ALAT, fibrose, **delta**.
- Traiter : cirrhose avec ADN détectable, ou ADN élevé avec ALAT hautes ou fibrose. Les seuils récents élargissent les indications.
- Ténofovir ou entécavir, au long cours. Ne pas arrêter sans avis.
- **Avant immunosuppression** : AgHBs, anti-HBc, anti-HBs pour tous.
- Cirrhose : échographie tous les 6 mois. Dans l'hépatite B, un cancer peut survenir sans cirrhose.
# Hépatite C
- Anticorps positifs : **ARN** pour savoir si l'infection est active.
- Fibrose, VHB, interactions, puis sofosbuvir-velpatasvir 12 semaines ou glécaprévir-pibrentasvir 8 semaines.
- Guérison : ARN négatif 12 semaines après la fin. Elle ne protège pas d'une nouvelle infection.
- **VHB associé** : risque de réactivation pendant le traitement.
# Prévention
- VHB : vaccin à la naissance. Mère AgHBs + : vaccin **et** immunoglobulines dans les 12 heures ; ténofovir au 3e trimestre si ADN élevé.
- Après une piqûre : VHB (vaccin, immunoglobulines), VHC (ARN), VIH.
- VHA : hygiène, vaccin.
! Transaminases qui baissent avec un TP qui s'effondre : le foie meurt, il ne guérit pas.
# À retenir
- AgHBs positif : chercher delta et dépister la famille.
- Hépatite E au 3e trimestre : mortalité jusqu'à 20 %.
@neutropenie|Neutropénie fébrile et infections fongiques|Immunodépression|Antibiotique dans l'heure, puis penser champignon|neutropénie fébrile aplasie aspergillose candida mucormycose greffe champignon|neutrofeb,aspergillose,candidemie,mucormyc,enteroneut,ecthyma,fievregreffe,pneumocystose,nocardiose,cryptomen
# L'essentiel
- Neutrophiles sous **500/mm³** (ou qui vont y tomber) et 38,3 °C une fois, ou 38 °C pendant une heure.
- C'est une **urgence** : antibiotique anti-Pseudomonas dans l'heure.
- Fièvre qui dure 4 à 7 jours : scanner du thorax et champignon.
# Physiopathologie
Sans neutrophiles, pas de pus : **les signes locaux manquent**. La chimiothérapie abîme la muqueuse digestive et les germes passent dans le sang. Le cathéter est la deuxième porte.
+ Défaut|Maladies|Germes
+ Neutropénie|Chimiothérapie, aplasie|BGN, staphylocoque, Candida, Aspergillus
+ Lymphocytes T|VIH, greffe, corticoïdes, anti-TNF|Tuberculose, Pneumocystis, CMV, Listeria, Nocardia
+ Anticorps|Myélome, LLC, rituximab|Pneumocoque, Haemophilus, VHB
+ Rate absente|Splénectomie, drépanocytose|Pneumocoque, méningocoque, Capnocytophaga
# Évaluer le risque
- **Haut risque** : neutropénie prévue de plus de 7 jours, instabilité, pneumonie, mucite sévère, foie ou rein atteint, MASCC sous 21.
- **Bas risque** : neutropénie courte, MASCC de 21 ou plus, pas de comorbidité, entourage présent. Traitement oral possible à domicile.
# Examens
Hémocultures sur cathéter et en périphérie, ECBU, NFS, créatinine, foie, lactate. Regarder bouche, peau, périnée, point de ponction. **Pas de toucher rectal.** Scanner thoracique facile.
# Traitement
- Céfépime ou pipéracilline-tazobactam.
- Choc ou BLSE connue : méropénème avec amikacine.
- Vancomycine seulement si : cathéter infecté, peau, SARM connu, choc.
- Douleur de la fosse iliaque droite : **entérocolite**, couvrir les anaérobes, avis chirurgical.
- Apyrexie sans foyer : arrêt possible après au moins 72 h d'antibiotique, 48 h sans fièvre et un patient stable, même si la neutropénie dure, avec surveillance.
# Aspergillose invasive
- Neutropénie de plus de 10 jours, greffe, corticoïdes fortes doses, grippe grave en réanimation.
- Le filament envahit les vaisseaux : infarctus et hémorragie. Toux, douleur, hémoptysie, parfois rien.
- Scanner : nodule avec **halo** au début, **croissant gazeux** plus tard.
- Galactomannane dans le sang et le LBA.
- **Voriconazole ou isavuconazole**, 6 à 12 semaines ou plus. Doser le voriconazole, vérifier les interactions.
# Candidose invasive
Échinocandine, retrait du cathéter, fond d'œil. Candidose hépatosplénique : fièvre et phosphatases alcalines hautes **à la sortie** d'aplasie.
# Mucormycose
Halo inversé, plus de 10 nodules, sinus et poumon, apparition sous voriconazole. Amphotéricine B liposomale forte dose et chirurgie.
# Choisir un antifongique
+ |Candida|Aspergillus|Mucorales|Cryptocoque
+ Fluconazole|Oui (sauf krusei)|Non|Non|Oui
+ Voriconazole|Oui|**Oui**|Non|Oui
+ Échinocandine|**Oui**|Secours|Non|**Non**
+ Amphotéricine B|Oui|Oui (sauf A. terreus)|**Oui**|**Oui**
# Fièvre du greffé d'organe
- **Moins de 1 mois** : infections nosocomiales, chirurgie, cathéter.
- **1 à 6 mois** : CMV, Pneumocystis, Aspergillus, tuberculose, Listeria.
- **Plus de 6 mois** : infections communautaires, cryptocoque, EBV et lymphome.
! Rifampicine, macrolides et azolés changent fortement les taux de tacrolimus et de ciclosporine.
# À retenir
- Une neutropénie fébrile sans aucun signe local reste une urgence.
- Aspergillose qui avance sous voriconazole : penser à Mucor.
@grossesse|Infections de la grossesse et du nouveau-né|Mère et enfant|Listeria, streptocoque B, sepsis néonatal|grossesse nouveau-né listeria streptocoque b toxoplasmose rubéole chorioamniotite|chorio,endometrite,toxogross,infmatfoet,sepsisneo,iu_enfant,mastite,bronchiolite
# L'essentiel
- Fièvre sans foyer chez une femme enceinte : penser **Listeria**, hémocultures et amoxicilline.
- Toute bactériurie se traite.
- Fièvre avant 1 mois de vie : hôpital, bilan complet, antibiotique.
# Ce qui change pendant la grossesse
Immunité cellulaire modulée : grippe, varicelle, Listeria, hépatite E et paludisme sont plus graves. Le volume et le rein augmentent : les taux d'antibiotiques baissent. Uretères dilatés : pyélonéphrite plus fréquente.
# Antibiotiques et grossesse
+ Possibles|À éviter
+ Pénicillines, céphalosporines|Cyclines aux 2e et 3e trimestres
+ Azithromycine, clindamycine|Fluoroquinolones
+ Métronidazole si besoin|Aminosides, sauf dose courte vitale
+ Fosfomycine|Cotrimoxazole au 1er trimestre et près du terme
+ Aciclovir, artésunate, RHZE|Fluconazole forte dose, albendazole au 1er trimestre
# Infections à transmission mère-enfant
+ Infection|Risque|Conduite
+ Toxoplasmose|Transmission plus fréquente tard, plus grave tôt|Sérologie, avis, traitement spécialisé, viande cuite, éviter la terre et la litière du chat
+ Rubéole|Malformations avant 18 semaines environ|Vaccin avant la grossesse ; vivant, donc interdit pendant
+ CMV|Première cause virale de surdité congénitale|Hygiène avec les jeunes enfants, avis
+ Varicelle|Pneumonie de la mère ; forme néonatale grave autour de l'accouchement|Aciclovir, immunoglobulines selon le délai
+ Parvovirus B19|Anémie du fœtus, anasarque|Échographies répétées
+ Syphilis|Mort fœtale, syphilis congénitale|Dépistage, pénicilline
+ Hépatite B, VIH|Transmission à l'accouchement|Traitement de la mère, prévention du nouveau-né
+ Listeria|Mort fœtale, prématurité|Amoxicilline avec gentamicine
# Infection intra-utérine
Fièvre avec au moins un signe : tachycardie du fœtus, liquide purulent, leucocytose. C3G ou amoxicilline **avec** gentamicine, et accouchement. Le traitement seul ne guérit pas.
Rupture prématurée des membranes : antibioprophylaxie, éviter l'amoxicilline-acide clavulanique (entérocolite du prématuré).
# Après l'accouchement
- **Endométrite** : fièvre, utérus douloureux, lochies fétides. Amoxicilline-acide clavulanique.
- Douleur très forte ou choc : **streptocoque A**. Clindamycine, chirurgien, réanimation.
- **Mastite** : continuer à vider le sein. Abcès : ponctionner.
- Autres fièvres : urines, cicatrice, thrombophlébite pelvienne, embolie.
# Streptocoque B
Dépistage vaginal entre 35 et 38 semaines selon les pays. Pénicilline ou amoxicilline **pendant le travail** si positif, antécédent d'enfant infecté ou bactériurie à streptocoque B.
# Infection du nouveau-né
+ |Précoce (avant 3 jours)|Tardive (3 à 28 jours)
+ Origine|Mère|Mère, entourage, soins
+ Germes|Streptocoque B, E. coli, Listeria|Les mêmes, staphylocoques, BGN nosocomiaux
- Signes trompeurs : geint, refuse de téter, apnée, teint gris, hypotonie, **hypothermie** ou fièvre.
- Hémoculture, PL facile, CRP répétée, ECBU si tardive.
- Amoxicilline avec gentamicine, et céfotaxime si méningite. **Pas de ceftriaxone** avec du calcium IV ou un ictère.
- Vésicules, convulsions, hépatite : **herpès néonatal**, aciclovir.
- Arrêt à 36-48 h si hémocultures négatives et enfant bien.
! Une femme enceinte avec un simple syndrome grippal et sans foyer peut avoir une listériose.
# À retenir
- Les C3G ne couvrent pas Listeria.
- Vacciner la femme enceinte : grippe, coqueluche.
@virus|Grippe, virus éruptifs, herpès et zona|Virus|Reconnaître, isoler, protéger les fragiles|grippe covid rougeole varicelle rubéole éruption herpès zona oseltamivir aciclovir|grippe,covid_d,rougeole_d,varicelle,zona,mononuc_d,megaleryth,piedmain,kawasaki,scarlatine,coqueluche,oreillons
# L'essentiel
- Fièvre et éruption : chercher d'abord **purpura, choc, Kawasaki, toxidermie**.
- Rougeole, varicelle et tuberculose : isolement **air**.
- Oseltamivir et aciclovir : d'autant plus efficaces que donnés tôt.
# Grippe
- Épidémie d'hiver. Le virus détruit l'épithélium des bronches et ouvre la porte aux bactéries.
- Début brutal, fièvre, courbatures, toux. V grippal : fièvre qui baisse puis remonte.
- À risque : 65 ans ou plus, grossesse, obésité, maladie du cœur ou du poumon, immunodépression, nourrisson.
- **Oseltamivir** si grave, hospitalisé ou à risque, au mieux dans les 48 h, mais utile plus tard si grave.
- Aggravation après une amélioration : pneumocoque, S. aureus. Grippe grave : penser à l'aspergillose. **Pas de corticoïdes.**
- Vaccin chaque année. Isolement gouttelettes.
# COVID-19
Forme sévère surtout chez l'immunodéprimé et le sujet âgé non vacciné. **Dexaméthasone si oxygène nécessaire**, pas avant. Anticoagulation préventive à l'hôpital. Antiviral précoce si haut risque et disponible, attention aux interactions du ritonavir.
# Éruptions fébriles
+ Maladie|Aspect|Indice
+ Rougeole|Maculopapules du visage vers le bas|Toux, yeux rouges, **Koplik**
+ Rubéole|Pâle, 3 jours|Ganglions derrière la nuque
+ Mégalérythème|Joues rouges, dentelle|Parvovirus B19
+ Exanthème subit|Après la chute de la fièvre|Nourrisson, HHV-6
+ Scarlatine|Peau granitée, plis|Langue framboisée, angine
+ Varicelle|Vésicules d'âges différents|Cuir chevelu
+ Mononucléose|Après amoxicilline|Angine, grosse rate
+ Kawasaki|Polymorphe|Fièvre de 5 jours, lèvres, mains, yeux
+ Primo-infection VIH|Tronc|Ulcérations, exposition
+ Boutonneuse|Paumes et plantes|Escarre, été
# Rougeole
- Un des virus les plus contagieux : un cas en infecte 12 à 18. Contagieux 4 jours avant et 4 jours après l'éruption.
- Efface en partie la mémoire immunitaire pendant des mois : surinfections.
- Complications : pneumonie, otite, encéphalite ; PESS des années après.
- Vitamine A chez l'enfant. Contacts : vaccin dans les 72 h, immunoglobulines dans les 6 jours si fragiles. Déclaration.
# Varicelle et zona
- Incubation 14 jours. Contagieuse 2 jours avant l'éruption et jusqu'aux croûtes.
- Graves : adulte, femme enceinte, immunodéprimé, nouveau-né. Pneumonie, encéphalite, cérébellite, surinfection à streptocoque A.
- **Aspirine et AINS interdits** (syndrome de Reye, fasciite).
- Zona : réactivation dans un ganglion nerveux. Valaciclovir dans les 72 h. Douleurs après zona surtout après 50 ans. Vaccin.
# Herpès simplex
- Primo-infection de la bouche ou des organes génitaux, latence dans les ganglions, réactivations.
- Formes graves : **encéphalite, kératite, nouveau-né, eczéma herpétique, hépatite**. Aciclovir IV (collyre et avis ophtalmologique pour l'œil).
- Kératite herpétique : jamais de collyre aux corticoïdes sans ophtalmologue.
# Mononucléose
Adolescent, angine, ganglions, grosse rate, lymphocytes hyperbasophiles. Repos, pas de sport de contact pendant 3 à 4 semaines (rupture de rate). Corticoïdes seulement si obstruction des voies aériennes ou cytopénie grave.
# Coqueluche
Toux par quintes, vomissements, reprise en chant de coq, lymphocytose. Nourrisson : apnées, forme maligne. Azithromycine, contacts, vaccin pendant la grossesse.
! Un purpura fébrile n'est jamais une « éruption virale » avant d'avoir éliminé le méningocoque.
# À retenir
- Demander le statut vaccinal et la grossesse dans l'entourage à chaque éruption.
- Isoler avant de confirmer.
@toxines|Tétanos, rage, botulisme, diphtérie|Neurologie|Des maladies qui se préviennent mieux qu'elles ne se traitent|tétanos rage botulisme diphtérie toxine vaccin morsure|tetanos,rage,botulisme,diphterie,guillain,polio_d
# L'essentiel
- Toute plaie et toute morsure : poser deux questions, **tétanos** et **rage**.
- La rage déclarée est presque toujours mortelle : la prévention ne se retarde pas.
- Dans les maladies à toxine, l'**antitoxine** compte plus que l'antibiotique, et elle n'agit que sur la toxine libre.
# Tétanos
- Clostridium tetani, spores du sol. La **tétanospasmine** remonte les nerfs jusqu'à la moelle et bloque les neurones inhibiteurs (GABA, glycine) : contractures.
- Incubation 3 à 21 jours. Plus elle est courte, plus c'est grave.
- **Trismus** invincible, rictus sardonique, opisthotonos, spasmes au bruit et à la lumière, conscience normale, peu de fièvre au début.
- Dysautonomie : pression et rythme instables, cause de décès.
- Diagnostic **clinique**. À distinguer : trismus dentaire, neuroleptiques, strychnine.
- Réanimation, chambre calme et sombre, benzodiazépines, magnésium, immunoglobulines, nettoyage de la plaie, métronidazole, **vaccin** (la maladie n'immunise pas).
+ Plaie|Vacciné à jour|Vaccin incertain ou incomplet
+ Mineure et propre|Rien|Vaccin
+ Majeure ou souillée|Rappel si le dernier est ancien|Vaccin **et** immunoglobulines
# Rage
- Lyssavirus de la salive. Chien surtout en Algérie, aussi chat, chacal, bétail. Endémique.
- Le virus entre au niveau du muscle, remonte les nerfs de 1 à 10 cm par jour jusqu'au cerveau, puis gagne les glandes salivaires. L'incubation, en général 1 à 3 mois, laisse le temps de vacciner.
- Forme **furieuse** : hydrophobie, aérophobie, agitation. Forme **paralytique** : fait penser à un Guillain-Barré.
- **Conduite** : laver 15 minutes à l'eau et au savon, antiseptique, vaccin, immunoglobulines dans la plaie selon la catégorie, tétanos, antibiotique. Suture à éviter ou à retarder.
+ Catégorie OMS|Contact|Conduite
+ I|Léchage sur peau saine|Rien
+ II|Griffure ou mordillage sans saignement|Vaccin
+ III|Morsure qui traverse la peau, léchage d'une muqueuse ou d'une plaie, chauve-souris|Vaccin **et** immunoglobulines
- Animal vivant : surveillance vétérinaire. Commencer sans attendre ; arrêter si l'animal reste sain après la période fixée.
- Détail du schéma algérien dans Outils, Prophylaxies.
# Botulisme
- Conserves familiales, charcuterie ; plaie ; miel chez le nourrisson.
- La toxine bloque la libération d'**acétylcholine** : paralysie **descendante**, symétrique, sans fièvre et sans trouble sensitif.
- Vision double, ptosis, **pupilles dilatées**, bouche sèche, constipation, puis muscles respiratoires.
- Mesurer la capacité vitale. Antitoxine rapide, réanimation. Toxine dans le sang, les selles, l'aliment. Éviter les aminosides. Déclaration.
# Diphtérie
La toxine bloque la synthèse des protéines du cœur et des nerfs. Fausses membranes, cou gonflé. Antitoxine sur simple suspicion, macrolide ou pénicilline 14 jours, isolement gouttelettes, ECG répétés. Prélever les contacts, les traiter, les vacciner.
# Distinguer les paralysies
+ |Botulisme|Guillain-Barré|Poliomyélite
+ Sens|Descendant|Ascendant|Asymétrique
+ Fièvre|Non|Non|Oui
+ Sensibilité|Normale|Paresthésies|Normale
+ LCR|Normal|Protéines hautes, peu de cellules|Cellules hautes
! Ne jamais attendre les signes ni la confirmation chez l'animal pour vacciner contre la rage une exposition à risque.
# À retenir
- Vérifier le carnet de vaccination à chaque passage aux urgences.
- Trismus avec conscience normale et sans foyer dentaire : tétanos.
@resistance|Résistances et bon usage des antibiotiques|Antibiotiques|BLSE, AmpC, carbapénémases, PK/PD, désescalade|résistance blse ampc carbapénémase antibiogramme pkpd désescalade aminoside|bactgn
# L'essentiel
- Avant de prescrire : **est-ce bactérien ? quel foyer ? quel germe ? quel terrain ? ai-je prélevé ?**
- Réévaluer à **48-72 h**, écrire la durée prévue.
- L'antibiotique le plus étroit qui marche est le meilleur.
# Quatre mécanismes
+ Mécanisme|Exemple
+ Enzyme qui détruit|Pénicillinase, BLSE, AmpC, carbapénémase
+ Cible modifiée|PLP2a (SARM), PLP du pneumocoque, van (ERV), gyrase
+ Entrée réduite|Perte de la porine OprD : Pseudomonas résistant à l'imipénème
+ Rejet par efflux|Pseudomonas, tétracyclines, macrolides
La résistance est **naturelle** (toute l'espèce) ou **acquise** (mutation, plasmide). Les plasmides portent souvent plusieurs résistances à la fois.
# Résistances naturelles à savoir
+ Germe|Résiste naturellement à
+ Entérocoque|Céphalosporines, cotrimoxazole en clinique, aminosides (bas niveau)
+ Listeria|Céphalosporines
+ Klebsiella|Amoxicilline
+ Enterobacter|Amoxicilline, amoxicilline-acide clavulanique, C1G
+ Proteus, Serratia|Colistine
+ Pseudomonas|C3G sauf ceftazidime, ertapénème, cotrimoxazole, tigécycline
+ Stenotrophomonas|Carbapénèmes
+ Anaérobes|Aminosides
+ Mycoplasma|Toutes les bêta-lactamines
# BLSE, AmpC, carbapénémases
+ |BLSE|AmpC|Carbapénémase
+ C3G|Non|Non fiable|Non
+ Céfépime|Non|**Oui si sensible**|Non
+ Céfoxitine|**Oui**|Non|Non
+ Inhibiteur (clavulanate)|Bloque|Ne bloque pas|Ne bloque pas
+ Carbapénème|Oui|Oui|Non
- Au laboratoire, la BLSE donne une image en « bouchon de champagne » entre C3G et acide clavulanique.
- AmpC **inductible** : E. cloacae, K. aerogenes, C. freundii. Une C3G peut sélectionner un mutant pendant le traitement.
+ Carbapénémase|Classe|Actif en général
+ KPC|A|Ceftazidime-avibactam, méropénème-vaborbactam
+ NDM, VIM, IMP|B (métallo)|Ceftazidime-avibactam **avec** aztréonam, céfidérocol
+ OXA-48|D|Ceftazidime-avibactam
En Algérie, OXA-48 et NDM ont été décrites chez les entérobactéries, et NDM et OXA-23 chez Acinetobacter.
# Lire un antibiogramme
- **S** : sensible à dose standard. **I** : sensible à **forte posologie**, ce n'est plus « douteux ». **R** : résistant.
- Ne pas choisir la CMI la plus petite : comparer chaque CMI à **son** seuil.
- Vérifier l'espèce et ses résistances naturelles avant le tableau.
# PK/PD
+ Type|Antibiotiques|Conséquence
+ Temps au-dessus de la CMI|Bêta-lactamines|Doses rapprochées, perfusion prolongée
+ Pic sur CMI|Aminosides|Une grosse dose par jour
+ AUC sur CMI|Vancomycine, fluoroquinolones, linézolide|Dose totale du jour, dosages
# Diffusion : les pièges
- **Méninges** : pas de céfazoline, d'aminoside, de daptomycine, d'ertapénème.
- **Poumon** : pas de daptomycine ; aminosides faibles.
- **Prostate** : fluoroquinolone, cotrimoxazole.
- **Abcès** : aminosides inactifs (acide, sans oxygène).
- **Urines** : pas de moxifloxacine ni de tigécycline.
# Quand associer deux antibiotiques
Élargir le spectre dans un choc ; empêcher la résistance (tuberculose, rifampicine, acide fusidique, fosfomycine IV) ; synergie (endocardite à entérocoque) ; bloquer une toxine. Sinon, un seul suffit.
# Relais oral et durée
- Oral dès que : stable, tube digestif fonctionnel, molécule bien absorbée (fluoroquinolones, cotrimoxazole, linézolide, métronidazole, rifampicine, doxycycline).
- Plus la durée est longue, plus la résistance augmente. « Finir la boîte » n'est pas une règle.
# Causes d'échec
Foyer non drainé, mauvais diagnostic, germe non couvert, dose ou diffusion insuffisante, résistance acquise, matériel, **fièvre due au médicament**, autre infection (C. difficile, cathéter).
# Allergie à la pénicilline
Environ 9 patients sur 10 qui se disent allergiques ne le sont pas. Demander : quel signe, quel délai, quelle année, quoi depuis ? Anaphylaxie ou toxidermie grave : avis. L'allergie croisée avec les C3G est rare (environ 2 % ou moins), elle dépend de la chaîne latérale.
! Traiter une colonisation (urines, sécrétions, plaie) fabrique la résistance de demain.
# À retenir
- BLSE dans une infection grave : carbapénème, puis désescalade.
- Toujours demander le type exact de carbapénémase.
`);
// Lecture du format
const COURS=[],cIn=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[(\w+)\|(.+?)\]\]/g,'<a href="#inf-$1">$2</a>');
COURS_TXT.join('').trim().split('\n').forEach(l=>{const k=l[0],x=l.slice(1).trim();if(k=='@'){const [id,t,g,r,y,d]=x.split('|');COURS.push({id,t,g,r,y,d:d.split(','),b:[]});return}const c=COURS[COURS.length-1];if(k=='#'){c.b.push({t:x,l:[]});return}const B=c.b[c.b.length-1].l;if('-+'.includes(k)){const p=B[B.length-1];p&&p.k==k?p.v.push(x):B.push({k,v:[x]})}else B.push({k:k=='!'?'!':'p',v:[k=='!'?x:l]})});
