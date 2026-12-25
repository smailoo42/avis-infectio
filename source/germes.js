// CARTES ILLUSTRÉES DES GERMES : id | (ancienne forme, non utilisée) | qui est-il (explique le type) | comment il rend malade | traitement expliqué (si pas de tableau de spectre)
const GC=Object.fromEntries(lines(`
sams|amas|Des coques en grappe, violets au Gram : la paroi épaisse garde le colorant. Coagulase positive, ce qui le sépare des staphylocoques blancs. Porté dans le nez par environ une personne sur trois.|Il entre par une plaie ou un cathéter, colle aux valves, aux os et au matériel, et fabrique des abcès. Ses toxines donnent aussi le choc toxique, l'impétigo bulleux et l'intoxication alimentaire.
sarm|amas|Le même germe que le SAMS, mais avec le gène mecA : il fabrique une PLP2a sur laquelle les bêta-lactamines ne se fixent pas.|Mêmes maladies que le SAMS. Souvent lié aux soins, mais des souches de ville existent, parfois avec la toxine PVL : furoncles à répétition et pneumonie nécrosante.
scn|amas|Coques en grappe, coagulase négative. Il vit normalement sur la peau : c'est pour cela qu'il contamine souvent les hémocultures.|Peu agressif, mais champion du biofilm : il s'installe sur cathéter, prothèse, valve ou pacemaker et y reste protégé.
strepA|chaine|Coques en chaînettes, violets, qui détruisent les globules rouges sur la gélose (bêta-hémolyse). A : gorge et peau. B : vagin et tube digestif.|A : angine, érysipèle, fasciite et choc toxique par ses toxines ; ses anticorps croisés donnent le rhumatisme articulaire aigu. B : infection du nouveau-né et de la femme enceinte.
pneumo|lancette|Coques par deux, en forme de lancette, entourés d'une **capsule** qui empêche les globules blancs de les avaler. Les vaccins visent cette capsule.|Porté dans le nez, il descend dans le poumon, l'oreille ou les sinus, ou passe dans le sang puis les méninges. Très grave sans rate, car elle élimine les germes à capsule.
strepO|chaine|Coques en chaînettes, de la flore de la bouche. S. gallolyticus vient du côlon.|Passe dans le sang après un geste ou un foyer dentaire et colle à une valve abîmée : endocardite lente. S. gallolyticus peut révéler un polype ou un cancer du côlon.
efaecalis|diplo|Coques par deux ou en courtes chaînettes, de la flore digestive. Très résistant dans l'environnement.|Infections urinaires, endocardite du sujet âgé, infections biliaires et abdominales, le plus souvent avec d'autres germes.
efaecium|diplo|Cousin de E. faecalis, mais bien plus résistant. L'antibiogramme les sépare vite : amoxicilline inactive.|Infections liées aux soins chez un patient fragile, qui a déjà reçu beaucoup d'antibiotiques. ERV : isolement strict.
listeria|bacf|Petit bacille violet, mobile, qui se multiplie **au froid**, donc au réfrigérateur. Vient de la charcuterie et du fromage au lait cru.|Il traverse l'intestin, puis passe de cellule en cellule sans en sortir : il échappe aux anticorps. Il aime le placenta, les méninges et le tronc cérébral.
entero|bacf|Bacilles roses : paroi fine et **membrane externe** qui arrête beaucoup d'antibiotiques. Vivent dans le tube digestif.|Ils remontent l'urètre, passent dans la bile ou s'échappent d'une perforation. Leur lipopolysaccharide déclenche le choc septique.
blse|bac|Une entérobactérie avec une enzyme en plus, la BLSE, portée par un plasmide qui passe d'une bactérie à l'autre.|Mêmes maladies que E. coli. Pas plus agressive, mais le premier antibiotique est souvent inactif : c'est ce retard qui tue. Risque : antibiotique récent, hôpital, voyage.
ampc|bac|Enterobacter, Citrobacter, Serratia : le gène de la céphalosporinase est dans leur chromosome. Au repos, elle est peu produite, et l'antibiogramme peut sembler rassurant.|Infections liées aux soins. Sous C3G, des mutants qui produisent beaucoup d'AmpC peuvent prendre le dessus en quelques jours.
epc|bac|Une entérobactérie qui détruit les carbapénèmes. KPC (classe A) et OXA-48 (classe D). OXA-48 est la plus répandue au Maghreb.|Colonise l'intestin sans signe pendant des mois. Infections urinaires, du sang et du poumon chez le patient fragile.
mbl|bac|Une entérobactérie avec une enzyme à **zinc** : NDM, VIM ou IMP. Elle détruit presque toutes les bêta-lactamines, sauf l'aztréonam.|Comme les autres EPC. Le danger vient du manque de traitement actif et de l'épidémie possible dans le service.
pyo|bacp|Bacille rose avec un flagelle à un pôle. Aérobie strict, aime l'eau. Colonies vertes à odeur de fruit.|Opportuniste : ventilation, brûlure, neutropénie, sonde, bronches abîmées. Ses toxines et son biofilm nécrosent les tissus (ecthyma gangréneux).
acineto|cocb|Coccobacille rose, sans flagelle. Survit des **semaines** sur les surfaces sèches.|Pneumonie sous ventilation, brûlures et plaies de guerre, bactériémies en réanimation. Signe souvent une épidémie par les mains et le matériel.
steno|bacp|Bacille rose de l'eau et de l'humidité de l'hôpital.|Peu agressif. Apparaît chez un patient fragile qui reçoit un carbapénème. Souvent une colonisation : bien vérifier avant de traiter.
haemo|cocb|Très petit coccobacille rose, exigeant : pousse sur gélose chocolat. Type b : capsule, quasi disparu grâce au vaccin.|Oreille, sinus, bronches du fumeur. Le type b donnait méningite et épiglottite de l'enfant. Moraxella donne les mêmes infections ORL.
meningo|rein|Coques roses par deux, en grains de café, à capsule. Vivent dans la gorge de 5 à 10 % des gens.|Il passe dans le sang et libère massivement son endotoxine : choc et coagulation dans les vaisseaux, d'où le **purpura fulminans** en quelques heures.
gono|rein|Coques roses par deux, en grains de café, souvent **à l'intérieur des polynucléaires**. Toujours transmis par le sexe ou à la naissance.|Il s'accroche aux muqueuses et attire les polynucléaires : pus. Peut monter vers les trompes ou passer dans le sang : arthrite et pustules.
salmo|bacf|Bacille rose mobile. Deux mondes : Typhi, seulement chez l'homme ; les autres, dans les œufs et la viande.|Typhi survit dans les macrophages et gagne le sang : fièvre typhoïde. Les autres donnent une diarrhée, et des infections de l'os (drépanocytose) ou de l'aorte.
bruc|cocb|Minuscule coccobacille rose, à pousse lente. Vient du bétail et du lait cru. Dangereux au laboratoire.|Il se cache dans les macrophages de la moelle, de la rate et du foie, puis se fixe sur le rachis, le testicule, les méninges ou une valve.
legio|intra|Bacille Gram négatif qui se colore mal. Vit dans l'eau **chaude** (25 à 45 °C), dans des amibes. Pas de contagion habituelle entre personnes.|Inhalé en gouttelettes (douche, climatisation, tour), il se multiplie dans les macrophages du poumon : pneumonie grave avec confusion, diarrhée et sodium bas.
atyp|intra|Mycoplasma n'a **pas de paroi**. Chlamydia vit **dans** les cellules. Aucun ne se voit au Gram.|Mycoplasma abîme les cils des bronches : toux qui dure. Chlamydia trachomatis : urétrite et cervicite, puis stérilité si non traitée.
ricke|intra|Très petites bactéries qui vivent dans les cellules. Rickettsia vient d'une tique, Coxiella du bétail. Invisibles au Gram et en culture ordinaire.|Rickettsia infecte la paroi des petits vaisseaux : éruption, escarre, défaillances. Coxiella : pneumonie, hépatite, puis endocardite sur valve abîmée.
trepo|spiro|Spirale très fine, visible au microscope à fond noir. Ne pousse pas en culture : on compte sur la sérologie.|Il traverse la muqueuse, donne un chancre indolore, puis se diffuse dans tout le corps : peau, nerfs, œil, aorte, fœtus.
bacte|bac|Bacille rose qui ne vit que **sans oxygène**. Le plus nombreux du côlon.|Il sort après une perforation et fabrique des abcès, avec l'aide des entérobactéries qui consomment l'oxygène. Pus malodorant.
anaer|spore|Un groupe : anaérobes de la bouche, et Clostridium perfringens, gros bacille violet.|Bouche : abcès dentaire, du cou, du poumon. C. perfringens : ses toxines détruisent le muscle en quelques heures et font du gaz.
cdiff|spore|Bacille violet sans oxygène, qui forme des **spores** : l'alcool ne les tue pas, le savon les enlève.|Quand l'antibiotique détruit la flore, il s'installe dans le côlon. Ses toxines A et B abîment la muqueuse : diarrhée, fausses membranes, mégacôlon.
bk|myco|Bacille à paroi riche en graisses, qui garde le rouge malgré l'acide et l'alcool : c'est la coloration de **Ziehl**. Se divise toutes les 20 heures, d'où une culture de plusieurs semaines.|Inhalé, il survit dans les macrophages. Le granulome le contient : infection latente. Si l'immunité baisse, il forme des cavernes ou se diffuse.
nocar|ramif|Filaments violets, fins et ramifiés, un peu résistants à l'acide. Vit dans la terre.|Inhalé par un immunodéprimé (corticoïdes, greffe) : nodules du poumon, puis abcès du cerveau.
actino|ramif|Filaments ramifiés, anaérobies, de la bouche. Le pus contient des « grains de soufre ».|Infection lente qui traverse les tissus et se fistulise, comme un cancer : mâchoire, poumon, pelvis avec stérilet.|La pénicilline pénètre et reste active : aucune résistance notable. Il faut des mois, car la lésion est fibreuse et mal irriguée. Le métronidazole est inactif.
barto|cocb|Petit bacille rose, à croissance très lente. Vient du chaton et de ses puces.|Ganglion près d'une griffure. Chez l'immunodéprimé : lésions vasculaires de la peau et du foie. Endocardite à hémocultures négatives.|Azithromycine pour un ganglion gênant. Endocardite : doxycycline, qui entre dans les cellules, avec gentamicine, qui tue.
lepto|spiro|Spirale fine à extrémités en crochet. Vit dans le rein des rongeurs et survit dans l'eau douce.|Passe par une peau abîmée ou une muqueuse, puis dans le sang. Abîme les vaisseaux, le foie et le rein : ictère, insuffisance rénale, hémorragie du poumon.|Bêta-lactamine ou doxycycline, le plus tôt possible. La ceftriaxone est pratique dans les formes graves. Une fièvre brève après la première dose est possible.
borr|spiro|Spirale lâche et mobile, transmise par une tique ou un pou.|Lyme : érythème qui s'étend, puis nerf et articulation. Fièvres récurrentes : le germe change ses protéines de surface, d'où des accès à répétition.|Doxycycline en premier. Ceftriaxone dans certaines atteintes nerveuses. Aucun bénéfice à prolonger des mois.
campy|courbe|Bacille rose courbé, en virgule ou en S. Vient de la volaille mal cuite.|Il envahit la muqueuse : fièvre, douleur, parfois sang. Ses anticorps croisés peuvent donner un syndrome de Guillain-Barré.|Le plus souvent, aucun antibiotique. Azithromycine si forme grave : la résistance aux fluoroquinolones est trop élevée.
shig|bac|Bacille rose immobile. **10 à 100 bactéries** suffisent : très contagieux par les mains.|Il envahit et détruit la muqueuse du côlon : dysenterie fébrile. S. dysenteriae 1 fait une toxine qui abîme le rein.|Azithromycine ou ceftriaxone : raccourcit la maladie et la contagion. Demander l'antibiogramme.
yers|bac|Bacille rose qui se multiplie au froid. Viande de porc, eau.|Atteint l'iléon et ses ganglions : fait penser à une appendicite. Sepsis en cas de surcharge en fer.|Guérit seul en général. Forme grave : ceftriaxone ou fluoroquinolone. Résiste à l'amoxicilline.
vibr|courbe|Bacille rose en virgule, très mobile. Eau souillée.|Il n'envahit pas : sa **toxine** ouvre les vannes de l'intestin. Des litres d'eau perdus en quelques heures, sans fièvre.|La **réhydratation** sauve la vie. L'antibiotique en dose unique réduit le volume et la durée des selles.
hpyl|courbe|Bacille rose en spirale, à flagelles. Son **uréase** neutralise l'acide de l'estomac : c'est la base du test respiratoire.|Gastrite chronique, puis ulcère, parfois cancer ou lymphome de l'estomac.|Quadrithérapie : un seul antibiotique échoue. Toujours vérifier la guérison à distance.
paste|cocb|Petit coccobacille rose de la bouche des chats et des chiens.|Après une morsure ou une griffure, douleur et rougeur en moins de 24 h. La main est à risque.|Amoxicilline-acide clavulanique, qui couvre aussi les anaérobes et le staphylocoque. Piège : cloxacilline et clindamycine sont inactives.
tetani|spore|Bacille violet à spore au bout : aspect en **baguette de tambour**. Dans la terre, partout.|Il reste dans la plaie. Sa toxine remonte les nerfs et bloque les neurones qui freinent : contractures, trismus.|L'antibiotique arrête seulement la production de toxine. Ce qui compte : immunoglobulines, réanimation, vaccin.
diph|coryne|Bacilles violets en V ou en lettres chinoises. Seules les souches qui font la toxine sont dangereuses.|La toxine bloque la synthèse des protéines : fausses membranes, puis cœur et nerfs.|**Antitoxine** d'abord, sur simple suspicion. L'antibiotique arrête la toxine et la contagion.
pertu|cocb|Petit coccobacille rose des bronches. Très contagieux.|Il paralyse les cils et sa toxine fait monter les lymphocytes : toux par quintes pendant des semaines. Grave chez le nourrisson.|Azithromycine : coupe surtout la contagion. Après 3 semaines de toux, peu d'effet.
anthra|spore|Gros bacille violet en chaînes, à capsule. Ses spores survivent des décennies dans le sol.|Deux toxines : œdème et nécrose. Peau : croûte noire indolore. Inhalé : médiastinite hémorragique.|Forme de la peau : un seul antibiotique. Forme générale : association avec un antibiotique antitoxine. Les spores expliquent les traitements prolongés après inhalation.
mac|myco|Mycobactérie de l'eau et du sol. Pas de contagion entre personnes.|Poumon déjà abîmé, ou forme disséminée si CD4 sous 50 : fièvre, amaigrissement, anémie.|Toujours associer macrolide et éthambutol : le macrolide seul crée une résistance.
yersp|bac|Bacille rose à coloration plus forte aux deux bouts, en épingle de sûreté. Puces de rongeurs.|Il gagne le ganglion (bubon), puis le sang et le poumon. La forme du poumon est contagieuse et mortelle sans traitement rapide.|Aminoside ou fluoroquinolone dans les 24 h. Isolement gouttelettes et déclaration immédiate.
franci|cocb|Minuscule coccobacille rose. Lièvre, tique, eau. 10 bactéries suffisent.|Entre par la peau ou la gorge : ulcère et gros ganglion qui peut suppurer.|Vit dans les macrophages : les bêta-lactamines échouent. Un ganglion qui ne guérit pas sous amoxicilline doit y faire penser.
lepre_g|myco|Mycobactérie qui ne pousse pas en culture. Aime les zones froides du corps.|Infecte la peau et les **nerfs** : taches qui ne sentent plus, nerfs épais, mutilations. L'immunité décide de la forme.|Trois médicaments, 6 à 12 mois. Une aggravation peut être une réaction immunitaire, pas un échec.
bkmdr|myco|Le bacille de la tuberculose, devenu résistant au moins à l'isoniazide et à la rifampicine, par mutations choisies par un traitement mal conduit.|Même maladie que la tuberculose sensible, mais elle ne guérit pas avec le traitement standard et reste contagieuse.|Toujours plusieurs médicaments actifs nouveaux en même temps. En ajouter un seul crée la résistance suivante.
gardn|cocb|Pas un seul germe : un **déséquilibre**. Les lactobacilles protecteurs disparaissent au profit d'anaérobes et de Gardnerella.|Le pH monte, des amines sentent le poisson. Augmente le risque d'IST et de prématurité.|Métronidazole ou clindamycine contre les anaérobes. La flore revient mal : récidives fréquentes.
candida|levure|Levure bourgeonnante. Normale dans la bouche et le tube digestif. Fait des filaments quand elle envahit.|Muqueuses si la flore ou l'immunité change. Sang par le cathéter ou l'intestin, puis œil, foie, valve.|L'échinocandine attaque la paroi et tue. Le fluconazole arrête la croissance : il convient en relais et pour les muqueuses.
candidaR|levure|C. glabrata, C. krusei et C. auris. Même aspect, mais résistances différentes. C. auris survit dans les chambres.|Candidémies de réanimation, surtout après un azolé.|Échinocandine. C. krusei résiste toujours au fluconazole, C. glabrata souvent. C. auris : tester et isoler.
asper|filam|Filaments fins, **cloisonnés, ramifiés à angle aigu (45°)**. Spores dans l'air partout.|Sans neutrophiles, le filament envahit les vaisseaux : infarctus et hémorragie du poumon. Ailleurs : allergie, ou boule dans une caverne.|Voriconazole ou isavuconazole : attaquent la membrane. Le fluconazole n'agit pas. A. terreus résiste à l'amphotéricine B.
mucor|mucor|Filaments larges, en ruban, **peu cloisonnés, ramifiés à angle droit**.|Aime le sucre, l'acide et le fer : acidocétose du diabète. Envahit les vaisseaux de la face, de l'orbite, du cerveau : nécrose noire.|Amphotéricine B liposomale et chirurgie. Le voriconazole et les échinocandines sont inactifs.
crypto|capsule|Levure ronde à **capsule épaisse**, visible à l'encre de Chine. Fientes d'oiseaux.|Inhalée, elle gagne les méninges si l'immunité est basse. La capsule bouche la circulation du LCR : pression très haute.|Amphotéricine B avec flucytosine, puis fluconazole. Les échinocandines sont inactives. Vider le LCR si la pression est haute.
pjp|pneumo|Champignon qui ne pousse pas en culture. Kystes en cupules dans le LBA.|Remplit les alvéoles quand les CD4 sont sous 200 ou sous corticoïdes : désaturation à l'effort, auscultation normale.|Pas d'ergostérol dans sa membrane : amphotéricine et azolés échouent. Il fabrique ses folates : le cotrimoxazole agit.
histo|levure|Champignon à deux formes : filament dans la terre et les grottes, petite levure dans les macrophages.|Inhalé, il imite la tuberculose. Forme disséminée si immunodépression : fièvre, rate, pancytopénie.|Amphotéricine B liposomale pour la forme grave, puis itraconazole pendant des mois.
dermat|filam|Champignons qui mangent la **kératine** : peau, cheveux, ongles.|Lésions rondes à bord actif, teigne de l'enfant, ongles épais. Ne vont pas en profondeur.|La terbinafine se concentre dans la kératine. Cheveux et ongles demandent un traitement par la bouche.
hsv|herpes|Virus à ADN avec enveloppe. HSV-1 : plutôt bouche. HSV-2 : plutôt génital.|Il reste endormi dans un ganglion nerveux et se réveille. Formes graves : cerveau, œil, nouveau-né.|L'aciclovir n'est activé que dans les cellules infectées, par une enzyme du virus. Il n'efface pas la latence.
vzv|herpes|Virus à ADN avec enveloppe, de la famille herpès. Très contagieux par l'air.|Première rencontre : varicelle. Il dort dans les ganglions nerveux, puis ressort sur un territoire : zona.|Moins sensible que HSV : doses d'aciclovir plus fortes. Par voie IV si immunodépression ou atteinte d'un organe.
cmv|herpes|Virus à ADN, famille herpès. La majorité des adultes l'ont rencontré.|Muet ou type mononucléose. Greffé et CD4 sous 50 : rétine, côlon, poumon. Fœtus : surdité.|Le ganciclovir est activé par une enzyme propre au CMV : l'aciclovir ne suffit pas. Surveiller la NFS.
ebv|herpes|Virus à ADN, famille herpès, transmis par la salive. Vit dans les lymphocytes B.|Mononucléose : ce sont les lymphocytes T qui réagissent. Lié à des lymphomes.|Aucun antiviral utile. L'amoxicilline provoque une éruption : ce n'est pas toujours une vraie allergie.
flu|grippe|Virus à ARN en 8 morceaux, avec hémagglutinine (H) et neuraminidase (N). Il change chaque année.|Détruit l'épithélium des bronches : syndrome grippal, puis surinfection à pneumocoque ou staphylocoque.|L'oseltamivir bloque la neuraminidase : les nouveaux virus restent collés à la cellule.
covid|corona|Virus à ARN avec une couronne de protéines Spike, qui se fixent au récepteur ACE2.|D'abord le virus, puis une inflammation du poumon vers J7-J10 et des thromboses.|La dexaméthasone calme l'inflammation, donc seulement si oxygène. Trop tôt, elle peut nuire.
mers|corona|Coronavirus du dromadaire. Péninsule arabique : y penser après le **Hajj ou l'Omra**.|Pneumonie grave et insuffisance rénale. Épidémies dans les hôpitaux.|Pas d'antiviral validé. Isolement air et contact dès la suspicion.
vih|vih|Rétrovirus à ARN, avec une capside en cône. Il s'écrit dans l'ADN de la cellule.|Détruit les lymphocytes CD4 en des années : infections opportunistes et cancers.|Trois médicaments qui bloquent deux étapes : un seul crée une résistance en quelques semaines.
vhb|env|Virus à ADN. Son antigène de surface, l'AgHBs, circule en excès dans le sang.|C'est la réponse immunitaire qui abîme le foie. Il laisse un ADN dans le noyau : réactivation possible des années après.|Ténofovir et entécavir bloquent sa copie sans vider le réservoir : traitement long.
vhc|env|Virus à ARN très variable : pas de vaccin.|Chronique 7 fois sur 10, en silence : cirrhose et cancer après 20 à 30 ans.|Deux antiviraux directs, 8 à 12 semaines : guérison dans plus de 95 % des cas, car il n'a pas de réservoir.
vhae|nu|Petits virus à ARN de l'eau et des aliments souillés.|Hépatite aiguë. A : plus sévère chez l'adulte. E : grave au 3e trimestre de grossesse.|Pas de traitement : le corps élimine le virus. Surveiller le TP.
rougeole|env|Virus à ARN avec enveloppe, transmis par l'air. Un malade en infecte 12 à 18.|Infecte les cellules immunitaires et efface leur mémoire : surinfections. Encéphalite possible.|Vitamine A chez l'enfant. Le vaccin protège les contacts s'il est donné dans les 72 h.
arbo|env|Virus à ARN transmis par un moustique : Aedes le jour, Culex la nuit pour West Nile.|Dengue : fuite de plasma quand la fièvre tombe. West Nile : méningo-encéphalite du sujet âgé.|Aucun antiviral. Hydratation surveillée, paracétamol ; ni aspirine ni AINS.
entv|nu|Petits virus à ARN **sans enveloppe** : l'alcool les tue mal. Été et automne.|Première cause de méningite virale. Aussi pieds-mains-bouche et myocardite.|Guérit seul. Une PCR positive dans le LCR permet d'arrêter l'antibiotique.
rage|balle|Virus à ARN en forme de **balle de fusil**. Salive du chien surtout.|Remonte les nerfs jusqu'au cerveau, puis gagne la salive. Mortelle une fois déclarée.|Tout se joue avant : lavage de 15 minutes, vaccin, immunoglobulines dans la plaie.
vrs|env|Virus à ARN de l'hiver. Il fait fusionner les cellules entre elles.|Bouche les bronchioles du nourrisson. Grave aussi chez la personne âgée.|Oxygène, lavage du nez, repas fractionnés. Ni antibiotique ni corticoïde de routine.
oreil|env|Virus à ARN avec enveloppe, transmis par la salive.|Parotides gonflées, méningite, et orchite après la puberté.|Repos et antalgiques. Vaccin ROR.
rubeo|env|Virus à ARN. Seul l'homme le porte.|Bénin chez l'enfant. Pendant le 1er trimestre : surdité, cataracte, malformation du cœur chez le fœtus.|Aucun traitement. Vérifier l'immunité avant une grossesse.
parvo|nu|Très petit virus à ADN sans enveloppe.|Il détruit les précurseurs des globules rouges : anémie aiguë si hémolyse chronique, anasarque du fœtus.|Repos. Transfusion si crise d'anémie, immunoglobulines si infection persistante de l'immunodéprimé.
hpv|nu|Virus à ADN sans enveloppe. Types 6 et 11 : condylomes. Types 16 et 18 : cancers.|Ses protéines E6 et E7 bloquent les freins de la cellule : cancer du col après des années.|On détruit la lésion, pas le virus. Vaccin avant les premiers rapports et dépistage du col.
hhv8|herpes|Virus de la famille herpès.|Fait proliférer les cellules des vaisseaux : plaques violettes de Kaposi, si l'immunité baisse.|Restaurer l'immunité par les antirétroviraux suffit souvent.
jcv|nu|Petit virus à ADN que beaucoup portent dans le rein.|Se réveille si l'immunité est très basse et détruit la gaine des nerfs du cerveau : LEMP.|Pas d'antiviral. Remonter les CD4 ou arrêter l'immunosuppresseur.
mpoxv|brique|Gros virus à ADN en forme de brique. Contact de peau, sexe, objets.|Fièvre, ganglions, puis lésions en ombilic, souvent génitales ou anales.|Soins locaux et antalgie. Vaccin pour les contacts et les personnes exposées.
polio|nu|Entérovirus transmis par les selles.|Le plus souvent muet. Parfois, il détruit les neurones moteurs de la moelle : paralysie asymétrique.|Pas de traitement. Déclarer toute paralysie flasque aiguë.
amaril|env|Virus à ARN transmis par un moustique, en Afrique et en Amérique du Sud.|Attaque le foie et le rein : ictère, vomissements noirs, hémorragies.|Pas d'antiviral. Un seul vaccin protège à vie.
plasmo|plasmo|Parasite du globule rouge, transmis par un moustique Anophèle la nuit. On voit des anneaux au frottis.|Les globules infectés collent aux petits vaisseaux du cerveau et du rein. Leur éclatement donne la fièvre et l'anémie.|Les dérivés de l'artémisinine tuent vite, y compris les formes jeunes. On les associe pour éviter la résistance.
leishm|leish|Parasite transmis par le phlébotome. Dans l'homme : petits corps ovales dans les macrophages.|Viscérale : rate, foie, moelle, donc fièvre et pancytopénie. Cutanée : ulcère indolore.|L'amphotéricine B se fixe sur sa membrane et se concentre dans les macrophages.
toxo|croissant|Parasite en croissant. Chat, terre, viande peu cuite.|Bénin puis endormi en kystes. Réveil si CD4 sous 100 : abcès du cerveau. Fœtus et rétine à risque.|Bloquer ses folates : cotrimoxazole ou pyriméthamine-sulfadiazine. Les kystes restent : traitement d'entretien.
echinoc|kyste|Petit ver du chien. L'homme avale les œufs ; la larve devient un kyste.|Le kyste grossit pendant des années dans le foie ou le poumon. Rupture : anaphylaxie et dissémination.|L'albendazole abîme la larve. Seul ou autour d'une ponction ou d'une opération, selon le stade.
amib|amibe|Amibe mobile qui avale les globules rouges. Eau souillée.|Creuse la muqueuse du côlon : dysenterie sans fièvre. Passe au foie : abcès « chocolat ».|Deux temps : métronidazole pour les tissus, puis amoebicide de contact pour les kystes de l'intestin.
giard|giardia|Parasite à deux noyaux, comme un visage, avec des flagelles.|Tapisse le duodénum sans l'envahir : diarrhée grasse et malabsorption.|Métronidazole ou tinidazole. Échec : réinfection par l'entourage, ou germe résistant.
strongy|ver|Petit ver rond dont la larve traverse la peau. Il se **réinfeste seul** pendant des décennies.|Sous corticoïdes, les larves envahissent le corps et emportent des bactéries : forme maligne.|Ivermectine, au moindre doute avant une immunosuppression.
schisto|douve|Vers plats en couple dans les veines. La larve traverse la peau dans l'eau douce.|Ce sont les **œufs** qui rendent malade : granulomes de la vessie ou du foie.|Le praziquantel tue les adultes, pas les jeunes formes : traiter à distance du bain.
fascio|douve|Ver plat en feuille. Cresson sauvage.|Traverse le foie, puis se loge dans les voies biliaires : fièvre, éosinophilie massive, puis obstruction.|Triclabendazole. Le praziquantel est inactif, exception parmi les douves.
gale|acarien|Acarien qui creuse un sillon dans la peau. Contact prolongé.|La démangeaison vient de l'allergie au parasite : 3 à 6 semaines après la première fois.|Deux traitements à 7-14 jours : le premier ne tue pas les œufs. Traiter tout l'entourage.
trich|flagelle|Parasite mobile à flagelles. Transmis par le sexe.|Irrite le vagin et l'urètre : pertes verdâtres, brûlures. Souvent muet chez l'homme.|Métronidazole pour les deux partenaires, sinon retour immédiat.
taenia|tenia|Ver plat du porc. La maladie du cerveau vient des **œufs**, pas de la viande.|Kystes dans le cerveau : épilepsie, hypertension intracrânienne.|Tuer les kystes provoque une inflammation : corticoïdes d'abord, et fond d'œil avant.
trichin|ver|Petit ver rond enroulé dans le muscle. Sanglier ou porc mal cuit.|Diarrhée, puis fièvre, œdème des paupières, douleurs musculaires, éosinophilie, CPK hautes.|Albendazole tôt, avant l'enkystement. Corticoïdes si cœur ou cerveau atteints.
toxoca|ver|Ver du chien et du chat. L'homme est un cul-de-sac.|Les larves errent : foie, poumon, œil. Éosinophilie de l'enfant qui joue dans la terre.|Souvent rien à faire. Albendazole si signes.
helmin|ver|Vers ronds de l'intestin. Oxyures : très fréquents et contagieux.|Oxyures : démangeaison anale la nuit. Ascaris : occlusion. Ankylostomes : anémie par saignement.|Albendazole, à répéter après 2 semaines pour les oxyures, avec toute la famille.
trypa|trypano|Parasite en ruban à flagelle, transmis par la mouche tsé-tsé en Afrique.|Sang et ganglions, puis cerveau : troubles du sommeil et du comportement.|Le fexinidazole, par la bouche, a remplacé des traitements toxiques dans beaucoup de cas.
cryspo|oeuf|Petits parasites de l'eau. Le chlore les tue mal.|Diarrhée liquide, brève chez le sujet sain, sans fin si CD4 bas.|Seule la remontée de l'immunité guérit vraiment.
acanth|amibe|Amibe libre de l'eau du robinet.|Kératite très douloureuse chez le porteur de lentilles. Prise à tort pour un herpès.|Collyres antiseptiques pendant des mois : les kystes résistent. Pas de corticoïde sans ophtalmologue.
`).map(r=>[r[0],{f:r[1],q:r[2],m:r[3],x:r[4]||''}]));

// GERMES AJOUTÉS, seulement dans les cartes : id | nom | maladies liées (fiches) | où | qui est-il | comment il rend malade | traitement court | traitement expliqué | autres mots
const GPLUS=lines(`
lugdu|Staphylococcus lugdunensis|endocardite abcespeau isosite|Peau du périnée et de l'aine|Un staphylocoque à coagulase négative, mais qui se comporte comme S. aureus. À ne pas classer trop vite en contaminant.|Abcès de la peau et endocardite destructrice, sur valve native.|Cloxacilline ou céfazoline|Le plus souvent sensible aux bêta-lactamines antistaphylococciques. Une hémoculture positive se bilante comme S. aureus.|staph
sapro|Staphylococcus saprophyticus|cystite|Peau et urines|Staphylocoque à coagulase négative, résistant à la novobiocine : c'est ainsi que le laboratoire le reconnaît.|Il s'accroche aux cellules de la vessie : cystite de la femme jeune, surtout l'été.|Nitrofurantoïne ou cotrimoxazole|Résistance naturelle à la fosfomycine. Penser à lui si une cystite de la femme jeune ne guérit pas après fosfomycine.|staph cystite
strepB|Streptocoque B (S. agalactiae)|sepsisneo chorio endometrite arthrite erysipele|Vagin, tube digestif|Coques en chaînettes entourés d'une capsule. Porté par 10 à 30 % des femmes, sans signe.|Passe au bébé pendant l'accouchement : sepsis et méningite. Aussi diabétique et sujet âgé : peau, os, sang.|Amoxicilline ou pénicilline G|Reste sensible à la pénicilline. On la donne pendant le travail si la mère est porteuse.|agalactiae GBS nouveau-né
milleri|Streptocoques du groupe anginosus (milleri)|abcescer abcesfoiep empyeme abcesdent|Bouche, tube digestif|Coques en chaînettes de la flore normale. Trois espèces : anginosus, constellatus, intermedius.|Leur spécialité : l'**abcès**, dans le cerveau, le foie ou la plèvre. Une hémoculture positive fait chercher une collection.|Drainage, avec amoxicilline ou C3G|Très sensible aux bêta-lactamines. Sans drainage, le traitement échoue.|milleri abcès
cutib|Cutibacterium acnes|prothinf materiel meningnoso|Peau, glandes sébacées|Petit bacille qui pousse très lentement, sans oxygène. Garder les cultures 14 jours.|Peu agressif : infection tardive de prothèse d'épaule, de rachis opéré, de dérivation du cerveau. Aussi un contaminant fréquent.|Amoxicilline, après ablation ou changement du matériel|Sensible aux bêta-lactamines et à la clindamycine. Résistance naturelle au métronidazole, comme Actinomyces.|propionibacterium acné prothèse épaule
bcereus|Bacillus cereus|tiac endophtalmie infcath|Terre, riz réchauffé|Gros bacille à spores. Souvent un contaminant d'hémoculture.|Deux toxines : vomissements en 1 à 6 h (riz) ou diarrhée en 8 à 16 h. Après un traumatisme de l'œil : perte de l'œil en quelques heures.|Aucun si intoxication ; vancomycine si infection grave|Il fabrique une bêta-lactamase : les pénicillines et les C3G échouent.|riz intoxication
perfri|Clostridium perfringens|gazgang tiac necrosante|Terre, intestin|Gros bacille « en wagon », à spores rarement visibles.|Sa toxine alpha détruit les membranes : muscle nécrosé, gaz, hémolyse massive. Aussi des diarrhées après un plat mal conservé.|Chirurgie, pénicilline G avec clindamycine|La pénicilline tue, la clindamycine coupe la toxine. Sans chirurgie, l'antibiotique n'arrive pas dans le muscle mort.|gangrène gazeuse
botul|Clostridium botulinum|botulisme|Terre, conserves familiales|Bacille à spores très résistantes à la chaleur. Pousse sans air, dans les conserves.|Ce n'est pas une infection mais une **toxine** : elle bloque l'acétylcholine. Paralysie qui descend, vision double, sans fièvre.|Antitoxine et réanimation|L'antitoxine n'agit que sur la toxine libre : la donner tôt. Antibiotique seulement si plaie. Éviter les aminosides.|botulisme conserve paralysie
erysi|Erysipelothrix rhusiopathiae|erysipele endocardite|Porc, poisson, volaille|Bacille fin. Maladie des bouchers, des pêcheurs et des vétérinaires.|Plaque violacée douloureuse de la main (rouget du porc). Rarement endocardite, surtout aortique.|Amoxicilline ou pénicilline G|Piège : **résistance naturelle à la vancomycine**. Un bacille Gram positif avec endocardite ne se traite pas par vancomycine seule.|rouget porc boucher
kleb|Klebsiella pneumoniae|pyelo pavm abcesfoiep bactgn angiocholite|Tube digestif, hôpital|Entérobactérie immobile à **capsule épaisse** : colonies muqueuses.|Urines, poumon, bile, cathéter. Une souche hypervirulente donne un abcès du foie avec atteinte de l'œil et du cerveau.|C3G si sensible|Résistance naturelle à l'amoxicilline. C'est l'espèce où BLSE et carbapénémases sont les plus fréquentes.|klebsielle
proteus|Proteus mirabilis|pyelo iusonde cystite|Tube digestif|Entérobactérie très mobile : elle envahit toute la gélose en vagues.|Son **uréase** rend l'urine alcaline : calculs « coralliformes » et sondes bouchées.|Amoxicilline si sensible, sinon C3G|Résistance naturelle à la colistine, à la nitrofurantoïne et à la tigécycline.|calcul uréase
stec|E. coli à shigatoxine (STEC, O157)|shu dysenterie tiac|Viande hachée, lait cru, légumes|Un E. coli qui a acquis le gène d'une toxine. Une dizaine de bactéries suffit.|Diarrhée avec sang et peu de fièvre. La toxine abîme les vaisseaux du rein : syndrome hémolytique et urémique, 5 à 10 jours après.|Réhydratation et surveillance, **pas d'antibiotique**|L'antibiotique et les ralentisseurs du transit peuvent augmenter la toxine libérée.|shigatoxine O157 SHU
serrat|Serratia marcescens|bactgn pavm endocardite|Hôpital, solutions, lavabos|Entérobactérie qui peut fabriquer un pigment **rouge**.|Épidémies de réanimation et de néonatologie. Endocardite chez le consommateur de drogues.|Céfépime ou carbapénème selon antibiogramme|Possède une AmpC. Résistance naturelle à la colistine, à l'amoxicilline-acide clavulanique et aux C1G.|serratia pigment
morax|Moraxella catarrhalis|otite sinusite bpco_d|Nez et gorge|Coques par deux, en grains de café, comme les Neisseria.|Otite de l'enfant, sinusite, poussée de BPCO. Presque jamais grave.|Amoxicilline-acide clavulanique ou C3G|Plus de 9 souches sur 10 ont une bêta-lactamase : l'amoxicilline seule échoue.|branhamella
hacek|Groupe HACEK et Kingella kingae|endocardite arthrite osteoaig|Bouche|Petits bacilles exigeants de la bouche : Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella, Kingella.|Endocardite lente avec grosses végétations. Kingella : arthrite de l'enfant de moins de 4 ans, peu fébrile.|Ceftriaxone|Certaines souches ont une bêta-lactamase : la C3G est plus sûre que l'amoxicilline. Kingella : demander la PCR.|kingella endocardite
ducr|Haemophilus ducreyi|chancre|Muqueuse génitale|Petits bacilles en file, « en banc de poissons ».|Chancre **mou** : ulcère douloureux, sale, avec ganglion qui suppure.|Ceftriaxone ou azithromycine en une dose|Toujours chercher la syphilis et le VIH en même temps.|chancre mou
capno|Capnocytophaga canimorsus|morsured asplenique sepsis|Bouche du chien|Long bacille effilé, à pousse lente.|Une morsure ou un simple léchage chez une personne **sans rate** ou alcoolique : purpura, choc, gangrène des extrémités.|Amoxicilline-acide clavulanique, C3G si sepsis|Sensible aux bêta-lactamines avec inhibiteur. Résiste aux aminosides.|chien morsure rate
burk|Burkholderia cepacia|ddb pavm|Eau, sols, hôpital|Bacille proche de Pseudomonas, dangereux dans la mucoviscidose.|Baisse rapide de la fonction du poumon. Épidémies par des solutions ou aérosols contaminés.|Cotrimoxazole, méropénème ou ceftazidime selon antibiogramme|Résistance naturelle aux aminosides et à la colistine : l'inverse de Pseudomonas.|mucoviscidose cepacia
aero|Aeromonas et Vibrio vulnificus|necrosante gastroent erysipele|Eau douce (Aeromonas), eau de mer chaude (Vibrio)|Bacilles de l'eau, mobiles.|Plaie souillée par l'eau puis nécrose rapide, avec bulles hémorragiques. Terrain : **cirrhose**. Aussi diarrhée.|Chirurgie, C3G avec doxycycline ou ciprofloxacine|Aeromonas possède souvent une AmpC : céfépime ou fluoroquinolone selon l'antibiogramme.|eau mer plaie sangsue
fuso|Fusobacterium necrophorum|lemierre angine abcesfoiep|Bouche, gorge|Long bacille effilé aux deux bouts, sans oxygène.|Après une angine du sujet jeune, thrombose de la jugulaire et emboles dans le poumon : syndrome de Lemierre.|Amoxicilline-acide clavulanique, ou C3G avec métronidazole|Certaines souches ont une bêta-lactamase. Les macrolides échouent.|lemierre
chlam|Chlamydia trachomatis|uretrite igh chancre orchite conjonct|Urètre, col, œil|Vit **dans** les cellules : corps élémentaire (contagieux), puis corps réticulé (qui se multiplie). Invisible au Gram.|Souvent sans signe. Urétrite, cervicite, puis trompes bouchées. Types L : lymphogranulome. Types A à C : trachome.|Doxycycline 7 jours ; azithromycine si grossesse|Les bêta-lactamines agissent mal : cycle dans la cellule. Traiter les partenaires.|chlamydia IST trachome
psitt|Chlamydia psittaci|psittacose|Perroquets, pigeons, volailles|Vit dans les cellules. Inhalée avec les fientes sèches.|Pneumonie avec fièvre haute, céphalée intense et pouls lent.|Doxycycline|Les bêta-lactamines échouent. Demander toujours : « avez-vous des oiseaux ? »|oiseaux pneumonie
coxi|Coxiella burnetii|fievreq hemocneg_d endocardite|Bétail, surtout à la mise bas|Petite bactérie qui vit dans la vacuole **acide** du macrophage. Le vent la transporte sur des kilomètres.|Aiguë : fièvre, pneumonie, hépatite. Persistante : endocardite sur valve abîmée, fausse couche.|Doxycycline ; avec hydroxychloroquine si persistante|L'hydroxychloroquine rend la vacuole moins acide : la doxycycline y redevient bactéricide.|fièvre Q
mpneu|Mycoplasma pneumoniae|pneumatyp|Bronches|**Pas de paroi** : forme en bouteille, invisible au Gram.|S'accroche aux cils et les paralyse : toux sèche qui dure, cas en famille. Anémie hémolytique à agglutinines froides, éruptions.|Azithromycine ou doxycycline|Sans paroi, aucune bêta-lactamine ne peut agir.|mycoplasme pneumonie atypique
mgenb|Mycoplasma genitalium|mgen uretrite|Urètre, col|Sans paroi, l'une des plus petites bactéries connues.|Urétrite qui persiste après doxycycline.|Azithromycine si sensible, sinon moxifloxacine|La résistance aux macrolides est très fréquente : demander la PCR avec résistance.|mycoplasme IST
tropher|Tropheryma whipplei|whipple hemocneg_d|Terre, égouts|Bactérie qui remplit les macrophages de l'intestin (colorés au PAS).|Arthralgies pendant des années, puis diarrhée et amaigrissement. Aussi cerveau et endocardite.|Doxycycline avec hydroxychloroquine, ou ceftriaxone puis cotrimoxazole, avis spécialisé|Traitement long : les rechutes, surtout dans le cerveau, sont le risque.|whipple arthralgies
marin|Mycobacterium marinum||Aquarium, piscine, poissons|Mycobactérie qui pousse à 30 °C : prévenir le laboratoire.|Nodules de la main puis le long du bras, des semaines après une blessure d'aquarium.|Clarithromycine ou doxycycline, plusieurs mois|Lésion chronique de la main qui ne guérit pas sous antibiotique habituel : y penser.|aquarium nodule main
absc|Mycobacterium abscessus|mntpoum materiel|Eau, injections, chirurgie esthétique|Mycobactérie à croissance rapide, naturellement très résistante.|Abcès après injection ou chirurgie, infection du poumon abîmé.|Association longue selon antibiogramme, avis spécialisé|Résiste aux antituberculeux habituels.|injection mésothérapie
wnv|Virus West Nile|westnile meninvirale|Moustique Culex, oiseaux|Virus à ARN avec enveloppe. Le cycle se fait entre oiseaux et moustiques ; l'homme et le cheval sont des impasses.|Souvent muet. Sujet âgé : méningo-encéphalite, tremblements, paralysie flasque. Fin d'été.|Symptomatique|Aucun antiviral validé. IgM dans le LCR.|encéphalite moustique cheval
chik|Virus chikungunya|dengue|Moustique Aedes|Virus à ARN avec enveloppe (alphavirus).|Fièvre et arthralgies intenses des mains et chevilles, qui peuvent durer des mois.|Symptomatique|Paracétamol. Éviter aspirine et AINS tant que la dengue n'est pas éliminée.|arthralgies moustique
zika|Virus Zika|dengue guillain infmatfoet|Moustique Aedes, transmission sexuelle|Virus à ARN avec enveloppe, cousin de la dengue.|Bénin chez l'adulte : éruption, conjonctivite. Chez le fœtus : microcéphalie. Guillain-Barré possible.|Symptomatique|Prévenir la grossesse exposée et la transmission sexuelle.|microcéphalie grossesse
cchf|Virus de la fièvre de Crimée-Congo|fha|Tique Hyalomma, sang du bétail|Virus à ARN avec enveloppe. Éleveurs, bouchers, soignants.|Fièvre brutale, puis hémorragies vers le 4e jour. Se transmet par le sang du malade.|Isolement, support, avis national|La ribavirine est discutée. L'urgence est de protéger les soignants.|tique hémorragique
rift|Virus de la fièvre de la vallée du Rift|fha|Bétail, moustiques|Virus à ARN. Vagues d'avortements chez les moutons.|Le plus souvent grippal. Parfois hépatite, hémorragie, encéphalite, atteinte de la rétine.|Support|Surveiller le foie et la vision.|bétail avortement
ebola|Virus Ebola|fha|Chauves-souris, contact avec un malade|Virus en **filament** à ARN, avec enveloppe.|Vomissements, diarrhée, choc, parfois hémorragies. Contagieux par tous les liquides du corps.|Isolement strict, support, anticorps monoclonaux si disponibles|Des anticorps existent contre l'espèce Zaïre. Avis national avant tout prélèvement.|filovirus hémorragique
hanta|Hantavirus|fha|Urines de rongeurs|Virus à ARN, inhalé dans les poussières d'un grenier ou d'une cave.|Fièvre, douleur lombaire, **thrombopénie et insuffisance rénale**. En Amérique : œdème du poumon.|Support, dialyse si besoin|Fait penser à une leptospirose : demander les deux sérologies.|rongeur rein thrombopénie
htlv|HTLV-1|anguillulose|Lait maternel, sexe, sang|Rétrovirus cousin du VIH, qui ne détruit pas les CD4 mais les fait proliférer.|Muet le plus souvent. Leucémie T de l'adulte, paraplégie spastique. Favorise l'anguillulose maligne.|Avis spécialisé|Pas d'antiviral efficace. Dépister et traiter l'anguillulose.|rétrovirus leucémie
hhv6|HHV-6|encephherp fievregreffe|Salive|Virus à ADN de la famille herpès. Presque tous infectés avant 2 ans.|Exanthème subit : trois jours de fièvre, puis éruption quand elle tombe. Convulsions fébriles. Encéphalite du greffé.|Symptomatique ; ganciclovir ou foscarnet si greffé grave|L'aciclovir n'agit pas assez.|roséole exanthème subit
adeno|Adénovirus|conjonct angine gastroent|Mains, objets, eau|Virus à ADN **sans enveloppe**, à fibres sur les sommets. Résistant sur les surfaces.|Angine avec conjonctivite, kératoconjonctivite épidémique, diarrhée. Grave chez le greffé.|Symptomatique|Mains à bien laver : contagion longue dans les cabinets d'ophtalmologie.|conjonctivite
rhino|Rhinovirus|bronchite sinusite bpco_d|Nez|Petit virus à ARN sans enveloppe, plus de 150 types.|Première cause du **rhume**. Déclenche des crises d'asthme et des poussées de BPCO.|Symptomatique|Aucun antibiotique, même si le nez coule jaune.|rhume
noro|Norovirus|gastroent tiac|Mains, eau, coquillages|Petit virus à ARN sans enveloppe : **l'alcool agit mal**, utiliser l'eau et le savon.|Vomissements brutaux et diarrhée de 1 à 3 jours, cas groupés.|Réhydratation|Isoler 48 h après la fin des signes.|gastroentérite épidémie
rota|Rotavirus|gastroent|Mains, selles|Virus à ARN en 11 morceaux, en forme de **roue**, à trois couches.|Diarrhée liquide du nourrisson, déshydratation rapide.|Réhydratation orale|Le vaccin oral des premiers mois évite les formes graves.|nourrisson diarrhée
vhd|Virus de l'hépatite D (delta)|hepvirale hepbchron|Sang, sexe|Virus incomplet : il a besoin de l'enveloppe du virus de l'hépatite B.|Avec le VHB : l'hépatite chronique la plus sévère, cirrhose en quelques années.|Bulévirtide ou interféron pégylé, centre spécialisé|Le chercher une fois chez tout porteur de l'AgHBs. Le vaccin contre l'hépatite B protège.|delta
vhe|Virus de l'hépatite E|hepvirale guillain|Eau, porc peu cuit|Petit virus à ARN. Types 1 et 2 : eau, homme. Types 3 et 4 : porc.|Hépatite aiguë. **Grave au 3e trimestre**. Peut devenir chronique chez le greffé.|Symptomatique ; ribavirine si forme chronique du greffé|La ribavirine est interdite pendant la grossesse.|hépatite grossesse
piv|Virus para-influenza et métapneumovirus|bronchiolite bronchite|Voies respiratoires|Virus à ARN avec enveloppe.|**Laryngite** de l'enfant avec toux aboyante, bronchiolite. Grave chez le greffé.|Symptomatique ; corticoïde si laryngite|Pas d'antibiotique.|laryngite croup
mollus|Molluscum contagiosum||Contact de peau, sexe|Gros virus à ADN de la famille des poxvirus.|Petites perles creusées au centre. Très nombreuses : chercher un VIH.|Curetage ou surveillance|Guérit seul en plusieurs mois si l'immunité est normale.|perle ombiliquée
bkv|Virus BK|fievregreffe|Rein, endormi|Petit virus à ADN sans enveloppe, porté par la plupart des adultes.|Greffé du rein : néphropathie et perte du greffon. Greffé de moelle : cystite hémorragique.|Baisser l'immunosuppression, avis spécialisé|Aucun antiviral validé. Surveiller la charge virale dans le sang.|greffe rein cystite
auris|Candida auris|candidemie|Peau, chambres d'hôpital|Levure découverte en 2009, mal identifiée par certains automates.|Candidémies et épidémies de réanimation. Colonise la peau et l'environnement pendant des mois.|Échinocandine|Souvent résistant au fluconazole, parfois à l'amphotéricine B. Isolement strict et tests de sensibilité.|levure résistante épidémie
malas|Malassezia|candidemie|Peau grasse|Levure de la peau qui a besoin de graisses.|Pityriasis versicolor : taches claires ou brunes du tronc. Cathéter avec nutrition lipidique : fongémie.|Antifongique local ; retrait du cathéter si fongémie|Pousse mal sans huile : prévenir le laboratoire.|pityriasis versicolor
fusar|Fusarium|keratite neutrofeb|Plantes, eau|Filament cloisonné à spores en **banane**.|Kératite après un traumatisme végétal. Neutropénie : nodules nécrotiques de la peau et **hémocultures positives**, rare pour un filament.|Voriconazole ou amphotéricine B liposomale, avis spécialisé|Résistance naturelle fréquente. Le retour des neutrophiles décide du pronostic.|kératite neutropénie
scedo|Scedosporium|fievregreffe abcescer mycetome|Terre, eau polluée|Filament cloisonné, facile à confondre avec Aspergillus.|Abcès du cerveau après une **noyade**, infection du greffé, mycétome.|Voriconazole|Résiste à l'amphotéricine B : l'inverse de Mucor.|noyade cerveau
sporo|Sporothrix||Épines, terre, chat|Champignon à deux formes : filament dans la nature, levure dans le corps.|Nodules qui montent le long du bras après une piqûre d'épine.|Itraconazole pendant des mois|Fait penser à la leishmaniose et à M. marinum : biopsie avec cultures.|rosier épine nodule
cocci|Coccidioides||Déserts d'Amérique|Dans le poumon, il forme de grosses **sphères** pleines de spores.|Pneumonie et érythème noueux après un séjour. Parfois méningite.|Fluconazole ; amphotéricine B si grave|Très dangereux au laboratoire : le prévenir.|voyage amérique
vivax|Plasmodium vivax et ovale|palu|Moustique Anophèle|Déforme et agrandit le globule rouge jeune. Garde des formes **dormantes** dans le foie.|Fièvre un jour sur deux, rarement grave. Rechutes des mois après.|Chloroquine ou ACT, puis primaquine|La primaquine tue les formes du foie. Doser le **G6PD** avant ; interdite pendant la grossesse.|malaria rechute G6PD
babes|Babesia|asplenique|Tique|Parasite du globule rouge, parfois en **croix de Malte**, confondu avec Plasmodium.|Fièvre et hémolyse, gravissime sans rate.|Atovaquone avec azithromycine|Frottis évocateur de paludisme sans voyage : y penser.|tique hémolyse rate
cruzi|Trypanosoma cruzi (Chagas)|pericard|Punaise, Amérique latine|Parasite à flagelle, dans le sang puis dans les cellules du cœur.|Des années après : gros cœur, troubles du rythme, œsophage et côlon dilatés.|Benznidazole|Plus efficace tôt. Penser aux dons de sang et à la mère.|chagas cœur
lmajor|Leishmania major|leishcut|Phlébotome, rongeurs du Sahara et des steppes|Petits corps ovales dans les macrophages. Biskra, M'Sila, hauts plateaux.|**Clou de Biskra** : ulcère croûteux et indolore d'une zone découverte. Cicatrice.|Surveillance, traitement local, ou antimoniate si étendu|Guérit souvent en quelques mois. Traiter plus fort si visage, articulation ou lésions nombreuses.|bouton d'orient biskra ulcère
naegl|Naegleria fowleri|meningite|Eau douce chaude|Amibe libre qui entre par le nez pendant la baignade et suit le nerf olfactif.|Méningite purulente foudroyante du sujet jeune, sans bactérie au direct.|Amphotéricine B, miltéfosine, avis en urgence|Presque toujours mortelle : tout se joue dans les premières heures.|baignade méningite amibe
isosp|Cystoisospora et Cyclospora|crypsporid gastroent|Eau, fruits rouges|Protozoaires de l'intestin, vus avec une coloration acido-résistante.|Diarrhée qui traîne chez le voyageur ou avec le VIH.|Cotrimoxazole|À la différence de Cryptosporidium, un traitement efficace existe.|diarrhée VIH voyage
balanti|Balantidium coli|dysenterie|Porc|Le seul parasite **cilié** de l'homme, et le plus gros protozoaire.|Colite avec glaires et sang.|Doxycycline ou métronidazole|Rare.|cilié colite
ascar|Ascaris lumbricoides|helmint|Légumes souillés|Ver rond de 15 à 30 cm, le plus grand de l'intestin. Œufs à coque bosselée.|Les larves passent par le poumon : toux et éosinophilie (Löffler). Puis occlusion, ou migration dans la voie biliaire.|Albendazole en une dose|Éosinophilie forte pendant le passage dans le poumon, faible ensuite.|ver rond löffler
oxyu|Oxyure (Enterobius)|helmint|Enfant, mains, literie|Petit ver blanc de 1 cm. La femelle pond la nuit autour de l'anus.|Démangeaison du soir, sommeil agité, vulvite de la petite fille.|Albendazole ou flubendazole, à répéter à 2 semaines|Scotch-test le matin. Traiter toute la famille, ongles courts, laver le linge.|scotch test démangeaison
ankyl|Ankylostome|helmint|Sol chaud et humide|Ver à **crochets** dont la larve traverse la peau du pied.|Il suce le sang du duodénum : anémie par manque de fer et éosinophilie.|Albendazole, et fer|Chez l'homme, la forme du chien reste sous la peau : larva migrans, sillon qui avance.|anémie larva migrans
trichu|Trichuris trichiura|helmint|Sol, légumes|Ver en **fouet**, planté dans le côlon. Œufs en citron.|Souvent muet. Forte charge : dysenterie, anémie, prolapsus du rectum.|Albendazole 3 jours|Une seule dose suffit rarement.|trichocéphale
anisak|Anisakis||Poisson cru|Larve de ver de poisson, enroulée. L'homme est une impasse.|Douleur brutale de l'estomac quelques heures après un poisson cru. Allergie possible.|Retrait par endoscopie|Congeler le poisson ou bien le cuire l'évite.|sushi poisson
loa|Loa loa||Taon, forêt d'Afrique centrale|Ver qui se promène sous la peau et parfois sous la conjonctive. Larves dans le sang **à midi**.|Œdèmes qui bougent (Calabar), éosinophilie.|Diéthylcarbamazine ou ivermectine selon la charge, avis spécialisé|Danger : l'ivermectine peut donner une encéphalite si les larves sont très nombreuses. Compter avant.|filaire calabar
wuch|Wuchereria bancrofti|lymphangite|Moustique, tropiques|Filaire des vaisseaux lymphatiques. Larves dans le sang **la nuit**.|Lymphangites, puis éléphantiasis et hydrocèle.|Diéthylcarbamazine, doxycycline, avis spécialisé|La doxycycline tue Wolbachia, une bactérie dont le ver a besoin.|filaire éléphantiasis
oncho|Onchocerca volvulus||Simulie, rivières d'Afrique|Filaire de la peau. Les adultes vivent dans des nodules.|Démangeaison, peau vieillie, et **cécité des rivières**.|Ivermectine répétée|Éliminer une loase avant l'ivermectine.|filaire cécité
smans|Schistosoma mansoni|bilharziose|Eau douce, Afrique et Amérique|Vers en couple dans les veines du côlon. Œuf à éperon **latéral**.|Granulomes du foie : hypertension portale avec foie longtemps fonctionnel.|Praziquantel|S. haematobium, lui, touche la vessie et a un éperon au bout.|bilharziose foie
sagin|Taenia saginata|helmint|Viande de bœuf peu cuite|Ver plat de plusieurs mètres, sans crochets. Un seul le plus souvent.|Peu de signes : anneaux retrouvés dans les sous-vêtements.|Praziquantel en une dose|Ne donne pas de cysticercose, à la différence de Taenia solium.|ténia bœuf anneaux
hnana|Hymenolepis nana|helmint|Enfant, mains|Le plus petit ténia de l'homme, 2 à 4 cm. Passe directement d'un enfant à l'autre.|Douleurs, diarrhée si beaucoup de vers.|Praziquantel|Se réinfeste tout seul : contrôler les selles et traiter la famille.|petit ténia enfant
multiloc|Echinococcus multilocularis|hydatique|Renard, baies, Europe et Asie|La larve pousse en petites vésicules, sans limite nette.|Se comporte comme un **cancer du foie**, avec métastases.|Chirurgie et albendazole pendant des années|Différent du kyste hydatique : jamais une poche ronde bien limitée.|renard alvéolaire
pou|Pou (Pediculus humanus)|typhusm fievrerec|Tête, vêtements|Insecte à six pattes. Pou de tête et pou de corps.|Démangeaison. Le pou de **corps** transmet le typhus, la fièvre des tranchées et la fièvre récurrente.|Diméticone ou ivermectine ; laver le linge à 60 °C|Le pou de corps vit dans les vêtements : c'est eux qu'il faut traiter.|lentes typhus
morpion|Morpion (Phthirus pubis)|uretrite|Poils du pubis|Pou court et large, à grosses pinces.|Démangeaison du pubis. Infection sexuellement transmissible.|Perméthrine locale|Chercher les autres IST, traiter le partenaire.|pubis IST
tunga|Puces : Xenopsylla et Tunga|peste typhusm|Rongeurs, sable tropical|Insecte sauteur sans ailes.|Xenopsylla transmet la **peste** et le typhus murin. Tunga s'enfonce sous l'ongle du pied.|Traiter la maladie transmise ; retirer Tunga proprement|Vérifier le vaccin contre le tétanos.|puce peste
demod|Demodex||Follicules du visage|Acarien allongé, présent chez presque tous les adultes.|Souvent muet. Participe à la rosacée et à la blépharite.|Ivermectine locale si gênant|Une présence au microscope ne prouve pas la maladie.|rosacée blépharite
`);
// Type en clair : groupe | texte. Tous les germes des cartes.
const GTY=Object.fromEntries(lines(`
sams|pos|coque Gram +, en grappe
sarm|pos|coque Gram +, en grappe
scn|pos|coque Gram +, en grappe
lugdu|pos|coque Gram +, en grappe
sapro|pos|coque Gram +, en grappe
strepA|pos|coque Gram +, en chaînette
strepB|pos|coque Gram +, en chaînette
strepO|pos|coque Gram +, en chaînette
milleri|pos|coque Gram +, en chaînette
pneumo|pos|coque Gram +, par deux, avec capsule
efaecalis|pos|coque Gram +, par deux
efaecium|pos|coque Gram +, par deux
listeria|pos|petit bacille Gram +
erysi|pos|bacille Gram + fin
diph|pos|bacille Gram +, en massue
cutib|pos|petit bacille Gram +, anaérobie (vit sans oxygène)
bcereus|pos|gros bacille Gram +, à spores
anthra|pos|gros bacille Gram +, à spores
anaer|pos|groupe d'anaérobies (vivent sans oxygène) : surtout bacilles et coques Gram +
perfri|pos|gros bacille Gram +, anaérobie (vit sans oxygène)
cdiff|pos|bacille Gram + à spores, anaérobie (vit sans oxygène)
tetani|pos|bacille Gram + à spores, anaérobie (vit sans oxygène)
botul|pos|bacille Gram + à spores, anaérobie (vit sans oxygène)
nocar|pos|bacille Gram + filamenteux et ramifié
actino|pos|bacille Gram + filamenteux et ramifié, anaérobie
entero|neg|bacille Gram −
blse|neg|bacille Gram −
ampc|neg|bacille Gram −
epc|neg|bacille Gram −
mbl|neg|bacille Gram −
kleb|neg|bacille Gram −, avec capsule
proteus|neg|bacille Gram −, très mobile
serrat|neg|bacille Gram −
stec|neg|bacille Gram −
salmo|neg|bacille Gram −, mobile
shig|neg|bacille Gram −, immobile
yers|neg|bacille Gram −
yersp|neg|bacille Gram −, court
pyo|neg|bacille Gram −, aérobie (a besoin d'oxygène)
acineto|neg|coccobacille Gram −
steno|neg|bacille Gram −
burk|neg|bacille Gram −
haemo|neg|petit coccobacille Gram −
morax|neg|coque Gram −, par deux
meningo|neg|coque Gram −, par deux, avec capsule
gono|neg|coque Gram −, par deux
hacek|neg|petits bacilles Gram −
ducr|neg|coccobacille Gram −
paste|neg|coccobacille Gram −
capno|neg|long bacille Gram −
bruc|neg|coccobacille Gram −, vit dans les cellules
franci|neg|coccobacille Gram −, vit dans les cellules
pertu|neg|coccobacille Gram −
barto|neg|petit bacille Gram −, vit dans les cellules
campy|neg|bacille Gram − courbé
vibr|neg|bacille Gram − en virgule
aero|neg|bacille Gram −
hpyl|neg|bacille Gram − en spirale
bacte|neg|bacille Gram −, anaérobie (vit sans oxygène)
fuso|neg|long bacille Gram −, anaérobie (vit sans oxygène)
gardn|neg|mélange d'anaérobies et de petits bacilles
legio|aut|bacille Gram − mal coloré, vit dans les cellules
atyp|aut|deux germes invisibles au Gram : l'un sans paroi, l'autre dans les cellules
mpneu|aut|sans paroi, invisible au Gram
mgenb|aut|sans paroi, invisible au Gram
chlam|aut|très petite, vit dans les cellules, invisible au Gram
psitt|aut|très petite, vit dans les cellules, invisible au Gram
ricke|aut|petit coccobacille, vit dans les cellules
coxi|aut|petit coccobacille, vit dans les cellules
tropher|aut|petit bacille, vit dans les cellules
trepo|aut|spirochète (en spirale)
lepto|aut|spirochète (en spirale)
borr|aut|spirochète (en spirale)
bk|aut|mycobactérie : bacille rouge au Ziehl
bkmdr|aut|mycobactérie : bacille rouge au Ziehl
mac|aut|mycobactérie : bacille rouge au Ziehl
marin|aut|mycobactérie : bacille rouge au Ziehl
absc|aut|mycobactérie : bacille rouge au Ziehl
lepre_g|aut|mycobactérie : bacille rouge au Ziehl
hsv|vir|à ADN, avec enveloppe, famille herpès
vzv|vir|à ADN, avec enveloppe, famille herpès
cmv|vir|à ADN, avec enveloppe, famille herpès
ebv|vir|à ADN, avec enveloppe, famille herpès
hhv6|vir|à ADN, avec enveloppe, famille herpès
hhv8|vir|à ADN, avec enveloppe, famille herpès
vih|vir|à ARN, avec enveloppe, rétrovirus
htlv|vir|à ARN, avec enveloppe, rétrovirus
flu|vir|à ARN, avec enveloppe
covid|vir|à ARN, avec enveloppe, coronavirus
mers|vir|à ARN, avec enveloppe, coronavirus
vrs|vir|à ARN, avec enveloppe
piv|vir|à ARN, avec enveloppe
rhino|vir|à ARN, sans enveloppe
adeno|vir|à ADN, sans enveloppe
rougeole|vir|à ARN, avec enveloppe
rubeo|vir|à ARN, avec enveloppe
oreil|vir|à ARN, avec enveloppe
parvo|vir|à ADN, sans enveloppe
entv|vir|à ARN, sans enveloppe
polio|vir|à ARN, sans enveloppe
rota|vir|à ARN, sans enveloppe
noro|vir|à ARN, sans enveloppe
vhae|vir|à ARN, transmis par l'eau et les aliments
vhb|vir|à ADN, avec enveloppe
vhc|vir|à ARN, avec enveloppe
vhd|vir|à ARN, dépend du virus B
vhe|vir|à ARN, sans enveloppe
arbo|vir|à ARN, avec enveloppe, transmis par un moustique
wnv|vir|à ARN, avec enveloppe, transmis par un moustique
chik|vir|à ARN, avec enveloppe, transmis par un moustique
zika|vir|à ARN, avec enveloppe, transmis par un moustique
amaril|vir|à ARN, avec enveloppe, transmis par un moustique
cchf|vir|à ARN, avec enveloppe, transmis par une tique
rift|vir|à ARN, avec enveloppe, bétail et moustique
hanta|vir|à ARN, avec enveloppe, rongeurs
ebola|vir|à ARN, avec enveloppe, en filament
rage|vir|à ARN, avec enveloppe, en balle de fusil
hpv|vir|à ADN, sans enveloppe
mollus|vir|à ADN, avec enveloppe, famille de la variole
mpoxv|vir|à ADN, avec enveloppe, famille de la variole
jcv|vir|à ADN, sans enveloppe
bkv|vir|à ADN, sans enveloppe
candida|cha|levure, peut faire des filaments
candidaR|cha|levure
auris|cha|levure
crypto|cha|levure, avec capsule
malas|cha|levure de la peau
histo|cha|à deux formes : levure dans le corps, filament dans la nature
sporo|cha|à deux formes : levure dans le corps, filament dans la nature
cocci|cha|à deux formes : sphère dans le corps, filament dans la nature
asper|cha|filamenteux, cloisonné
fusar|cha|filamenteux, cloisonné
scedo|cha|filamenteux, cloisonné
mucor|cha|filamenteux, peu cloisonné
dermat|cha|filamenteux, de la peau, des cheveux et des ongles
pjp|cha|du poumon, ne pousse pas en culture
plasmo|par|une seule cellule, dans le globule rouge
vivax|par|une seule cellule, dans le globule rouge
babes|par|une seule cellule, dans le globule rouge
leishm|par|une seule cellule, dans les macrophages
lmajor|par|une seule cellule, dans les macrophages
toxo|par|une seule cellule, en croissant
trypa|par|une seule cellule, à flagelle, dans le sang
cruzi|par|une seule cellule, à flagelle, dans le sang et le cœur
amib|par|une seule cellule, amibe
naegl|par|une seule cellule, amibe
acanth|par|une seule cellule, amibe
giard|par|une seule cellule, à flagelles
trich|par|une seule cellule, à flagelles
balanti|par|une seule cellule, à cils
cryspo|par|une seule cellule, dans l'intestin
isosp|par|une seule cellule, dans l'intestin
echinoc|par|ver plat (larve en kyste)
multiloc|par|ver plat (larve)
taenia|par|ver plat, en ruban
sagin|par|ver plat, en ruban
hnana|par|ver plat, en ruban
fascio|par|ver plat, en feuille (douve)
schisto|par|ver plat, dans les veines
smans|par|ver plat, dans les veines
helmin|par|vers ronds de l'intestin
ascar|par|ver rond
oxyu|par|ver rond
ankyl|par|ver rond
trichu|par|ver rond
strongy|par|ver rond
trichin|par|ver rond, dans le muscle
toxoca|par|ver rond (larve)
anisak|par|ver rond (larve)
loa|par|ver rond, filaire
wuch|par|ver rond, filaire
oncho|par|ver rond, filaire
gale|par|acarien
demod|par|acarien
pou|par|insecte
morpion|par|insecte
tunga|par|insecte
`).map(r=>[r[0],[r[1],r[2]]]));
