# Parcourt les deux cartes de décision au hasard et cherche les erreurs : python3 tests/cartes.py [nombre]
from playwright.sync_api import sync_playwright as P
import re,random,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));N=int(sys.argv[1]) if len(sys.argv)>1 else 150
random.seed(5)
with P() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None);g=b.new_context(viewport={'width':380,'height':800},reduced_motion='reduce').new_page();er=[];bad=[];fin={};g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+R+'/app.html');g.wait_for_timeout(400)
    for t in ('signes','antibiotiques'):
        for z in range(N):
            g.evaluate("location.hash='recherche'");g.wait_for_timeout(8);g.evaluate(f"location.hash='carte-{t}'");g.wait_for_timeout(12);g.evaluate("document.querySelector('[data-mz]').click()");way=[]
            for k in range(40):
                # une étape : au hasard, chiffres, terrain, antibiogramme, puis un choix
                r=g.evaluate("""([x,y,q])=>{const m=document.querySelector('#mp'),l=[...m.querySelectorAll('.mr')].pop();
                 l.querySelectorAll('[data-mf]').forEach((i,n)=>{i.value=[180,15,12,90][n];i.dispatchEvent(new Event('input',{bubbles:true}))});
                 const c=[...l.querySelectorAll('[data-mt]')];if(c.length&&q<.6)c[Math.floor(y*c.length)].click();
                 const a=[...m.querySelectorAll('[data-mab]')];if(a.length&&!m.dataset.ab){m.dataset.ab=1;for(const v of [x,y]){const u=[...m.querySelectorAll('[data-mab]')],e=u[Math.floor(v*u.length)];e.click()}}
                 const L=[...m.querySelectorAll('.mr')].filter(s=>s.querySelector('[data-mp]')).pop(),o=L?[...L.querySelectorAll('[data-mp]')].filter(e=>e.getAttribute('aria-pressed')!='true'):[];
                 if(!o.length)return null;let e=o[Math.floor(x*o.length)];const s=o.find(v=>v.dataset.mp=='>');if(s&&q<.45)e=s;const w=e.dataset.mp;e.click();return w}""",[random.random() for _ in range(3)])
                if r is None:break
                way.append(r)
            g.evaluate("document.querySelectorAll('#mp details').forEach(d=>d.open=true)");x=g.inner_text('#mp')
            if re.search(r'<b>|</|undefined|NaN|\[object|\bnull\b|\$\{',x):bad.append((t,way,'txt'))
            if g.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.append((t,way,'large'))
            e=g.locator('#mp .mr').last;h=g.evaluate("[...document.querySelectorAll('#mp .mr')].pop().querySelector('h3,b')?.textContent||''")
            if not g.query_selector('#mp .mr:last-of-type .mf') and not g.query_selector('[data-mab]'):bad.append((t,way,'sans fin'))
            fin[h]=fin.get(h,0)+1
    print(2*N,'parcours,',len(fin),'fins différentes');print(sorted(fin.items(),key=lambda x:-x[1])[:25]);print(bad[:8],er[:5]);b.close();assert not bad and not er
