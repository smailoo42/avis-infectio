// Complément : mêmes formats que data.js et maladies.js
S.push(...lines(`
lactateh|Lactate élevé (plus de 2 mmol/L)|lactatémie hyperlactatémie|x
marbrures|Marbrures ou extrémités froides|temps de recoloration peau marbrée|c
oligurie|Oligurie|diurèse basse anurie|c
polypnee|Polypnée (22/min ou plus)|fréquence respiratoire tachypnée|c
febrecur|Accès de fièvre séparés de jours sans fièvre|fièvre récurrente cyclique|s
parotide|Gonflement de la parotide|oreillons joue|c
dent|Douleur ou infection dentaire|carie abcès dent|s
secroeil|Sécrétions des yeux|conjonctivite collés|c
douleuroeil|Douleur de l'œil|kératite lentilles|s
langue|Langue framboisée|scarlatine kawasaki|c
joues|Joues très rouges|mégalérythème|c
sifflement|Sifflements respiratoires|sibilants wheezing|c
epigastre|Douleur épigastrique|estomac ulcère|s
psoitis|Hanche bloquée en flexion (psoïtis)|psoas|c
choree|Mouvements involontaires|chorée|c
cognitif|Troubles cognitifs progressifs|mémoire démence|c
anginerec|Angine dans les semaines précédentes|streptocoque|t
hypochrome|Tache cutanée insensible|lèpre anesthésie|c
squames|Plaques squameuses ou chute de cheveux|teigne mycose|c
ongle|Ongle épaissi ou décollé|onychomycose|c
pruritvulv|Prurit vulvaire|démangeaison vagin mycose|s
odeurvag|Leucorrhées malodorantes|vaginose|s
condylome|Verrues génitales|crête de coq HPV|c
pruritanal|Prurit anal|vers oxyures|s
violace|Lésions cutanées violacées|kaposi|c
escarrepres|Escarre de décubitus|plaie de pression|c
brulure|Brûlure étendue|brûlé|t
gibier|Contact avec lapin, lièvre ou gibier|chasse|t
puce|Rats ou puces|puce|t
poux|Poux de corps|précarité|t
viandecrue|Viande crue ou mal cuite|porc sanglier|t
pelerin|Pèlerinage ou séjour au Moyen-Orient|hajj omra|t
chameau|Contact avec un dromadaire|chameau|t
oiseaux|Contact avec des oiseaux|perroquet pigeon volaille|t
pancreatite|Pancréatite récente|pancréas|t
dialysep|Dialyse péritonéale|DP|t
greffe|Greffe d'organe ou de moelle|transplanté|t
resrif|Résistance à la rifampicine|PCR MDR|x
tbantec|Tuberculose déjà traitée|rechute échec|t
idr|IGRA ou IDR positif sans maladie|quantiféron tuberculine|x
nodulespulm|Nodules pulmonaires|excavés|x
hypotonie|Nourrisson hypotonique ou refus de téter|geignard|c
arvrec|Antirétroviraux débutés récemment|TAR|t
calcif|Calcifications ou kystes cérébraux|cysticerques|x
antifong|Antigène ou culture fongique positive|mycologie|x
anemiehemo|Anémie hémolytique|schizocytes|x
cardite|Atteinte du cœur ou bloc de conduction|cardite PR|c
`));
G.push(...lines(`
yersp|Yersinia pestis|Bacille Gram −|peste|Ganglion, poumon, sang|Gentamicine ou fluoroquinolone|Doxycycline possible. Isolement et déclaration immédiats.|genta,cipro,levo,doxy
franci|Francisella tularensis|Coccobacille Gram −|tularémie|Peau, ganglion, gorge|Doxycycline ou ciprofloxacine ; gentamicine si grave|Bêta-lactamines inefficaces. Prévenir le laboratoire.|doxy,cipro,genta
lepre_g|Mycobacterium leprae|Mycobactérie|hansen lèpre|Peau, nerfs|Rifampicine, clofazimine et dapsone|Surveiller les réactions et les nerfs.|rifam
bkmdr|M. tuberculosis multirésistant|Mycobactérie|MDR XDR tuberculose résistante|Poumon|Bédaquiline, prétomanide, linézolide et moxifloxacine selon éligibilité|Centre spécialisé. Tester la sensibilité aux fluoroquinolones.|bedaq,linez,moxi
gardn|Flore de vaginose (Gardnerella)|Flore anaérobie|vaginose|Vagin|Métronidazole ou clindamycine|Récidives fréquentes.|metro,clinda
vrs|Virus respiratoire syncytial|Virus|VRS bronchiolite|Bronches|Support|Prévention par vaccin ou anticorps selon l'âge et la disponibilité.|
mers|MERS-CoV|Virus|coronavirus moyen orient|Poumon|Support|Isolement air et contact dès la suspicion.|
oreil|Virus des oreillons|Virus|ourlien|Parotide, testicule, méninges|Symptomatique|Vaccin.|
rubeo|Virus de la rubéole|Virus|rubéole|Peau, fœtus|Symptomatique|Vaccin hors grossesse.|
parvo|Parvovirus B19|Virus|mégalérythème|Peau, moelle, fœtus|Symptomatique ; transfusion ou immunoglobulines selon le cas|Anémie aiguë si hémolyse chronique.|
hpv|Papillomavirus|Virus|HPV condylome|Muqueuse génitale|Traitement local|Vaccin et dépistage du col.|
hhv8|HHV-8|Virus|kaposi|Peau, muqueuses, viscères|Antirétroviraux ; chimiothérapie si forme étendue|Avis spécialisé.|arv
jcv|Virus JC|Virus|LEMP|Cerveau|Restaurer l'immunité|Pas d'antiviral validé.|
mpoxv|Virus mpox|Virus|variole du singe monkeypox|Peau, muqueuses|Symptomatique|Isolement et déclaration.|
polio|Poliovirus|Virus|poliomyélite|Moelle épinière|Support|Toute paralysie flasque aiguë de l'enfant se déclare.|
amaril|Virus de la fièvre jaune|Virus|amaril|Foie, rein|Support|Vaccin.|
trich|Trichomonas vaginalis|Parasite|trichomonose|Vagin, urètre|Métronidazole|Traiter le partenaire.|metro
taenia|Taenia solium|Parasite|cysticercose ténia|Cerveau, muscle|Albendazole avec corticoïdes selon la forme|Fond d'œil avant traitement. Ne pas traiter d'emblée si hypertension intracrânienne.|albend,prazi
trichin|Trichinella|Parasite|trichinellose|Muscle|Albendazole ; corticoïdes si grave|Sanglier ou porc mal cuit.|albend
toxoca|Toxocara|Parasite|larva migrans|Foie, œil, poumon|Albendazole si symptomatique|Avis ophtalmologique si œil.|albend
helmin|Ascaris, oxyures, ankylostomes|Parasite|vers intestinaux ascaridiose oxyurose|Intestin|Albendazole|Traiter la famille si oxyures.|albend
trypa|Trypanosoma brucei|Parasite|maladie du sommeil|Sang, SNC|Fexinidazole selon espèce et stade|Avis spécialisé.|
cryspo|Cryptosporidium, Microsporidies|Parasite|cryptosporidiose|Intestin|Restaurer l'immunité et réhydrater|Demander la recherche au laboratoire.|albend
dermat|Dermatophytes|Filamenteux|teigne trichophyton|Peau, cheveux, ongles|Terbinafine|Teigne : prélèvement mycologique avant traitement.|terbi
histo|Histoplasma|Champignon|histoplasmose|Poumon, moelle, peau|Amphotéricine B liposomale, puis itraconazole|Mime la tuberculose.|ampho
acanth|Acanthamoeba|Parasite|amibe lentilles|Cornée|Collyres spécialisés|Porteur de lentilles.|
`));
A.push(...lines(`
ampsulb|Ampicilline-sulbactam|bl|unacim|200221202 11000010 210100000 22000|Inhalation, abdomen ; à forte dose contre Acinetobacter|Allergie, diarrhée|À adapter|Poumon et tissus|Possible
temo|Témocilline|bl|negaban|000000000 22200000 210100000 00000|Infection urinaire à BLSE, épargne des carbapénèmes|Allergie|À adapter|Urines et sang ; données limitées ailleurs|Données limitées
cefox|Céfoxitine, céfuroxime|bl|mefoxin céphamycine|100211000 21000000 211100000 11000|Prophylaxie, infection urinaire à E. coli BLSE sensible|Digestifs|À adapter|Urines, abdomen|Possible
imirel|Imipénème-relébactam|bl carba|recarbrio|200222201 22210210 221200000 22002|KPC, Pseudomonas très résistant|Convulsions|À adapter|Poumon, abdomen|Données limitées
merovab|Méropénème-vaborbactam|bl carba|vaborem|200222102 22210210 222200000 22001|KPC|Convulsions ; chute du valproate|À adapter|Poumon, urines|Données limitées
dalba|Dalbavancine|gly|xydalba lipoglycopeptide|222222210 00000000 000000000 01000|Relais de longue durée : os, bactériémie contrôlée|Réaction à la perfusion|À adapter|Os ; très longue demi-vie|Données limitées
chlor|Chloramphénicol, thiamphénicol|phe|thiophénicol|111221111 11000000 221111121 11000|Dernier recours selon disponibilité|Aplasie médullaire|Prudence|Excellente : SNC|À éviter
strepto|Streptomycine|ag|aminoside|000000000 10000000 000020000 00020|Brucellose, tuberculose résistante, peste|Oreille, vertige, rein|Espacer et doser|Mauvaise : SNC|Contre-indiquée
bedaq|Bédaquiline, prétomanide|tbr|sirturo BPaLM|000000000 00000000 000000000 00020|Tuberculose multirésistante, toujours en association|QT, foie|Prudence si sévère|Poumon|Prétomanide : non recommandé
flucyt|Flucytosine|fcy|ancotil 5FC|-|Cryptococcose, avec amphotéricine B|Moelle, foie|À adapter et doser|Bonne : SNC|À éviter
terbi|Terbinafine|terb|lamisil|-|Teigne, onychomycose|Foie, goût|Éviter si sévère|Ongles, peau|À éviter
`));
P.push(...lines(`
bedaq|moxi|util|Schéma BPaLM contre la tuberculose multirésistante, avec linézolide. QT additionné : ECG réguliers.
bedaq|linez|syn|Base du schéma BPaLM. Surveiller plaquettes et nerfs.
bedaq|rifam|risk|La rifampicine effondre la bédaquiline : association contre-indiquée.
bedaq|#azo|risk|QT additionné et concentration augmentée.
ampho|flucyt|syn|Association de référence dans la méningite à cryptocoque.
flucyt|fluco|util|Alternative quand l'amphotéricine B n'est pas disponible.
strepto|doxy|syn|Association classique dans la brucellose.
linez|moxi|util|Composants du traitement de la tuberculose multirésistante.
ampsulb|colis|util|Option discutée contre Acinetobacter résistant aux carbapénèmes, sulbactam à forte dose. Avis spécialisé.
`));
W.push(...lines(`
qt|bedaq|allonge le QT.
grossesse|bedaq|prétomanide non recommandé pendant la grossesse.
grossesse|strepto|contre-indiquée : surdité du fœtus.
grossesse|flucyt|à éviter.
grossesse|chlor|à éviter, surtout près du terme.
hepat|terbi|contre-indiquée si maladie du foie active.
nouveaune|chlor|risque de syndrome gris.
`));
D.push(...lines(`
cystiteh|Cystite de l'homme|Urinaire|infection urinaire masculine basse|0|homme3 brulures3 leucocyturie2 hematurie1 retention1|entero efaecalis|ECBU avant tout antibiotique. Bandelette et PSA inutiles|Si c'est supportable: attendre l'ECBU, puis choisir selon l'antibiogramme @amox,fosfot,nitro,pivme ;; Impossible d'attendre: fosfomycine-trométamol, nitrofurantoïne ou pivmécillinam @fosfot,nitro,pivme|7 j ; fosfomycine : 3 doses, à J1, J3 et J5|Fièvre ou frissons : ce n'est plus une cystite, penser à la prostate ou au rein.
pyeloh|Pyélonéphrite de l'homme|Urinaire|infection urinaire masculine fébrile haute PNA|1|homme3 fievre3 lombaire3 leucocyturie2 frissons2 brulures1 vomi1 choc1 lithiase1|entero blse|ECBU. Scanner injecté dans les 48-72 h ; en urgence si sepsis, obstacle, douleur non calmée ou insuffisance rénale|Sans gravité: C3G injectable ; ou fluoroquinolone si aucune prise depuis 6 mois @c3g,cipro,levo ;; Sepsis: C3G avec amikacine en dose unique @c3g,amik ;; Choc avec risque de BLSE: méropénème ou imipénème, avec amikacine en dose unique @mero,imi,amik ;; BLSE à l'antibiogramme: pipéracilline-tazobactam, témocilline, ou céfoxitine si E. coli ou Proteus @piptazo,temo,cefox ;; BLSE, à défaut: ertapénème, sinon méropénème @erta,mero ;; Relais: selon antibiogramme, cotrimoxazole puis fluoroquinolone @sxt,cipro,levo|7 j (bêta-lactamine injectable, fluoroquinolone ou cotrimoxazole), sinon 10 j|Obstacle : drainage urgent. Sans douleur lombaire : penser à la prostatite, 14 j.
epidurite|Abcès épidural rachidien|Neurologie|épidurite compression médullaire|1|dorsal3 fievre2 deficit3 retention2 udvi2 diabete1 catheter1 hemocpos1|sams strepO entero bk bruc|IRM du rachis entier en urgence, hémocultures. PL déconseillée|Urgence: avis neurochirurgical, puis vancomycine avec céfépime ou C3G @vanco,cefep,c3g ;; SAMS prouvé: cloxacilline ou céfazoline @cloxa,cefaz|En général 6 semaines ou plus|Douleur, fièvre et déficit rarement réunis au début. Ne pas attendre la paralysie.
empyemesd|Empyème sous-dural|Neurologie|sous-dural sinusite|1|cephalee3 fievre3 convuls2 deficit3 sinus3 confusion2 raideur1 aigu1|strepO anaer sams|IRM ou scanner injecté|Urgence: neurochirurgie, C3G à forte dose avec métronidazole @c3g,metro|En général 4 à 6 semaines|Complication d'une sinusite frontale du sujet jeune.
thrombocer|Thrombophlébite cérébrale septique|Neurologie|sinus caverneux|1|cephalee3 exophtalmie3 nerfcran3 fievre2 sinus2 vision2 convuls1 mastoide1|sams strepO anaer|Angio-IRM ou angioscanner veineux|Urgence: C3G avec métronidazole, et vancomycine ou linézolide si risque de SARM @c3g,metro,vanco,linez ;; Anticoagulation: à discuter|Au moins 3 à 6 semaines|Atteinte des deux yeux : évoquer le sinus caverneux.
neurobruc|Neurobrucellose|Neurologie|brucella méningite|0|cephalee2 progressif3 betail3 lait3 nerfcran2 lcrlympho3 lcrhypogly2 sueurs2 deficit1 fievre2 cognitif1|bruc|Sérologie sang et LCR, culture prolongée du LCR|Référence: ceftriaxone, doxycycline et rifampicine @c3g,doxy,rifam|Plusieurs mois, selon le LCR|Mime une méningite tuberculeuse. Surdité évocatrice.
neurocyst|Neurocysticercose|Neurologie|taenia épilepsie|0|convuls3 calcif3 cephalee2 viandecrue2 voyagetrop2 lesioncer2 progressif1|taenia|IRM et scanner, sérologie, fond d'œil|Kystes vivants: albendazole avec corticoïdes, antiépileptique @albend ;; Calcifications seules: antiépileptique|10 à 14 j selon la forme|Hypertension intracrânienne : pas d'antiparasitaire d'emblée.
lemp|Leucoencéphalopathie multifocale progressive|Neurologie|LEMP JC|0|cd4bas3 deficit3 cognitif3 progressif3 vision2 cortico1|jcv|IRM, PCR JC dans le LCR|VIH: antirétroviraux @arv ;; Biothérapie: arrêt et avis spécialisé|Selon l'immunité|Pas de fièvre, pas d'effet de masse.
polio_d|Poliomyélite et myélite flasque aiguë|Neurologie|paralysie flasque|1|paraly3 fievre2 nonvacc3 enfant2 voyagetrop1 lcrlympho1|polio entv arbo|Deux prélèvements de selles, IRM, déclaration|Support: surveillance respiratoire|Selon évolution|Paralysie asymétrique, sensibilité conservée.
listsleep|Trypanosomiase africaine|Neurologie|maladie du sommeil|0|voyagetrop3 adpcerv2 comport3 cognitif2 fievrelongue2 progressif2 lcrlympho1|trypa|Parasite dans le sang, le ganglion ou le LCR|Référence: fexinidazole ou autre selon espèce et stade|Selon protocole|Somnolence de jour. Avis d'un centre spécialisé.
raa|Rhumatisme articulaire aigu|Cardio-vasculaire et sang|RAA bouillaud cardite|0|anginerec3 arthralgie3 monoart2 cardite3 souffle2 choree3 enfant2 fievre2 frottement1|strepA|Critères de Jones, ASLO, ECG, échocardiographie|Éradiquer le streptocoque: benzathine benzylpénicilline ou amoxicilline @penig,amox ;; Allergie: macrolide @azithro ;; Inflammation: aspirine ou corticoïdes selon l'atteinte du cœur|Prophylaxie secondaire prolongée, souvent plusieurs années|Arthrites migratrices. Suivre le programme national.
infstim|Infection de pacemaker ou défibrillateur|Cardio-vasculaire et sang|DAI sonde boîtier|1|valve3 fievre2 rougeur2 collection2 hemocpos3 frissons1 vegetation2|sams scn sarm|Hémocultures, ETO, avis cardiologique ; ne pas ponctionner la loge|Après hémocultures: vancomycine @vanco ;; Avec sepsis: ajouter une couverture BGN @cefep ;; Toujours: retrait complet du matériel à discuter|10 à 14 j si loge seule, 4 à 6 semaines si endocardite|Traiter sans retirer le matériel expose à la rechute.
aortite|Anévrisme infectieux ou infection de prothèse vasculaire|Cardio-vasculaire et sang|mycotique aortite|1|fievrelongue2 dorsal2 abdo2 hemocpos3 postop2 frissons1 age501 hemorragie1 lombaire1|salmo sams ricke strepO entero|Angioscanner, TEP-scanner, hémocultures, sérologie de la fièvre Q|Référence: avis vasculaire urgent, C3G avec vancomycine ou daptomycine en attendant @c3g,vanco,dapto|Au moins 6 semaines|Salmonella après 50 ans : chercher une atteinte vasculaire.
hemocneg_d|Endocardite à hémocultures négatives|Cardio-vasculaire et sang|coxiella bartonella|0|hemocneg3 souffle3 vegetation3 fievrelongue2 betail2 chat1 valve2 atbrecent2 embolie1|ricke barto bruc strepO|Sérologies Coxiella, Bartonella, Brucella ; PCR sur valve|Fièvre Q: doxycycline avec hydroxychloroquine @doxy ;; Bartonella: doxycycline avec gentamicine @doxy,genta ;; Brucella: trithérapie avec doxycycline, rifampicine et gentamicine @doxy,rifam,genta|Selon germe, plusieurs mois|Première cause : antibiotique donné avant les prélèvements.
bactgn|Bactériémie à bacille Gram négatif|Cardio-vasculaire et sang|entérobactérie sang|1|hemocpos3 fievre2 frissons3 choc2 lombaire1 hcd1 catheter1 sonde1|entero blse ampc pyo|Chercher la porte d'entrée : urines, bile, abdomen, cathéter|Communautaire stable: C3G @c3g ;; Choc ou BLSE: méropénème, avec amikacine si choc @mero,amik ;; Pseudomonas: céfépime ou ceftazidime @cefep,cefta|7 j si évolution favorable et source contrôlée|Hémocultures de contrôle non systématiques si évolution favorable.
conjonct|Conjonctivite|ORL et œil|yeux rouges|0|oeilrouge3 secroeil3 rhinorrhee1 collectivite1|haemo pneumo sams entv|Clinique ; prélèvement si nouveau-né ou forme sévère|Simple: lavage au sérum physiologique ;; Purulente sévère: collyre antibiotique ;; Gonocoque: ceftriaxone @c3g|7 j environ|Douleur, baisse de vision ou photophobie : ce n'est pas une simple conjonctivite.
keratite|Kératite infectieuse|ORL et œil|abcès cornée lentilles|1|douleuroeil3 oeilrouge3 vision3 photophobie2|pyo hsv sams acanth|Avis ophtalmologique immédiat, grattage de cornée|Bactérienne: collyres antibiotiques renforcés ;; Herpétique: aciclovir @aciclo|Selon évolution|Pas de collyre corticoïde sans ophtalmologiste.
choriotoxo|Choriorétinite toxoplasmique|ORL et œil|uvéite postérieure|0|vision3 oeilrouge1 chat1 douleuroeil1 cd4bas1|toxo|Fond d'œil, sérologie, ponction oculaire selon le cas|Si vision menacée: cotrimoxazole ou pyriméthamine avec sulfadiazine @sxt|Environ 6 semaines|Uvéite : chercher aussi syphilis et tuberculose.
abcesdent|Abcès dentaire ou cellulite faciale|ORL et œil|dent odontogène|0|dent3 trismus2 fievre1 adp1 collection2 torticolis1|strepO anaer|Panoramique dentaire, scanner si extension|Toujours: traitement de la dent et drainage ;; Fièvre, extension ou terrain fragile: amoxicilline @amox ;; Échec ou cellulite: amoxicilline-acide clavulanique @amoxclav|7 j environ|Atteinte du plancher buccal : urgence.
oreillons|Oreillons|ORL et œil|ourlienne parotidite|0|parotide3 fievre2 bourse2 cephalee1 nonvacc2 collectivite2 raideur1|oreil|PCR salivaire, IgM|Symptomatique: antalgiques|Environ 10 j|Complications : orchite, méningite, surdité.
parotidite|Parotidite bactérienne|ORL et œil|suppurée salivaire|0|parotide3 fievre2 age502 hospi1 rougeur1 collection1|sams strepA anaer|Pus au canal de Sténon, échographie|Référence: amoxicilline-acide clavulanique @amoxclav|7 à 10 j|Sujet âgé déshydraté. Réhydrater.
retroph|Abcès rétropharyngé|ORL et œil|enfant torticolis|1|torticolis3 fievre3 dysphagie3 enfant2 odyno2 dyspnee1|strepA sams anaer|Scanner injecté du cou|Référence: amoxicilline-acide clavulanique, ou C3G avec métronidazole @amoxclav,c3g,metro|10 à 14 j|Risque respiratoire : milieu hospitalier.
bronchite|Bronchite aiguë|Respiratoire|toux virale|0|toux3 rhinorrhee1 fievre1 crachat1 asthenie1|flu vrs covid|Clinique ; radiographie si doute sur une pneumonie|Cas général: pas d'antibiotique|Toux jusqu'à 3 semaines|Un crachat coloré ne prouve pas une infection bactérienne.
ddb|Dilatation des bronches surinfectée|Respiratoire|bronchectasies mucoviscidose|0|bpco3 crachat3 hemopt2 toux3 touxlong2|haemo pyo pneumo sams|Culture des crachats, scanner|Sans Pseudomonas: amoxicilline-acide clavulanique @amoxclav ;; Pseudomonas: selon antibiogramme @cipro,cefta|Souvent 14 j|Rechercher mycobactéries atypiques et aspergillose.
tbmdr|Tuberculose multirésistante|Respiratoire|MDR XDR résistante|0|resrif3 tbantec3 touxlong2 contagebk2 amaigri1 caverne2 hemopt1|bkmdr|PCR de résistance, antibiogramme complet, ECG, test VIH|Centre spécialisé: bédaquiline, prétomanide, linézolide et moxifloxacine si éligible @bedaq,linez,moxi|6 mois pour ce schéma, plus pour les autres|Ne jamais ajouter un seul médicament à un traitement en échec. Isolement air.
itl|Infection tuberculeuse latente|Respiratoire|ITL prévention quantiféron|0|idr3 contagebk3 vihpos1 cortico2 greffe1|bk|Éliminer une tuberculose maladie : clinique et radiographie. Adulte : IDR de 15 mm ou plus, retenue ; 14 mm ou moins, demander un IGRA|Référence: isoniazide avec rifampicine 3 mois @inh,rifam ;; Hépatite ou risque d'hépatite, ou VIH sous antirétroviraux: isoniazide seul 6 mois @inh|3 mois à deux médicaments, 6 mois si isoniazide seul|Dépister avant un anti-TNF. Une fièvre ou une toux impose d'abord d'exclure la maladie.
aspchron|Aspergillose pulmonaire chronique|Respiratoire|aspergillome|0|hemopt3 tbantec3 touxlong2 caverne3 amaigri2 bpco1 progressif2|asper|Scanner, sérologie Aspergillus, culture|Symptomatique: voriconazole ou itraconazole @vorico ;; Aspergillome simple qui saigne: chirurgie ou embolisation|Au moins 6 mois si traitement|Hémoptysie après tuberculose guérie : y penser.
mntpoum|Mycobactériose pulmonaire atypique|Respiratoire|avium kansasii MNT|0|touxlong3 bpco2 progressif2 amaigri2 caverne1 nodulespulm2 sueurs1|mac|Plusieurs crachats positifs, scanner|MAC: azithromycine, éthambutol et rifampicine @azithro,emb,rifam|12 mois après négativation des cultures|Une seule culture positive ne suffit pas toujours pour traiter.
psittacose|Psittacose|Respiratoire|ornithose chlamydia psittaci|0|oiseaux3 fievre2 cephalee2 toux2 brady1 cytolyse1 rxinter1|atyp|PCR respiratoire, sérologie|Référence: doxycycline @doxy ;; Alternative: azithromycine @azithro|10 à 14 j|Demander le contact avec les oiseaux.
mers_d|MERS-CoV|Respiratoire|coronavirus dromadaire|1|chameau3 pelerin3 fievre2 dyspnee3 toux2 hypox2 diarrhee1|mers covid flu|Isoler, PCR des voies basses, laboratoire de référence|Support: oxygène et réanimation|Selon évolution|Délai de 14 jours après le retour. Chercher aussi grippe et pneumocoque.
hpylori|Infection à Helicobacter pylori|Digestif et foie|gastrite ulcère|0|epigastre3 vomi1 paleur1|hpyl|Test respiratoire ou biopsies avec antibiogramme|Probabiliste: quadrithérapie avec bismuth, métronidazole et tétracycline @metro ;; Selon antibiogramme: trithérapie avec amoxicilline @amox|10 j avec bismuth, 14 j si schéma concomitant|Contrôler la guérison par test respiratoire à distance.
tiac|Toxi-infection alimentaire|Digestif et foie|TIAC intoxication|0|oeuf3 vomi3 diarrhee2 abdo2 collectivite2 aigu2 fievre1|sams salmo campy anaer|Enquête alimentaire, coproculture|Cas général: réhydratation|1 à 3 j|Délai de 1 à 6 h : toxine. Signes nerveux : botulisme. Déclaration.
shu|Syndrome hémolytique et urémique|Digestif et foie|E. coli shigatoxine|1|sang3 anemiehemo3 ira3 thrombopenie3 enfant2 paleur2 abdo1 convuls1|entero|Schizocytes, recherche de shigatoxine|Urgence: soins de support, dialyse si besoin|Selon évolution|Éviter antibiotiques, ralentisseurs du transit et AINS au stade de diarrhée.
colamib|Colite amibienne|Digestif et foie|dysenterie amibiase|0|sang3 abdo2 voyagetrop2 eaurisk2 progressif2|amib|Selles fraîches, antigène ou PCR|Référence: métronidazole, puis amoebicide de contact @metro|7 à 10 j|Pas de fièvre le plus souvent. À exclure avant des corticoïdes pour une colite.
yersinio|Yersiniose|Digestif et foie|pseudo-appendicite iléite|0|fid3 fievre2 diarrhee2 monoart1 viandecrue2 enfant1|yers|Coproculture sur milieu adapté, PCR|Bénin: symptomatique ;; Grave ou terrain fragile: ciprofloxacine ou C3G @cipro,c3g|5 à 7 j|Mime l'appendicite. Érythème noueux possible.
pancinf|Nécrose pancréatique infectée|Digestif et foie|coulée|1|pancreatite3 fievre3 abdo3 choc2 hla1 hospi1|entero bacte efaecalis efaecium candida|Scanner injecté : gaz dans la nécrose|Référence: méropénème, imipénème ou pipéracilline-tazobactam @mero,imi,piptazo ;; Toujours: drainage à discuter|Selon drainage|Pas d'antibiotique préventif dans la pancréatite sans infection.
absplen|Abcès de la rate|Digestif et foie|splénique|1|fievre3 splenomeg2 abdo2 souffle2 hemocpos2 udvi1 frissons1|sams strepO entero salmo|Scanner, échocardiographie|Selon germe: large spectre, puis ciblé @piptazo,c3g,metro ;; Drainage ou splénectomie: à discuter|4 à 6 semaines|Chercher une endocardite.
psoas|Abcès du psoas|Digestif et foie|psoïtis|1|psoitis3 fievre3 lombaire3 dorsal2 fid1 fig1 collection2|sams entero bk bacte|Scanner ou IRM, ponction|Référence: drainage, C3G avec métronidazole, et antistaphylococcique @c3g,metro,cefaz|3 à 6 semaines|Chercher spondylodiscite, tuberculose et foyer digestif.
abcanal|Abcès anal|Digestif et foie|marge anale périanal|0|collection3 rougeur2 fievre1 diabete1|entero bacte|Clinique|Toujours: drainage chirurgical ;; Terrain fragile ou cellulite: amoxicilline-acide clavulanique @amoxclav|5 j environ si indiqué|Neutropénique ou diabétique : risque de gangrène périnéale.
hepbchron|Hépatite B chronique|Digestif et foie|AgHBs|0|cytolyse2 asthenie1 transfusion2 hepatomeg1 rapport1|vhb|AgHBe, ADN VHB, VHD, élastographie, VIH, VHC|Si indiqué: ténofovir ou entécavir @tenof|Prolongé|Avant immunosuppression : prévenir la réactivation. Dépister le cancer du foie.
hepcchron|Hépatite C chronique|Digestif et foie|VHC|0|cytolyse2 transfusion3 udvi3 asthenie1 purpura1|vhc vhb|PCR VHC, élastographie, VHB, interactions|Référence: sofosbuvir-velpatasvir ou autre antiviral direct @sofo|8 à 12 semaines|Vérifier l'AgHBs avant. Cirrhose : surveillance du foie à vie.
helmint|Vers intestinaux|Digestif et foie|ascaris oxyure ankylostome ténia|0|pruritanal3 eosino2 abdo1 enfant2 eaurisk1 paleur1|helmin taenia|Scotch-test, parasitologie des selles|Référence: albendazole @albend ;; Ténia: praziquantel @prazi|1 à 3 j, à répéter si oxyures|Oxyures : traiter toute la famille.
crypsporid|Cryptosporidiose et microsporidiose|Digestif et foie|diarrhée sida|0|diarrheechr3 cd4bas3 amaigri2 malabs1 greffe2|cryspo|Recherche ciblée dans les selles, PCR|Référence: antirétroviraux et réhydratation @arv ;; Certaines microsporidies: albendazole @albend|Selon l'immunité|L'examen standard des selles ne les cherche pas toujours.
perdp|Péritonite sur dialyse péritonéale|Digestif et foie|DP|1|dialysep3 abdo3 fievre2|scn sams entero pyo candida|Liquide trouble : cellules, Gram, culture|Référence: céfazoline ou vancomycine, avec ceftazidime ou céfépime, dans le dialysat @cefaz,vanco,cefta,cefep|14 à 21 j|Champignon : retirer le cathéter.
pyelemph|Pyélonéphrite emphysémateuse|Urinaire|gaz rein diabète|1|diabete3 lombaire3 fievre3 choc3 ira2 confusion1|entero blse|Scanner en urgence|Urgence: drainage ou néphrectomie, avec méropénème et amikacine @mero,amik|Au moins 14 j|Diabétique avec pyélonéphrite grave : scanner systématique.
candidurie|Candidurie|Urinaire|levures urines|0|sonde3 antifong2 hospi2 atbrecent2 diabete1|candida candidaR|Changer la sonde et répéter|Sans signe: pas d'antifongique ;; Symptomatique, geste urologique ou neutropénie: fluconazole si sensible @fluco|14 j si traité|Les échinocandines passent mal dans les urines.
cystrecid|Cystites récidivantes|Urinaire|répétition|0|brulures3 leucocyturie2 atbrecent2|entero|ECBU, recherche d'un facteur favorisant|Crise: fosfomycine ou pivmécillinam @fosfot,pivme ;; Prévention: boissons, œstrogènes locaux après la ménopause, antibiotique en dernier|Selon molécule|Ne pas donner de nitrofurantoïne au long cours.
prostchr|Prostatite chronique|Urinaire|récidive|0|homme3 pelvien2 brulures2 progressif2 leucocyturie1|entero efaecalis atyp|ECBU répétés, échographie|Germe prouvé: cotrimoxazole ou fluoroquinolone @sxt,cipro,levo|4 à 6 semaines|Beaucoup de douleurs pelviennes chroniques ne sont pas infectieuses.
vaginose|Vaginose bactérienne|Génital et IST|gardnerella|0|odeurvag3 leucorrhee3|gardn|pH supérieur à 4,5, clue-cells|Référence: métronidazole @metro ;; Alternative: clindamycine locale @clinda|7 j|À traiter si symptômes. Peu ou pas de prurit.
candvag|Candidose vulvovaginale|Génital et IST|mycose vaginale|0|pruritvulv3 leucorrhee3 atbrecent2 diabete1 grossesse1|candida candidaR|Clinique, prélèvement si récidive|Simple: antifongique local ;; Alternative hors grossesse: fluconazole en dose unique @fluco|1 à 7 j|Récidives : diabète, VIH, C. glabrata.
trichomo|Trichomonose|Génital et IST|trichomonas|0|leucorrhee3 pruritvulv3 odeurvag2 rapport3 brulures1|trich|PCR ou examen à l'état frais|Référence: métronidazole @metro|7 j ou dose unique selon la recommandation|Traiter les partenaires et chercher les autres IST.
mgen|Infection à Mycoplasma genitalium|Génital et IST|urétrite persistante|0|ecoulement3 rapport3 brulures2 atbrecent2 pelvien1|atyp|PCR avec résistance aux macrolides|Sensible: azithromycine sur plusieurs jours @azithro ;; Résistant: moxifloxacine @moxi|5 à 7 j|Urétrite qui persiste après doxycycline. Pas de dépistage systématique.
condyl|Condylomes|Génital et IST|HPV verrues|0|condylome3 rapport2|hpv|Clinique ; examen du col et de l'anus selon le terrain|Local: cryothérapie, imiquimod, laser|Selon évolution|Vérifier syphilis (condylomes plans) et VIH.
bartho|Bartholinite|Génital et IST|abcès vulve|0|collection3 rougeur1 rapport1 leucorrhee1|gono atyp entero anaer|PCR gonocoque et Chlamydia, culture|Toujours: drainage ;; Cellulite ou terrain fragile: amoxicilline-acide clavulanique @amoxclav|5 à 7 j si indiqué|Après 40 ans, surveiller : éliminer une tumeur.
mpox_d|Mpox|Génital et IST|variole du singe|0|vesicules3 ulcere2 adp3 fievre2 rapport2 voyagetrop2 adpinguin2 paumes1|mpoxv|PCR sur une lésion|Symptomatique: antalgie et soins locaux ;; Forme grave: avis spécialisé|2 à 4 semaines|Isolement et déclaration. Chercher les autres IST et le VIH.
toxogross|Toxoplasmose pendant la grossesse|Génital et IST|fœtus séroconversion|0|grossesse3 chat2 adp2 viandecrue2 asthenie1|toxo|IgG, IgM, avidité, sérologie précédente, avis spécialisé|Séroconversion: spiramycine ou pyriméthamine avec sulfadiazine selon le terme|Selon le terme|Dater l'infection avant de traiter.
infmatfoet|Éruption ou contage pendant la grossesse|Génital et IST|rubéole CMV parvovirus varicelle|1|grossesse3 eruption3 fievre1 collectivite2 nonvacc2 vesicules2 joues1|rubeo cmv parvo vzv rougeole trepo|Sérologies comparées, avis obstétrical|Varicelle récente: aciclovir ou valaciclovir @aciclo ;; Contage varicelle ou rougeole sans immunité: immunoglobulines ;; Syphilis: benzathine benzylpénicilline @penig|Selon cause|Isoler de la maternité. Vaccins vivants contre-indiqués.
lymphangite|Lymphangite aiguë|Peau et tissus mous|traînée rouge|0|rougeur3 plaie2 adp2 fievre2|strepA sams|Clinique|Référence: amoxicilline, ou céfazoline si staphylocoque suspect @amox,cefaz|7 j environ|Chercher la porte d'entrée.
pyomyo|Pyomyosite|Peau et tissus mous|abcès musculaire|1|mollet2 fievre3 collection2 impotence2 cpk1 vihpos1 voyagetrop1 diabete1|sams strepA|IRM ou scanner, ponction|Référence: drainage et cloxacilline ou céfazoline @cloxa,cefaz ;; SARM: vancomycine @vanco|2 à 4 semaines|CPK souvent normales.
phlegmonmain|Phlegmon des gaines de la main|Peau et tissus mous|panaris|1|plaie3 rougeur2 douleurdispro2 morsure1 collection2 impotence1|sams strepA paste|Avis chirurgical le jour même|Urgence: lavage chirurgical, amoxicilline-acide clavulanique @amoxclav|7 à 14 j|Douleur à l'extension du doigt : bloc sans attendre.
escinf|Escarre infectée|Peau et tissus mous|plaie de pression|0|escarrepres3 fievre2 collection1 osvisible2 plaie1 rougeur1|sams entero anaer pyo|Prélèvement profond, biopsie osseuse si ostéite|Sepsis: pipéracilline-tazobactam, avec vancomycine si SARM @piptazo,vanco ;; Sans infection: soins locaux et décharge|7 à 14 j, plus si ostéite opérée|Toute escarre est colonisée : ne pas traiter l'écouvillon.
brulinf|Brûlure infectée|Peau et tissus mous|brûlé|1|brulure3 fievre2 choc2 plaie1 hospi1|sams pyo acineto strepA candida|Biopsies cutanées, hémocultures|Sepsis: selon colonisation, bêta-lactamine anti-Pseudomonas avec vancomycine @piptazo,cefep,mero,vanco|Selon évolution|La fièvre seule est banale chez le grand brûlé. Doses souvent à augmenter.
ecthyma|Ecthyma gangréneux|Peau et tissus mous|pseudomonas peau|1|neutropen3 bulles3 fievre3 choc2|pyo|Hémocultures, biopsie|Urgence: céfépime, ceftazidime ou méropénème, avec amikacine @cefep,cefta,mero,amik|Selon évolution|Tache rouge qui devient noire : traiter comme une bactériémie.
teigne|Teigne et dermatophyties|Peau et tissus mous|mycose cuir chevelu|0|squames3 enfant2 prurit2 ongle2 chat1|dermat|Prélèvement mycologique|Cuir chevelu ou ongle: terbinafine ou griséofulvine selon l'espèce @terbi ;; Peau: antifongique local|4 à 8 semaines, plus si ongles|Une plaque inflammatoire du cuir chevelu peut être une teigne, pas un abcès.
mycetome|Mycétome|Peau et tissus mous|pied de madura|0|fistule3 progressif3 sahara2 nodulec2 trauma1|nocar actino|Grains : couleur, culture, histologie ; IRM|Bactérien: cotrimoxazole avec amikacine @sxt,amik ;; Fongique: azolé et chirurgie @vorico|Plusieurs mois|Pied gonflé peu douloureux avec grains.
lepre|Lèpre|Peau et tissus mous|hansen|0|hypochrome3 progressif3 voyagetrop2 nodulec1 deficit1|lepre_g|Biopsie cutanée, frottis|Référence: rifampicine, clofazimine et dapsone @rifam|6 à 12 mois selon la forme|Palper les nerfs. Réaction douloureuse : corticoïdes.
arthreact|Arthrite réactionnelle|Os et articulations|reiter|0|monoart2 arthralgie2 diarrhee1 oeilrouge2 ecoulement2 sacro1 rapport1|atyp campy salmo shig yers|Ponction pour éliminer une arthrite septique, PCR Chlamydia|Référence: anti-inflammatoire ;; Chlamydia prouvé: doxycycline @doxy|Semaines à mois|Culture articulaire stérile, 1 à 4 semaines après l'infection.
bursite|Bursite septique|Os et articulations|hygroma coude genou|0|rougeur2 collection3 trauma1 fievre1 plaie1|sams strepA|Ponction de la bourse|Référence: cloxacilline ou céfazoline, puis relais oral @cloxa,cefaz,clinda|10 à 14 j|Mobilité de l'articulation conservée, contrairement à l'arthrite.
tbosseuse|Tuberculose ostéo-articulaire|Os et articulations|BK articulation|0|monoart3 progressif3 crpbasse2 contagebk2 amaigri1 fistule2 sueurs1|bk|Biopsie synoviale : histologie, PCR, culture|Référence: isoniazide, rifampicine, pyrazinamide 2 mois, avec éthambutol sauf forme simple et germe sensible, puis isoniazide et rifampicine @inh,rifam,pza,emb|6 mois au moins ; certains experts vont à 9 mois ou plus. Enfant : 12 mois|Monoarthrite traînante : jamais de corticoïde local avant d'éliminer.
materiel|Infection sur matériel d'ostéosynthèse|Os et articulations|plaque clou fracture|1|prothese3 postop3 plaie2 fistule2 collection2 fievre1 trauma1|sams scn entero pyo|Prélèvements opératoires multiples|Après prélèvements: vancomycine avec céfépime ou pipéracilline-tazobactam @vanco,cefep,piptazo ;; Relais staphylocoque sensible: lévofloxacine avec rifampicine @levo,rifam|6 à 12 semaines|Conserver le matériel si récent et fracture non consolidée.
fievrerec|Fièvre récurrente à Borrelia|Zoonoses et voyage|hispanica crocidurae|0|febrecur3 fievre2 tique2 cephalee2 poux2 splenomeg1 thrombopenie2 arthralgie1 ictere1 rongeur1|borr|Frottis pendant la fièvre, PCR|Référence: doxycycline @doxy ;; Atteinte nerveuse: ceftriaxone @c3g|7 à 10 j|Surveiller les premières heures : réaction de Jarisch-Herxheimer.
typhusm|Typhus murin et épidémique|Zoonoses et voyage|rickettsia typhi prowazekii|0|fievre3 cephalee3 eruption2 puce3 poux3 cytolyse2 thrombopenie1 confusion1 arthralgie1|ricke|Sérologie, PCR|Référence: doxycycline @doxy|Environ 7 j|Pas de croûte noire. Traiter sans attendre la sérologie.
tularemie|Tularémie|Zoonoses et voyage|francisella lièvre|0|gibier3 adp3 plaie2 tique2 fievre2 odyno1|franci|Sérologie, PCR ; prévenir le laboratoire|Référence: doxycycline ou ciprofloxacine @doxy,cipro ;; Grave: gentamicine @genta|14 j, selon molécule|Ganglion qui résiste aux bêta-lactamines.
peste|Peste|Zoonoses et voyage|yersinia pestis bubon|1|puce3 adpinguin3 adp2 fievre3 choc2 hemopt2 aigu2|yersp|Isolement, ponction du bubon, laboratoire de référence|Urgence: gentamicine ou fluoroquinolone, sans attendre @genta,cipro,levo ;; Alternative: doxycycline @doxy|10 à 14 j|Forme pulmonaire très contagieuse. Déclaration immédiate, contacts à traiter.
fievrejaune|Fièvre jaune|Zoonoses et voyage|amaril|1|voyagetrop3 ictere3 fievre3 hemorragie3 ira2 nonvacc2 cytolyse3 vomi1 brady1|amaril|PCR, sérologie ; éliminer paludisme et hépatites|Support: réanimation|Selon évolution|Vaccin avant le départ. Déclaration.
trichinel|Trichinellose|Zoonoses et voyage|trichine|0|viandecrue3 eosino3 cpk3 arthralgie2 fievre2 diarrhee1 exophtalmie1|trichin|Éosinophiles, CPK, sérologie|Référence: albendazole, corticoïdes si grave @albend|10 à 15 j|Œdème des paupières et douleurs musculaires.
toxocarose|Toxocarose|Zoonoses et voyage|larva migrans viscérale|0|eosino3 chien2 enfant2 toux1 hepatomeg2 vision1 prurit1|toxoca|Sérologie avec confirmation|Symptomatique: albendazole @albend|5 à 15 j|Éosinophilie avec enfant au contact de chiens.
reviviscence|Fièvre inexpliquée prolongée|Zoonoses et voyage|FUO bilan|0|fievrelongue3 hemocneg2 amaigri1 sueurs1 splenomeg1|bk bruc ricke leishm hsv|Reprendre l'histoire et l'examen, sérologies Brucella, fièvre Q, VIH, CMV, EBV ; ETT, scanner, TEP-scanner, biopsies|Patient stable: ne pas traiter à l'aveugle|Selon cause|Trois groupes : infections, maladies inflammatoires, cancers. Revoir les médicaments.
iris|Syndrome de restauration immunitaire|VIH et immunodépression|IRIS|0|arvrec3 vihpos3 fievre2 adp2 cd4bas2 cephalee1 dyspnee1|bk crypto mac cmv|Éliminer échec, résistance et nouvelle infection|Référence: continuer les antirétroviraux et traiter l'infection @arv ;; Forme sévère de tuberculose: corticoïdes|Selon évolution|Aggravation paradoxale dans les premières semaines à mois.
kaposi|Maladie de Kaposi|VIH et immunodépression|HHV8|0|violace3 vihpos3 cd4bas2 hemopt1 greffe2|hhv8|Biopsie|VIH: antirétroviraux @arv ;; Étendue ou viscérale: chimiothérapie, avis spécialisé|Selon évolution|Éviter les corticoïdes.
histo_d|Histoplasmose disséminée|VIH et immunodépression|histoplasma|1|cd4bas3 fievrelongue2 voyagetrop3 pancyto2 hepatomeg2 splenomeg2 nodulec1 ferritine1 rxinter1|histo|Antigène, myélogramme, culture|Référence: amphotéricine B liposomale, puis itraconazole @ampho|12 mois|Mime une tuberculose disséminée.
enteroneut|Entérocolite du neutropénique|VIH et immunodépression|typhlite|1|neutropen3 fid3 abdo3 fievre3 diarrhee2 sang1|entero pyo bacte cdiff|Scanner, toxine de C. difficile|Référence: pipéracilline-tazobactam, ou céfépime avec métronidazole @piptazo,cefep,metro ;; Choc: méropénème @mero|Selon évolution|Pas de coloscopie ni lavement. Avis chirurgical.
fievregreffe|Fièvre du greffé|VIH et immunodépression|transplanté|1|greffe3 fievre3 cortico2 dyspnee1 diarrhee1 leucopenie1|cmv entero pjp nocar bk asper|Hémocultures, ECBU, PCR CMV et EBV, scanner|Sepsis: large spectre selon colonisation @piptazo,mero ;; CMV: ganciclovir @gancic|Selon cause|Le délai depuis la greffe oriente. Vérifier les interactions avec les immunosuppresseurs.
scarlatine|Scarlatine|Pédiatrie et nouveau-né|streptocoque éruption|0|eruption3 langue3 odyno3 fievre3 enfant3 erythroderm1 vomi1|strepA|Test rapide streptocoque|Référence: amoxicilline @amox ;; Allergie: azithromycine @azithro|6 j|Langue framboisée et peau rugueuse. Autour de la bouche, peau pâle.
kawasaki|Maladie de Kawasaki|Pédiatrie et nouveau-né|vascularite enfant|1|enfant3 fievre3 langue3 oeilrouge3 eruption2 adp2 erythroderm2 fievrelongue1||Échocardiographie, bilan inflammatoire|Urgence: immunoglobulines IV et aspirine|Avant le 10e jour si possible|Fièvre de 5 jours ou plus chez l'enfant : y penser. Formes incomplètes avant 1 an.
megaleryth|Mégalérythème épidémique|Pédiatrie et nouveau-né|cinquième maladie parvovirus|0|joues3 eruption2 enfant2 collectivite1 arthralgie1 paleur1|parvo|Clinique ; PCR ou IgM si grossesse ou anémie|Symptomatique: aucun traitement|1 à 3 semaines|Dangereux si grossesse ou hémolyse chronique.
piedmain|Syndrome pieds-mains-bouche|Pédiatrie et nouveau-né|coxsackie|0|vesicules3 paumes3 enfant3 odyno2 fievre1 collectivite2|entv|Clinique|Symptomatique: antalgie, hydratation|Environ 7 j|Surveiller la déshydratation.
bronchiolite|Bronchiolite du nourrisson|Pédiatrie et nouveau-né|VRS|1|nouveaune3 sifflement3 dyspnee3 rhinorrhee3 toux2 hypox2|vrs|Clinique|Support: lavage du nez, oxygène, fractionner les repas|Environ 2 semaines|Pas d'antibiotique ni de corticoïde de routine. Avant 2 mois : hospitaliser facilement.
sepsisneo|Infection bactérienne néonatale|Pédiatrie et nouveau-né|nouveau-né streptocoque B sepsis néonatal|1|nouveaune3 fievre2 hypotonie3 choc2 dyspnee2 ictere1 convuls1|strepA entero listeria|Hémoculture, PL, CRP répétée|Précoce: amoxicilline avec gentamicine @amox,genta ;; Suspicion de méningite: ajouter céfotaxime @c3g ;; Herpès possible: aciclovir @aciclo|Selon hémoculture et LCR|Toute fièvre avant 1 mois est une urgence hospitalière. Ceftriaxone à éviter.
epidermolyse|Épidermolyse staphylococcique|Pédiatrie et nouveau-né|SSSS exfoliation|1|enfant3 erythroderm3 bulles2 fievre2 croutesm1|sams|Prélèvement du foyer : nez, ombilic, peau|Référence: cloxacilline ou céfazoline, avec clindamycine à discuter @cloxa,cefaz,clinda|7 à 10 j|Muqueuses respectées, contrairement au syndrome de Lyell.
iu_enfant|Pyélonéphrite de l'enfant|Pédiatrie et nouveau-né|nourrisson fièvre|1|enfant3 fievre3 leucocyturie3 vomi2 abdo1 lombaire1 nouveaune1|entero blse|ECBU de bonne qualité, échographie|Moins de 3 mois ou grave: hospitalisation, C3G avec amikacine @c3g,amik ;; Autres: C3G injectable puis relais oral @c3g,cefix|10 j environ|Fièvre isolée du nourrisson : penser aux urines.
`));
