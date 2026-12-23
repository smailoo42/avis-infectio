// NOMS COMMERCIAUX EN ALGÉRIE : nomenclature nationale du ministère de l'Industrie pharmaceutique, juin 2026 (formes orales et injectables)
const MQ=`
Pénicilline G|penig|Gectapen = injectable 1 MUI ~ Peni G Biocare = injectable 1 MUI
Benzathine benzylpénicilline|penig|Extencine = injectable 0,6 MUI ~ MMF = injectable 1,2 MUI ~ Retarciline = injectable 0,6 MUI, 1,2 MUI
Pénicilline V|penig|Orapen = comprimé ou gélule 1 MUI, 1,5 MUI ; buvable 250000 UI/5mL
Amoxicilline|amox|Amodex = comprimé ou gélule 1 g ; buvable 250 mg/5mL ~ Amoxicilline EG = comprimé ou gélule 1 g ; buvable 125 mg/5mL, 250 mg/5mL, 500 mg/5mL ~ Amoximex = buvable 250 mg/5mL ~ Amoxypen = injectable 500 mg, 1 g ; comprimé ou gélule 500 mg, 1 g ; buvable 250 mg/5mL ~ Biopamox = injectable 1 g ; comprimé ou gélule 500 mg ; buvable 250 mg/5mL, 500 mg/5mL, 1 g ~ Clamoxyl = comprimé ou gélule 1 g ; buvable 250 mg/5mL, 500 mg/5mL ~ Himoxyl = buvable 250 mg/5mL, 1 g ~ Lamoxyl = comprimé ou gélule 1 g ; buvable 500 mg/5mL ~ Penamox = buvable 500 mg/5mL ~ Penamox D = comprimé ou gélule 1 g, 500 mg
Ampicilline|amox|Ampiline = injectable 1 g ; comprimé ou gélule 500 mg ~ Ampinax = injectable 1 g ; comprimé ou gélule 500 mg
Amoxicilline-acide clavulanique|amoxclav|Amoclan 8:1 = buvable 100 mg/12,5 mg/mL, 500 mg/62,5 mg, 1 g/125 mg ~ Amoclan BID = comprimé ou gélule 875 mg/125 mg ; buvable 400 mg/57 mg/5mL ~ Amoclon ES = buvable 600 mg/42,9 mg/5mL ~ Augmentin = buvable 1 g/125 mg ~ Augmentin Enfant = buvable 500 mg/62,5 mg ~ Augmentin Nourrisson = buvable 100 mg/12,5 mg/mL ~ Bioclav = injectable 1 g/200 mg ; comprimé ou gélule 500 mg/62,5 mg ; buvable 100 mg/12,5 mg/mL ~ Bioclav 8:1 = buvable 500 mg/62,5 mg, 1 g/125 mg ~ Clamoclav = buvable 1 g/125 mg ~ Clamoclav Enfant ET Nourrisson = buvable 100 mg/12,5 mg/mL ~ Clamoxypen = injectable 1 g/200 mg ~ Clamoxypen Enfants = buvable 100 mg/12,5 mg/mL ~ Clamoxypen Nourissons = buvable 100 mg/12,5 mg/mL ~ Clavoda R 625 = comprimé ou gélule 500 mg/125 mg ~ Clavodar 1G = comprimé ou gélule 875 mg*/125 mg* ~ Clavodar Forte 400/57 = buvable 400 mg/57 mg/5mL ~ Clavodex = comprimé ou gélule 500 mg/125 mg, 500 mg/62,5 mg ; buvable 250 mg/62,5 mg/5mL, 100 mg/12,5 mg/mL, 500 mg/62,5 mg, 1 g/125 mg ~ Clavodex DUO = comprimé ou gélule 875 mg/125 mg ; buvable 400 mg/57 mg/5mL ~ Ecoclav = buvable 500 mg/62,5 mg, 1 g/125 mg ~ Klavox = comprimé ou gélule 500 mg/125 mg ~ Tabuklav = injectable 500 mg/100 mg
Oxacilline|cloxa|Oxacare = injectable 1 g ~ Oxadex = comprimé ou gélule 500 mg
Céfazoline|cefaz|Cefalizol HUP = injectable 1 g ~ Cefazal = injectable 1 g ~ Cefazol = injectable 200 mg/mL ~ Mirazolin = injectable 1 g ~ Nodilof = injectable 1 g ~ Zepilen = injectable 1 g
Céfalexine|cefaz|Ancefal = comprimé ou gélule 500 mg, 1 g ; buvable 125 mg/5mL ~ Cephadar = comprimé ou gélule 125 mg/5mL ~ Cephadar 250 = buvable 250 mg/5mL ~ Cephadar 500 = comprimé ou gélule 500 mg ~ Cephalex = comprimé ou gélule 500 mg ; buvable 250 mg/5mL ~ Genicet = buvable 250 mg/5mL ~ Kefalex = comprimé ou gélule 500 mg, 1 g ~ Keforal = comprimé ou gélule 500 mg ; buvable 250 mg/5mL ~ Lexin = comprimé ou gélule 500 mg, 1 g ; buvable 250 mg/5mL, 500 mg, 1000 mg ~ Lexinal = comprimé ou gélule 500 mg, 1 g ; buvable 125 mg/5mL, 250 mg/5mL ~ Midaflex = comprimé ou gélule 500 mg ~ Ramoxin = comprimé ou gélule 500 mg ; buvable 125 mg/5mL ~ Unilexin = comprimé ou gélule 500 mg
Céfadroxil|cefaz|Cedrox = comprimé ou gélule 1 g ~ Cedroxal = comprimé ou gélule 1 g ~ Droxifal = comprimé ou gélule 1 g
Céfuroxime|cefox|Cefrozine = comprimé ou gélule 250 mg, 500 mg ~ Cefucare = comprimé ou gélule 250 mg ~ Daroxime = comprimé ou gélule 250 mg ~ U-cef = comprimé ou gélule 250 mg, 500 mg ~ Zinetal = comprimé ou gélule 250 mg, 500 mg ~ Zinnat = comprimé ou gélule 250 mg ; buvable 125 mg/5mL ~ Zinoximor = comprimé ou gélule 250 mg ~ Zinoximor 500 = comprimé ou gélule 500 mg ~ Zynax = comprimé ou gélule 250 mg, 500 mg ; buvable 125 mg/5mL
Céfaclor|cefox|Cloracef Forte = comprimé ou gélule 500 mg ~ Cloracef Forte 250 = buvable 250 mg/5mL ~ Cloracef MR = comprimé ou gélule 500 mg, 750 mg ~ Clorafal = comprimé ou gélule 500 mg ; buvable 250 mg/5mL ~ Dicef = comprimé ou gélule 500 mg ; buvable 250 mg/5mL, 500 mg ~ Orocef = buvable 250 mg/5mL ~ Tabiclor = comprimé ou gélule 500 mg ; buvable 125 mg/5mL, 250 mg/5mL
Ceftriaxone|c3g|Cetrial = injectable 1 g ~ Cetriaxone HUP = injectable 1 g ~ Zafotriaxone = injectable 1 g
Céfotaxime|c3g|Ayataxim = injectable 1 g ~ Cefodex = injectable 1 g ~ Cefotal = injectable 1 g ~ Cefotax HUP = injectable 1 g
Céfixime|cefix|Betixim = comprimé ou gélule 400 mg ~ Cefiken = comprimé ou gélule 200 mg ~ Cefimax = comprimé ou gélule 200 mg ; buvable 40 mg/5mL, 100 mg/5mL ~ Megacef = buvable 200 mg, 400 mg ~ Orokal = comprimé ou gélule 200 mg, 400 mg ; buvable 40 mg/5mL, 100 mg/5mL ~ Oroken = comprimé ou gélule 200 mg ~ Oroken ENF = buvable 100 mg/5mL ~ Winex = comprimé ou gélule 200 mg, 400 mg
Cefpodoxime|cefix|Reloxal = buvable 40 mg/5mL
Cefdinir|cefix|Azord = comprimé ou gélule 300 mg ~ Omnicef = comprimé ou gélule 300 mg ; buvable 125 mg/5mL ~ Omnifal = comprimé ou gélule 300 mg ; buvable 125 mg/5mL
Ceftazidime|cefta|Cefazidime HUP = injectable 1 g ~ Ceftazim = injectable 500 mg, 1 g ~ Zakizidim = injectable 1 g
Céfopérazone||Cefoperaz HUP = injectable 1 g, 2 g ~ Peraz 1000 = injectable 1000 mg ~ Peraz 2000 = injectable 2000 mg
Ceftaroline|ceftaro|Zinforo = injectable 600 mg
Ceftazidime-avibactam|cazavi|Zavicefta = injectable 2 g/0,5 g
Ceftolozane-tazobactam|ceftolo|Zerbaxa = injectable 1000 mg/500 mg
Imipénème-cilastatine|imi|Cilanem = injectable 500 mg/500 mg ~ Imecistal = injectable 500 mg/500 mg ~ Samipenem = injectable 500 mg/500 mg
Méropénème|mero|Archifar = injectable 1 g ~ Mepra = injectable 1 g, 500 mg ~ Meronem = injectable 1 g
Vancomycine|vanco|Hikma Vanco = injectable 500 mg ~ Vancolon = injectable 500 mg ~ Vancomycine Viatris = injectable 500 mg ~ Vinkamine = injectable 500 mg
Teicoplanine|teico|Targocid = injectable 200 mg, 400 mg ~ Targoplanin = injectable 200 mg
Daptomycine|dapto|Daptocin = injectable 350 mg, 500 mg
Linézolide|linez|Zersa = comprimé ou gélule 600 mg
Gentamicine|genta|Epigent = injectable 40 mg/mL ~ Genta 10 = injectable 10 mg/mL ~ Genta 160 = injectable 160 mg/2mL ~ Genta 40 = injectable 20 mg/mL ~ Genta 80 = injectable 40 mg/mL ~ Gentacine = injectable 40 mg/mL ~ Gentamycine GEO = injectable 40 mg/mL ~ Gentaxyn = injectable 20 mg/mL, 40 mg/mL ~ Gentheraxine = injectable 20 mg/mL, 40 mg/mL ~ S-genta = injectable 10 mg/mL, 20 mg/mL
Tobramycine|genta|Eremcine = injectable 10 mg/mL, 50 mg/mL ~ Nebcine = injectable 25 mg/2,5mL, 75 mg/1,5mL
Amikacine|amik|Amicine = injectable 500 mg/2mL ~ Likacin = injectable 125 mg/mL
Ciprofloxacine|cipro|Cifloxacine = injectable 2 mg/mL ; comprimé ou gélule 500 mg ~ Cipro 500 = comprimé ou gélule 500 mg ~ Ciprodar = comprimé ou gélule 500 mg ~ Ciprofloxacine Beker = comprimé ou gélule 500 mg, 750 mg ~ Ciprofloxacine Razes = injectable 2 mg/mL ~ Ciprofloxal = injectable 2 mg/mL ; comprimé ou gélule 250 mg, 500 mg ~ Ciprotek = comprimé ou gélule 250 mg, 500 mg ~ Flocine250 = comprimé ou gélule 250 mg ~ Flocine500 = comprimé ou gélule 500 mg ~ Indpro = injectable 2 mg/mL ~ Loxanad = comprimé ou gélule 250 mg, 500 mg ~ Meflox = comprimé ou gélule 500 mg ~ Ozaflox = comprimé ou gélule 500 mg ~ Quinox = comprimé ou gélule 500 mg ~ Quinox LP = comprimé ou gélule 1 g
Norfloxacine||Norfloxal = comprimé ou gélule 400 mg ~ Noroflox = comprimé ou gélule 400 mg
Lévofloxacine|levo|Levoflox = comprimé ou gélule 500 mg ~ Levofloxacine Razes = injectable 5 mg/mL ~ Levoquin = injectable 5 mg/mL ; comprimé ou gélule 500 mg ~ Loxamox = comprimé ou gélule 500 mg, 750 mg ~ Matador 250 = comprimé ou gélule 250 mg ~ Matador 500 = comprimé ou gélule 500 mg ~ Matador 750 = comprimé ou gélule 750 mg
Gémifloxacine|moxi|Factive = comprimé ou gélule 320 mg ~ Gemixine = comprimé ou gélule 320 mg
Cotrimoxazole|sxt|Bactisol = buvable 200 mg/40 mg/5mL ~ C-zole = injectable 80 mg/400 mg ~ Cotrim = buvable 200 mg/40 mg/5mL ~ Cotrimazole = buvable 200 mg/40 mg/5mL ~ Cotrimoxal = comprimé ou gélule 400 mg/80 mg ~ Cotrimoxal Forte = comprimé ou gélule 800 mg/160 mg ~ Diprim = buvable 200 mg/40 mg/5mL ~ Primazol = comprimé ou gélule 400 mg/80 mg
Doxycycline|doxy|Dotur = comprimé ou gélule 100 mg ~ Doxynup = comprimé ou gélule 100 mg ~ Xyline = comprimé ou gélule 100 mg
Minocycline|doxy|Tetracne = comprimé ou gélule 65 mg, 80 mg, 105 mg
Tigécycline|tige|Tygacil = injectable 50 mg
Azithromycine|azithro|Azimac = comprimé ou gélule 500 mg ~ Azimycine = comprimé ou gélule 250 mg ~ Azithral = comprimé ou gélule 500 mg ~ Azithrom HUP = comprimé ou gélule 500 mg ~ Azithromycine Beker = comprimé ou gélule 500 mg ~ Azithromycine NS = comprimé ou gélule 500 mg ~ Binozyt = comprimé ou gélule 250 mg, 500 mg ~ Mycinad = comprimé ou gélule 250 mg, 500 mg ~ Zetron = comprimé ou gélule 250 mg, 500 mg ~ Zithromax = comprimé ou gélule 500 mg ~ Zithromycine BGL = comprimé ou gélule 500 mg ~ Zitromicine = comprimé ou gélule 250 mg, 500 mg ~ Zomax = buvable 200 mg/5mL ~ Zotrix = comprimé ou gélule 250 mg, 500 mg ; buvable 200 mg/5mL
Clarithromycine|azithro|Ariclare = comprimé ou gélule 500 mg ~ Claridar 125 = buvable 125 mg/5mL ~ Claridar 250 = comprimé ou gélule 250 mg ; buvable 250 mg/5mL ~ Claridar 500 = comprimé ou gélule 500 mg ~ Clarital = comprimé ou gélule 500 mg ~ Clarithro = comprimé ou gélule 500 mg ; buvable 50 mg/mL, 25 mg/mL ~ Clarithromycine NS = comprimé ou gélule 500 mg ~ Huclar = buvable 250 mg/5mL, 125 mg/5mL ~ Medoclar = comprimé ou gélule 500 mg, 250 mg ~ Oradro = comprimé ou gélule 500 mg, 250 mg ~ Ritocine = comprimé ou gélule 500 mg, 250 mg ~ Zeclar = comprimé ou gélule 500 mg, 250 mg ~ Zeclar 25 = buvable 125 mg/5mL
Érythromycine|azithro|Erybesan = buvable 200 mg/5mL ~ Erythrodar = buvable 200 mg/5mL
Roxithromycine|azithro|Roxamed = comprimé ou gélule 150 mg ~ Roxibact Alembic Mami = comprimé ou gélule 150 mg ~ Roxithromycine HUP = comprimé ou gélule 150 mg
Spiramycine|azithro|Pramycine = comprimé ou gélule 1,5 MUI, 3 MUI ~ Rova NS = comprimé ou gélule 1,5 MUI, 3 MUI ~ Rovadal = comprimé ou gélule 3 MUI ; buvable 0,375 MUI/5mL ~ Rovamyne = comprimé ou gélule 1,5 MUI, 3 MUI ~ Spira = comprimé ou gélule 1,5 MUI, 3 MUI ~ Spiracare = comprimé ou gélule 1,5 MUI, 3 MUI ~ Spiralex = comprimé ou gélule 1,5 MUI, 3 MUI ~ Spiramex = comprimé ou gélule 1,5 MUI, 3 MUI ~ Spiramycine Afro = buvable 0,375 MUI/5mL ~ Spiramycine ISO = buvable 0,375 MUI/5mL ~ Spiramynal = comprimé ou gélule 1,5 MUI, 3 MUI
Spiramycine-métronidazole|metro|Bi-Odongyl = comprimé ou gélule 1,5M.U.I/250 mg ~ Bi-orogyl = comprimé ou gélule 1,5 MUI/250 mg ~ Bispidogyl = comprimé ou gélule 1,5 MUI/250 mg ~ Bispiradent = comprimé ou gélule 1,5 MUI/250 mg ~ Buccogyl = comprimé ou gélule 1,5 MUI/250 mg ~ Odongyl = comprimé ou gélule 750,000 UI/125 mg ~ Orogyl = comprimé ou gélule 750000 UI/125 mg ~ Rovagyl = comprimé ou gélule 0,75 MUI/125 mg, 1,5 MUI/250 mg ~ Spidogyl = comprimé ou gélule 750000 UI/125 mg ~ Spiradent = comprimé ou gélule 750,000 UI/125 mg
Clindamycine|clinda|Clinaram = comprimé ou gélule 150 mg
Pristinamycine||Pyostacine = comprimé ou gélule 500 mg
Métronidazole|metro|Biodazole = injectable 5 mg/mL ; comprimé ou gélule 500 mg ~ Flagyl = buvable 125 mg/5mL ~ Flagynex = comprimé ou gélule 500 mg ~ Flazol = comprimé ou gélule 500 mg ; buvable 125 mg/5mL ~ Imuzole = comprimé ou gélule 250 mg, 500 mg ~ Medazol = comprimé ou gélule 250 mg ~ Medogyl = comprimé ou gélule 500 mg ~ Medrogyl = injectable 5 mg/mL ~ Metagyl = buvable 125 mg/5mL ~ Metazole = comprimé ou gélule 500 mg ~ Metrogyl = comprimé ou gélule 250 mg, 500 mg ~ Metronidal = comprimé ou gélule 250 mg, 500 mg ~ Metronidazole Beker = comprimé ou gélule 250 mg, 500 mg ~ Metronidazole Bieffe Medital = injectable 5 mg/mL ~ Metronidazole HUP = comprimé ou gélule 500 mg ~ Metronidazole MM = comprimé ou gélule 500 mg ~ Metronidazole Razes 0,5% = injectable 5 mg/mL ~ Metronidqzazole MM = comprimé ou gélule 250 mg ~ Ronidaz 250 = comprimé ou gélule 250 mg ~ Ronidaz 500 = comprimé ou gélule 500 mg
Tinidazole|metro|Fagyx = comprimé ou gélule 500 mg ~ Fasigyne = comprimé ou gélule 500 mg
Ornidazole|metro|Ornivoda = comprimé ou gélule 500 mg
Secnidazole|metro|Secnidolex = comprimé ou gélule 2 g
Fosfomycine orale|fosfot|Monuril Adulte = buvable 3 g ~ Uricare = buvable 3 g ~ Uronyx = buvable 3 g
Acide fusidique|fusid|Fucare = comprimé ou gélule 250 mg ~ Fucidane GL = buvable 250 mg/5mL ~ Fucide = comprimé ou gélule 250 mg ~ Fucidine = comprimé ou gélule 250 mg ~ Fucimed = buvable 250 mg/5mL ~ Fudacine = comprimé ou gélule 250 mg ~ Fusidac = comprimé ou gélule 250 mg
Colistine|colis|Colistimethate Sodium 1000000 UI = injectable 1 MUI ~ Colistine Hikma = injectable 1 MUI
Bismuth, métronidazole, tétracycline||Dispylori = comprimé ou gélule 140 mg/125 mg/125 mg ~ Pylorix = comprimé ou gélule 140 mg/125 mg/125 mg
Fluconazole|fluco|Amikoz 150 = comprimé ou gélule 150 mg ~ Amikoz 50 = comprimé ou gélule 50 mg ~ Candiflu = comprimé ou gélule 50 mg ~ Diflu-ge = comprimé ou gélule 50 mg ~ Diflucare = comprimé ou gélule 50 mg, 150 mg ~ Flucand = injectable 200 mg/100mL ~ Flucazol = comprimé ou gélule 50 mg ~ Fluconale = comprimé ou gélule 50 mg, 150 mg ~ Fluconazole HUP = comprimé ou gélule 150 mg ~ Fluconazole Ival = comprimé ou gélule 50 mg, 150 mg ~ Fluconazole Physiopharm = comprimé ou gélule 50 mg, 150 mg ~ Flugic = comprimé ou gélule 50 mg ~ Flukas = comprimé ou gélule 50 mg, 150 mg ~ Flumikoz = injectable 200 mg/100mL ~ Lomazel = comprimé ou gélule 50 mg, 150 mg ~ Mycozan = comprimé ou gélule 50 mg, 150 mg ~ Mykodan 50 = comprimé ou gélule 50 mg ~ Supremase = comprimé ou gélule 50 mg ~ Supremase 150MG = comprimé ou gélule 150 mg ~ Veflat = comprimé ou gélule 50 mg, 150 mg
Voriconazole|vorico|Trozasin = injectable 200 mg ~ Vecanzol = comprimé ou gélule 200 mg, 50 mg ~ Vfend = injectable 200 mg ~ Vfend POS = buvable 40 mg/mL ~ Voriconazole - Saidal = injectable 200 mg ~ Voriconazole Beker = comprimé ou gélule 200 mg, 50 mg
Isavuconazole|vorico|Cresemba = injectable 200 mg ; comprimé ou gélule 100 mg
Itraconazole|vorico|Itraconyx = comprimé ou gélule 100 mg ~ Itraspor = comprimé ou gélule 100 mg ~ Itrazon = comprimé ou gélule 100 mg
Posaconazole|vorico|Noxafil = buvable 40 mg/mL
Caspofungine|echino|Afundas-l = injectable 50 mg, 70 mg ~ Bdcaspo 50 = injectable 50 mg ~ Bdcaspo 70 = injectable 70 mg ~ Cancidas = injectable 50 mg, 70 mg ~ Cangin = injectable 50 mg, 70 mg
Anidulafungine|echino|Ecalta = injectable 100 mg
Amphotéricine B|ampho|Amphonex = injectable 50 mg ~ Amphotret = injectable 50 mg ~ Fungizone = injectable 50 mg ; buvable 10% ~ Mytricine = buvable 10%
Terbinafine|terbi|Evomisil = comprimé ou gélule 250 mg ~ Lamidaz = comprimé ou gélule 250 mg ~ Laminox = comprimé ou gélule 250 mg ~ Onycal = comprimé ou gélule 250 mg ~ Tenasil = comprimé ou gélule 250 mg ~ Terbifine = comprimé ou gélule 250 mg ~ Terbil = comprimé ou gélule 250 mg ~ Terbinafine Beker = comprimé ou gélule 250 mg ~ Terbinan = comprimé ou gélule 250 mg ~ Terfinex = comprimé ou gélule 250 mg
Griséofulvine|terbi|Fongenal = comprimé ou gélule 250 mg
Aciclovir|aciclo|Aciclovir GL = comprimé ou gélule 200 mg ~ Aciclovir Mylan = injectable 250 mg ~ Aciclovir NS = buvable 200 mg/5mL, 800 mg/10mL ~ Clovir = comprimé ou gélule 200 mg ~ Clovirax = comprimé ou gélule 200 mg ~ Novaclovir = comprimé ou gélule 200 mg
Valaciclovir|aciclo|Ranclovir = comprimé ou gélule 500 mg
Valganciclovir|gancic|Rancyte = comprimé ou gélule 450 mg ~ Valganciclovir Tablets USP = comprimé ou gélule 450 mg
Oseltamivir|oselta|Virozel = comprimé ou gélule 75 mg
Dolutégravir|arv|Dolutegravir Tablets = comprimé ou gélule 50 mg
Dolutégravir-abacavir-lamivudine|arv|Triumeq = comprimé ou gélule 50 mg/600 mg/300 mg
Raltégravir|arv|Isentress = comprimé ou gélule 400 mg ~ Raltegravir Tablets = comprimé ou gélule 400 mg
Doravirine|arv|Pifeltro = comprimé 100 mg (la nomenclature écrit 10 mg)
Doravirine-lamivudine-ténofovir|arv|Delstrigo = comprimé ou gélule 100 mg/300 mg/245 mg
Emtricitabine-ténofovir|arv|Tenof EM = comprimé ou gélule 200 mg/300 mg
Éfavirenz-emtricitabine-ténofovir|arv|Eftem = comprimé ou gélule 600 mg/200 mg/300 mg
Éfavirenz|arv|Efavir-600 = comprimé ou gélule 600 mg ~ Effahope = comprimé ou gélule 600 mg ~ Hevaz 600 = comprimé ou gélule 600 mg
Lamivudine|arv|Heptavir-150 = comprimé ou gélule 150 mg ~ Lamivir = buvable 10 mg/mL ~ Lamivudine Mylan = comprimé ou gélule 150 mg ~ Lavir = comprimé ou gélule 300 mg, 150 mg
Lamivudine-zidovudine|arv|Duovir = comprimé ou gélule 150 mg/300 mg ~ Lamihopez = comprimé ou gélule 150 mg/300 mg ~ Zidolam = comprimé ou gélule 150 mg/300 mg ~ Zudomid = comprimé ou gélule 150 mg/300 mg
Zidovudine|arv|Zidohope 300 = comprimé ou gélule 300 mg ~ Zidone = comprimé ou gélule 300 mg ~ Zidone OS = buvable 10 mg/mL
Névirapine|arv|Nevivir = comprimé ou gélule 200 mg
Abacavir|arv|Abavir = comprimé ou gélule 300 mg ~ Abavir OS = buvable 20 mg/mL
Darunavir|arv|Danavir = comprimé ou gélule 600 mg ~ Prezista = comprimé ou gélule 600 mg
Ritonavir|arv|Ritna = comprimé ou gélule 100 mg
Lopinavir-ritonavir|arv|Orvical = comprimé ou gélule 200 mg/50 mg
Ténofovir disoproxil|tenof|Kemeruvir = comprimé ou gélule 300 mg ~ Tenof = comprimé ou gélule 300 mg
Ténofovir alafénamide|tenof|Tafebra = comprimé ou gélule 25 mg
Entécavir|tenof|Baraclude = comprimé ou gélule 0,5 mg, 1 mg ~ Bravir = comprimé ou gélule 0,5 mg ~ Ertivix = comprimé ou gélule 0,5 mg, 1 mg
Sofosbuvir|sofo|Napivir = comprimé ou gélule 400 mg ~ Sofos = comprimé ou gélule 400 mg ~ Sofosbuvir Merinal = comprimé ou gélule 400 mg
Sofosbuvir-velpatasvir|sofo|Sovelbek = comprimé ou gélule 400 mg/100 mg
Sofosbuvir-daclatasvir|sofo|Sofosdac = comprimé ou gélule 400 mg/60 mg
Sofosbuvir-lédipasvir|sofo|Hepavoni = comprimé ou gélule 400 mg/90 mg ~ Sofosled = comprimé ou gélule 400 mg/90 mg
Artésunate|artes|Falci Care = injectable 60 mg
Chloroquine||Chloroquine Phosphate Pharmalliance = comprimé ou gélule 500 mg
Hydroxychloroquine||Hcq-saidal = comprimé ou gélule 200 mg ~ Hydroxychloroquine Beker = comprimé ou gélule 200 mg ~ Plaquenil = comprimé ou gélule 200 mg ~ Xaria = comprimé ou gélule 200 mg
Albendazole|albend|Oxyzol = comprimé ou gélule 400 mg ~ Vertel HUP = comprimé ou gélule 400 mg ~ Verten = comprimé ou gélule 400 mg ; buvable 0,4 g/10mL
Flubendazole|albend|Flubene = comprimé ou gélule 100 mg ; buvable 100 mg/5mL ~ Fludazol = buvable 100 mg/5mL ~ Flumox = buvable 100 mg/5mL ~ Fluverbien = comprimé ou gélule 100 mg ~ Fluverdal = buvable 100 mg/5mL ~ Fluvermal = comprimé ou gélule 100 mg ; buvable 100 mg/5mL ~ Fluvermi = buvable 100 mg/5mL ~ Fluverzol = buvable 100 mg/5mL ~ Fuzol = comprimé ou gélule 100 mg ; buvable 100 mg/5mL ~ Oxydazole = buvable 100 mg/5mL ~ Phyverzol = buvable 100 mg/5mL ~ Zolover = buvable 100 mg/5mL
Mébendazole|albend|Vermazol = comprimé ou gélule 100 mg ~ Wormazol = comprimé ou gélule 100 mg ; buvable 100 mg/5mL
Antimoniate de méglumine|antim|Glucantime = injectable 1,5 g/5mL
Immunoglobuline anti-hépatite B||Fovepta 200UI-UI = injectable 500 UI/mL ~ Hepatect CP = injectable 50 UI/mL ~ Hepatitis B Immunoglobulin P Behring = injectable 200 UI/mL, 1000 UI/5mL
`.trim().split('\n').map(l=>{const[n,i,b]=l.split('|');return{n,i,b:b.split(' ~ ').map(x=>x.split(' = '))}});
// Absents de la nomenclature en vigueur, mais enregistrés auparavant
const MQOLD={rifam:'Rifadin, Rifabiotic ; associations Rifinah, Rifater, Rifaplus',inh:'Isoniazide',pza:'Pyrazinamide',emb:'Tibetam',strepto:'Streptomycine',moxi:'Avelox (moxifloxacine)',cefox:'Zoxin (céfoxitine)',chlor:'Thiophénicol, Tyfodine (thiamphénicol)',cloxa:'Orbénine (cloxacilline)'};
// Mises en garde liées aux formes
const MQW={ampho:'Ne pas confondre les formes. Fungizone est l\'amphotéricine B classique : sa dose est bien plus basse que celle de la forme liposomale. Lire la boîte avant de calculer.',c3g:'La ceftriaxone à solvant lidocaïne ne se passe jamais en IV.',colis:'Flacons de 1 MUI : compter les flacons avant de prescrire en MUI.',penig:'La benzathine (Extencine, Retarciline) est IM seulement, jamais IV.',arv:'Délivrés par les centres de référence VIH.',rifam:'Délivrée par le programme national de lutte contre la tuberculose.',inh:'Délivré par le programme national de lutte contre la tuberculose.',pza:'Délivré par le programme national de lutte contre la tuberculose.',emb:'Délivré par le programme national de lutte contre la tuberculose.',genta:'Les ampoules ont des concentrations différentes : vérifier les mg/mL.'};
{const by=Object.fromEntries(A.map(r=>[r[0],r]));MQ.forEach(m=>{const r=by[m.i];if(r)r[3]=(r[3]||'')+' '+m.n+' '+m.b.map(x=>x[0]).join(' ')})}
