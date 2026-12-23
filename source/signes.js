// SIGNES AJOUTÉS : id | libellé | synonymes | type | groupe | maladies et poids (1 à 3)
const SX=lines(`
lymphocytose|Lymphocytose (plus de 4 000/mm³)|hyperleucocytose lymphocytaire lymphocytes élevés globules blancs leucocytose NFS|x|b|coqueluche3 mononuc_d2 brucellose1 hepvirale1 toxoplgang1 primovih1
lymphopenie|Lymphopénie (moins de 1 000/mm³)|lymphocytes bas leucopénie NFS globules blancs|x|b|covid_d3 vih3 primovih2 miliaire_d2 pneumocystose2 cryptomen2 toxocer2 mac_d2 grippe2 mers_d2 lemp2 histo_d2 cmv_d2 candoeso1 kaposi1 tuberculose1 dengue1 sepsis1 rougeole_d1 typhoide1 legionellose1 leish1
monocytose|Monocytose (plus de 1 000/mm³)|hyperleucocytose monocytes élevés leucocytose globules blancs NFS|x|b|tuberculose2 miliaire_d2 brucellose2 endocardite1 hemocneg_d1 listeriose1 leish1 palu1 mac_d1 syphilis1
myelemie|Myélémie, formes jeunes|hyperleucocytose métamyélocytes myélocytes déviation gauche globules blancs NFS|x|b|sepsis3 bactgn2 purpuraf2 choctox2 necrosante2 gazgang2 aureus1 miliaire_d1 peritonite1 pyelemph1 endocardite1 pac1
blastes|Blastes ou cellules anormales au frottis|leucémie hémopathie hyperleucocytose lymphome|x|b|noninf3 neutrofeb1
thrombocytose|Thrombocytose (plus de 450 000/mm³)|plaquettes élevées hyperplaquettose NFS|x|b|kawasaki3 tuberculose2 empyeme2 spondylo1 osteochr1 osteoaig1 endocardite1 abcesfoiep1 abcesrein1 abcespoum1 amibefoie1 reviviscence1 noninf1 whipple1 pott1
anemieinf|Anémie inflammatoire|hémoglobine basse anémie normocytaire microcytaire ferritine NFS|x|b|leish3 endocardite3 hemocneg_d3 mac_d3 tuberculose2 miliaire_d2 spondylo2 pott2 osteochr2 abcesfoiep2 reviviscence2 whipple2 vih2 histo_d2 peritb2 palu2 sam2 aortite2 brucellose1 amibefoie1 abcesrein1 abcespoum1 prothinf1 empyeme1 tburo1 mntpoum1 infstim1
anemiefer|Anémie par manque de fer|ferriprive microcytaire carence martiale hémoglobine|x|b|hpylori3 helmint2 bilharziose1
vs|VS élevée|vitesse de sédimentation inflammation|x|b|spondylo3 pott3 raa3 kawasaki3 tuberculose2 endocardite2 hemocneg_d2 osteochr2 prothinf2 reviviscence2 leish2 whipple2 abcesfoiep2 amibefoie2 sacroil2 osteoaig2 tbosseuse2 peritb2 miliaire_d2 epidurite2 psoas2 aortite2 arthrite2 brucellose1 fievreq1 infstim1 materiel1 noninf1
ldh|LDH élevées|lactate déshydrogénase|x|b|pneumocystose3 sam3 shu3 palu2 covid_d2 histo_d2 noninf2 legionellose1 leish1 dengue1 mononuc_d1 pneumatyp1 hepvirale1 miliaire_d1 fievrejaune1
gammaglob|Hypergammaglobulinémie polyclonale|électrophorèse des protéines gammaglobulines protidémie|x|b|leish3 vih2 listsleep2 endocardite1 tuberculose1 hepcchron1 hepbchron1
hypoalb|Hypoalbuminémie|albumine basse dénutrition|x|b|leish2 whipple2 cdiff_d2 ila2 tuberculose1 miliaire_d1 peritb1 giardiase1 sepsis1 kawasaki1 mac_d1
hypogly|Hypoglycémie|glycémie basse|x|b|palu3 sepsis2 sepsisneo2 purpuraf1 hepvirale1 cholera1 fievrejaune1
hyperglyc|Diabète déséquilibré ou cétose|hyperglycémie acidocétose glycémie élevée|x|b|mucormyc3 pied2 pyelemph2 necrosante1 pyelo1 otitemal1 candvag1 erysipele1 abcesrein1
hypercalc|Hypercalcémie|calcium élevé|x|b|tuberculose1 miliaire_d1 histo_d1 pneumocystose1 noninf1
hypokal|Hypokaliémie|potassium bas|x|b|cholera3 leptospirose2 gastroent2 dysenterie1 cdiff_d1 giardiase1 crypsporid1
hypertg|Hypertriglycéridémie|triglycérides élevés|x|b|sam3 leish1
acidose|Acidose métabolique|bicarbonates bas pH gaz du sang|x|b|sepsis3 cholera3 palu2 necrosante2 purpuraf2 gazgang2 choctox1 shu1 peritonite1
lipase|Lipase élevée|pancréatite amylase|x|b|pancinf3 oreillons1 angiocholite1
troponine|Troponine élevée|myocardite cœur|x|b|pericard3 diphterie2 raa1 sepsis1 kawasaki1 covid_d1
tpbas|TP bas ou INR élevé|taux de prothrombine coagulation insuffisance hépatocellulaire|x|b|purpuraf3 fievrejaune3 sepsis2 hepvirale2 fha2 ila2 leptospirose1 sam1 palu1
civd|CIVD|coagulation intravasculaire disséminée coagulopathie D-dimères fibrinogène|x|b|purpuraf3 sepsis3 fha3 choctox2 peste2 asplenique2 palu1 leptospirose1 bactgn1 gazgang1 sam1
fibbas|Fibrinogène bas|hypofibrinogénémie|x|b|sam3 purpuraf2 leish1
complbas|Complément bas|C3 C4 CH50|x|b|endocardite2 shu1 hepcchron1 infstim1
proteinurie|Protéinurie|albuminurie bandelette|x|b|shu2 fievrejaune2 endocardite1 leptospirose1 fha1 bilharziose1 syphilis1 hepbchron1 hepcchron1 noninf1
leucoster|Leucocyturie sans germe|leucocyturie aseptique stérile pyurie ECBU négatif|x|m|tburo3 uretrite2 kawasaki2 mgen1 prostchr1 appendicite1 bilharziose1 abcesrein1
lcrprot|Protéinorachie élevée|LCR ponction lombaire protéines hyperprotéinorachie|x|l|meningite3 mening_tb3 neurobruc3 listeriose2 neurosyph2 meningnoso2 guillain2 cryptomen1 encephherp1 meninvirale1 empyemesd1 epidurite1
lcrdisso|LCR : protéines élevées sans cellules|dissociation albuminocytologique protéinorachie|x|l|guillain3
lcrpanache|LCR panaché|ponction lombaire polynucléaires et lymphocytes|x|l|listeriose3 meningite1 mening_tb1 neurobruc1 abcescer1 empyemesd1 encephherp1
lcreos|LCR à éosinophiles|ponction lombaire méningite à éosinophiles|x|l|neurocyst2 toxocarose2
lcrhem|LCR hémorragique ou avec hématies|ponction lombaire globules rouges|x|l|encephherp2 noninf1 charbon1 thrombocer1
lcrlact|Lactate du LCR élevé|ponction lombaire|x|l|meningite3 meningnoso3 mening_tb2
lcrnorm|LCR normal|ponction lombaire normale|x|l|tetanos2 botulisme2 lemp2 toxocer1 abcescer1 rage1
encre|Encre de Chine ou antigène cryptocoque positif|LCR cryptococcose|x|l|cryptomen3
pleurpus|Liquide pleural purulent ou pH sous 7,20|ponction pleurale pus pleurésie|x|l|empyeme3
pleurpnn|Liquide pleural à polynucléaires|ponction pleurale exsudat pleurésie parapneumonique|x|l|empyeme2 pac2
pleurlym|Liquide pleural lymphocytaire|ponction pleurale exsudat pleurésie|x|l|pleuretb3 tuberculose1 noninf1
ascpnn|Ascite : 250 polynucléaires/mm³ ou plus|ponction d'ascite neutrophiles|x|l|ila3 peritonite2 perdp2 peritpost1
asclym|Ascite lymphocytaire riche en protéines|ponction d'ascite exsudat|x|l|peritb3
artpnn|Liquide articulaire purulent|ponction articulaire polynucléaires|x|l|arthrite3 prothinf2 arthreact1
artlym|Liquide articulaire lymphocytaire|ponction articulaire|x|l|tbosseuse2 brucellose1 lyme1
cristaux|Cristaux dans le liquide articulaire|goutte chondrocalcinose ponction|x|l|noninf2
baar|BAAR à l'examen direct|bacille de Koch BK Ziehl crachat bacilloscopie positive PCR tuberculose GeneXpert|x|m|tuberculose3 tbmdr3 mntpoum3 lepre2 mening_tb1 tbgang1 pleuretb1 tburo1 mac_d1 nocardiose1 tbosseuse1 miliaire_d1
granulome|Granulome à la biopsie|granulome épithélioïde giganto-cellulaire anatomopathologie|x|m|tbgang3 peritb3 tuberculose2 miliaire_d2 griffechat2 brucellose2 fievreq2 histo_d2 lepre2 tburo2 pott2 tbosseuse2 mntpoum2 noninf2 leishcut1 whipple1 toxocarose1
caseum|Nécrose caséeuse à la biopsie|caséum anatomopathologie|x|m|tuberculose3 tbgang3 peritb3 miliaire_d3 pott3 tbosseuse3 tburo3 pleuretb3 mntpoum1
gouttep|Frottis ou goutte épaisse positifs|paludisme test rapide TDR palustre plasmodium|x|m|palu3
spirofrot|Spirochètes au frottis sanguin|borrelia|x|m|fievrerec3
rosebeng|Rose Bengale ou Wright positif|sérologie brucella brucellose SAW|x|m|brucellose3 neurobruc3 sacroil2 spondylo1 hemocneg_d1
seroleish|Sérologie leishmania ou myélogramme positif|rK39 corps de Leishman kala-azar|x|m|leish3
serohyd|Sérologie hydatique positive|échinocoque hydatidose|x|m|hydatique3
tpha|TPHA ou VDRL positif|sérologie syphilis tréponème|x|m|syphilis3 neurosyph3
aghbs|AgHBs positif|hépatite B sérologie|x|m|hepbchron3 hepvirale3
antivhc|Anticorps anti-VHC positifs|hépatite C sérologie|x|m|hepcchron3 hepvirale1
seroebv|Sérologie EBV ou MNI-test positif|mononucléose épstein barr|x|m|mononuc_d3
aglegio|Antigène urinaire légionelle positif|antigénurie|x|m|legionellose3
agpneumo|Antigène urinaire pneumocoque positif|antigénurie|x|m|pac3 empyeme1 meningite1
toxcdiff|Toxine de C. difficile positive|clostridium GDH selles|x|m|cdiff_d3
galacto|Galactomannane positif|antigène aspergillaire aspergillus|x|m|aspergillose3 aspchron2
paraselle|Parasites dans les selles|examen parasitologique des selles kystes œufs EPS|x|m|giardiase3 colamib3 helmint3 anguillulose2 crypsporid2 bilharziose1
leucoselle|Leucocytes dans les selles|coproculture|x|m|dysenterie2 colamib1 cdiff_d1
epanchpl|Épanchement pleural à l'imagerie|pleurésie radio thorax échographie scanner|x|i|pleuretb3 empyeme3 pac1 abcesfoiep1 amibefoie1 pancinf1 tuberculose1 dengue1 noninf1
adpmed|Adénopathies médiastinales|scanner thorax ganglions hilaires|x|i|tuberculose2 tbgang2 histo_d2 noninf2 miliaire_d1 charbon1 iris1 tularemie1 kaposi1
verredep|Verre dépoli au scanner|scanner thorax|x|i|pneumocystose3 covid_d3 mers_d2 cmv_d1 grippe1 pneumatyp1
nodexcav|Nodules pulmonaires excavés multiples|emboles septiques pulmonaires scanner|x|i|lemierre3 endocardite2 aureus2 phlebite2 infstim2 infcath1 nocardiose1
halo|Signe du halo ou croissant gazeux|scanner thorax grelot aspergillome|x|i|aspergillose3 aspchron2 mucormyc1
bronchec|Bronchectasies au scanner|dilatation des bronches|x|i|ddb3 mntpoum2 aspchron1
epanchpc|Épanchement péricardique|échographie cardiaque tamponnade|x|i|pericard3 endocardite1 raa1 tuberculose1
spondyimg|Spondylodiscite à l'imagerie|IRM rachis pincement discal|x|i|spondylo3 pott3 brucellose2 epidurite1 endocardite1
abcespara|Abcès paravertébral ou du psoas|IRM scanner fuseau|x|i|pott3 psoas3 spondylo2
abcesrate|Abcès ou infarctus de la rate|scanner splénique|x|i|absplen3 endocardite3 hemocneg_d2 brucellose1 typhoide1
abcesrei|Abcès du rein à l'imagerie|scanner échographie|x|i|abcesrein3 pyelo1
hydroneph|Dilatation des voies urinaires|hydronéphrose échographie rénale obstacle|x|i|pyelo2 tburo2 bilharziose2 abcesrein1 pyelemph1
gaz|Gaz dans les tissus ou un organe|emphysème pneumopéritoine scanner radio|x|i|gazgang3 necrosante3 pyelemph3 pancinf2 peritonite2 abcesfoiep1
voiesbil|Voie biliaire dilatée ou calcul|échographie cholédoque lithiase|x|i|angiocholite3 cholecystite1 fasciolose1
paroivb|Paroi de la vésicule épaissie|échographie vésicule biliaire calculs|x|i|cholecystite3 dengue1
ileite|Épaississement de l'iléon terminal|iléite scanner|x|i|yersinio3 enteroneut2 peritb1 typhoide1 appendicite1
colitesc|Colite à l'imagerie ou à l'endoscopie|pseudomembranes coloscopie scanner|x|i|cdiff_d3 dysenterie2 colamib2 enteroneut2 shu1 cmv_d1
menbase|Atteinte des méninges de la base ou hydrocéphalie|IRM scanner cérébral|x|i|mening_tb3 cryptomen1 neurobruc1 neurocyst1 meningite1
rhomb|Atteinte du tronc cérébral|rhombencéphalite IRM|x|i|listeriose3 westnile1 mening_tb1
osteolyse|Destruction osseuse à la radio|ostéolyse séquestre ostéite|x|i|osteochr3 osteoaig2 pied2 tbosseuse2 pott2 mycetome2 actinomyc1
fievrepic|Fièvre en pics, oscillante|fièvre hectique intermittente type de fièvre courbe|s|g|abcesfoiep2 angiocholite2 abcesrein2 infcath2 absplen2 bactgn2 leish1 amibefoie1 endocardite1 empyeme1 palu1 psoas1
fievreplat|Fièvre en plateau|fièvre continue type de fièvre courbe|s|g|typhoide3 legionellose1 boutonneuse1 typhusm1
fievreond|Fièvre ondulante|fièvre sudoro-algique type de fièvre courbe malte|s|g|brucellose3
fievretier|Fièvre tous les 2 ou 3 jours|fièvre tierce quarte type de fièvre courbe accès palustre|s|g|palu3
fievrebiph|Fièvre en deux temps|fièvre biphasique V grippal type de fièvre courbe|s|g|dengue2 leptospirose2 fievrejaune2 grippe1 polio_d1
hypotherm|Hypothermie|température basse moins de 36|s|g|sepsis3 sepsisneo2 choctox1 purpuraf1 bactgn1
apyrexie|Absence de fièvre|apyrétique sans fièvre température normale|s|g|cystite3 cystiteh3 cystrecid3 botulisme3 colurinaire3 gale_d3 condyl3 teigne3 itl3 leishcut3 uretrite2 cholera2 vaginose2 candvag2 hydatique2 neurocyst2 lepre2 guillain2 giardiase2 helmint2 hepbchron2 hepcchron2 hpylori2 osteochr2 prostchr2 mycetome2 lemp2 tetanos1 conjonct1 trichomo1 tbgang1 toxocer1 kaposi1
myalgies|Myalgies|courbatures douleurs musculaires|s|g|grippe3 leptospirose3 dengue3 trichinel3 covid_d2 boutonneuse2 choctox2 fievreq2 typhusm2 palu2 fievrejaune2 fha2 legionellose2 fievrerec2 brucellose2 endocardite1 polio_d1 pyomyo1 hepvirale1 sepsis1 westnile1
anorexie|Perte d'appétit|anorexie|s|g|hepvirale2 tuberculose2 typhoide2 appendicite2 peritb2 leish1 abcesfoiep1 amibefoie1 gastroent1 mononuc_d1 brucellose1 miliaire_d1
tuphos|Tuphos (abattement, stupeur)|prostration obnubilation|c|n|typhoide3 typhusm2 boutonneuse1
opistho|Contractures généralisées|opisthotonos spasmes rigidité|c|n|tetanos3 rage1
ptosis|Ptosis ou mydriase|paupière tombante pupilles dilatées|c|n|botulisme3 thrombocer1
ataxie|Vertiges ou trouble de l'équilibre|ataxie syndrome cérébelleux|c|n|listeriose2 lemp2 abcescer1 neurobruc1 neurocyst1 varicelle1
surdite|Surdité récente|hypoacousie audition|c|n|neurobruc3 oreillons2 meningite1 syphilis1 neurosyph1 otite1
papille|Œdème papillaire|fond d'œil hypertension intracrânienne HTIC|c|n|thrombocer3 abcescer2 cryptomen2 mening_tb1 empyemesd1 neurobruc1
radicul|Sciatique ou radiculalgie|cruralgie névralgie cervicobrachiale douleur radiculaire|s|n|epidurite3 lyme3 spondylo2 zona2 brucellose2 pott1 neurobruc1
paraple|Faiblesse des deux jambes|paraplégie paraparésie compression médullaire|c|n|epidurite3 pott3 guillain3 spondylo1 bilharziose1 neurobruc1 polio_d1
fontanelle|Fontanelle bombée|nourrisson bombement|c|n|meningite3 sepsisneo2
refusboire|Enfant somnolent, geignard ou qui refuse de boire|nourrisson irritabilité geignement léthargie|c|g|bronchiolite2 sepsisneo2 meningite2 iu_enfant1
anosmie|Perte d'odorat ou de goût|anosmie agueusie|s|o|covid_d3 grippe1 sinusite1
voix|Voix modifiée ou enrouée|dysphonie voix étouffée|c|o|epiglottite3 periamyg2 diphterie2 retroph1 cellcerv1 botulisme1 tuberculose1
stridor|Stridor|dyspnée inspiratoire tirage détresse laryngée|c|o|epiglottite3 diphterie2 retroph2
exsudat|Enduit blanchâtre sur les amygdales|angine érythématopultacée exsudat pultacée|c|o|angine3 mononuc_d2 scarlatine2 diphterie1
koplik|Signe de Koplik|taches blanches joue rougeole|c|o|rougeole_d3
aphtes|Ulcérations de la bouche|aphtes stomatite|c|o|piedmain2 primovih2 histo_d1 syphilis1 vih1
herpeslab|Herpès labial|bouton de fièvre|c|o|pac2 meningite1 palu1
conjrouge|Conjonctives rouges sans pus|injection conjonctivale suffusion|c|o|leptospirose3 kawasaki3 boutonneuse1 dengue1 rougeole_d1
paupiere|Œdème des paupières|visage gonflé|c|o|trichinel3 orbite2 mononuc_d1
epistaxis|Épistaxis ou gingivorragies|saignement du nez des gencives|c|o|dengue2 leish2 fha2 fievrejaune2 leptospirose1 typhoide1
touxseche|Toux sèche|toux non productive|s|r|pneumatyp3 pneumocystose3 covid_d2 legionellose2 grippe2 psittacose2 mers_d2 bronchite1 coqueluche1 miliaire_d1 fievreq1 rougeole_d1
crachatrou|Crachat rouillé|expectoration rouillée|s|r|pac3
crepitbil|Crépitants des deux côtés|râles bilatéraux|c|r|covid_d2 grippe1 pneumocystose1 mers_d1
hippo|Hippocratisme digital|doigts en baguette de tambour|c|r|endocardite2 abcespoum2 ddb2 empyeme1 aspchron1 tuberculose1
osler|Faux panaris d'Osler ou taches de Janeway|nodules doigts hémorragies sous-unguéales endocardite conjonctivales|c|r|endocardite3 hemocneg_d2 infstim1
ebranl|Douleur à l'ébranlement du foie|hépatalgie|c|d|amibefoie3 abcesfoiep3
tenesme|Ténesme ou épreintes|faux besoins syndrome rectal|s|d|dysenterie3 colamib3
occlusion|Arrêt des matières et des gaz|occlusion iléus ballonnement|s|d|peritonite2 peritpost2 appendicite1
urinefon|Urines foncées, selles décolorées|urines brunes coca-cola|s|d|hepvirale3 angiocholite3 leptospirose1 fasciolose1 palu1
pollaki|Envies fréquentes d'uriner|pollakiurie impériosité urgenturie|s|u|cystite3 cystiteh3 cystrecid3 prostatite2 tburo2 uretrite1 prostchr1
hemosper|Sang dans le sperme|hémospermie|s|u|bilharziose2 tburo1 prostchr1
prostdoul|Prostate douloureuse au toucher rectal|TR|c|u|prostatite3
metrorr|Saignement vaginal anormal|métrorragies|s|u|endometrite2 igh2 uretrite1
dyspar|Douleur pendant les rapports|dyspareunie|s|u|igh2 uretrite1 trichomo1 herpesgen1
rosee|Taches rosées lenticulaires|tronc|c|p|typhoide3
noueux|Érythème noueux|nouures jambes|c|p|yersinio3 tuberculose2 griffechat2 lepre2 noninf2 psittacose1 tularemie1 histo_d1
chancreind|Chancre indolore|ulcération propre indurée|c|p|syphilis3
desqdoigt|Desquamation des doigts|peau qui pèle mains pieds|c|p|kawasaki3 scarlatine3 choctox3
trainee|Traînée rouge vers la racine du membre|lymphangite|c|p|lymphangite3 erysipele1
porteent|Fissure entre les orteils ou petite plaie de jambe|intertrigo porte d'entrée|c|p|erysipele3 lymphangite1
peaucyan|Peau insensible, froide ou grise|cyanose anesthésie cutanée nécrose|c|p|necrosante3 purpuraf1 gazgang1
adpsupp|Adénopathie douloureuse ou qui coule|bubon ganglion suppuré fistulisé|c|p|griffechat2 chancre2 tbgang2 tularemie2 peste2
moustique|Piqûres de moustiques|anophèle aedes tigre|t|e|dengue3 westnile3 palu2
grotte|Grottes ou chauves-souris|spéléologie|t|e|histo_d3 rage2
hijama|Hijama, scarification, tatouage ou piercing|ventouses incisions coiffeur rasage|t|e|hepcchron2 hepbchron2 hepvirale2 abcespeau1 endocardite1
contmeningo|Contact avec un cas de méningite|contage méningocoque|t|e|meningite3 purpuraf3
conterupt|Contact avec un cas d'éruption|contage varicelle rougeole rubéole|t|e|varicelle3 infmatfoet3 rougeole_d2 scarlatine1 megaleryth1
sansproph|Zone de paludisme sans médicament préventif|chimioprophylaxie absente|t|e|palu3
antitnf|Anti-TNF ou biothérapie|infliximab adalimumab rituximab immunosuppresseur|t|f|tuberculose3 miliaire_d3 listeriose2 itl2 peritb2 leish2 histo_d1 legionellose1 zona1 hepbchron1 nocardiose1
chimio|Chimiothérapie récente|cancer hémopathie leucémie|t|f|neutrofeb3 enteroneut2 aspergillose2 ecthyma2 candidemie1 zona1 pneumocystose1
hemodial|Hémodialyse|dialyse fistule artérioveineuse|t|f|infcath3 aureus2 endocardite1 spondylo1 tuberculose1 hepcchron1 cdiff_d1
drepano|Drépanocytose|hémoglobinopathie SS|t|f|osteoaig3 asplenique3 pac1 meningite1
diu|Stérilet|DIU dispositif intra-utérin|t|f|actinomyc3 igh2
allait|Allaitement|femme allaitante|t|f|mastite3
rupmemb|Rupture prolongée des membranes|accouchement liquide amniotique|t|f|chorio3 sepsisneo3 endometrite1
infiltr|Infiltration ou injection récente|IM intramusculaire intra-articulaire corticoïde|t|f|arthrite3 abcespeau2 pyomyo1 gazgang1 spondylo1
gesteuro|Geste urinaire récent|biopsie de prostate sondage cystoscopie|t|f|prostatite3 bactgn2 pyelo2 endocardite1
gestebil|Geste biliaire ou prothèse biliaire|CPRE sphinctérotomie|t|f|angiocholite3 abcesfoiep1 pancinf1
atcdendo|Antécédent d'endocardite|valvulopathie rhumatismale|t|f|endocardite3 hemocneg_d2
fracture|Fracture ouverte|traumatisme ouvert|t|f|osteochr3 gazgang2 materiel2 osteoaig1
`);
// Liens ajoutés aux signes déjà présents
const SL={
hla:'aureus1 endocardite1 choctox2 periamyg1 cellcerv1 lemierre2 epiglottite1 mastoidite1 orbite1 pac2 legionellose1 abcespoum2 inhal1 pavm2 peritpost2 angiocholite2 ila1 dysenterie1 abcesrein2 prostatite1 igh2 endometrite2 mastite1 erysipele2 necrosante3 gazgang2 abcespeau1 pied1 osteoaig1 prothinf1 meningnoso1 mediastinite2 epidurite1 empyemesd2 isosite1 retroph2 parotidite1 absplen2 psoas2 perdp1 pyelemph2 pyomyo2 phlegmonmain1 lymphangite1 bursite1 leptospirose2 scarlatine1 kawasaki2 bactgn2 infcath1 purpuraf1 asplenique1 orchite1 iu_enfant1 noninf1 shu1 spondylo1 abcesdent1 fasciolose1 fievrerec1 peste2 tularemie1',
leucopenie:'palu1 sepsis1 grippe1 covid_d1 primovih1 hepvirale1 rougeole_d2 miliaire_d1 leish2 boutonneuse1 typhusm1 sam2 histo_d1 fievrejaune2 fha2 mers_d1 vih1',
thrombopenie:'sam3 leish2 choctox2 fievrejaune2 endocardite1 mononuc_d1 vih1 typhoide1 fievreq1 bactgn1 miliaire_d1 covid_d1 brucellose1 candidemie1 asplenique1',
eosino:'gale_d1',cytolyse:'dengue2 typhoide2 choctox2 brucellose1 sepsis1 palu1 covid_d1 primovih1 abcesfoiep1 rougeole_d1 toxoplgang1 miliaire_d1',
cholestase:'leptospirose2 hepvirale2 sepsis1 fievreq1 amibefoie1 hydatique1 typhoide1 syphilis1 mac_d1 miliaire_d1',
hyponat:'pac2 boutonneuse2 meningite1 encephherp1 tuberculose1 palu1 leptospirose1 miliaire_d1',
ira:'palu2 choctox2 cholera2 pyelo1 endocardite1 necrosante1 fha1 sam1 legionellose1 purpuraf1 boutonneuse1',
cpk:'tetanos2 gazgang2 sepsis1 grippe1 dengue1',lactateh:'purpuraf3 choctox2 necrosante2 palu2 cholera2 bactgn2 gazgang2 asplenique2 peritonite1 pyelemph1 neutrofeb1 angiocholite1',
ferritine:'noninf2 sepsis1 mononuc_d1 covid_d1 palu1 dengue1',
hemocpos:'typhoide3 sepsis2 brucellose2 angiocholite2 listeriose2 abcesfoiep2 pac1 pyelo1 meningite1 arthrite1 necrosante1 peritonite1 purpuraf2 neutrofeb1',
polypnee:'pac3 bronchiolite3 covid_d2 pneumocystose2 inhal2 bpco_d2 palu1 empyeme1 pavm1',tachyc:'necrosante2 choctox2 pac1 bactgn1 peritonite1 purpuraf1 neutrofeb1',
oligurie:'shu3 leptospirose2 cholera2 palu1 choctox1',marbrures:'purpuraf3 choctox2 asplenique2 bactgn1',
crepit:'legionellose2 inhal2 pavm2 ddb2 pneumatyp1 tuberculose1 covid_d1 grippe1 bpco_d1 fievreq1 psittacose1',
hypox:'inhal2 bpco_d2 miliaire_d2 legionellose1 empyeme1',asthenie:'tuberculose2 leish2 brucellose2 endocardite1 vih1 miliaire_d1 hepvirale2 palu1 dengue1',
nodulespulm:'aspergillose2 nocardiose2 lemierre2 histo_d2 tuberculose1 endocardite1 cryptomen1',antifong:'candidemie3 aspergillose2 histo_d2 cryptomen2',
anemiehemo:'palu3 pneumatyp2 gazgang2 mononuc_d1 leptospirose1',hematurie:'endocardite1 leptospirose1 pyelo1 prostatite1',matite:'pac1',
splenomeg:'miliaire_d1 absplen1 fievreq1',fievre:'abcespoum1 lemierre1',hepatomeg:'mononuc_d1 brucellose1 palu1 typhoide1',chien:'boutonneuse1',sueurs:'endocardite1 leish1 pneumocystose1 vih1',arthralgie:'endocardite1',
adp:'brucellose1 tuberculose1 leish1',eruption:'megaleryth1',purpura:'endocardite2 boutonneuse1 dengue2 fha2',paleur:'endocardite1 palu2 shu2'};
// Résultats de la coloration de Gram, reliés à partir des germes de chaque maladie
const SG=[['gramamas','Gram : cocci positifs en amas','staphylocoque','sams sarm scn'],['gramchaine','Gram : cocci positifs en chaînettes ou diplocoques','streptocoque pneumocoque entérocoque','strepA pneumo strepO efaecalis efaecium'],['grambgn','Gram : bacilles négatifs','BGN colibacille entérobactérie pseudomonas','entero blse ampc epc mbl pyo acineto steno haemo salmo shig yers campy vibr'],['gramcgn','Gram : diplocoques négatifs','méningocoque gonocoque','meningo gono'],['grambgp','Gram : bacilles positifs','listeria corynébactérie clostridium nocardia','listeria diph anthra nocar actino'],['levures','Levures à l\'examen direct','candida champignon mycose','candida candidaR crypto']];
// Synonymes en plus et seuils
const SY={hla:['Hyperleucocytose à polynucléaires (neutrophiles plus de 7 500/mm³)','leucocytose neutrophilie polynucléose neutrophiles PNN GB globules blancs leucocytes élevés NFS'],leucopenie:['Leucopénie (moins de 4 000/mm³)','globules blancs bas leucocytes bas GB NFS'],eosino:['Hyperéosinophilie (plus de 500/mm³)','hyperleucocytose éosinophiles PNE leucocytose globules blancs NFS'],mononuc:['Syndrome mononucléosique','mononucléose grands lymphocytes hyperbasophiles hyperleucocytose globules blancs NFS'],thrombopenie:['Thrombopénie (moins de 150 000/mm³)','plaquettes basses thrombocytopénie NFS'],pancyto:['Pancytopénie','NFS trois lignées cytopénie'],neutropen:['Neutropénie (moins de 500/mm³)','neutrophiles bas agranulocytose aplasie leucopénie NFS'],anemiehemo:['Anémie hémolytique','hémolyse schizocytes haptoglobine basse'],cpk:['CPK élevées','rhabdomyolyse créatine kinase'],leucocyturie:['Leucocyturie ou nitrites','pyurie bandelette urinaire ECBU'],rxalveol:['Opacité alvéolaire systématisée','radio thorax condensation foyer pneumonie'],lactateh:['Lactate élevé (plus de 2 mmol/L)','lactates acide lactique'],betail:['Contact avec le bétail','éleveur boucher vétérinaire berger mouton chèvre vache abattoir'],collectivite:['Vie en collectivité','caserne prison internat crèche'],embolie:['Signes d\'embolie septique','AVC infarctus splénique'],lait:['Lait cru ou fromage frais','leben raïb klila camembert produits laitiers']};
{const m=Object.fromEntries(D.map(d=>[d[0],d])),add=(s,l)=>l.split(' ').forEach(t=>{const w=+t.slice(-1),r=m[t.slice(0,-1)];if(!r)throw Error('lien '+s+' '+t);if(!w)return;const f=r[5].split(' '),i=f.findIndex(x=>x.slice(0,-1)==s);if(i<0)f.push(s+w);else if(+f[i].slice(-1)<w)f[i]=s+w;r[5]=f.join(' ')});
SX.forEach(r=>{S.push([r[0],r[1],r[2],r[3]]);add(r[0],r[5])});Object.entries(SL).forEach(([k,l])=>add(k,l));
SG.forEach(([k,n,y,g])=>{S.push([k,n,y+' coloration examen direct bactérie','x']);const gs=g.split(' ');D.forEach(d=>{const a=d[6]?d[6].split(' '):[],i=a.findIndex(x=>gs.includes(x));if(i>=0)add(k,d[0]+(i==0?3:2))})});
Object.entries(SY).forEach(([k,[n,y]])=>{const r=S.find(x=>x[0]==k);r[1]=n;r[2]+=' '+y})}
// Groupes pour la page « Tous les signes »
const GN=[['g','Général et type de fièvre'],['n','Tête et nerfs'],['o','ORL et yeux'],['r','Poumon et cœur'],['d','Ventre et foie'],['u','Urines et organes génitaux'],['p','Peau et ganglions'],['a','Os, articulations, muscles'],['b','Sang : NFS, inflammation, biochimie'],['l','LCR et autres liquides'],['m','Microbiologie, sérologies, biopsie'],['i','Imagerie'],['e','Expositions'],['f','Terrain et soins']];
const GI={n:'cephalee raideur photophobie confusion coma convuls deficit nerfcran paraly trismus comport hyperesth choree cognitif hypotonie',o:'odyno membrane rhinorrhee otalgie otorrhee dysphagie torticolis mastoide sinus oeilrouge exophtalmie vision parotide dent secroeil douleuroeil langue joues candor',r:'toux touxlong quinte crachat hemopt dyspnee douleurthor crepit matite hypox haleine souffle embolie insufcard frottement polypnee sifflement cardite',d:'vomi ictere hepatomeg splenomeg abdo hcd murphy fid fig defense diarrhee diarrheechr sang rizdeau constip ascite malabs epigastre pruritanal',u:'brulures lombaire retention hematurie ecoulement pelvien leucorrhee ulcere bourse lochies oligurie pruritvulv odeurvag condylome',p:'purpura eruption vesicules vesmeta eschare paumes erythroderm adp adpcerv adpinguin rougeur bulles crepitsc douleurdispro collection plaie nodulec croutesm prurit migrans fistule sein hypochrome squames ongle violace escarrepres',a:'osvisible arthralgie monoart dorsal sacro mollet impotence psoitis',l:'lcrpnn lcrlympho lcrhypogly',i:'rxalveol rxinter caverne miliaire abcesfoie kystefoie lesioncer temporal vegetation nodulespulm calcif',m:'hemocpos hemocneg leucocyturie resrif idr antifong gramamas gramchaine grambgn gramcgn grambgp levures',e:'betail lait chien chat morsure tique rongeur voyagetrop sahara eaurisk oeuf contagebk nonvacc rapport udvi transfusion clim collectivite gibier puce poux viandecrue pelerin chameau oiseaux'};
const GS={};S.forEach(s=>GS[s[0]]={s:'g',c:'g',t:'f',x:'b'}[s[3]]);Object.entries(GI).forEach(([g,l])=>l.split(' ').forEach(k=>GS[k]=g));SX.forEach(r=>GS[r[0]]=r[4]);GS.aigu=GS.progressif='g';
