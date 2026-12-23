# Remplit chaque motif d'appel au hasard et cherche les erreurs : python3 tests/appels.py fuzz
from playwright.sync_api import sync_playwright as P
import re,random,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
random.seed(11)
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':380,'height':800});c.route('**/fonts.g*',lambda r:r.abort());g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+R+'/app.html');g.wait_for_timeout(400);print('init',er)
    J=g.evaluate("CALLS.map(c=>[c.id,c.q.map(q=>[q[0],q[1].map(o=>o.replace(/^[!?]/,'').split('|')[0])])])")
    def call(i,sel={}):
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(15);g.evaluate(f"location.hash='appel-{i}'");g.wait_for_timeout(30)
        if g.query_selector('[data-a=reset]'):g.click('[data-a=reset]');g.wait_for_timeout(20)
        g.evaluate(f"location.hash='appel-{i}'");g.wait_for_timeout(30)
        qs=dict(J)[i]
        for k,v in sel.items():
            a=[n for n,q in enumerate(qs) if k in q[0]];assert a,(i,k);o=[n for n,t in enumerate(qs[a[0]][1]) if v in t];assert o,(i,k,v);g.click(f'[data-q="{a[0]}"][data-o="{o[0]}"]')
    T=lambda:re.sub(r'\s+',' ',g.inner_text('#cdt'))
    def atb(n,d,ev=None):
        g.fill('#pa',n);g.wait_for_timeout(20);g.click('#pas button');g.fill('#pal input >> nth=-1',str(d))
        if ev:g.click(f'[data-pev={ev}]')
    if 'fuzz' in sys.argv:
        bad=set();N=0
        for i,qs in J:
            for z in range(14):
                call(i)
                for n,q in enumerate(qs):
                    if random.random()<.85:g.click(f'[data-q="{n}"][data-o="{random.randrange(len(q[1]))}"]')
                g.wait_for_timeout(15)
                if g.evaluate("(()=>{const o=document.querySelector('#cdt'),a=o.innerHTML;cdOut();return a!=o.innerHTML})()"):bad.add((i,'retard'))
                if i!='aes':
                    g.fill('#age',str(random.choice([3,30,45,72])));
                    if random.random()<.5:g.fill('#pwt','70')
                    if random.random()<.4:atb(random.choice(['augmentin','ceftriaxone','cipro','flagyl']),random.choice([1,3,8]),random.choice(['mieux','pareil','pire']))
                    g.evaluate("""r=>{document.querySelectorAll('details').forEach(d=>d.open=true);const o=[...document.querySelectorAll('[data-pcx],[data-pmo],[data-pco],[data-pdo]')];r.forEach(x=>o[Math.floor(x*o.length)].click())}""",[random.random() for _ in range(random.choice([0,2,4]))])
                    if random.random()<.25:g.fill('#pdg',random.choice(['25','50']))
                    if random.random()<.25:
                        g.select_option('#pge',index=random.randrange(1,20));g.evaluate("r=>{const o=[...document.querySelectorAll('[data-pab]')].slice(0,6).map(x=>x.dataset.pab);o.forEach((k,i)=>{for(let j=0;j<r[i]*4-1;j++)document.querySelector(`[data-pab=${k}]`)?.click()})}",[random.random() for _ in range(6)])
                g.click('[data-a=draft]');t=T();x=g.input_value('#txt');N+=1
                for w,v in(('carte',t),('texte',x)):
                    if re.search(r'undefined|NaN|\[object|null|<|\$\{| : \.|\.\.|function',v):bad.add((i,w,re.search(r'.{30}(undefined|NaN|\[object|null|<|\$\{| : \.|\.\.|function).{20}',v).group(0) if re.search(r'.{30}(undefined|NaN|\[object|null|<|\$\{| : \.|\.\.|function).{20}',v) else ''))
                if not re.search(r'Antibiotique proposé|Traitement|Décision|Si le traitement|Schéma habituel',t):bad.add((i,'pas de décision',t[:120]))
                if g.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.add((i,'large'))
        print(N,'essais',list(bad)[:25],er[:5]);b.close();sys.exit()
    g.evaluate("location.hash='appel-hemoc'");g.wait_for_timeout(50)
    for q in('','c','réa','goui','r','mater','dial'):
        g.fill('#svc',q);g.focus('#svc');g.wait_for_timeout(20);print('SVC',repr(q),g.inner_text('#svs').replace('\n',' | ')[:200])
    g.fill('#svc','r');g.screenshot(path='/tmp/c1.png');g.click('#svs button');print(g.input_value('#svc'))
    C=[('hemoc',{'examen direct':'amas','paires':'Deux','Porte':'Cath','Souffle':'Non','Signes de choc':'Non','Matériel':'Aucun'}),('urinaire',{'Signes de choc':'Non','Terrain':'Homme','Signes présents':'Fièvre','BLSE':'Non','Obstacle':'Non'}),('urinaire',{'Signes de choc':'Oui','Terrain':'Femme','Signes présents':'Fièvre','BLSE':'BLSE'}),('peau',{'Signes de choc':'Non','nécrose':'Non','Localisation':'Membre inf','Allergie':'grave'}),('pneumo',{'Signes de choc':'Non','acquise':'En ville','Comorb':'Oui','Oxygène':'Besoin'}),('meningite',{'Conscience':'Confusion','PL faite':'Pas encore','Listeria':'Plus de 50'}),('abdo',{'Foyer':'Péritonite','Source':'Non','Signes de choc':'Oui'}),('os',{'Localisation':'Rachis','Déficit':'Non','Prélèvement':'Non'}),('voyage',{'Zone':'Zone de','gravité':'Non'}),('fievre',{'Signes de choc':'Non','Point':'Aucun'}),('bmr',{'colonisation':'prouvée','Quel germe':'EPC','Site':'Sang'}),('aes',{'Délai':'Moins','Type':'profonde','Statut VIH':'Positif','VHB':'VHB positif','vacciné':'Non ou'}),('grossesse',{'Terme':'3e','Foyer':'Non'}),('endo',{'prothétique':'Oui','Hémocultures':'Pas encore'}),('sepsis',{'Pression':'PAM','Foyer':'Poumon'}),('neutro',{'Polynucl':'Moins','Foyer':'Aucun'}),('pied',{'Signes locaux':'deux','Os visible':'Oui'}),('vihf',{'CD4':'Moins','Point':'Resp'})]
    for i,s1 in C:
        call(i,s1)
        if i!='aes':g.fill('#age','60');g.fill('#pwt','70')
        print('\n##',i,s1,'\n',T()[:2600])
    call('urinaire',{'Signes de choc':'Non','Terrain':'Femme','Signes présents':'Fièvre'});g.fill('#pwt','60');atb('augmentin',3,'pareil');print('\nATB',T()[:1800]);g.click('[data-pev=mieux]');print('\nMIEUX',T()[:1500])
    g.screenshot(path='/tmp/c2.png');g.locator('#cdt').scroll_into_view_if_needed();g.evaluate("document.querySelector('#cdt').scrollIntoView()");g.wait_for_timeout(50);g.screenshot(path='/tmp/c3.png');g.click('[data-a=draft]');print('\nTEXTE\n',g.input_value('#txt'));print(er);b.close()
