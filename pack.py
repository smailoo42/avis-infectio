# Fabrique app.html (tout en un fichier, hors ligne) et version.json à partir du dossier source/
import re,base64,json,hashlib,os
R=os.path.dirname(os.path.abspath(__file__));d=R+'/source/';s=open(d+'index.html').read()
f=lambda w,r:"@font-face{font-family:'Atkinson Hyperlegible';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2');%s}"%(w,base64.b64encode(open(f'{R}/font/atkinson-hyperlegible-{r}-{w}-normal.woff2','rb').read()).decode(),'unicode-range:U+0100-02FF,U+1E00-1EFF' if 'ext' in r else '')
fonts=''.join(f(w,r) for w in(400,700) for r in('latin-ext','latin'))
s,n=re.subn(r'<link rel="stylesheet"[^>]*>',lambda m:'<style>'+fonts+'</style>',s);assert n==1
# light-dark() remplacé pour les WebView anciennes
m=re.search(r':root\{color-scheme:light dark;(.*?)\}',s);v=re.findall(r'(--\w+):light-dark\(([^,]+),([^)]+)\)',m[1]);assert len(v)>8
s=s.replace(m[0],':root{color-scheme:light dark;'+';'.join(f'{a}:{b}' for a,b,_ in v)+'}@media(prefers-color-scheme:dark){:root{'+';'.join(f'{a}:{c}' for a,_,c in v)+'}}')
s=re.sub(r'\n:root\[data-theme=light\][^\n]*','',s)
V=json.load(open(d+'version.json'));js='window.AVIS_VER='+json.dumps(V,ensure_ascii=False).replace('</','<\\/')+';\n'+open(d+'maj.js').read()+'\n</script><script>\n'+open(d+'local.js').read()
def inl(m):return '<script>\n'+open(d+m[1]).read().replace('</script','<\\/script')+'\n</script>'
s=re.sub(r'<script src="(\w+\.js)"></script>',inl,s)
IM={f[:-5]:'data:image/webp;base64,'+base64.b64encode(open(d+'img/'+f,'rb').read()).decode() for f in sorted(os.listdir(d+'img')) if f.endswith('.webp')}
js='window.GIMG='+json.dumps(IM)+';\n'+js
s=s.replace('<title>','<script>\n'+js+'\n</script>\n<title>',1)
assert 'light-dark' not in s and not re.search(r'(src|href)="https?:',s)
assert len(s)<4_300_000,'trop lourd : la mémoire du téléphone (localStorage) accepte environ 5,2 millions de caractères'
b=s.encode();open(R+'/app.html','wb').write(b)
json.dump({**V,'fichier':'app.html','sha256':hashlib.sha256(b).hexdigest(),'octets':len(b)},open(R+'/version.json','w'),ensure_ascii=False,indent=1)
print('version',V['nom'],len(b)//1024,'Ko')
