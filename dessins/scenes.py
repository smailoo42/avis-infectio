from shapes import *
v='#8f4ae8';p='#f04f86'
K=dict
def S(f,*a,**k):return lambda s:f(s,*a,**k)
X={
# Gram +
'sams':S(cocci,'#a35cf0',n=20),'sarm':S(cocci,'#7d3fe0',n=20,c2='#c02a6a'),'scn':S(cocci,'#b79af5',n=20),'lugdu':S(cocci,'#c07af0',n=16),'sapro':S(cocci,'#8a7cf0',n=13),
'strepA':S(cocci,v,'chaine'),'strepB':S(cocci,'#b06cf5','chaine',cap=.3),'strepO':S(cocci,'#7668ee','chaine'),'milleri':S(cocci,'#c58cff','chaine',r=.6),
'pneumo':S(cocci,v,'lancette',cap=.55),'efaecalis':S(cocci,'#a05af0','paire'),'efaecium':S(cocci,'#6f46d8','paire',c2='#b03a90'),
'listeria':S(rods,'#9a58f0',L=1.7,R=.5,flag='peri'),'cutib':S(rods,'#a873f0',L=2.1,R=.36,n=8,club=1,bend=.2),'diph':S(rods,'#9556ee',L=2.4,R=.4,n=8,club=1,bead=3),
'bcereus':S(rods,'#8b4be8',L=1.7,R=.66,chain=4,spore='centre'),'anthra':S(rods,'#7440d6',L=1.9,R=.72,chain=4,spore='centre',cap=.3),
'perfri':S(rods,'#9a4ae0',L=2.0,R=.82,n=6),'anaer':S(rods,'#8c50e8',L=2.4,R=.5,n=8,bend=.2),'botul':S(rods,'#a45af0',L=2.3,R=.55,spore='sub',n=6),'cdiff':S(rods,'#8a4be6',L=2.7,R=.52,spore='sub',n=6),'tetani':S(rods,'#8f4ae8',L=2.7,R=.6,spore='bout',n=6),
'erysi':S(rods,'#a470f2',L=2.4,R=.24,n=8,bend=.35),'nocar':S(branch,'#a05cf0'),'actino':S(branch,'#8b52ea',gr=1),
# Gram -
'entero':S(rods,'#f2558c',flag='peri'),'blse':S(rods,'#f0457a',n=6,c2='#7d1fb0'),'ampc':S(rods,'#ff7aa6',flag='peri',L=2.1,c2='#c03a2a'),'epc':S(rods,'#e8336e',n=6,cap=.4,c2='#5a1550'),'mbl':S(rods,'#ff5f7f',n=6,c2='#d99a1a'),
'kleb':S(rods,'#f5689a',L=1.8,R=.68,n=6,cap=.6),'proteus':S(rods,'#f77fa8',L=2.6,R=.5,flag='peri'),'stec':S(rods,'#e8406c',flag='peri',c2='#8a1030'),'serrat':S(rods,'#f23a4a',L=1.7,R=.52,flag='peri'),
'pyo':S(rods,'#5fc9a0',L=2.7,R=.5,flag='pol',c2='#2f8f86'),'acineto':S(rods,'#f48aac',L=.55,R=.72,n=8),'steno':S(rods,'#f2a27f',L=2.2,R=.45,flag='touffe'),'burk':S(rods,'#e9789a',L=2.3,R=.42,flag='touffe'),
'haemo':S(rods,'#f56d9c',L=.7,R=.44,n=8),'morax':S(cocci,'#f79ab8','rein'),'meningo':S(cocci,p,'rein',cap=.45),'gono':S(cell,'#f04f86','rein',col='#d8c8ff',poly=1,vac=False),
'salmo':S(rods,'#f0607a',L=2.5,R=.55,flag='peri'),'bruc':S(rods,'#f78fb0',L=.4,R=.5,n=8),'shig':S(rods,'#ee4b74',L=2.3,R=.6,n=6),'yers':S(rods,'#f58a9c',L=1.6,R=.6,n=7),'yersp':S(rods,'#f28aa8',L=1.5,R=.68,n=7,bead=3),
'campy':S(rods,'#f2628e',L=3.2,R=.36,wav=.45,flag='bip'),'vibr':S(rods,'#ef5a8a',L=2.7,R=.5,bend=.75,flag='pol'),'aero':S(rods,'#f07a86',L=2.2,R=.6,bend=.3,flag='pol'),'hpyl':S(rods,'#e96aa0',L=3.2,R=.44,wav=.4,flag='touffe'),
'paste':S(rods,'#f59ab5',L=.8,R=.52,n=8,cap=.35),'pertu':S(rods,'#ef7ba4',L=.6,R=.42,n=8,cap=.25),'franci':S(rods,'#f3a0b0',L=.35,R=.38,n=8),'barto':S(rods,'#e87892',L=1.4,R=.36,n=8,bend=.25),'hacek':S(rods,'#f27fa6',L=1.1,R=.46,n=8),'ducr':S(rods,'#ee5f92',L=.9,R=.34,chain=5),
'capno':S(rods,'#f2849a',L=4.0,R=.3,n=7,bend=.35),'fuso':S(rods,'#e85c96',L=4.2,R=.34,n=7,club=0,bend=.2),'bacte':S(rods,'#ec5a86',L=1.7,R=.6,n=7,c2='#9a2f8a'),'gardn':S(rods,'#f3a1b8',L=.9,R=.42,n=8),
# autres bactéries
'legio':S(cell,'#ff6f9f','rod'),'chlam':S(cell,'#ffb14a','coc',col='#9fc4ff'),'psitt':S(cell,'#7fd66a','coc',col='#bcd6ff'),'coxi':S(cell,'#ff8a5a','rod',col='#a8e0d8'),'ricke':S(cell,'#ff5f6e','rod',vac=False,col='#ffc9a8',nuc='#7a4ac0'),
'atyp':S(pleo,'#5fb8ef'),'mpneu':S(pleo,'#4fd0c0'),'mgenb':S(pleo,'#ffa86a'),'tropher':S(cell,'#d96ae8','rod',col='#ffe0a0'),
'trepo':S(spiral,'#ffd05a'),'lepto':S(spiral,'#ffb347',amp=.26,turns=17,R=.13,hook=1),'borr':S(spiral,'#ff9a5a',amp=.62,turns=5,R=.19),
'bk':S(myco,'#ff3f6f'),'mac':S(myco,'#ff6a8a'),'lepre_g':S(cell,'#ff3f6f','rod',col='#a8d0ff',vac=True),'bkmdr':S(myco,'#d81f5f'),'marin':S(myco,'#ff8f5a'),'absc':S(myco,'#f0508f'),
# virus
'hsv':S(virus,'#4fc3e8','cut',cc='#ffb347'),'vzv':S(virus,'#ff8f7a','cut',cc='#ffe08a'),'cmv':S(virus,'#9b8cff','cut',cc='#7ff0c8'),'ebv':S(virus,'#6fdc8c','cut',cc='#ff9ac0'),'hhv8':S(virus,'#d070e8','cut',cc='#ffcf6a'),'hhv6':S(virus,'#ffb870','cut',cc='#7ab8ff'),
'flu':S(virus,'#4a90e2','env',sp='baton',n=110,c2='#ff8a7a'),'covid':S(virus,'#e4572e','env',sp='couronne',n=42),'mers':S(virus,'#c98a3a','env',sp='couronne',n=42,c2='#fff0c0'),'vih':S(virus,'#4aa3e0','cut',kind='vih'),
'vhb':S(virus,'#f0b83f','cut',cc='#e4683a',c2='#fff0b8'),'vhc':S(virus,'#ef7f5a','env',sp='court',n=130,c2='#ffc6a0'),'vhd':S(virus,'#d95f8f','env',sp='court',n=70,c2='#ffd27a'),'vhae':S(virus,'#58c8a0','cap',T=4,round_=1),'vhe':S(virus,'#d6a24a','cap',T=3,round_=1),
'rougeole':S(virus,'#e0506a','env',n=120),'rubeo':S(virus,'#f08aa0','env',n=120,sp='court',c2='#fff0f0'),'oreil':S(virus,'#d9b04a','env',n=110,c2='#ff9a7a'),'vrs':S(virus,'#5a9ae8','env',n=110,c2='#c8f0ff'),'piv':S(virus,'#7f7ae8','env',n=100,c2='#ffd0f0'),
'arbo':S(virus,'#e8a23c','env',sp='lisse',n=170,c2='#ffd58a'),'wnv':S(virus,'#5fb0d8','env',sp='lisse',n=170,c2='#bfe8ff'),'zika':S(virus,'#d870b0','env',sp='lisse',n=170,c2='#ffc0e0'),'amaril':S(virus,'#d8c03a','env',sp='lisse',n=170,c2='#fff08a'),'chik':S(virus,'#e8734a','env',n=80,c2='#ffe0a0',h=.35),
'cchf':S(virus,'#c83a4a','env',n=120,c2='#ffb0a0',h=.4),'rift':S(virus,'#5ac0a0','env',sp='court',n=110,c2='#e0ffd0'),'hanta':S(virus,'#a87a5a','env',n=80,c2='#ffd0a0',h=.4),'ebola':S(fila,'#58c8a8'),'htlv':S(virus,'#7fc85a','cut',cc='#ff8a5a'),
'entv':S(virus,'#6ab0f0','cap',T=4,round_=1),'polio':S(virus,'#b0a0f0','cap',T=4,round_=1),'rhino':S(virus,'#f0a060','cap',T=4,round_=1),'noro':S(virus,'#7ad070','cap',T=3,round_=1),'rota':S(rota,'#4a9ae0'),'adeno':S(virus,'#d86a5a','cap',T=6,fib_=1),
'parvo':S(virus,'#f07a7a','cap',T=3),'hpv':S(virus,'#c080e0','cap',T=5,round_=1),'jcv':S(virus,'#e0c060','cap',T=5,round_=1),'bkv':S(virus,'#60c8d0','cap',T=5,round_=1),
'rage':S(bullet,'#d8503a'),'mpoxv':S(brick,'#d8884a'),'mollus':S(brick,'#e8a0b8'),
# champignons
'candida':S(yeast,'#e8dca0'),'candidaR':S(yeast,'#d8c878',hyph=0),'auris':S(yeast,'#e8a8c0',hyph=0,n=6),'crypto':S(yeast,'#c8d860',hyph=0,cap=.75,n=5),'histo':S(cell,'#d8c050','lev',col='#c8e0b8'),'malas':S(yeast,'#e0b060',hyph=0,n=6),
'asper':S(mold,'#a7c14a',head='asper',cc='#3f9f6a'),'fusar':S(mold,'#d89ab8',con='banane',cc='#ffd0a0'),'scedo':S(mold,'#8a9a6a',con='spores',cc='#c8a060'),'dermat':S(mold,'#d8c060',con='macro',cc='#c88a4a'),'sporo':S(mold,'#b89a6a',con='spores',cc='#7a5a3a',R=.2),
'mucor':S(mold,'#b8c8a0',ang=1.5,sept=0,head='sac',R=.5,cc='#5a5040'),'cocci':S(spherule,'#d8b050'),'pjp':S(cups,'#b8cc50'),
# parasites
'plasmo':S(blood),'vivax':S(blood,'amib'),'babes':S(blood,'croix'),'trypa':S(flagb,'#5a8af0'),'cruzi':S(flagb,'#b070e8',L=4.6,R=.5),'loa':S(flagb,'#7a5ae0',n=2,L=7,R=.26,micro=1),'wuch':S(flagb,'#4ab0c8',n=2,L=7.4,R=.22,micro=1),'oncho':S(worm,'#e8d0a0',R=.17,style='noeud',ring=1,egg=0),
'leishm':S(amast,'#f0803a'),'lmajor':S(amast,'#e8b03a'),'toxo':S(cresc,'#f0924a'),'cryspo':S(oocyst,'#e86a7a',n=4,sz=.95),'isosp':S(oocyst,'#e8a04a',n=2,sz=1.1,num=5),
'amib':S(amoeba,'#e8924a'),'acanth':S(amoeba,'#c8a878',rbc=0,acan=1),'naegl':S(amoeba,'#7ab0c0',rbc=0,flag=1),'giard':S(giard,'#e8a23c'),'trich':S(pear,'#e08ab0'),'balanti':S(cilie,'#d0a060'),
'strongy':S(worm,'#f0c090',R=.2,style='noeud',egg=0,ring=0),'ascar':S(worm,'#f0a890',R=.44,head='levres',egg=2,eggc='#d89a4a'),'oxyu':S(worm,'#fff0dc',R=.3,style='c',tail=.03,egg=1),'ankyl':S(worm,'#e8b0a0',R=.4,style='c',head='crochet'),'trichu':S(worm,'#e8c0a8',R=.5,style='fouet',egg=3,eggc='#c87a30'),'anisak':S(worm,'#f6e6cc',R=.26,style='spire',egg=0),'toxoca':S(worm,'#e8d0b0',R=.36,egg=2,eggc='#b07a40'),'helmin':S(worm,'#f0b8a0',R=.3,style='noeud',egg=1,head='levres'),
'trichin':S(larvamuscle,'#ffe0c0'),'schisto':S(schist,'#d8906a'),'smans':S(schist,'#c8784a',spine='cote'),'fascio':S(fluke,'#c88a4a'),
'taenia':S(tape,'#f0dcb8'),'sagin':S(tape,'#fff0d8',hooks=0),'hnana':S(tape,'#f0d0c0'),'echinoc':S(hydat,'#e8a050'),'multiloc':S(hydat,'#f0e0c0',multi_=1),
'gale':S(arth,'#e0a870'),'pou':S(arth,'#c89a6a','pou'),'morpion':S(arth,'#c08050','morpion'),'tunga':S(arth,'#a85a2a','puce'),'demod':S(long,'#f0d0b0'),
}
BG={'pos':'#25104f','neg':'#470d2b','aut':'#10233f','vir':'#062f3a','cha':'#1f2a0c','par':'#3d1f0a'}
