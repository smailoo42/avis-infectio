// EXPLICATIONS DU QUIZ DE SPECTRE : pourquoi un médicament est actif (2) ou inactif (0) sur un germe
// Groupes de germes
const SGR={};Object.entries({staph:'sams sarm scn',strep:'strepA pneumo strepO',enc:'efaecalis efaecium',lis:'listeria',eb:'entero blse ampc epc mbl',nf:'pyo acineto steno',nei:'meningo gono',hae:'haemo',sal:'salmo',intra:'bruc legio atyp ricke',tre:'trepo',ana:'bacte anaer',cd:'cdiff',bk:'bk',noc:'nocar'}).forEach(([k,v])=>v.split(' ').forEach(g=>SGR[g]=k));
// Familles, de la plus précise à la plus large
const SFA={};Object.entries({pen1:'penig amox',penM:'cloxa',inhib:'amoxclav ampsulb piptazo',c1:'cefaz',c2:'cefox',c3:'c3g cefix',c3p:'cefta cefep',c5:'ceftaro',cn:'cazavi ceftolo cefido',mono:'aztreo',temo:'temo',carb:'imi mero erta imirel merovab',uri:'fosfot nitro pivme',gly:'vanco teico dalba',dapto:'dapto',lin:'linez',ag:'genta amik strepto',fq:'cipro levo moxi',sxt:'sxt',cyc:'doxy tige',mac:'azithro',cli:'clinda',metro:'metro',rif:'rifam',fos:'fosfo',fus:'fusid',col:'colis',fid:'fidaxo',tb:'inh pza emb bedaq',phe:'chlor'}).forEach(([k,v])=>v.split(' ').forEach(a=>SFA[a]=k));
const SBL='pen1 penM inhib c1 c2 c3 c3p c5 cn mono temo carb pivme'.split(' ');
// Ce que fait le médicament, en une phrase
const SMO=Object.fromEntries(lines(`
pen1|Bloque la paroi en se fixant aux PLP. Aucune protection contre les bêta-lactamases.
penM|Bloque la paroi. Résiste à la pénicillinase du staphylocoque, mais ne traverse pas la membrane des Gram négatif.
inhib|Une pénicilline protégée par un inhibiteur de bêta-lactamases : récupère staphylocoque sensible, anaérobes et une partie des entérobactéries.
c1|Céphalosporine de 1re génération : staphylocoque sensible et streptocoques, peu de Gram négatif.
c2|Céphamycine : stable face aux BLSE et active sur une partie des anaérobes.
c3|Céphalosporine de 3e génération : streptocoques et entérobactéries sensibles. Ni Pseudomonas, ni entérocoque, ni Listeria.
c3p|Céphalosporine active sur Pseudomonas.
c5|Se fixe sur la PLP2a : la seule famille de bêta-lactamines active sur le SARM.
cn|Réservée aux Gram négatif très résistants.
mono|Monobactame : se fixe à la PLP3 des Gram négatif aérobies seulement.
temo|Pénicilline étroite, stable face aux BLSE et AmpC : entérobactéries seulement.
carb|Carbapénème : très large, stable face aux BLSE et AmpC.
uri|Concentré dans les urines : ne sert que dans la cystite.
gly|Bloque la paroi des Gram positif. Molécule trop grosse pour passer la membrane externe des Gram négatif.
dapto|Perce la membrane des Gram positif en présence de calcium. Inactivée par le surfactant pulmonaire.
lin|Bloque la synthèse des protéines des Gram positif et freine la production de toxines.
ag|Bloque le ribosome, bactéricide rapide. Son entrée dans la bactérie demande de l'oxygène.
fq|Bloque l'ADN gyrase et la topoisomérase IV. Entre bien dans les cellules et les tissus.
sxt|Bloque deux étapes de la synthèse des folates.
cyc|Bloque la sous-unité 30S du ribosome. Entre bien dans les cellules.
mac|Bloque la sous-unité 50S du ribosome. Très concentré dans les cellules.
cli|Bloque la sous-unité 50S : Gram positif et anaérobes, avec effet antitoxine.
metro|Ne devient actif qu'une fois réduit par une bactérie anaérobie ou un protozoaire.
rif|Bloque l'ARN polymérase. Résistance rapide si elle est donnée seule.
fos|Bloque la première étape de la paroi. Toujours en association par voie IV.
fus|Bloque la synthèse des protéines du staphylocoque. Toujours en association.
col|Détruit la membrane externe des Gram négatif en se fixant au lipopolysaccharide.
fid|Agit dans le côlon, très peu absorbée, étroite sur C. difficile.
tb|Antituberculeux : cible propre aux mycobactéries.
phe|Bloque la sous-unité 50S, spectre large, toxicité sanguine.
`));
// Inactif. Clé : "médicament>germe", "famille>germe", "médicament>groupe", "famille>groupe", "bl>germe", "bl>groupe", "*>germe", "médicament", "famille"
const SNO=Object.fromEntries(lines(`
pen1>sams|Environ 9 souches sur 10 produisent une pénicillinase qui la détruit. Il faut une pénicilline M ou une C1G.
c3p>sams|La ceftazidime se fixe mal aux PLP du staphylocoque : c'est la C3G à ne jamais choisir pour lui.
cefix>staph|Affinité très faible pour les PLP du staphylocoque.
bl>sarm|Le SARM fabrique une PLP modifiée, la PLP2a, sur laquelle presque aucune bêta-lactamine ne se fixe. Ajouter un inhibiteur n'y change rien.
bl>scn|Les staphylocoques blancs acquis à l'hôpital sont le plus souvent résistants à la méticilline (PLP2a) : aucune bêta-lactamine classique n'est fiable.
cn>staph|Construite pour les Gram négatif : fixation insuffisante sur les PLP du staphylocoque.
mono>staph|L'aztréonam ne se fixe pas aux PLP des Gram positif. Aucun Gram positif n'est couvert.
mono>strep|L'aztréonam ne se fixe pas aux PLP des Gram positif. Aucun Gram positif n'est couvert.
mono>enc|L'aztréonam ne se fixe pas aux PLP des Gram positif. Aucun Gram positif n'est couvert.
mono>lis|L'aztréonam ne se fixe pas aux PLP des Gram positif. Aucun Gram positif n'est couvert.
temo>staph|Le groupement qui la protège des bêta-lactamases lui fait perdre toute activité sur les Gram positif.
temo>strep|Le groupement qui la protège des bêta-lactamases lui fait perdre toute activité sur les Gram positif.
temo>enc|Aucune activité sur les Gram positif.
temo>lis|Aucune activité sur les Gram positif.
cefido>strep|Elle entre dans les Gram négatif par leurs pompes à fer. Pas d'activité utile sur les Gram positif.
cn>strep|Activité trop faible sur ce streptocoque : elle est faite pour les Gram négatif résistants.
c3p>strepO|Activité trop faible de la ceftazidime sur les streptocoques oraux. La ceftriaxone, elle, est une référence.
cefix>strepO|Activité insuffisante, et concentrations sanguines trop basses par la bouche.
bl>efaecalis|Résistance naturelle : ses PLP fixent mal cette molécule. Règle à retenir : aucune céphalosporine seule, ni cloxacilline, sur un entérocoque.
bl>efaecium|Sa PLP5 a perdu son affinité pour les bêta-lactamines : résistance presque constante, y compris à l'amoxicilline et aux carbapénèmes.
bl>lis|Listeria résiste naturellement aux céphalosporines et à la cloxacilline, ses PLP ne les fixent pas. C'est pour cela qu'on ajoute l'amoxicilline quand Listeria est possible.
erta>listeria|Pas d'usage validé dans la listériose, et il passe mal dans les méninges.
penM>eb|La cloxacilline ne traverse pas la membrane externe des entérobactéries.
penig>entero|La pénicilline G traverse mal la membrane externe des entérobactéries.
pen1>blse|La BLSE détruit toutes les pénicillines non protégées.
pen1>ampc|La céphalosporinase AmpC détruit cette pénicilline : résistance naturelle.
bl>blse|La BLSE hydrolyse pénicillines, céphalosporines et aztréonam. Restent stables : carbapénèmes, témocilline, céfoxitine.
inhib>ampc|L'acide clavulanique n'inhibe pas AmpC et peut même augmenter sa production.
c1>ampc|Détruite par AmpC : résistance naturelle.
c2>ampc|Détruite par AmpC, et c'est un fort inducteur de cette enzyme.
bl>ampc|Détruite par la céphalosporinase AmpC.
carb>epc|La carbapénémase détruit ou neutralise ce carbapénème : l'antibiogramme peut afficher une fausse sensibilité.
imirel>epc|Le relébactam protège contre KPC, mais pas contre OXA-48.
bl>epc|La carbapénémase, souvent accompagnée d'une BLSE, met en échec les bêta-lactamines classiques. L'avibactam bloque KPC et OXA-48.
mono>mbl|Piège : l'aztréonam n'est pas détruit par la métallo-enzyme, mais la souche porte presque toujours aussi une BLSE ou une AmpC qui le détruit. D'où l'association avec ceftazidime-avibactam.
bl>mbl|La métallo-bêta-lactamase détruit toutes les bêta-lactamines sauf l'aztréonam, et aucun de ces inhibiteurs ne la bloque.
erta>pyo|C'est la différence clé avec les autres carbapénèmes : l'ertapénème n'a pas d'activité utile sur Pseudomonas.
c3>pyo|Pseudomonas résiste naturellement à la ceftriaxone, au céfotaxime et au céfixime. Seules la ceftazidime et le céfépime sont anti-Pseudomonas.
bl>pyo|Résistance naturelle : membrane peu perméable, pompes d'efflux et céphalosporinase AmpC. Peu de bêta-lactamines passent.
erta>acineto|L'ertapénème n'est actif ni sur Acinetobacter ni sur Pseudomonas.
bl>acineto|Acinetobacter cumule membrane peu perméable, céphalosporinase, oxacillinases et efflux.
carb>steno|Stenotrophomonas possède une métallo-enzyme naturelle (L1) : il résiste à tous les carbapénèmes. Il pousse souvent sous carbapénème.
bl>steno|Stenotrophomonas possède deux bêta-lactamases naturelles, L1 et L2, qui détruisent presque toutes les bêta-lactamines.
penM>hae|La cloxacilline ne traverse pas la membrane des Gram négatif.
penig>hae|Trop peu active sur ce Gram négatif, dont beaucoup de souches font une bêta-lactamase.
c1>hae|Les C1G sont trop peu actives sur Haemophilus. C'est une C3G ou l'association amoxicilline-acide clavulanique qu'il faut.
penM>nei|La cloxacilline n'est pas utilisable sur les Neisseria.
c1>nei|Activité insuffisante, et la céfazoline ne passe pas dans les méninges.
pen1>gono|Beaucoup de gonocoques produisent une pénicillinase ou ont des PLP modifiées.
bl>nei|Pas d'activité fiable ni d'usage validé ici : la référence reste la C3G injectable, ceftriaxone ou céfotaxime.
bl>sal|Piège : même si l'antibiogramme rend « sensible », pénicilline M, C1G et C2G échouent en clinique. Salmonella vit dans les cellules.
bl>bruc|Brucella vit dans les macrophages, où les bêta-lactamines entrent mal. Rechutes même si la souche paraît sensible.
bl>legio|Legionella se multiplie dans les macrophages, où les bêta-lactamines entrent mal, et produit une bêta-lactamase. Une pneumonie qui ne répond pas à une bêta-lactamine doit y faire penser.
bl>atyp|Mycoplasma n'a pas de paroi : la cible n'existe pas. Chlamydia vit dans les cellules, hors d'atteinte.
bl>ricke|Bactéries strictement intracellulaires : les bêta-lactamines ne les atteignent pas. Une fièvre boutonneuse sous C3G continue de s'aggraver.
bl>tre|Pas d'efficacité clinique établie : la référence reste la pénicilline G, et la ceftriaxone est une alternative.
mono>ana|L'aztréonam n'agit que sur les Gram négatif aérobies.
cefido>ana|Aucune activité sur les anaérobes : ajouter le métronidazole si le foyer est digestif.
cazavi>bacte|Aucune activité fiable sur les anaérobes digestifs : ajouter le métronidazole dans l'abdomen.
temo>ana|La témocilline n'agit pas sur les anaérobes.
bl>bacte|Bacteroides produit une bêta-lactamase naturelle qui détruit les céphalosporines et les pénicillines seules. Il faut un inhibiteur, un carbapénème ou le métronidazole.
bl>anaer|Activité insuffisante sur les anaérobes : pas une option pour un foyer dentaire ou une gangrène.
bl>cdiff|Aucune place : elle n'agit pas sur la colite, et les bêta-lactamines à spectre large font partie des causes de C. difficile.
bl>bk|La paroi du bacille, riche en acides mycoliques, laisse mal passer les bêta-lactamines, et il produit en plus une bêta-lactamase.
bl>noc|Résistance fréquente chez Nocardia. Seuls l'imipénème et, selon l'espèce, la ceftriaxone sont utiles.
uri>staph|Concentrations utiles seulement dans les urines : jamais pour une infection à staphylocoque des tissus ou du sang.
uri>strep|Concentrations utiles seulement dans les urines : jamais pour une infection des tissus, du poumon ou du sang.
pivme>efaecalis|Le pivmécillinam agit sur la PLP2 des entérobactéries, pas sur les Gram positif.
pivme>efaecium|Le pivmécillinam agit sur la PLP2 des entérobactéries, pas sur les Gram positif.
uri|Un antibiotique de la cystite : hors des urines, ses concentrations sont trop basses, et ce germe n'est pas sa cible.
gly>eb|Molécule trop grosse : elle ne traverse pas la membrane externe des Gram négatif. Aucun glycopeptide ne couvre un Gram négatif.
gly>nf|Molécule trop grosse : elle ne traverse pas la membrane externe des Gram négatif. Aucun glycopeptide ne couvre un Gram négatif.
gly>nei|Ne traverse pas la membrane externe des Gram négatif.
gly>hae|Ne traverse pas la membrane externe des Gram négatif. La vancomycine sert d'ailleurs à isoler Haemophilus au laboratoire.
gly>sal|Ne traverse pas la membrane externe des Gram négatif.
gly>intra|Germe intracellulaire ou sans paroi : un glycopeptide ne peut ni l'atteindre ni agir.
gly>tre|Aucune place démontrée dans la syphilis.
gly>bacte|Bacteroides est un anaérobe Gram négatif : la membrane externe arrête les glycopeptides.
gly>bk|La paroi des mycobactéries n'est pas sensible aux glycopeptides.
gly>noc|Résistance habituelle de Nocardia aux glycopeptides.
dalba>cdiff|Donnée en IV, elle n'atteint pas le côlon à dose utile. Dans la colite, c'est la vancomycine orale ou la fidaxomicine.
dalba>lis|Pas d'usage validé dans la listériose.
dapto>lis|Pas d'usage validé, et elle ne passe pas dans les méninges.
dapto>intra|N'entre pas dans les cellules, et n'agit que sur la membrane des Gram positif.
dapto>cdiff|Donnée en IV, elle n'a pas de place dans la colite.
dapto>bk|Aucune activité sur les mycobactéries.
dapto>noc|Pas d'activité fiable sur Nocardia.
dapto|Agit seulement sur la membrane des Gram positif : la membrane externe des Gram négatif l'arrête.
lin>cdiff|Actif au laboratoire, mais presque totalement absorbé : pas de place dans la colite.
lin>intra|Pas de place validée sur ce germe intracellulaire. Les références sont cyclines, macrolides ou fluoroquinolones.
lin>tre|Aucune place validée dans la syphilis.
lin|Les Gram négatif le rejettent par leurs pompes d'efflux : résistance naturelle.
ag>staph|Souvent résistant, et jamais utilisé seul sur un staphylocoque.
ag>strep|Résistance naturelle de bas niveau : l'aminoside n'entre pas assez. Il n'aide qu'associé à une bêta-lactamine qui ouvre la paroi.
ag>enc|Résistance naturelle de bas niveau. Il n'est utile qu'associé à l'amoxicilline, si la souche n'a pas de haut niveau de résistance.
ag>lis|Jamais seul : c'est la gentamicine, associée à l'amoxicilline, qui est utilisée.
strepto>eb|N'est plus utilisée sur les entérobactéries : résistances fréquentes. On la garde pour la tuberculose, la brucellose et la peste.
strepto>nf|Pas d'activité utile : on la garde pour la tuberculose, la brucellose et la peste.
ag>steno|Résistance naturelle : enzymes et pompes d'efflux.
ag>mbl|Beaucoup de souches NDM portent aussi une enzyme qui bloque tous les aminosides.
ag>epc|Résistances associées fréquentes : à tester, jamais à parier.
ag>hae|Pas de place en traitement : mauvaise diffusion dans le poumon, les sinus et les méninges.
ag>nei|Pas de place ici : passe mal dans les méninges, et la C3G est la référence.
ag>sal|Piège : sensible au laboratoire, mais échec en clinique. Salmonella vit dans les cellules, où l'aminoside entre mal.
ag>bruc|Ce n'est pas l'aminoside de la brucellose : on utilise la gentamicine ou la streptomycine.
ag>legio|N'entre pas assez dans les macrophages où vit Legionella.
ag>atyp|Pas d'efficacité clinique sur ces germes intracellulaires ou sans paroi.
ag>ricke|Bactérie strictement intracellulaire, où l'aminoside entre mal.
ag>tre|Aucune place dans la syphilis.
ag>ana|Son entrée dans la bactérie dépend de l'oxygène : tous les anaérobes sont naturellement résistants. Même raison pour son échec dans un abcès.
ag>cd|C'est un anaérobe : l'aminoside ne peut pas entrer.
genta>bk|La gentamicine n'est pas active. Ne pas confondre avec la streptomycine et l'amikacine, qui le sont.
ag>noc|Pour Nocardia, l'aminoside utile est l'amikacine.
cipro>strep|Activité trop faible de la ciprofloxacine sur les streptocoques : échecs dans la pneumonie à pneumocoque. Seules la lévofloxacine et la moxifloxacine le couvrent.
fq>sarm|Résistance croisée presque constante aux fluoroquinolones chez le SARM.
fq>scn|Résistance fréquente chez les souches hospitalières.
fq>strepO|Activité insuffisante sur les streptocoques oraux.
fq>enc|Activité faible et résistances fréquentes : pas un traitement d'une infection à entérocoque.
fq>lis|Activité au laboratoire mais efficacité clinique non démontrée : amoxicilline ou cotrimoxazole.
fq>blse|Le plasmide de la BLSE porte souvent aussi la résistance aux fluoroquinolones.
fq>epc|Résistance associée très fréquente.
fq>mbl|Résistance associée très fréquente.
moxi>pyo|Contrairement à la ciprofloxacine et à la lévofloxacine, la moxifloxacine n'a pas d'activité utile sur Pseudomonas.
fq>acineto|Résistance fréquente : mutations et efflux.
cipro>steno|Activité insuffisante de la ciprofloxacine. La lévofloxacine est l'option de cette famille.
fq>gono|Résistance très élevée : à ne plus utiliser sans antibiogramme.
fq>tre|Le tréponème est naturellement peu sensible aux fluoroquinolones : elles ne protègent pas d'une syphilis associée.
fq>bacte|La ciprofloxacine et la lévofloxacine ne couvrent pas les anaérobes : ajouter le métronidazole.
fq>anaer|La ciprofloxacine et la lévofloxacine ne couvrent pas les anaérobes de façon fiable.
fq>cd|Résistance fréquente, et les fluoroquinolones sont une cause majeure de C. difficile.
cipro>bk|Pas retenue : activité trop faible. Seules la lévofloxacine et la moxifloxacine sont des antituberculeux.
fq>noc|Activité trop irrégulière selon l'espèce.
sxt>strep|Activité non fiable sur ce streptocoque.
sxt>enc|Piège : l'entérocoque récupère les folates du milieu et contourne le blocage. « Sensible » au laboratoire, échec chez le patient.
sxt>pyo|Pseudomonas résiste naturellement au cotrimoxazole, par efflux.
sxt>epc|Résistance associée fréquente.
sxt>mbl|Résistance associée fréquente.
sxt>gono|Résistance fréquente : abandonné dans la gonococcie.
sxt>atyp|Mycoplasma ne fabrique pas ses folates : la cible est absente.
sxt>ricke|Inefficace, et les sulfamides peuvent aggraver une rickettsiose.
sxt>tre|Aucune activité utile sur le tréponème.
sxt>ana|Les anaérobes ne sont pas couverts de façon fiable.
sxt>cd|Aucune activité sur C. difficile.
sxt>bk|Pas un antituberculeux.
tige>pyo|Trou classique de la tigécycline : Pseudomonas la rejette par ses pompes d'efflux.
cyc>enc|Résistance fréquente de l'entérocoque aux cyclines.
cyc>lis|Résistance possible et traitement seulement bactériostatique : pas une option dans la listériose.
cyc>strep|Résistance fréquente aux cyclines : jamais en probabiliste sur un streptocoque.
cyc>eb|Résistance fréquente aux cyclines, et elles sont peu concentrées dans les urines.
cyc>pyo|Résistance naturelle : membrane peu perméable et efflux.
cyc>nei|Résistance fréquente des Neisseria aux cyclines. La doxycycline de l'urétrite vise Chlamydia, pas le gonocoque.
cyc>sal|Résistance fréquente : pas un traitement de la typhoïde.
cyc>bacte|Résistance fréquente de Bacteroides aux cyclines.
cyc>cd|Pas un traitement de la colite.
cyc>bk|Pas un antituberculeux.
tige>tre|Aucune place validée dans la syphilis.
mac>staph|Résistance trop fréquente chez les staphylocoques résistants à la méticilline.
mac>strepO|Résistance fréquente des streptocoques oraux aux macrolides.
mac>enc|Résistance fréquente des entérocoques aux macrolides.
mac>lis|Bactériostatique et sans place validée dans la listériose.
mac>eb|Les entérobactéries résistent naturellement : membrane externe et efflux. Exceptions utiles : Salmonella et Shigella avec l'azithromycine.
mac>nf|Résistance naturelle : membrane externe et efflux.
mac>nei|Pas une référence : résistance en hausse, et ne traite pas une méningite.
mac>bruc|Entre bien dans les cellules, mais échecs et rechutes : ce n'est pas un traitement de la brucellose.
mac>ana|Activité insuffisante sur les anaérobes.
mac>cd|Pas un traitement de la colite, et peut la favoriser.
mac>bk|Actif sur des mycobactéries atypiques, comme M. avium, mais pas sur le bacille de la tuberculose.
mac>noc|Résistance fréquente de Nocardia aux macrolides.
cli>staph|Résistance trop fréquente ici pour un traitement probabiliste.
cli>enc|Résistance naturelle d'E. faecalis à la clindamycine, et très fréquente chez E. faecium.
cli>lis|Pas de place validée dans la listériose.
cli>eb|Tous les Gram négatif aérobies résistent : la clindamycine ne passe pas la membrane externe.
cli>nf|Tous les Gram négatif aérobies résistent : la clindamycine ne passe pas la membrane externe.
cli>cd|C'est l'antibiotique historiquement le plus lié à la colite à C. difficile.
cli>bk|Aucune activité sur les mycobactéries.
cli>noc|Pas d'activité fiable sur Nocardia.
cli|Les Gram négatif aérobies et les germes intracellulaires ne font pas partie de son spectre : Gram positif et anaérobes seulement.
metro>bk|Pas un antituberculeux : aucun usage validé.
metro|Le métronidazole n'est activé qu'en l'absence d'oxygène. Aucune bactérie aérobie n'est couverte, Gram positif ou négatif.
rif>strepO|Pas de place validée sur ces streptocoques, et résistance rapide si elle est seule.
rif>intra|Entre dans les cellules, mais n'est pas un traitement validé de ce germe : cycline ou macrolide.
rif>enc|Résistance fréquente, et jamais seule.
rif>eb|Traverse mal la membrane externe des entérobactéries.
rif>nf|Traverse mal la membrane externe de ces germes. On l'essaie parfois en association sur Acinetobacter, sans bénéfice prouvé.
rif>hae|Sert à la prophylaxie des contacts, pas au traitement : résistance rapide.
rif>nei|Sert à la prophylaxie des contacts du méningocoque, jamais au traitement : résistance rapide.
rif>sal|Pas une option de traitement.
rif>tre|Aucune place dans la syphilis.
rif>ana|Pas une référence sur les anaérobes : jamais seule.
rif>cd|Pas un traitement de la colite.
rif>noc|Résistance fréquente de Nocardia.
fos>strepO|Pas de place validée sur ces streptocoques.
fos>lis|Résistance naturelle au laboratoire et pas d'usage validé.
fos>nf|Pas d'activité fiable sur ce germe : résistance naturelle fréquente.
fos>intra|Mycoplasma n'a pas de paroi, et les autres vivent dans les cellules.
fos>tre|Aucune place validée dans la syphilis.
fos>ana|Bacteroides est naturellement résistant, les autres anaérobes sont peu sensibles.
fos>cd|Pas un traitement de la colite.
fos>bk|Aucune activité sur les mycobactéries.
fos>noc|Pas d'usage sur Nocardia.
fus|Utile presque seulement sur le staphylocoque, et toujours en association.
col>nei|Résistance naturelle des Neisseria à la colistine : elle sert à les isoler au laboratoire.
col>intra|Germe intracellulaire ou sans membrane externe : la colistine ne peut pas agir.
col>sal|N'atteint pas Salmonella dans les cellules.
col>bacte|Bacteroides est naturellement résistant à la colistine.
col>tre|Aucune place dans la syphilis.
col|Sa cible est le lipopolysaccharide des Gram négatif. Les Gram positif et les mycobactéries n'en ont pas : résistance naturelle.
fid|N'est presque pas absorbée et n'agit que dans le côlon, sur C. difficile.
tb|Antituberculeux : sa cible n'existe que chez les mycobactéries.
phe>staph|Résistance trop fréquente et effet seulement bactériostatique.
phe>eb|Résistance très fréquente chez ces souches multirésistantes.
phe>nf|Résistance naturelle ou très fréquente.
phe>cd|Pas un traitement de la colite.
phe>bk|Pas un antituberculeux.
phe>noc|Pas d'activité fiable sur Nocardia.
phe>enc|Résistance fréquente.
`));
// Actif : mêmes clés
const SOK=Object.fromEntries(lines(`
cloxa>sams|Référence : elle résiste à la pénicillinase et garde un spectre étroit. Bien plus efficace que la vancomycine sur une souche sensible.
cefaz>sams|Référence avec la cloxacilline : résiste à la pénicillinase, bien tolérée. Éviter si méningite, car elle passe mal dans le LCR.
inhib>sams|L'inhibiteur bloque la pénicillinase du staphylocoque. Actif, mais plus large que nécessaire : préférer cloxacilline ou céfazoline.
c3p>sams|Le céfépime est actif sur le SAMS, mais trop large si c'est le seul germe.
carb>sams|Actif, mais beaucoup trop large pour un SAMS.
c5>sams|Active, mais à garder pour le SARM.
c5>sarm|La seule famille de bêta-lactamines qui se fixe à la PLP2a du SARM.
c5>scn|Se fixe à la PLP2a, donc active même si le staphylocoque blanc résiste à la méticilline.
vanco>sarm|Référence du SARM. Se dose dans le sang, attention au rein.
gly>staph|Glycopeptide : actif sur les staphylocoques, y compris résistants à la méticilline. Sur un SAMS, une bêta-lactamine reste meilleure.
dapto>staph|Perce la membrane du staphylocoque, bactéricide. Référence dans la bactériémie. Jamais dans une pneumonie.
lin>staph|Actif même sur le SARM, avec un excellent passage dans le poumon et le cerveau. Surveiller les plaquettes.
cyc>staph|La tigécycline reste active sur le staphylocoque, mais ses taux dans le sang sont bas : pas dans une bactériémie.
fos>staph|La fosfomycine IV agit sur le staphylocoque, y compris le SARM, toujours en association.
fus>sams|Très actif sur le staphylocoque et bon dans l'os, mais jamais seul.
sxt>sams|Le cotrimoxazole garde une bonne activité sur le staphylocoque. Utile dans la peau et en relais, pas en première ligne dans une bactériémie.
pen1>strepA|Référence : le streptocoque A est resté sensible à la pénicilline partout dans le monde.
pen1>pneumo|L'amoxicilline à bonne dose reste la référence du pneumocoque, même si sa sensibilité à la pénicilline G a diminué.
pen1>strepO|Référence dans l'endocardite à streptocoque oral, si la CMI est basse.
pen1>efaecalis|L'amoxicilline est la bêta-lactamine de référence d'E. faecalis. Dans l'endocardite, on l'associe à la ceftriaxone.
pen1>listeria|Référence : l'amoxicilline est active, alors que toutes les céphalosporines sont inactives.
pen1>trepo|Référence depuis toujours : aucune résistance du tréponème à la pénicilline.
pen1>anaer|Active sur les Clostridium et les anaérobes de la bouche, sauf souches à bêta-lactamase.
pen1>meningo|Active si la souche est sensible, mais C3G en probabiliste à cause des sensibilités diminuées.
bl>strepA|Ce streptocoque est sensible aux bêta-lactamines. L'amoxicilline suffit : inutile d'élargir.
bl>pneumo|Active sur le pneumocoque. Hors méningite, l'amoxicilline suffit le plus souvent.
bl>strepO|Active sur les streptocoques oraux. Références : amoxicilline et ceftriaxone.
inhib>efaecalis|La pénicilline de l'association couvre E. faecalis ; l'inhibiteur n'apporte rien, car il ne fait presque jamais de bêta-lactamase.
imi>efaecalis|L'imipénème est le carbapénème actif sur E. faecalis. Amoxicilline si elle est possible.
imirel>efaecalis|L'imipénème est le carbapénème actif sur E. faecalis. Amoxicilline si elle est possible.
c5>efaecalis|Active sur E. faecalis, exception parmi les céphalosporines. Amoxicilline si elle est possible.
bl>listeria|Actif sur Listeria, mais l'amoxicilline reste la référence.
gly>enc|Actif sauf si la souche est un ERV. Traitement habituel d'E. faecium, et d'E. faecalis si allergie.
gly>strep|Tous les streptocoques sont sensibles aux glycopeptides. À garder pour l'allergie ou une souche résistante.
gly>lis|Actif au laboratoire, mais résultats cliniques moins bons que l'amoxicilline.
lin>enc|Actif même sur l'ERV : c'est son grand intérêt.
dapto>strep|Active, mais jamais dans une pneumonie : le surfactant la détruit.
lin>strep|Actif, avec un effet antitoxine. À garder pour l'allergie ou la résistance.
lin>lis|Actif et passe bien dans les méninges : recours si l'amoxicilline et le cotrimoxazole sont impossibles.
cyc>strep|La tigécycline est active sur les streptocoques, mais elle est réservée aux impasses.
cyc>enc|La tigécycline est active sur les entérocoques, ERV compris. Dernier recours.
tige>listeria|Active au laboratoire, sans usage validé : la référence reste l'amoxicilline.
fq>pneumo|Lévofloxacine et moxifloxacine sont les fluoroquinolones actives sur le pneumocoque. La ciprofloxacine ne l'est pas.
cli>strep|Active et freine la production de toxines : on l'ajoute à la pénicilline dans les formes toxiniques.
inhib>entero|L'inhibiteur récupère les souches qui font une pénicillinase simple.
c3>entero|C'est le cœur de cible des C3G : entérobactéries sensibles, sans BLSE ni AmpC.
bl>entero|Active sur une entérobactérie sauvage. Choisir la plus étroite que permet l'antibiogramme.
c2>blse|Les céphamycines ne sont pas détruites par les BLSE. Utile dans les urines pour E. coli.
temo>blse|Stable face aux BLSE et étroite : épargne un carbapénème dans l'infection urinaire.
temo>ampc|Stable face à AmpC : épargne un carbapénème dans l'infection urinaire.
carb>blse|Non détruit par la BLSE : traitement de référence si l'infection est grave.
c5>blse|Non fiable en pratique.
cefep>ampc|Peu détruit par AmpC et peu inducteur : premier choix si la souche est sensible et sans BLSE.
carb>ampc|Stable face à AmpC. À garder pour une forme grave ou une BLSE associée.
cazavi>epc|L'avibactam bloque KPC et OXA-48. Il ne bloque pas NDM.
merovab>epc|Le vaborbactam bloque KPC, mais pas OXA-48 : exiger le type de carbapénémase.
cn>blse|Active grâce à son inhibiteur ou à sa structure, mais à garder pour les souches sans autre option.
cn>ampc|Active, mais à garder pour les souches sans autre option.
cefido>epc|Entre par les pompes à fer de la bactérie et résiste à la plupart des carbapénémases.
cefido>mbl|Entre par les pompes à fer de la bactérie et reste stable face à beaucoup de métallo-enzymes. À tester : des résistances existent.
c3p>pyo|Ceftazidime et céfépime sont les deux céphalosporines classiques actives sur Pseudomonas.
piptazo>pyo|La pipéracilline est la pénicilline anti-Pseudomonas. Le tazobactam n'y ajoute presque rien.
carb>pyo|Imipénème et méropénème couvrent Pseudomonas, l'ertapénème non.
cn>pyo|Active sur beaucoup de Pseudomonas résistants aux molécules classiques.
ag>pyo|Actif, bactéricide rapide. En association courte dans le choc, jamais seul dans un poumon.
ag>eb|Bactéricide rapide. En association courte dans le choc, avec l'amikacine si une BLSE est possible.
ag>acineto|Actif si la souche est sensible, en association.
col>eb|Active, mais toxique pour le rein : seulement sans autre option. Proteus, Serratia et Morganella sont résistants.
col>nf|Active, mais toxique pour le rein et mauvaise dans le poumon : seulement sans autre option.
cefido>nf|Entre par les pompes à fer : active sur Pseudomonas, Acinetobacter et Stenotrophomonas très résistants.
sxt>steno|Référence historique de Stenotrophomonas, un des rares germes nosocomiaux où il passe en premier.
cyc>blse|La tigécycline échappe aux bêta-lactamases, puisqu'elle agit sur le ribosome. Mauvaise dans le sang et les urines.
cyc>eb|La tigécycline échappe aux bêta-lactamases. Proteus est naturellement résistant. Mauvaise dans le sang et les urines.
fos>eb|Cible différente des bêta-lactamines, donc active malgré la BLSE. En association par voie IV.
fosfot>eb|Reste active sur la plupart des E. coli, même BLSE : cystite seulement.
nitro>eb|Reste active sur la plupart des E. coli, même BLSE. Proteus est naturellement résistant. Cystite seulement.
nitro>efaecalis|Active sur E. faecalis dans les urines : cystite seulement.
pivme>eb|Se fixe à la PLP2 des entérobactéries. Cystite seulement.
inhib>haemo|L'inhibiteur bloque la bêta-lactamase d'Haemophilus et de Moraxella : c'est tout l'intérêt du clavulanate en ORL.
bl>haemo|Stable face à la bêta-lactamase d'Haemophilus.
c3>meningo|Référence : très active, et passe bien dans les méninges à forte dose.
c3>gono|La ceftriaxone est le traitement de référence. Le céfixime est moins fiable, surtout dans la gorge.
bl>nei|Active sur les Neisseria, mais la ceftriaxone reste la référence.
c3>salmo|La ceftriaxone est une référence de la typhoïde, surtout si elle est grave.
bl>sal|Actif sur Salmonella. Ceftriaxone ou azithromycine suffisent le plus souvent.
sxt>listeria|Alternative de référence si allergie grave aux pénicillines : actif et passe bien dans les méninges.
azithro>salmo|Très concentrée dans les cellules où vit Salmonella : une référence de la typhoïde non compliquée.
azithro>haemo|Active sur Haemophilus, mais moins sûre qu'amoxicilline-acide clavulanique.
azithro>legio|Se concentre dans les macrophages où vit Legionella : une référence.
azithro>atyp|Agit sur le ribosome, donc indépendante de la paroi, et se concentre dans les cellules : une référence.
fq>haemo|Très active sur Haemophilus. À garder pour l'allergie ou l'échec.
fq>meningo|Active : la ciprofloxacine en dose unique sert à la prophylaxie des contacts. Le traitement reste la C3G.
fq>legio|Entre bien dans les macrophages : la lévofloxacine est la référence des formes graves.
fq>atyp|Active sans avoir besoin de paroi : surtout la lévofloxacine ou la moxifloxacine.
fq>ricke|Entre dans les cellules et agit, mais la doxycycline reste la référence.
fq>entero|Active sur les entérobactéries sensibles, excellente dans le rein et la prostate. Vérifier l'antibiogramme.
cyc>bruc|La doxycycline entre dans les macrophages : base du traitement, toujours associée.
cyc>legio|Entre dans les macrophages. Alternative à la lévofloxacine ou à l'azithromycine.
cyc>atyp|Agit sur le ribosome et entre dans les cellules : une référence sur Chlamydia et Mycoplasma.
cyc>ricke|Référence absolue des rickettsioses et de la fièvre Q : à donner sans attendre la sérologie.
cyc>haemo|La tigécycline est active, mais n'a pas de place ici en pratique.
ag>bruc|Associé à la doxycycline : l'association donne le moins de rechutes.
rif>bruc|Entre dans les cellules. Toujours associée à la doxycycline.
rif>bk|Pilier du traitement : elle stérilise les lésions et permet un traitement de 6 mois.
tb>bk|Antituberculeux de référence, toujours associé : jamais une seule molécule active.
bedaq>bk|Bloque l'ATP synthase du bacille. Réservée à la tuberculose résistante.
ag>bk|La streptomycine et l'amikacine sont actives, mais réservées aux formes résistantes.
sxt>nocar|Référence de la nocardiose, associé si forme grave ou cérébrale.
imi>nocar|L'imipénème est le carbapénème de la nocardiose grave, en association.
imirel>nocar|L'imipénème est actif sur beaucoup de Nocardia. Sans le relébactam, il suffit.
lin>nocar|Actif sur presque toutes les espèces de Nocardia. Toxicité sanguine si long.
ag>nocar|L'amikacine est l'aminoside de la nocardiose, en association.
metro>bacte|Référence des anaérobes digestifs : très peu de résistance.
inhib>bacte|L'inhibiteur bloque la bêta-lactamase de Bacteroides : pas besoin d'ajouter le métronidazole.
carb>bacte|Actif sur presque tous les anaérobes : ne pas ajouter le métronidazole, c'est redondant.
inhib>anaer|Couvre bien les anaérobes de la bouche : référence de l'infection dentaire et de l'inhalation.
carb>anaer|Actif, mais bien plus large que nécessaire.
cli>anaer|Active sur beaucoup d'anaérobes de la bouche, avec un effet antitoxine utile dans la gangrène gazeuse.
cyc>bacte|La tigécycline est active sur les anaérobes. Dernier recours dans l'abdomen.
cyc>anaer|La tigécycline est active sur les anaérobes. Dernier recours.
vanco>cdiff|Par la bouche seulement : non absorbée, elle reste dans le côlon. La forme IV ne sert à rien ici.
fid>cd|Très étroite, elle épargne le microbiote : moins de récidives que la vancomycine.
phe|Spectre large, mais toxicité pour la moelle : seulement si rien d'autre n'est possible.
`));
// À retenir pour chaque germe
const SRE=Object.fromEntries(lines(`
sams|SAMS = bêta-lactamine antistaphylococcique. Passer de la vancomycine à la cloxacilline ou à la céfazoline dès que la sensibilité est connue.
sarm|Un SARM annule toutes les bêta-lactamines, sauf ceftaroline et ceftobiprole. Poumon : jamais de daptomycine.
scn|Une seule hémoculture : souvent un contaminant. Plusieurs hémocultures avec du matériel : une vraie infection.
strepA|Streptocoque A : aucune résistance à la pénicilline. La résistance touche les macrolides et les cyclines.
pneumo|Résistance par PLP modifiées, donc par paliers : on la dépasse en augmentant la dose. Un inhibiteur de bêta-lactamase n'y sert à rien.
strepO|La CMI à la pénicilline décide de la durée et d'une éventuelle association dans l'endocardite.
efaecalis|Trou de toutes les C3G. E. faecalis = amoxicilline.
efaecium|E. faecium = vancomycine. Si ERV : linézolide ou daptomycine à forte dose.
listeria|Trou de toutes les céphalosporines. Femme enceinte, sujet âgé, immunodéprimé : ajouter l'amoxicilline.
entero|Résistances naturelles à connaître : Klebsiella à l'amoxicilline ; Proteus à la colistine et à la nitrofurantoïne.
blse|BLSE : pénicillines, C3G et aztréonam perdus. Souvent aussi fluoroquinolones et cotrimoxazole.
ampc|Enterobacter cloacae, K. aerogenes, C. freundii : sensible à la C3G au départ, résistant sous traitement.
epc|Toujours demander le type : KPC et OXA-48 ne se traitent pas comme NDM.
mbl|NDM : penser ceftazidime-avibactam AVEC aztréonam.
pyo|Liste anti-Pseudomonas à savoir par cœur : pipéracilline-tazobactam, ceftazidime, céfépime, imipénème, méropénème, aztréonam, aminosides, ciprofloxacine, colistine.
acineto|Le sulbactam a une activité propre sur Acinetobacter, sans la bêta-lactamine associée.
steno|Germe qui apparaît sous carbapénème. Réflexe : cotrimoxazole.
haemo|Sa résistance à l'amoxicilline vient d'une bêta-lactamase : le clavulanate la corrige.
meningo|C3G dans l'heure. Un purpura fébrile se traite avant tout examen.
gono|Ceftriaxone, et chercher Chlamydia avec les autres IST.
salmo|Germe intracellulaire : ne pas croire un antibiogramme sensible aux C1G, C2G ou aminosides.
bruc|Intracellulaire et rechuteuse : toujours deux médicaments, pendant 6 semaines au moins.
legio|Macrolide ou fluoroquinolone. Aucune bêta-lactamine.
atyp|Pas de paroi ou vie intracellulaire : macrolide, cycline ou fluoroquinolone.
ricke|Escarre, fièvre et éruption en été : doxycycline tout de suite.
trepo|Pénicilline toujours, y compris chez la femme enceinte allergique, après désensibilisation.
bacte|Sous le diaphragme : métronidazole, ou bêta-lactamine avec inhibiteur.
anaer|Au-dessus du diaphragme : amoxicilline-acide clavulanique. Le métronidazole seul rate les cocci et Actinomyces.
cdiff|Arrêter si possible l'antibiotique en cause, puis fidaxomicine ou vancomycine par la bouche.
bk|Jamais une seule molécule active, et jamais ajouter un seul médicament à un traitement en échec.
nocar|Penser à Nocardia devant des nodules du poumon avec abcès du cerveau chez un immunodéprimé.
`));
const sKey=(T,a,g)=>{const f=SFA[a],r=SGR[g],b=SBL.includes(f)||a=='pivme';for(const k of[a+'>'+g,f+'>'+g,a+'>'+r,f+'>'+r,...(b?['bl>'+g,'bl>'+r]:[]),a,f])if(T[k])return T[k];return SMO[f]||''};
const sWhy=(a,g,v)=>sKey(v?SOK:SNO,a,g);
