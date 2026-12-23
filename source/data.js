// Contenu médical. Une ligne = une fiche, champs séparés par |
const lines=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
// SIGNES : id | libellé | synonymes | s=symptôme c=signe t=terrain x=examen
const S=lines(`
fievre|Fièvre|température hyperthermie frissons|s
fievrelongue|Fièvre prolongée (plus de 2-3 semaines)|fièvre au long cours inexpliquée|s
frissons|Frissons intenses|frissons solennels|s
sueurs|Sueurs nocturnes|transpiration|s
amaigri|Amaigrissement|perte de poids altération état général AEG|s
asthenie|Asthénie|fatigue|s
cephalee|Céphalées|mal de tête céphalée|s
raideur|Raideur de la nuque|syndrome méningé kernig brudzinski|c
photophobie|Photophobie|lumière|s
vomi|Vomissements|nausées|s
confusion|Confusion|désorientation encéphalopathie trouble de conscience|c
coma|Coma|glasgow|c
convuls|Convulsions|crise épileptique épilepsie|c
deficit|Déficit neurologique focal|hémiplégie aphasie paralysie|c
nerfcran|Paralysie d'un nerf crânien|diplopie paralysie faciale|c
paraly|Paralysie descendante ou flasque|botulisme polio|c
trismus|Trismus|mâchoire bloquée contractures|c
comport|Trouble du comportement|hallucinations|c
aigu|Début aigu (heures à jours)|brutal|t
progressif|Début progressif (semaines)|subaigu chronique|t
choc|Choc ou hypotension|sepsis hypotendu|c
tachyc|Tachycardie|palpitations|c
brady|Pouls dissocié|bradycardie relative|c
purpura|Purpura fébrile|pétéchies ecchymoses|c
eruption|Éruption maculopapuleuse|exanthème rash|c
vesicules|Vésicules|bouquet herpès|c
vesmeta|Vésicules sur un dermatome|zona|c
eschare|Escarre d'inoculation (tache noire)|croûte noire tique|c
paumes|Éruption des paumes et plantes|palmoplantaire|c
erythroderm|Érythrodermie ou desquamation|peau rouge|c
ictere|Ictère|jaunisse jaune|c
hepatomeg|Hépatomégalie|gros foie|c
splenomeg|Splénomégalie|grosse rate|c
adp|Adénopathies|ganglions|c
adpcerv|Adénopathie cervicale chronique|ganglion cou écrouelle|c
paleur|Pâleur|anémie clinique|c
toux|Toux|tousse|s
touxlong|Toux de plus de 2 semaines|chronique|s
quinte|Toux quinteuse|chant du coq|s
crachat|Expectoration purulente|crachats|s
hemopt|Hémoptysie|crache du sang|s
dyspnee|Dyspnée|essoufflement|s
douleurthor|Douleur thoracique|point de côté|s
crepit|Foyer de crépitants|condensation|c
matite|Matité pleurale|épanchement pleural pleurésie|c
hypox|Hypoxémie|désaturation SpO2|c
haleine|Haleine ou expectoration fétide|vomique|c
odyno|Mal de gorge|angine odynophagie|s
membrane|Fausses membranes|pharynx blanc|c
rhinorrhee|Rhinorrhée|rhume nez|s
otalgie|Otalgie|douleur oreille|s
otorrhee|Otorrhée|oreille coule|c
dysphagie|Dysphagie avec hypersalivation|bave stridor|s
torticolis|Torticolis ou tuméfaction du cou|cou gonflé|c
mastoide|Tuméfaction rétro-auriculaire|mastoïde|c
sinus|Douleur sinusienne|rhinosinusite|s
oeilrouge|Œil rouge|conjonctivite|c
exophtalmie|Œdème orbitaire ou exophtalmie|orbite|c
vision|Baisse de vision|acuité visuelle|s
souffle|Souffle cardiaque|insuffisance valvulaire|c
embolie|Signes d'embolie septique|osler janeway hémorragie en flammèche AVC|c
insufcard|Insuffisance cardiaque|OAP|c
frottement|Douleur soulagée assis ou frottement|péricardite|c
abdo|Douleur abdominale|mal au ventre pain in stomach|s
hcd|Douleur de l'hypochondre droit|foie vésicule|s
murphy|Signe de Murphy|vésicule|c
fid|Douleur de la fosse iliaque droite|mac burney|c
fig|Douleur de la fosse iliaque gauche|sigmoïde|c
defense|Défense ou contracture|péritonite|c
diarrhee|Diarrhée aiguë|selles liquides gastro|s
diarrheechr|Diarrhée chronique|selles|s
sang|Diarrhée glairo-sanglante|dysenterie|s
rizdeau|Diarrhée en eau de riz|profuse|s
constip|Constipation|transit|s
ascite|Ascite|ventre distendu|c
malabs|Malabsorption|stéatorrhée|c
brulures|Brûlures urinaires|dysurie pollakiurie|s
lombaire|Douleur lombaire|flanc colique|s
retention|Rétention d'urine|globe|c
hematurie|Hématurie|sang urines|s
ecoulement|Écoulement urétral|urétrite|s
pelvien|Douleur pelvienne chez la femme|bas ventre|s
leucorrhee|Leucorrhées anormales|pertes vaginales|s
ulcere|Ulcération génitale|chancre|c
adpinguin|Adénopathie inguinale|ganglion aine bubon|c
bourse|Grosse bourse douloureuse|testicule orchite|s
rougeur|Placard rouge chaud|érythème inflammatoire|c
bulles|Bulles ou nécrose cutanée|zone noire|c
crepitsc|Crépitation sous-cutanée|gaz|c
douleurdispro|Douleur disproportionnée|douleur intense|s
collection|Collection fluctuante|abcès pus|c
plaie|Plaie chronique|ulcère de jambe|c
osvisible|Os visible ou contact osseux|ostéite|c
nodulec|Nodule ou ulcère cutané indolore|bouton d'orient|c
croutesm|Croûtes jaunâtres|mélicérique impétigo|c
prurit|Prurit|démangeaisons gale|s
migrans|Érythème migrant|annulaire tique|c
fistule|Fistule chronique|écoulement grains|c
arthralgie|Arthralgies diffuses|courbatures myalgies|s
monoart|Articulation chaude et gonflée|monoarthrite épanchement|c
dorsal|Douleur rachidienne inflammatoire|mal de dos|s
sacro|Douleur sacro-iliaque|sacro-iliite fesse|c
mollet|Douleur des mollets|myalgies|s
impotence|Impotence fébrile d'un membre|douleur osseuse|s
sein|Sein douloureux et rouge|mastite|c
lochies|Lochies fétides|post-partum|c
candor|Candidose orale|muguet|c
hyperesth|Hydrophobie|peur de l'eau|c
hemorragie|Saignements|hémorragies|c
betail|Contact avec le bétail|éleveur mouton chèvre vache vétérinaire|t
lait|Lait cru ou fromage frais|produits laitiers|t
chien|Contact avec un chien|chien|t
chat|Griffure ou contact de chat|chat|t
morsure|Morsure animale ou humaine|mordu|t
tique|Piqûre de tique|tique|t
rongeur|Eau douce ou rongeurs|rats baignade égout|t
voyagetrop|Retour de zone tropicale|voyage afrique mali niger|t
sahara|Séjour dans le sud ou migration|tamanrasset|t
eaurisk|Eau ou aliments à risque|eau souillée|t
oeuf|Repas suspect collectif|conserves|t
contagebk|Contage tuberculeux|contact tuberculose|t
nonvacc|Vaccination absente ou incomplète|non vacciné|t
rapport|Rapport sexuel à risque|IST|t
udvi|Injection de drogue|toxicomanie|t
transfusion|Soins dentaires ou exposition au sang|piqûre|t
clim|Climatisation, douche ou tour aéroréfrigérée|hôtel|t
collectivite|Vie en collectivité|crèche école internat|t
enfant|Enfant|pédiatrie|t
nouveaune|Nouveau-né|nourrisson|t
age50|Plus de 50 ans|âgé vieux|t
grossesse|Grossesse|enceinte|t
postpartum|Post-partum ou post-abortum|accouchement|t
homme|Homme|sexe masculin|t
diabete|Diabète|diabétique acidocétose|t
irc|Insuffisance rénale|créatinine clairance dialyse|t
hepat|Insuffisance hépatique ou cirrhose|cirrhotique|t
allergie|Allergie grave aux pénicillines|anaphylaxie bêta-lactamines|t
epilepsie|Épilepsie connue|valproate|t
myasthenie|Myasthénie|muscle|t
qt|QT long|arythmie|t
g6pd|Déficit en G6PD|favisme|t
vihpos|VIH connu|sida séropositif|t
cd4bas|CD4 inférieurs à 200|immunodépression sida|t
cortico|Corticoïdes ou immunosuppresseurs|biothérapie greffe|t
neutropen|Neutropénie|chimiothérapie aplasie leucémie|t
asplenie|Asplénie|splénectomie drépanocytose|t
alcool|Alcoolisme|éthylisme|t
bpco|BPCO ou bronchectasies|tabac|t
valve|Valve prothétique ou pacemaker|matériel cardiaque|t
prothese|Prothèse articulaire ou matériel|PTH PTG ostéosynthèse|t
catheter|Cathéter central|KT chambre implantable|t
sonde|Sonde urinaire|cathéter urinaire|t
lithiase|Obstacle ou lithiase urinaire|calcul|t
ventile|Ventilation mécanique|intubé réanimation|t
postop|Post-opératoire récent|chirurgie|t
hospi|Hospitalisation récente|nosocomial|t
atbrecent|Antibiotique récent|antibiothérapie|t
fausseroute|Fausse route|inhalation AVC|t
trauma|Plaie souillée ou traumatisme|accident terre|t
neurochir|Neurochirurgie ou dérivation|DVP|t
hla|Hyperleucocytose à polynucléaires|GB neutrophiles|x
leucopenie|Leucopénie|globules blancs bas|x
pancyto|Pancytopénie|cytopénies|x
thrombopenie|Thrombopénie|plaquettes basses|x
eosino|Hyperéosinophilie|éosinophiles|x
mononuc|Syndrome mononucléosique|lymphocytes atypiques|x
cytolyse|Cytolyse hépatique|transaminases ALAT|x
cholestase|Cholestase|bilirubine GGT|x
ira|Insuffisance rénale aiguë|créatinine élevée|x
cpk|CPK élevées|rhabdomyolyse|x
hyponat|Hyponatrémie|sodium bas|x
ferritine|Ferritine très élevée|activation macrophagique|x
lcrpnn|LCR trouble, polynucléaires|PL purulente|x
lcrlympho|LCR lymphocytaire|liquide clair|x
lcrhypogly|Hypoglycorachie|glucose LCR bas|x
rxalveol|Opacité alvéolaire systématisée|radio pneumonie|x
rxinter|Opacités interstitielles diffuses|verre dépoli|x
caverne|Caverne ou infiltrat des sommets|excavation|x
miliaire|Miliaire radiologique|grains|x
abcesfoie|Abcès du foie à l'imagerie|collection hépatique|x
kystefoie|Kyste hépatique ou pulmonaire|hydatique|x
lesioncer|Lésion cérébrale en cocarde|prise de contraste annulaire|x
temporal|Atteinte temporale à l'IRM|encéphalite|x
vegetation|Végétation à l'échographie|valve|x
hemocpos|Hémocultures positives|bactériémie|x
hemocneg|Hémocultures négatives|culture stérile|x
leucocyturie|Leucocyturie ou nitrites|bandelette ECBU|x
crpbasse|CRP peu élevée|inflammation modérée|x
`);
// GERMES : id | nom | type | synonymes | où | traitement de référence | résistance et alternatives | médicaments cités
const G=lines(`
sams|S. aureus sensible (SAMS)|Cocci Gram + en amas|staphylocoque doré staph|Peau, os, sang, valve, poumon|Cloxacilline ou céfazoline|Vancomycine moins efficace. Rifampicine seulement en association, sur matériel.|cloxa,cefaz
sarm|S. aureus résistant (SARM)|Cocci Gram + en amas|staphylocoque méticilline résistant|Peau, soins, poumon, matériel|Vancomycine, daptomycine hors poumon, linézolide|Ceftaroline ou ceftobiprole possibles. Cotrimoxazole ou clindamycine si sensible.|vanco,dapto,linez,ceftaro
scn|Staphylocoque à coagulase négative|Cocci Gram + en amas|epidermidis SCN blanc|Cathéter, prothèse, valve|Vancomycine ou daptomycine, souvent avec retrait du matériel|Souvent résistant à la méticilline. Une seule hémoculture positive : contaminant fréquent.|vanco,dapto
strepA|Streptocoque A ou B|Cocci Gram + en chaînettes|pyogenes agalactiae GAS GBS|Peau, gorge, femme enceinte, nouveau-né|Amoxicilline ou pénicilline G|Forme toxinique : ajouter clindamycine. Résistance aux macrolides et cyclines possible.|amox,penig,clinda
pneumo|Pneumocoque|Cocci Gram + en diplocoques|streptococcus pneumoniae|Poumon, méninges, oreille, sinus|Amoxicilline ; C3G à forte dose dans la méningite|Sensibilité diminuée à la pénicilline à vérifier. Résistance fréquente aux macrolides.|amox,c3g,levo
strepO|Streptocoques oraux, S. gallolyticus|Cocci Gram + en chaînettes|viridans bovis|Valves, abcès, foyer dentaire|Amoxicilline ou ceftriaxone|S. gallolyticus : proposer une coloscopie.|amox,c3g
efaecalis|Enterococcus faecalis|Cocci Gram +|entérocoque|Urines, valve, abdomen|Amoxicilline ; dans l'endocardite, associer ceftriaxone ou gentamicine|Résistance naturelle aux céphalosporines. Vancomycine si allergie.|amox,c3g,genta
efaecium|Enterococcus faecium|Cocci Gram +|entérocoque ERV|Soins, abdomen, cathéter|Vancomycine|Résistant à l'amoxicilline le plus souvent. ERV : linézolide ou daptomycine à forte dose.|vanco,linez,dapto
listeria|Listeria monocytogenes|Bacille Gram +|listériose|Méninges, grossesse, sang|Amoxicilline avec gentamicine|Résistance naturelle aux C3G. Allergie : cotrimoxazole.|amox,genta,sxt
entero|E. coli, Klebsiella et autres entérobactéries|Bacille Gram −|escherichia coli klebsiella proteus BGN sauvage sensible|Urines, bile, abdomen, sang|C3G, puis relais selon antibiogramme|Klebsiella résiste naturellement à l'amoxicilline.|c3g,sxt,cipro,amoxclav
blse|Entérobactéries BLSE|Bacille Gram −|ESBL bêta-lactamase spectre étendu|Urines, abdomen, soins|Carbapénème si infection grave|Relais possible par cotrimoxazole ou fluoroquinolone si sensible. Pipéracilline-tazobactam peu fiable si grave ; en revanche, premier choix possible dans les urines, comme témocilline ou céfoxitine.|mero,erta,sxt,fosfo
ampc|Entérobactéries à AmpC inductible|Bacille Gram −|enterobacter citrobacter serratia céphalosporinase|Soins, abdomen, sang|Céfépime si sensible|Risque de sélection sous C3G, surtout avec E. cloacae, K. aerogenes et C. freundii. Carbapénème si forme grave ou BLSE associée.|cefep,mero
epc|EPC KPC ou OXA-48|Bacille Gram −|carbapénémase entérobactérie productrice|Soins, voyage, réanimation|Ceftazidime-avibactam si sensible|Avis spécialisé et isolement. Demander le type de carbapénémase.|cazavi,cefido
mbl|EPC NDM ou autre MBL|Bacille Gram −|NDM VIM métallo-bêta-lactamase|Soins, voyage|Ceftazidime-avibactam avec aztréonam, ou céfidérocol|Ceftazidime-avibactam seule est inactive.|cazavi,aztreo,cefido
pyo|Pseudomonas aeruginosa|Bacille Gram −|pyocyanique|Poumon, urines, plaies, neutropénie|Ceftazidime, céfépime, pipéracilline-tazobactam ou méropénème selon antibiogramme|Résistances fréquentes. Souche très résistante : ceftolozane-tazobactam, ceftazidime-avibactam, céfidérocol.|cefta,cefep,piptazo,mero,ceftolo
acineto|Acinetobacter baumannii|Bacille Gram −|ABRI|Réanimation, poumon, plaies|Selon antibiogramme ; carbapénème si sensible|Souche résistante aux carbapénèmes : schéma à base de sulbactam à forte dose avec un second agent, avis spécialisé.|mero,colis,tige
steno|Stenotrophomonas maltophilia|Bacille Gram −|steno|Réanimation, immunodépression|Cotrimoxazole, souvent en association si grave|Résistance naturelle aux carbapénèmes. Lévofloxacine, minocycline ou céfidérocol possibles.|sxt,levo,cefido
haemo|Haemophilus influenzae, Moraxella|Bacille Gram −|hib|Poumon, ORL, méninges, épiglotte|Amoxicilline-acide clavulanique ou C3G|Bêta-lactamase fréquente : amoxicilline seule non fiable.|amoxclav,c3g
meningo|Méningocoque|Cocci Gram −|neisseria meningitidis|Méninges, purpura fulminans, articulation|C3G|Isolement gouttelettes, déclaration, prophylaxie des contacts.|c3g
gono|Gonocoque|Cocci Gram −|neisseria gonorrhoeae|Urètre, col, gorge, articulation|Ceftriaxone|Résistance élevée aux fluoroquinolones. Traiter aussi Chlamydia si non exclu.|c3g
salmo|Salmonella (dont Typhi)|Bacille Gram −|typhoïde paratyphi|Tube digestif, sang, os, vaisseau|Ceftriaxone ou azithromycine|Résistance fréquente aux fluoroquinolones.|c3g,azithro
bruc|Brucella|Coccobacille Gram −|melitensis brucellose|Sang, os, rachis, testicule, valve|Doxycycline avec gentamicine ou rifampicine|Jamais en monothérapie. Prévenir le laboratoire.|doxy,genta,rifam
legio|Legionella pneumophila|Bacille Gram −, intracellulaire|légionellose|Poumon|Lévofloxacine ou azithromycine|Résistance naturelle aux bêta-lactamines.|levo,azithro
atyp|Mycoplasma pneumoniae, Chlamydia|Intracellulaire ou sans paroi|mycoplasme chlamydia trachomatis atypiques|Poumon, urètre, col|Doxycycline ou azithromycine|Résistance naturelle aux bêta-lactamines pour Mycoplasma.|doxy,azithro
ricke|Rickettsia, Coxiella burnetii|Intracellulaire|conorii fièvre Q boutonneuse|Peau, sang, foie, valve|Doxycycline|Culture usuelle négative : demander sérologie ou PCR.|doxy
trepo|Treponema pallidum|Spirochète|syphilis tréponème|Peau, muqueuse, SNC, œil|Benzathine benzylpénicilline ; pénicilline G IV si atteinte nerveuse ou oculaire|Doxycycline si allergie hors grossesse et neurosyphilis.|penig,doxy
bacte|Bacteroides et anaérobes digestifs|Anaérobe Gram −|fragilis|Abdomen, pelvis, abcès|Métronidazole|Résistance croissante à la clindamycine.|metro,piptazo
anaer|Anaérobes oraux, Clostridium perfringens|Anaérobe|fusobacterium peptostreptococcus gangrène gazeuse|Bouche, poumon, cou, muscle|Amoxicilline-acide clavulanique ; pénicilline G avec clindamycine si gangrène gazeuse|Le métronidazole seul couvre mal les cocci oraux.|amoxclav,penig,clinda
cdiff|Clostridioides difficile|Anaérobe Gram +|colite pseudomembraneuse|Côlon|Fidaxomicine, ou vancomycine orale|Métronidazole oral seulement si les deux autres sont indisponibles.|fidaxo,vanco
bk|Mycobacterium tuberculosis|Mycobactérie|BK tuberculose|Poumon, ganglion, plèvre, os, méninges|Isoniazide, rifampicine, pyrazinamide, éthambutol|Rechercher la résistance à la rifampicine par PCR.|inh,rifam,pza,emb
nocar|Nocardia|Bacille Gram + ramifié|nocardiose|Poumon, cerveau, peau|Cotrimoxazole, en association si grave ou cérébral|Imipénème, linézolide ou amikacine selon l'espèce.|sxt,imi,linez,amik
actino|Actinomyces|Bacille Gram + ramifié, anaérobe|actinomycose|Mâchoire, pelvis, poumon|Amoxicilline ou pénicilline G prolongée|Résistance naturelle au métronidazole.|amox,penig,doxy
barto|Bartonella henselae|Bacille Gram −, intracellulaire|griffes du chat|Ganglion, valve, foie|Azithromycine si adénite ; doxycycline avec gentamicine si endocardite|Sérologie et PCR ; hémocultures négatives.|azithro,doxy,genta
lepto|Leptospira|Spirochète|leptospirose|Foie, rein, poumon|Ceftriaxone ou pénicilline G si grave ; doxycycline ou amoxicilline sinon|PCR la première semaine, puis sérologie.|c3g,penig,doxy,amox
borr|Borrelia (Lyme, fièvres récurrentes)|Spirochète|lyme|Peau, nerf, articulation|Doxycycline|Amoxicilline si enfant ou grossesse ; ceftriaxone dans certaines formes nerveuses.|doxy,amox,c3g
campy|Campylobacter|Bacille Gram −|jejuni|Tube digestif|Azithromycine si forme grave ou terrain fragile|Résistance élevée aux fluoroquinolones.|azithro
shig|Shigella|Bacille Gram −|dysenterie|Côlon|Azithromycine ou ceftriaxone selon gravité|Souches multirésistantes : antibiogramme.|azithro,c3g
yers|Yersinia enterocolitica|Bacille Gram −|pseudo-appendicite|Iléon, ganglions|Aucun si bénin ; ceftriaxone ou fluoroquinolone si grave|Favorisé par la surcharge en fer.|cipro,c3g
vibr|Vibrio cholerae|Bacille Gram −|choléra|Intestin grêle|Réhydratation ; doxycycline en dose unique|Azithromycine selon la sensibilité et le terrain.|doxy,azithro
hpyl|Helicobacter pylori|Bacille Gram −|gastrite|Estomac|Quadrithérapie bismuthée ou traitement guidé par l'antibiogramme|Résistance fréquente à la clarithromycine.|metro,amox
paste|Pasteurella multocida|Coccobacille Gram −|morsure|Main, peau|Amoxicilline-acide clavulanique|Résiste à la cloxacilline et à la clindamycine. Doxycycline si allergie.|amoxclav,amox,doxy
tetani|Clostridium tetani|Anaérobe Gram +|tétanos|Plaie|Immunoglobulines, vaccin, métronidazole, réanimation|Le traitement antibiotique est secondaire à l'antitoxine.|metro
diph|Corynebacterium diphtheriae|Bacille Gram +|diphtérie|Gorge, peau|Antitoxine en urgence, avec macrolide ou pénicilline|Isolement, déclaration, contacts.|azithro,penig,amox
pertu|Bordetella pertussis|Coccobacille Gram −|coqueluche|Bronches|Azithromycine|Utile surtout dans les 3 premières semaines.|azithro,sxt
anthra|Bacillus anthracis|Bacille Gram +|charbon|Peau, poumon|Ciprofloxacine ou doxycycline si forme cutanée simple|Forme systémique : association et antitoxine, avis spécialisé.|cipro,doxy
mac|Mycobactéries atypiques (MAC)|Mycobactérie|avium|Poumon, forme disséminée|Azithromycine avec éthambutol, avec ou sans rifamycine|Traitement long, interactions.|azithro,emb,rifam
candida|Candida albicans|Levure|candidose|Sang, muqueuses, matériel|Échinocandine si invasif ; fluconazole si muqueux ou relais|Toujours traiter une candidémie.|echino,fluco
candidaR|Candida glabrata, krusei, auris|Levure|auris résistant|Sang, soins|Échinocandine|C. krusei : résistance naturelle au fluconazole. C. auris : isolement strict.|echino,ampho
asper|Aspergillus|Filamenteux|aspergillose|Poumon, sinus|Voriconazole ou isavuconazole|Fluconazole inactif.|vorico,ampho
mucor|Mucorales|Filamenteux|mucormycose|Sinus, orbite, poumon|Amphotéricine B liposomale et chirurgie|Voriconazole et échinocandines inactifs.|ampho
crypto|Cryptococcus|Levure|cryptococcose|Méninges, poumon|Amphotéricine B liposomale avec flucytosine, puis fluconazole|Échinocandines inactives.|ampho,fluco
pjp|Pneumocystis jirovecii|Champignon|pneumocystose carinii|Poumon|Cotrimoxazole|Corticoïdes si hypoxémie marquée.|sxt
hsv|Herpes simplex|Virus|HSV herpès|Cerveau, peau, génital|Aciclovir|Aciclovir IV sans délai si encéphalite.|aciclo
vzv|Varicelle-zona|Virus|VZV|Peau, nerf, œil|Valaciclovir ou aciclovir|IV si immunodéprimé ou forme viscérale.|aciclo
cmv|Cytomégalovirus|Virus|CMV|Œil, côlon, poumon, foie|Ganciclovir ou valganciclovir si immunodéprimé|Toxicité médullaire.|gancic
ebv|Epstein-Barr|Virus|EBV MNI|Gorge, ganglions|Symptomatique|Éviter l'amoxicilline : éruption.|
flu|Virus de la grippe|Virus|influenza|Poumon|Oseltamivir si grave ou à risque|Le plus tôt possible.|oselta
covid|SARS-CoV-2|Virus|covid|Poumon|Selon gravité : oxygène, dexaméthasone si oxygéno-requérant|Surinfection bactérienne peu fréquente au début.|
vih|VIH|Virus|sida HIV|Système immunitaire|Association antirétrovirale|Génotype de résistance avant traitement.|arv
vhb|Virus de l'hépatite B|Virus|VHB|Foie|Ténofovir ou entécavir si indiqué|Ne pas arrêter brutalement.|tenof
vhc|Virus de l'hépatite C|Virus|VHC|Foie|Antiviraux directs, dont sofosbuvir-velpatasvir|Vérifier le VHB avant.|sofo
vhae|Virus des hépatites A et E|Virus|VHA VHE|Foie|Symptomatique|Vaccin contre l'hépatite A.|
rougeole|Virus de la rougeole|Virus|morbilli|Peau, poumon|Symptomatique, vitamine A chez l'enfant|Isolement air et déclaration.|
arbo|Dengue, West Nile et autres arbovirus|Virus|dengue chikungunya|Sang, SNC|Symptomatique|Pas d'aspirine ni d'AINS si dengue.|
entv|Entérovirus|Virus|méningite virale|Méninges|Symptomatique|PCR du LCR.|
rage|Virus de la rage|Virus|rabique|SNC|Prévention après exposition : lavage, vaccin, immunoglobulines|Pas de traitement efficace une fois déclarée.|
plasmo|Plasmodium falciparum|Parasite|paludisme malaria|Sang|Artésunate IV si grave ; combinaison à base d'artémisinine sinon|Répéter les tests si négatifs.|artes,act
leishm|Leishmania|Parasite|leishmaniose|Rate, moelle, peau|Amphotéricine B liposomale si viscérale|Antimoniés selon forme et protocole national.|ampho,antim
toxo|Toxoplasma gondii|Parasite|toxoplasmose|Cerveau, œil, ganglion|Cotrimoxazole, ou pyriméthamine avec sulfadiazine|Traitement d'entretien si immunodéprimé.|sxt
echinoc|Echinococcus granulosus|Parasite|kyste hydatique|Foie, poumon|Chirurgie ou ponction selon le stade, avec albendazole|Ne jamais ponctionner sans protocole : risque d'anaphylaxie.|albend
amib|Entamoeba histolytica|Parasite|amibiase|Côlon, foie|Métronidazole, puis amoebicide de contact|Sérologie dans l'abcès du foie.|metro
giard|Giardia|Parasite|lambliase|Duodénum|Métronidazole ou tinidazole|Examen des selles répété ou PCR.|metro
strongy|Strongyloides stercoralis|Parasite|anguillulose|Intestin, forme maligne|Ivermectine|À dépister avant corticoïdes si zone d'endémie.|iverm
schisto|Schistosoma|Parasite|bilharziose|Vessie, foie|Praziquantel|Une phase d'invasion ne se traite pas de la même façon : avis spécialisé.|prazi
fascio|Fasciola hepatica|Parasite|distomatose douve|Foie, voies biliaires|Triclabendazole|Cresson sauvage ; éosinophilie majeure.|
gale|Sarcoptes scabiei|Parasite|gale|Peau|Perméthrine ou ivermectine|Traiter les contacts en même temps.|iverm
`);
// Colonnes du spectre, dans l'ordre des 31 premiers germes
const COL=G.slice(0,31).map(g=>g[0]);
// MÉDICAMENTS : id | nom | classe | synonymes | spectre 31 chiffres (2 actif, 1 variable, 0 non) ou - | usage | risques | rein | diffusion | grossesse
const A=lines(`
penig|Pénicilline G, benzathine|bl|benzylpénicilline extencilline|000211202 00000000 010000002 01000|Streptocoque, syphilis, gangrène gazeuse, actinomycose|Allergie ; convulsions à forte dose|À adapter|SNC correcte à forte dose IV ; benzathine : non|Possible
amox|Amoxicilline, ampicilline|bl|clamoxyl|000221202 10000000 110100001 01000|Pneumocoque, streptocoque, entérocoque, Listeria|Allergie, éruption, cristallurie à forte dose|À adapter si sévère|Poumon et SNC à forte dose ; prostate faible|Possible
amoxclav|Amoxicilline-acide clavulanique|bl|augmentin|200221202 11000000 210100001 22001|Morsures, ORL, inhalation, pneumonie avec comorbidité|Hépatite cholestatique, diarrhée|À adapter|Tissus mous et poumon ; pas pour les méninges|Possible, éviter si risque d'accouchement prématuré
cloxa|Cloxacilline, oxacilline|bl|bristopen méticilline pénicilline M|200211000 00000000 000000000 00000|Infection grave à SAMS|Rein, foie, veinite|Prudence si sévère|Os moyenne ; SNC faible sauf forte dose|Possible
cefaz|Céfazoline|bl|C1G céfalexine céphalosporine|200211000 10000000 000000000 00000|SAMS, prophylaxie chirurgicale|Bien tolérée|À adapter|Ne passe pas dans le LCR|Possible
c3g|Ceftriaxone, céfotaxime|bl|C3G rocéphine claforan céphalosporine|100222000 20100000 222210001 01001|Méningite, pneumonie, pyélonéphrite, typhoïde, gonocoque|Boue biliaire, C. difficile, encéphalopathie|Céfotaxime à adapter ; ceftriaxone en général non|Bonne dans les méninges à forte dose|Possible
cefix|Céfixime|bl|C3G orale oroken|000210000 10000000 201100000 00000|Relais oral limité de pyélonéphrite|Diarrhée|À adapter|Faible biodisponibilité|Possible
cefta|Ceftazidime|bl|fortum céphalosporine C3G|000110000 20100210 211100000 00000|Pseudomonas|Encéphalopathie si surdosage|À adapter|Méninges à forte dose|Possible
cefep|Céfépime|bl|axepim C4G céphalosporine|200222000 20200210 222200000 01000|Neutropénie fébrile, AmpC, Pseudomonas|Encéphalopathie, surtout si rein altéré|À adapter impérativement|Méninges à forte dose|Possible
ceftaro|Ceftaroline, ceftobiprole|bl|zinforo mabelio céphalosporine|222222100 20100000 221100000 01000|SARM, pneumonie|Cytopénie si long|À adapter|Poumon|Données limitées
cazavi|Ceftazidime-avibactam|bl|zavicefta céphalosporine|000110000 22220200 211200000 00000|KPC, OXA-48, Pseudomonas résistant|Comme ceftazidime|À adapter|Poumon, urines, abdomen avec métronidazole|Données limitées
ceftolo|Ceftolozane-tazobactam|bl|zerbaxa céphalosporine|000111000 22100200 210100000 11000|Pseudomonas très résistant|Digestifs|À adapter|Poumon à dose doublée|Données limitées
cefido|Céfidérocol|bl|fetcroja sidérophore céphalosporine|000000000 22221212 100000000 00000|BGN multirésistant, dont certaines MBL|Digestifs ; résistance possible|À adapter|Poumon, urines|Données limitées
aztreo|Aztréonam|bl|azactam monobactame|000000000 20100100 211100000 00000|Allergie aux pénicillines ; avec ceftazidime-avibactam contre les MBL|Allergie croisée avec la ceftazidime|À adapter|Large|Données limitées
piptazo|Pipéracilline-tazobactam|bl|tazocilline|200222201 21100210 221100000 22000|Infections liées aux soins, abdomen, neutropénie|Hypokaliémie, rein avec vancomycine|À adapter|Mauvaise dans les méninges|Possible
imi|Imipénème|bl carba|tienam carbapénème|200222201 22200210 221200000 22002|Infection nosocomiale grave, Nocardia|Convulsions|À adapter|Éviter dans la méningite|Si nécessaire
mero|Méropénème|bl carba|meronem carbapénème|200222102 22200210 222200000 22001|BLSE grave, méningite nosocomiale, Pseudomonas|Convulsions ; chute du valproate|À adapter|Bonne dans les méninges|Si nécessaire
erta|Ertapénème|bl carba|invanz carbapénème|200222000 22200000 222200000 22000|BLSE sans Pseudomonas|Encéphalopathie si rein altéré|À adapter|Mauvaise dans les méninges|Si nécessaire
vanco|Vancomycine|gly|vancocine glycopeptide|122222221 00000000 000000000 01200|SARM, entérocoque ; voie orale pour C. difficile|Rein, réaction à la perfusion|Dosages obligatoires|Poumon et méninges moyennes ; voie orale non absorbée|Possible si nécessaire
teico|Teicoplanine|gly|targocid glycopeptide|121222221 00000000 000000000 01100|Os, relais de vancomycine|Rein (moins), plaquettes|À adapter, dosages|Os correcte ; ne passe pas dans le LCR|Si nécessaire
dapto|Daptomycine|dapto|cubicin lipopeptide|222211110 00000000 000000000 01000|Bactériémie et endocardite à staphylocoque, os|CPK, pneumonie à éosinophiles|À adapter|Inactivée par le surfactant : jamais dans la pneumonie|Si nécessaire
linez|Linézolide, tédizolide|lin|zyvoxid oxazolidinone|222222221 00000000 000000000 01012|SARM pulmonaire, cutané ou cérébral, ERV, effet antitoxine|Plaquettes, neuropathie, syndrome sérotoninergique|En général non ; surveiller les plaquettes|Excellente : poumon, SNC, os|À éviter
genta|Gentamicine|ag|aminoside|100000001 21211110 001020000 00000|Choc, brucellose, Listeria, endocardite à entérocoque|Rein, oreille|Espacer et doser|Mauvaise : poumon, SNC, abcès, prostate|À éviter, cure très courte si vital
amik|Amikacine|ag|aminoside|100000000 22211210 000000000 00012|Choc avec risque de BLSE ou Pseudomonas|Rein, oreille|Espacer et doser|Mauvaise : poumon, SNC, abcès|À éviter, cure très courte si vital
cipro|Ciprofloxacine|fq|ciflox fluoroquinolone|100000000 11100100 220112110 00000|Prostate, Pseudomonas, relais oral|Tendons, QT, confusion, anévrisme|À adapter|Excellente : prostate, os|À éviter
levo|Lévofloxacine|fq|tavanic fluoroquinolone|100121000 11100101 220112210 00010|Légionellose, os avec rifampicine, prostate|Tendons, QT ; peut masquer une tuberculose|À adapter|Excellente : poumon, prostate, os|À éviter
moxi|Moxifloxacine|fq|izilox fluoroquinolone|100121000 11100001 220112210 11011|Tuberculose résistante, poumon|QT, foie|Non|Poumon, œil ; insuffisante dans les urines|À éviter
sxt|Cotrimoxazole|sxt|bactrim triméthoprime sulfaméthoxazole|211100002 11100012 110111000 00002|Prostate, Pneumocystis, Nocardia, toxoplasmose|Potassium, toxidermie, cytopénie|À adapter|Excellente : prostate, SNC, os|À éviter au 1er trimestre et près du terme
doxy|Doxycycline, minocycline|cyc|vibramycine cycline|111110000 00000011 100022221 01001|Brucellose, rickettsiose, fièvre Q, Chlamydia, Lyme|Photosensibilité, œsophagite|Non|Bonne tissulaire ; urines faibles|À éviter aux 2e et 3e trimestres
tige|Tigécycline|cyc|tygacil|222222221 22211011 101111210 22101|Dernier recours, abdomen|Nausées, surmortalité dans certaines analyses|Non|Faible dans le sang, les urines et le poumon|À éviter
azithro|Azithromycine, macrolides|mac|zithromax clarithromycine érythromycine spiramycine|100110000 00000000 101202211 00000|Atypiques, légionellose, typhoïde, coqueluche|QT, digestifs, interactions (clarithromycine)|En général non|Très bonne intracellulaire ; faible dans le sang|Azithromycine possible
clinda|Clindamycine|cli|dalacine lincosamide|111211000 00000000 000000000 12000|Effet antitoxine, os, peau|C. difficile|Non|Très bonne : os ; mauvaise SNC|Possible
metro|Métronidazole|imd|flagyl imidazolé|000000000 00000000 000000000 21100|Anaérobes, amibiase, abcès|Neuropathie si long, effet antabuse discuté|En général non|Excellente, dont SNC et abcès|Possible si nécessaire
rifam|Rifampicine|rif|rifadine rimactan rifamycine|111110001 00000000 110021000 00020|Tuberculose, brucellose, staphylocoque sur matériel|Foie, très nombreuses interactions|En général non|Excellente : os, biofilm|Si nécessaire, vitamine K en fin de grossesse
fosfo|Fosfomycine IV|fos|fosfocine|221110110 22111100 111100000 00000|En association, BGN ou staphylocoque résistant|Surcharge en sodium, hypokaliémie|À adapter|Bonne : SNC, os|Données limitées
fosfot|Fosfomycine-trométamol|uri|monuril orale|000000110 22111000 000000000 00000|Cystite|Diarrhée|Prudence si sévère|Urines seulement|Possible
nitro|Nitrofurantoïne|uri|furadantine|000000210 22100000 000000000 00000|Cystite, cure courte|Foie et poumon si long|Contre-indiquée si insuffisance rénale|Urines seulement|Éviter près du terme
pivme|Pivmécillinam|bl uri|selexid|000000000 21100000 000000000 00000|Cystite|Carence en carnitine si long|Prudence|Urines seulement|Possible
fusid|Acide fusidique|fus|fucidine|211100000 00000000 000000000 00000|Staphylocoque, toujours en association|Foie ; interdit avec les statines|Non|Bonne : os|Données limitées
colis|Colistine|col|colimycine polymyxine|000000000 12122221 000000000 00000|BGN sans autre option. Inactive sur Proteus, Serratia, Morganella|Rein, nerf|À adapter|Mauvaise : poumon, SNC|Si vital
fidaxo|Fidaxomicine|fid|dificlir|000000000 00000000 000000000 00200|C. difficile|Digestifs|Non|Côlon seulement|Données limitées
inh|Isoniazide|tb|rimifon INH|000000000 00000000 000000000 00020|Tuberculose|Hépatite, neuropathie : vitamine B6|Non|Bonne : SNC|Possible avec vitamine B6
pza|Pyrazinamide|tb|PZA|000000000 00000000 000000000 00020|Tuberculose, 2 premiers mois|Hépatite, hyperuricémie|À espacer|Bonne : SNC|Selon protocole
emb|Éthambutol|tb|EMB myambutol|000000000 00000000 000000000 00020|Tuberculose, mycobactéries atypiques|Névrite optique : surveiller la vision|À espacer|Faible : SNC|Possible
fluco|Fluconazole|azo|triflucan azolé|-|Candida sensible, relais du cryptocoque|Foie, QT, interactions|À adapter|Excellente : SNC, urines|À éviter
vorico|Voriconazole, isavuconazole|azo|vfend azolé|-|Aspergillose|Vision, foie, QT, peau ; dosages (voriconazole)|Prudence avec la forme IV|Bonne : SNC|À éviter
echino|Caspofungine, micafungine|echi|échinocandine|-|Candidémie|Foie|Non|Mauvaise : urines, œil, SNC|Données limitées
ampho|Amphotéricine B liposomale|amb|ambisome|-|Leishmaniose viscérale, mucormycose, cryptocoque|Rein, potassium, magnésium|Surveiller de près|Large|Possible si nécessaire
aciclo|Aciclovir, valaciclovir|acv|zovirax zelitrex|-|HSV, VZV|Rein (cristaux), confusion|À adapter et hydrater|Bonne : SNC en IV|Possible
gancic|Ganciclovir, valganciclovir|gcv|cymevan rovalcyte|-|CMV de l'immunodéprimé|Neutropénie|À adapter|Œil, SNC|À éviter
oselta|Oseltamivir|ose|tamiflu|-|Grippe grave ou à risque|Nausées|À adapter|Poumon|Possible
arv|Antirétroviraux (dolutégravir, ténofovir, lamivudine)|arv|trithérapie|-|VIH, traitement post-exposition|Rein et os (ténofovir), poids|À adapter|Selon molécule|Possible, avis spécialisé
tenof|Ténofovir, entécavir|arv|viread|-|Hépatite B|Rein, os|À adapter|Foie|Ténofovir possible
sofo|Sofosbuvir-velpatasvir|aad|epclusa antiviral direct|-|Hépatite C|Bradycardie grave avec amiodarone|Avis si sévère|Foie|Données limitées
artes|Artésunate IV|pal|artésunate malacef|-|Paludisme grave|Hémolyse retardée|Non|Sang|Oui si grave
act|Artéméther-luméfantrine et autres ACT|pal|coartem eurartésim|-|Paludisme non compliqué|QT|Non|Sang|Possible
albend|Albendazole|vers|zentel|-|Kyste hydatique, vers|Foie, cytopénie|Non|Kyste|À éviter au 1er trimestre
prazi|Praziquantel|vers|biltricide|-|Bilharziose, ténia|Vertiges|Non|Large|Possible
iverm|Ivermectine|vers|stromectol|-|Anguillulose, gale|Prudence si loase|Non|Peau, intestin|Avis
antim|Antimoniate de méglumine|ant|glucantime|-|Leishmaniose cutanée ou viscérale selon protocole|Cœur (QT), pancréas, foie|Contre-indiqué si sévère|Tissus|À éviter
`);
// ASSOCIATIONS : sélecteur A | sélecteur B | type (syn, util, red, risk, anti) | texte. #classe ou id
const P=lines(`
cazavi|aztreo|syn|Association de référence contre les entérobactéries à MBL (NDM, VIM) : l'aztréonam résiste à la MBL et l'avibactam bloque les autres bêta-lactamases.
amox|c3g|syn|Synergie utile dans l'endocardite à E. faecalis, sans toxicité rénale. Peu d'intérêt ailleurs, sauf pour ajouter Listeria à une C3G dans la méningite.
amox|genta|syn|Synergie bactéricide sur Listeria et sur l'entérocoque sans haut niveau de résistance aux aminosides.
#bl|#ag|syn|Bactéricidie rapide et spectre Gram négatif élargi. À réserver au choc ou aux situations à risque de résistance, en cure courte.
#gly|#ag|risk|Toxicité rénale et auditive additionnées. Synergie possible sur l'entérocoque : avis spécialisé et dosages.
vanco|piptazo|risk|Hausse de la créatinine plus fréquente qu'avec d'autres bêta-lactamines. Surveiller, ou préférer le céfépime si possible.
colis|#ag|risk|Deux médicaments toxiques pour le rein et le nerf. À éviter.
colis|#gly|risk|Toxicité rénale additionnée.
ampho|#ag|risk|Toxicité rénale additionnée.
ampho|#gly|risk|Toxicité rénale additionnée.
#ag|#ag|red|Deux aminosides ensemble : aucun bénéfice, toxicité additionnée.
#bl|clinda|util|La clindamycine freine la production de toxines : utile dans la fasciite nécrosante et le choc toxique streptococcique.
#bl|linez|util|Élargit au SARM et ajoute un effet antitoxine.
#bl|azithro|util|Pneumonie grave : le macrolide ajoute les atypiques et Legionella.
#bl|#fq|util|Ajoute les atypiques dans la pneumonie grave. Sur les BGN, le bénéfice d'une double couverture prolongée n'est pas démontré.
#bl|metro|util|Ajoute les anaérobes. Inutile si la bêta-lactamine les couvre déjà (amoxicilline-acide clavulanique, pipéracilline-tazobactam, carbapénème).
#bl|#gly|util|Élargit au SARM et aux staphylocoques résistants. Arrêter le glycopeptide dès qu'il n'est plus justifié.
ceftaro|dapto|syn|Option de sauvetage dans la bactériémie persistante à SARM, avec avis spécialisé.
#bl|dapto|util|Élargit au SARM hors poumon ; synergie décrite in vitro.
#bl|#bl|red|Deux bêta-lactamines : pas d'intérêt habituel, sauf cas précis (amoxicilline et ceftriaxone, ceftazidime-avibactam et aztréonam).
#bl|#cyc|anti|Antagonisme théorique, sans conséquence dans la pneumonie courante. À éviter dans la méningite à pneumocoque.
#gly|dapto|red|Même cible Gram positif : choisir l'un ou l'autre.
#gly|linez|red|Même cible Gram positif : choisir l'un ou l'autre.
#gly|#gly|red|Deux glycopeptides : aucun intérêt.
dapto|linez|red|Même cible Gram positif : pas d'association courante.
clinda|azithro|anti|Même site ribosomal : antagonisme possible. À éviter.
clinda|linez|red|Deux inhibiteurs du ribosome avec effet antitoxine : redondant.
clinda|metro|red|Double couverture anaérobie inutile.
#fq|#fq|red|Même mécanisme : aucun intérêt.
#fq|azithro|risk|Allongement du QT additionné et atypiques déjà couverts par la fluoroquinolone. À éviter.
#fq|#azo|risk|Allongement du QT additionné : ECG et potassium.
azithro|#azo|risk|QT et interactions, surtout avec la clarithromycine.
rifam|doxy|syn|Référence orale de la brucellose. La rifampicine abaisse la concentration de doxycycline : l'association avec aminoside est préférée si forme focale.
doxy|genta|syn|Référence dans la brucellose : moins de rechutes. Utile aussi dans l'endocardite à Bartonella.
rifam|genta|util|Brucellose compliquée en trithérapie, ou endocardite sur prothèse à staphylocoque.
rifam|levo|syn|Référence orale des infections ostéo-articulaires à staphylocoque sensible, surtout sur matériel, après baisse de l'inoculum.
rifam|cipro|util|Alternative sur staphylocoque sensible ; la lévofloxacine est préférée.
rifam|moxi|risk|La rifampicine abaisse la moxifloxacine.
rifam|linez|risk|La rifampicine abaisse le linézolide.
rifam|clinda|risk|La rifampicine abaisse fortement la clindamycine, surtout orale.
rifam|sxt|risk|La rifampicine abaisse le cotrimoxazole.
rifam|#azo|risk|La rifampicine effondre la plupart des azolés : association à éviter ou contre-indiquée.
rifam|arv|risk|Interaction majeure : adapter le dolutégravir et vérifier chaque molécule.
rifam|sofo|risk|Contre-indiqué : perte d'efficacité contre le VHC.
rifam|azithro|risk|Interaction marquée avec la clarithromycine, faible avec l'azithromycine.
rifam|fusid|risk|Concentrations modifiées et toxicité hépatique : à éviter.
rifam|vanco|util|Matériel infecté à staphylocoque résistant, après baisse de l'inoculum.
rifam|dapto|util|Matériel infecté à staphylocoque résistant.
rifam|#bl|util|Staphylocoque sur matériel, après baisse de l'inoculum. Jamais au tout début d'une bactériémie.
rifam|#tb|syn|Base du traitement antituberculeux. Surveiller le foie.
#tb|#tb|syn|Association antituberculeuse : toujours avec la rifampicine si la souche est sensible.
colis|mero|util|Association parfois utilisée contre des BGN très résistants. Bénéfice non démontré par les essais : avis spécialisé.
fosfo|#bl|syn|Synergie fréquente in vitro. Option contre des germes résistants.
fosfo|dapto|syn|Option dans la bactériémie grave à staphylocoque, avec avis spécialisé.
ampho|fluco|util|Dans la cryptococcose : amphotéricine d'abord, fluconazole ensuite, ou selon le schéma OMS.
echino|vorico|util|Aspergillose sévère : bénéfice incertain, avis spécialisé.
gancic|sxt|risk|Toxicité médullaire additionnée.
metro|c3g|util|Association classique : abdomen, abcès du cerveau, abcès du foie.
linez|#cyc|red|Deux bactériostatiques du ribosome : pas d'intérêt habituel.
linez|metro|risk|Neuropathie additionnée si traitement long.
sxt|#cyc|util|Alternative dans la brucellose si rifampicine impossible.
`);
// TERRAINS : terrain | sélecteur | message
const W=lines(`
allergie|#bl|allergie grave aux pénicillines. Ne pas donner sans évaluation. L'aztréonam est en général possible ; certaines céphalosporines à chaîne latérale différente aussi, après avis.
grossesse|#ag|risque auditif pour le fœtus.
grossesse|#fq|à éviter pendant la grossesse.
grossesse|#cyc|contre-indiqué aux 2e et 3e trimestres.
grossesse|sxt|à éviter au 1er trimestre et près du terme.
grossesse|#azo|risque malformatif : à éviter.
grossesse|gancic|toxique pour l'embryon.
grossesse|antim|à éviter.
grossesse|albend|à éviter au 1er trimestre.
grossesse|linez|données insuffisantes.
irc|#ag|toxicité rénale : éviter ou dose unique avec dosage.
irc|#gly|adapter et doser.
irc|colis|toxicité rénale : avis spécialisé.
irc|ampho|surveiller le rein, le potassium et le magnésium.
irc|cefep|risque d'encéphalopathie : adapter la dose.
irc|sxt|risque d'hyperkaliémie.
irc|aciclo|risque de cristaux et d'encéphalopathie : adapter et hydrater.
irc|nitro|contre-indiquée si insuffisance rénale marquée.
irc|#carba|adapter : risque de convulsions.
irc|piptazo|adapter la dose.
irc|#fq|adapter la dose (sauf moxifloxacine).
irc|amox|adapter la dose si insuffisance sévère.
epilepsie|imi|abaisse le seuil épileptogène.
epilepsie|#carba|fait chuter le valproate : association à éviter.
epilepsie|#fq|abaisse le seuil épileptogène.
epilepsie|cefep|abaisse le seuil épileptogène.
epilepsie|metro|convulsions possibles à forte dose.
myasthenie|#ag|contre-indiqué : aggravation de la myasthénie.
myasthenie|#fq|peut aggraver la myasthénie.
myasthenie|#mac|peut aggraver la myasthénie.
myasthenie|colis|contre-indiqué.
qt|#fq|allonge le QT.
qt|#mac|allonge le QT.
qt|#azo|allonge le QT (sauf isavuconazole).
qt|antim|allonge le QT.
g6pd|sxt|risque d'hémolyse.
g6pd|nitro|risque d'hémolyse.
hepat|#tb|toxicité hépatique : surveillance rapprochée, avis spécialisé.
hepat|rifam|toxicité hépatique.
hepat|tige|adapter la dose si sévère.
hepat|vorico|adapter la dose.
enfant|#cyc|en général évitée avant 8 ans, sauf indication vitale comme la rickettsiose.
enfant|#fq|réservée aux indications précises.
nouveaune|c3g|ceftriaxone contre-indiquée avec du calcium IV ou en cas d'ictère : préférer le céfotaxime.
`);
