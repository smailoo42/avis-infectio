# Simule la mise à jour d'un téléphone de la version 2.1 vers la version actuelle
import subprocess,sys
from playwright.sync_api import sync_playwright as P
import os;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
old=subprocess.check_output(['git','-C',R,'show','889b6a4:app.html'])
new=open(R+'/app.html','rb').read();vj=open(R+'/version.json','rb').read()
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':800})
    def h(r):
        u=r.request.url
        if u.startswith('https://app.local'):return r.fulfill(body=old,content_type='text/html; charset=utf-8')
        if 'version.json' in u:return r.fulfill(body=vj,content_type='application/json',headers={'access-control-allow-origin':'*'})
        if 'app.html' in u:return r.fulfill(body=new,content_type='text/plain; charset=utf-8',headers={'access-control-allow-origin':'*'})
        r.abort()
    c.route('**/*',h);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('https://app.local/');g.wait_for_timeout(800)
    print('avant',g.evaluate('AVIS_VER.nom'));g.evaluate("localStorage.setItem('notes-test','x'.repeat(300000))")
    print(g.evaluate("AVIS_MAJ.verifier(true)"));g.wait_for_timeout(500);print('etat',g.evaluate("[AVIS_MAJ.etat,AVIS_MAJ.prete&&AVIS_MAJ.prete.nom]"))
    g.goto('https://app.local/');g.wait_for_timeout(2500);print('apres',g.evaluate('AVIS_VER.nom'),er)
    g.evaluate("location.hash='portrait-covid'");g.wait_for_timeout(600);print(g.evaluate("document.querySelector('.sl[data-id=covid] img')?.naturalWidth"));b.close()
