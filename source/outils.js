// COMPARAISONS : maladie A | maladie B | ce qui tranche
const CMP=lines(`
mening_tb|neurobruc|Bétail ou lait cru, surdité et sueurs orientent vers Brucella : sérologie dans le sang ET le LCR. Contage, radiographie anormale et hyponatrémie orientent vers la tuberculose : PCR et culture sur un grand volume de LCR. Le LCR standard ne les sépare pas.
meningite|meninvirale|LCR : polynucléaires, glucose bas et protéines hautes pour la bactérienne ; lymphocytes et glucose normal pour la virale. Une bactérienne débutante ou déjà traitée peut être trompeuse : en cas de doute, traiter.
meningite|mening_tb|Heures à jours pour la bactérienne, semaines pour la tuberculeuse. LCR lymphocytaire avec glucose bas : tuberculose, Listeria ou cryptocoque. Une bactérienne déjà traitée peut ressembler.
mening_tb|cryptomen|Antigène cryptocoque dans le sang et le LCR : rapide et très fiable. Pression d'ouverture très élevée avec CD4 bas : cryptocoque. Les deux peuvent coexister chez un patient VIH.
encephherp|listeriose|IRM : temporale pour l'herpès, tronc cérébral pour Listeria. PCR HSV du LCR et hémocultures. En attendant, aciclovir et amoxicilline peuvent être donnés ensemble.
toxocer|abcescer|CD4 inférieurs à 200, lésions multiples et sérologie toxoplasme positive : toxoplasmose, traitement d'épreuve. Lésion unique avec foyer dentaire ou ORL et restriction en diffusion : abcès, ponction.
toxocer|lemp|Toxoplasmose : prise de contraste en anneau et effet de masse. LEMP : lésion de la substance blanche sans effet de masse. PCR JC dans le LCR.
spondylo|pott|Germe pyogène : semaines, CRP élevée, disque atteint tôt. Tuberculose : mois, gros abcès froids, disque longtemps respecté. La biopsie avec culture, PCR et histologie tranche.
spondylo|epidurite|Tout déficit moteur, sensitif ou sphinctérien impose une IRM immédiate du rachis entier. L'épidurite peut compliquer une spondylodiscite.
pott|brucellose|Brucella : lombaire, sacro-iliite, bétail ou lait cru, sérologie. Tuberculose : dorsale, destruction, abcès froids. Biopsie si la sérologie ne suffit pas.
arthrite|arthreact|Toute monoarthrite aiguë se ponctionne : la culture tranche. Diarrhée ou urétrite 1 à 4 semaines avant, plusieurs articulations et culture stérile : réactionnelle.
erysipele|necrosante|Douleur disproportionnée, bulles, nécrose, crépitation, choc ou extension en quelques heures : nécrosante. Le doute se lève au bloc, pas à l'imagerie.
pac|tuberculose|Toux de plus de 2 semaines, sueurs, amaigrissement, sommets ou caverne : tuberculose, isoler et faire une PCR. Éviter les fluoroquinolones, qui masquent le diagnostic.
pac|legionellose|Diarrhée, confusion, hyponatrémie, exposition à l'eau en aérosol ou échec d'une bêta-lactamine : antigène urinaire et PCR respiratoire.
pac|grippe|Contexte épidémique, début brutal et myalgies : grippe, PCR. Une rechute de fièvre avec foyer évoque une surinfection bactérienne.
grippe|covid_d|La clinique ne suffit pas : PCR combinée. Le choix du traitement dépend du virus et de la gravité.
pneumocystose|miliaire_d|Pneumocystose : verre dépoli et hypoxémie d'effort, LBA avec PCR. Miliaire : petits nodules diffus, chercher le bacille partout, dont fond d'œil et LCR.
tuberculose|aspchron|Antécédent de tuberculose guérie, boule dans une caverne, hémoptysie : sérologie Aspergillus. Toujours éliminer une rechute par cultures.
tuberculose|abcespoum|Haleine fétide, fausse route, mauvais état dentaire et niveau liquide : abcès. Faire quand même trois recherches de bacille.
abcesfoiep|amibefoie|Séjour en zone d'endémie, homme jeune, abcès unique : amibiase, sérologie. Sujet âgé, diabète, bile malade ou abcès multiples : pyogènes, hémocultures et ponction.
amibefoie|hydatique|Fièvre et douleur aiguë : abcès. Kyste à paroi, sans fièvre : hydatique, sérologie AVANT toute ponction.
angiocholite|cholecystite|Ictère, frissons et voies biliaires dilatées : angiocholite, drainage. Signe de Murphy sans ictère, paroi vésiculaire épaissie : cholécystite.
typhoide|brucellose|Typhoïde : fièvre en plateau, signes digestifs, eau à risque. Brucellose : fièvre ondulante, sueurs, douleurs articulaires, bétail. Hémocultures pour les deux, sérologie pour Brucella.
typhoide|palu|Toute fièvre au retour des tropiques : tests du paludisme d'abord, à répéter. Hémocultures dans le même temps : les deux peuvent coexister.
palu|dengue|Éruption, douleurs intenses et leucopénie évoquent la dengue. Seuls frottis, goutte épaisse et test rapide éliminent le paludisme.
palu|leptospirose|Ictère avec insuffisance rénale dans les deux cas. Tests du paludisme d'abord. Mollets douloureux, yeux rouges et eau douce : leptospirose.
boutonneuse|rougeole_d|Croûte noire, été, chien ou tique : boutonneuse. Toux, rhinite, conjonctivite et absence de vaccin : rougeole, isoler.
boutonneuse|typhusm|Croûte noire et atteinte des paumes : boutonneuse. Rats, puces ou poux sans croûte : typhus. Le traitement est le même : doxycycline.
leish|sam|Une leishmaniose peut déclencher un syndrome d'activation macrophagique. Devant ce syndrome, chercher les leishmanies dans la moelle et par PCR avant l'immunosuppression.
leish|brucellose|Pancytopénie profonde et très grosse rate : leishmaniose, myélogramme. Douleurs ostéo-articulaires et sueurs : brucellose, hémocultures et sérologie.
endocardite|brucellose|Brucella peut donner une endocardite, surtout aortique. Souffle nouveau ou embolie : échocardiographie même si la brucellose est prouvée.
endocardite|hemocneg_d|Demander d'abord si un antibiotique a été donné avant les prélèvements. Ensuite sérologies Coxiella, Bartonella et Brucella.
pyelo|prostatite|Homme fébrile avec signes urinaires : considérer la prostate. Cela change le relais oral et la durée. Chercher une rétention.
pyelo|psoas|Douleur à l'extension de la hanche, ECBU négatif ou échec à 72 h : scanner pour abcès du psoas ou du rein.
cystiteh|prostatite|Fièvre, frissons ou malaise chez un homme : prostatite jusqu'à preuve du contraire, 14 j. Sans fièvre : cystite, 7 j.
cystite|pyelo|Fièvre, frissons ou douleur lombaire : ce n'est plus une cystite. ECBU et antibiotique à bonne diffusion dans le rein.
cystite|colurinaire|Sans signe urinaire, une culture positive est une colonisation : pas de traitement, sauf grossesse ou geste urologique.
peritb|ila|Compter les cellules : polynucléaires pour l'infection d'ascite, lymphocytes pour la tuberculose. Protéines hautes et ADA élevée : biopsie du péritoine.
angine|mononuc_d|Ganglions postérieurs, grosse rate, grande fatigue et lymphocytes atypiques : EBV, pas d'amoxicilline. Test rapide streptocoque pour l'angine.
angine|diphterie|Membranes adhérentes qui débordent les amygdales, saignent au contact, cou gonflé, non vacciné : diphtérie, antitoxine sans attendre.
tbgang|griffechat|Griffure de chat et ganglion douloureux récent : Bartonella. Évolution lente, froide et fistulisée : tuberculose. Ponction avec PCR des deux.
tbgang|toxoplgang|Toxoplasmose : ganglions petits, indolores, sans suppuration, sérologie IgM. Ganglion qui grossit ou suppure : prélever pour tuberculose et lymphome.
cdiff_d|gastroent|Antibiotique dans les 3 mois ou hospitalisation : toxine de C. difficile. Vomissements au premier plan et contage : plutôt virale ou alimentaire.
dysenterie|colamib|Fièvre et début brutal : bactérienne. Peu de fièvre, évolution lente, séjour en zone d'endémie : amibes, selles fraîches ou PCR.
appendicite|yersinio|L'imagerie tranche : appendice normal avec iléon et ganglions épaissis pour Yersinia. En cas de doute, l'avis chirurgical prime.
igh|appendicite|Leucorrhées, douleur des deux côtés et à la mobilisation du col : génitale. Test de grossesse d'abord dans tous les cas, puis échographie.
leptospirose|hepvirale|Transaminases modérées avec bilirubine très haute, insuffisance rénale et CPK élevées : leptospirose. Transaminases très élevées : hépatite virale.
syphilis|herpesgen|Ulcération unique, dure, indolore : syphilis. Lésions multiples, douloureuses, avec vésicules : herpès. Faire PCR et sérologie, car la clinique trompe.
syphilis|chancre|Indolore et propre : syphilis. Douloureux avec ganglion suppuré : chancre mou. Faire le test syphilis dans tous les cas.
infcath|candidemie|Seules les hémocultures tranchent. Nutrition parentérale, antibiotiques larges, chirurgie abdominale ou colonisation multiple : penser à Candida et traiter tôt si choc.
scarlatine|kawasaki|Angine avec test streptocoque positif et réponse rapide à l'antibiotique : scarlatine. Fièvre de 5 jours ou plus, yeux rouges et lèvres fissurées : Kawasaki, échocardiographie.
orbite|mucormyc|Diabète déséquilibré ou neutropénie, croûte noire du nez ou du palais, peu de pus : mucormycose, biopsie en urgence.
guillain|botulisme|Guillain-Barré : paralysie montante, fourmillements, réflexes abolis. Botulisme : paralysie descendante, vision double, bouche sèche, sensibilité normale.
tetanos|rage|Tétanos : mâchoire bloquée, conscience normale, plaie. Rage : morsure, peur de l'eau, agitation.
prothinf|arthrite|Le matériel change tout : ne pas donner d'antibiotique avant ponction si le patient est stable, avis orthopédique immédiat.
`);
// SCORES : id, nom, but, critères [points, texte, groupe], lecture
const SCO=[
{id:'curb',t:'CURB-65',s:'Gravité d\'une pneumonie communautaire',c:[[1,'Confusion récente'],[1,'Urée supérieure à 7 mmol/L (0,42 g/L)'],[1,'Fréquence respiratoire de 30/min ou plus'],[1,'Systolique inférieure à 90 ou diastolique de 60 mmHg ou moins'],[1,'65 ans ou plus']],
f:n=>n<2?['Risque faible','Mortalité inférieure à 3 %. Traitement à domicile possible si le contexte le permet.']:n==2?['Risque intermédiaire','Mortalité de 3 à 15 %. Hospitalisation à envisager.']:['Risque élevé','Mortalité supérieure à 15 %. Hospitalisation, discuter les soins critiques.'],
n:'Ne tient pas compte de l\'oxygène, des comorbidités ni du contexte social. Un sujet jeune hypoxémique peut avoir un score bas et être grave.'},
{id:'qsofa',t:'qSOFA',s:'Repérer un patient infecté à risque',c:[[1,'Fréquence respiratoire de 22/min ou plus'],[1,'Trouble de la conscience'],[1,'Systolique de 100 mmHg ou moins']],
f:n=>n<2?['Score inférieur à 2','N\'élimine PAS un sepsis. Regarder lactate, diurèse, marbrures et tendance.']:['Score de 2 ou plus','Risque accru de décès. Chercher une défaillance d\'organe, lactate, hémocultures et traitement sans délai.'],
n:'Peu sensible. Les recommandations sepsis de 2026 préfèrent NEWS2 pour le dépistage.'},
{id:'news2',t:'NEWS2',mx:1,s:'Dépister un patient qui s\'aggrave, sepsis compris',c:[
[3,'8 ou moins','Respiration (par min)'],[1,'9 à 11','Respiration (par min)'],[2,'21 à 24','Respiration (par min)'],[3,'25 ou plus','Respiration (par min)'],
[3,'91 ou moins','SpO2 (%)'],[2,'92 ou 93','SpO2 (%)'],[1,'94 ou 95','SpO2 (%)'],[2,'Patient sous oxygène','Oxygène'],
[3,'90 ou moins','Tension systolique (mmHg)'],[2,'91 à 100','Tension systolique (mmHg)'],[1,'101 à 110','Tension systolique (mmHg)'],[3,'220 ou plus','Tension systolique (mmHg)'],
[3,'40 ou moins','Pouls (par min)'],[1,'41 à 50','Pouls (par min)'],[1,'91 à 110','Pouls (par min)'],[2,'111 à 130','Pouls (par min)'],[3,'131 ou plus','Pouls (par min)'],
[3,'Confusion nouvelle, ou ne répond qu\'à la voix ou à la douleur, ou inconscient','Conscience'],
[3,'35,0 ou moins','Température (°C)'],[1,'35,1 à 36,0','Température (°C)'],[1,'38,1 à 39,0','Température (°C)'],[2,'39,1 ou plus','Température (°C)']],
f:(n,m)=>n>=7?['Risque élevé (7 ou plus)','Urgence : senior et réanimateur, surveillance continue. Si une infection est possible : lactate, hémocultures et antibiotique sans délai.']:n>=5?['Risque moyen (5 ou 6)','Évaluation médicale urgente, surveillance au moins toutes les heures. Penser au sepsis.']:m>=3?['Un critère à 3 points','Évaluation médicale urgente, même si le total est bas.']:['Risque bas (0 à 4)','N\'élimine pas un sepsis débutant. Continuer la surveillance et refaire le score.'],
n:'Cocher une seule case par groupe ; rien si la valeur est normale. Adulte non enceinte. BPCO avec hypercapnie : l\'échelle de SpO2 est différente et n\'est pas dans cet outil. Barème du Royal College of Physicians, 2017.'},
{id:'virsta',t:'VIRSTA',s:'Risque d\'endocardite si bactériémie à S. aureus',c:[[5,'Embolie cérébrale ou périphérique'],[5,'Méningite'],[4,'Matériel intracardiaque permanent ou antécédent d\'endocardite'],[4,'Injection de drogue'],[3,'Valvulopathie native connue'],[3,'Bactériémie persistante à 48 h'],[2,'Spondylodiscite'],[2,'Acquisition communautaire ou liée aux soins hors hôpital'],[1,'Sepsis grave ou choc'],[1,'CRP supérieure à 190 mg/L']],
f:n=>n<3?['Risque faible (2 ou moins)','Environ 1 % d\'endocardite dans l\'étude d\'origine. L\'échographie transthoracique reste utile ; à recalculer si les hémocultures restent positives.']:['Risque élevé (3 ou plus)','Échographie transœsophagienne à faire rapidement.'],
n:'Valable uniquement pour S. aureus, à évaluer dans les 48 premières heures.'},
{id:'duke',t:'Duke-ISCVID 2023',s:'Classer une suspicion d\'endocardite',duke:1,c:[
['M','Microbiologie : 2 hémocultures séparées ou plus à germe typique, ou 3 ou plus à germe plus rare','Critères majeurs'],
['M2','Microbiologie : PCR sanguine ou sérologie (IgG supérieures à 1/800) pour Coxiella ou Bartonella, PCR T. whipplei, ou une hémoculture à Coxiella','Critères majeurs'],
['I','Échographie ou scanner cardiaque : végétation, perforation, abcès, pseudo-anévrisme, fistule, fuite valvulaire nouvelle ou désinsertion de prothèse','Critères majeurs'],
['I2','TEP-scanner : fixation anormale d\'une valve ou d\'un matériel (prothèse posée depuis au moins 3 mois)','Critères majeurs'],
['C','Constat direct pendant la chirurgie cardiaque','Critères majeurs'],
['m1','Terrain : antécédent d\'endocardite, prothèse ou réparation valvulaire, pacemaker ou défibrillateur, cardiopathie congénitale, fuite ou sténose plus que minime, cardiomyopathie obstructive, injection de drogue','Critères mineurs'],
['m2','Fièvre de 38 °C ou plus','Critères mineurs'],
['m3','Vasculaire : embolie artérielle, infarctus pulmonaire septique, abcès cérébral ou splénique, anévrisme mycotique, hémorragie intracrânienne ou conjonctivale, Janeway, purpura purulent','Critères mineurs'],
['m4','Immunologique : facteur rhumatoïde, nodules d\'Osler, taches de Roth, glomérulonéphrite à complexes immuns','Critères mineurs'],
['m5','Microbiologie compatible sans atteindre le critère majeur','Critères mineurs'],
['m6','TEP-scanner : fixation sur une prothèse posée depuis moins de 3 mois','Critères mineurs'],
['m7','Souffle de fuite nouvelle à l\'auscultation, seulement si l\'échographie n\'est pas disponible','Critères mineurs']],
n:'Les critères majeurs d\'un même domaine comptent une seule fois. Outil de classement : ne pas retarder le traitement ni l\'avis cardiologique si le score est incomplet.'}];

// COMPLÉMENTS DE FICHE : [titre, liste] ou [titre, null, [[situation, traitement, fiche]]]
const EXTRA={sepsis:[
['Définitions',['Sepsis : infection avec défaillance d\'organe, soit une hausse du score SOFA de 2 points ou plus.','Choc septique : vasopresseur nécessaire pour garder une PAM de 65 mmHg ou plus ET lactate supérieur à 2 mmol/L, malgré un remplissage adapté.']],
['Première heure',['Appeler le senior et le réanimateur.','Lactate et hémocultures, puis antibiotique IV. Choc ou sepsis très probable : tout de suite, idéalement dans l\'heure.','Sepsis seulement possible et sans choc : bilan rapide, antibiotique dans les 3 heures si le doute persiste.','Remplissage par cristalloïdes, par paliers, en réévaluant à chaque fois.','PAM visée autour de 65 mmHg (60 à 65 possible après 65 ans). Noradrénaline en premier, sur voie périphérique si besoin pour ne pas attendre.','Chercher et contrôler la source : drainage, chirurgie, retrait d\'un cathéter suspect.']],
['Ensuite',['Suivre lactate, diurèse, conscience, marbrures.','Hydrocortisone à discuter en réanimation si fortes doses de vasopresseur.','Première dose d\'antibiotique complète, même si le rein est altéré.','À 48-72 h : cultures, désescalade, arrêt de l\'aminoside, date de fin.']],
['Traitement selon le foyer',null,[
['Poumon, communautaire','C3G avec macrolide','pac'],['Urines','C3G avec amikacine ; carbapénème si risque de BLSE. Chercher un obstacle.','pyelo'],['Abdomen','Pipéracilline-tazobactam, avec aminoside si choc','peritonite'],['Voies biliaires','C3G avec métronidazole et amikacine ; pipéracilline-tazobactam si lié aux soins. Drainage urgent.','angiocholite'],['Peau avec nécrose','Bloc opératoire, pipéracilline-tazobactam avec clindamycine','necrosante'],['Méninges','C3G à dose méningée avec dexaméthasone','meningite'],['Purpura','Ceftriaxone immédiate','purpuraf'],['Cathéter','Retrait, vancomycine avec céfépime ou méropénème','infcath'],['Neutropénie','Bêta-lactamine active sur Pseudomonas','neutrofeb'],['Rate absente','Ceftriaxone à forte dose','asplenique'],['Éruption diffuse avec choc','Ajouter un antitoxine','choctox'],['Grossesse ou post-partum','Avis obstétrical immédiat','endometrite'],['Retour des tropiques','Test du paludisme en urgence','palu'],['Nouveau-né','Schéma spécifique','sepsisneo']]]]};
CALLS.unshift({id:"sepsis",t:"Sepsis ou choc",s:"Hypotension, lactate élevé, patient qui se dégrade",inf:["sepsis","necrosante","purpuraf","asplenique"],q:[
["Pression artérielle ?",["Normale","!PAM inférieure à 65 ou systolique inférieure à 90|Choc : réanimateur maintenant, remplissage, noradrénaline sans attendre la voie centrale, antibiotique immédiat.","?Non mesurée"]],
["Lactate ?",["2 mmol/L ou moins","!Plus de 2 mmol/L|Hypoperfusion possible : traiter comme grave et recontrôler.","?Non fait"]],
["Autre signe de gravité ?",["!Confusion, marbrures, oligurie ou polypnée|Défaillance d'organe probable, même si la pression est normale.","Aucun","?Non évalué"]],
["Hémocultures ?",["Faites","!Pas encore|À prélever tout de suite, sans retarder l'antibiotique."]],
["Antibiotique donné ?",["Oui, noter molécule et heure","!Non|Choc ou sepsis très probable : idéalement dans l'heure. Sepsis possible sans choc : dans les 3 heures.","?Non précisé"]],
["Foyer suspecté ?",["Poumon","Urines","Abdomen ou voies biliaires","!Peau douloureuse ou nécrose|Avis chirurgical immédiat.","!Méninges ou purpura|C3G immédiate.","Cathéter ou matériel","?Aucun trouvé"]],
["Terrain ?",["Aucun","!Neutropénie|Bêta-lactamine active sur Pseudomonas.","!Rate absente|Ceftriaxone immédiate, risque de pneumocoque fulminant.","!Grossesse ou post-partum|Avis obstétrical, penser streptocoque A et Listeria.","!Retour des tropiques|Test du paludisme en urgence.","?Non demandé"]],
["Risque de BMR ?",["Non","!BLSE ou autre BMR connue, hospitalisation ou antibiotique récents|Élargir le traitement probabiliste.","?Non demandé"]],
["Fonction rénale ?",["Normale","!Altérée|Ne pas réduire la première dose. Adapter les suivantes.","?Créatinine non faite"]],
["Allergie aux bêta-lactamines ?",["Non","!Réaction grave|Choisir l'alternative tout de suite avec le senior, sans retarder le traitement.","?Non demandé"]]],
do:["Prévenir senior et réanimateur","Lactate, hémocultures, ECBU, bilan d'organes","Antibiotique IV selon le foyer et le risque de BMR","Remplissage par cristalloïdes, PAM visée 65 mmHg","Contrôle de la source : drainage, chirurgie, retrait de cathéter"],re:"Lactate, diurèse et pression dans les heures qui suivent ; à 48-72 h, cultures, désescalade, arrêt de l'aminoside, durée"});
