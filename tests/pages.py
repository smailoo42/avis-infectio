# Ouvre toutes les pages de app.html et cherche les erreurs
from playwright.sync_api import sync_playwright as P
import re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':380,'height':800});c.route('**/fonts.g*',lambda r:r.abort());g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+R+'/app.html');g.wait_for_timeout(400);print('init',er)
    go=lambda h,w=20:(g.evaluate(f"location.hash='{h}'"),g.wait_for_timeout(w))
    ids=g.evaluate("[...D.map(r=>'inf-'+r[0]),...A.map(r=>'ab-'+r[0]),...VIH.map(e=>'vih-'+e.id),...PRO.map(e=>'prophylaxie-'+e.id),...EXB.map(e=>'examen-'+e.id),...G.map(e=>'germe-'+e[0]),...COURS.map(c=>'cours-'+c.id),...Object.keys(GTY).map(k=>'portrait-'+k),...PBS.map(p=>'probabiliste-'+p.id),'probabiliste','cours','portraits','vih','marques','outils','sources','sepsis','examens','signes','majs','pediatrie','perfusions','prophylaxies','feuille','feuille-relire',...D.map(r=>'feuille-m.'+r[0])]")
    bad=[]
    dis=set(g.evaluate("D.map(r=>r[0])"));med=set(g.evaluate("A.map(r=>r[0])"))
    print('ref',g.evaluate("[...new Set(PED.flatMap(r=>r[12].split(' ')))].filter(x=>x&&!D.some(d=>d[0]==x))"),g.evaluate("[...PED,...PF,...PC].map(r=>r[0]).filter(x=>!A.some(a=>a[0]==x))"),g.evaluate("Object.keys(PRL).filter(x=>!D.some(d=>d[0]==x)||!PRO.some(e=>e.id==PRL[x]))"))
    for i in ids:
        go(i,8);g.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
        t=g.inner_text('main')
        if re.search(r'<b>|</|undefined|NaN|\[object|\bnull\b|\$\{',t):bad.append((i,'txt'))
        if len(t)<60:bad.append((i,'vide'))
        if g.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.append((i,'large'))
        for h in g.evaluate("[...document.querySelectorAll('main a[href^=\"#\"]')].map(a=>a.getAttribute('href').slice(1))"):
            k,_,x=h.partition('-')
            if k=='inf' and x not in dis or k=='ab' and x not in med:bad.append((i,h))
    print(len(ids),bad)
    print('erreurs JS',er);b.close()
    assert not bad and not er
