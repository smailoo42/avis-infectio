const R=require("path").resolve(__dirname,"..");
const fs=require("fs"),vm=require("vm");const H=fs.readFileSync(""+R+"/source/index.html","utf8");const L=s=>H.split("\n").find(l=>l.startsWith(s));
const run=n=>{let c="";for(const f of ["data","maladies","complement","bilans"].concat(n?["signes"]:[]))c+=fs.readFileSync(""+R+"/source/"+f+".js","utf8")+"\n";
c+=`const E={};S.forEach(r=>E['s:'+r[0]]={n:r[1]});const ALLE=D.map(r=>({id:r[0],n:r[1],u:r[4]=='1',f:Object.fromEntries(r[5].split(' ').map(t=>[t.slice(0,-1),+t.slice(-1)])),g:r[6]?r[6].split(' '):[]}));`+L("const MODS")+"\n"+L("const FREQ")+"\n"+L("const REQ")+"\n"+H.split("\n").slice(68,71).filter(l=>!/^const (REQ|MODS|FREQ)/.test(l)).join("\n")+`;
out=CAS.map(([id,f])=>{const F=f.split(' ');const bad=F.filter(x=>!S.some(s=>s[0]==x));const r=rank(F.filter(x=>!bad.includes(x)),[]);return[r.findIndex(x=>x.d.id==id)+1,bad.length,r.slice(0,3).map(x=>x.d.id+':'+x.s.toFixed(1)).join(' ')]});ns=S.length;dup=S.map(s=>s[0]).filter((x,i,a)=>a.indexOf(x)!=i);nog=typeof GS!='undefined'?S.filter(s=>!GN.some(g=>g[0]==GS[s[0]])).map(s=>s[0]):0;links=D.reduce((a,d)=>a+d[5].split(' ').length,0)`;
const x={console,CAS};x.CAS=CAS;vm.runInNewContext(c,x);return x};
const CAS=`meningite:fievre cephalee raideur hla lcrpnn lcrprot
meninvirale:fievre cephalee raideur lcrlympho crpbasse
mening_tb:fievre cephalee progressif lcrlympho lcrhypogly lcrprot
encephherp:fievre confusion convuls lcrlympho
listeriose:fievre confusion nerfcran age50 lcrpanache
cryptomen:vihpos cephalee fievre lymphopenie encre
guillain:paraple lcrdisso apyrexie
botulisme:ptosis dysphagie apyrexie oeuf
tetanos:trismus opistho nonvacc
epidurite:dorsal fievre paraple hla
endocardite:fievre souffle anemieinf vs hemocpos
endocardite:fievre osler splenomeg hla
hemocneg_d:souffle fievrelongue hemocneg betail
aureus:fievre hemodial hemocpos gramamas
sepsis:fievre choc myelemie lactateh
purpuraf:purpura fievre civd choc
choctox:fievre choc eruption desqdoigt cytolyse
sam:fievre pancyto ferritine hypertg
pac:fievre toux crepit hla rxalveol
pac:fievre crachatrou herpeslab hla
legionellose:fievre toux hyponat diarrhee aglegio
pneumatyp:touxseche fievre rxinter anemiehemo
covid_d:fievre touxseche anosmie lymphopenie
pneumocystose:vihpos dyspnee ldh verredep
tuberculose:touxlong amaigri sueurs monocytose baar
tuberculose:fievre amaigri antitnf adpmed
pleuretb:fievre epanchpl pleurlym amaigri
empyeme:fievre douleurthor epanchpl hla
abcespoum:fievre haleine hla hippo
aspergillose:chimio neutropen fievre halo
coqueluche:quinte lymphocytose nonvacc
grippe:fievre myalgies touxseche aigu
appendicite:fievre fid hla anorexie
peritonite:fievre defense hla gaz
angiocholite:fievre ictere hcd voiesbil hla
cholecystite:fievre hcd paroivb hla
abcesfoiep:fievrepic hcd hla abcesfoie
amibefoie:fievre ebranl abcesfoie voyagetrop
ila:ascite fievre ascpnn
peritb:ascite asclym amaigri
typhoide:fievreplat splenomeg leucopenie
typhoide:fievre rosee tuphos leucopenie
dysenterie:fievre sang tenesme
cdiff_d:diarrhee atbrecent hla colitesc
hepvirale:ictere urinefon cytolyse asthenie
hydatique:kystefoie serohyd chien
anguillulose:eosino diarrheechr voyagetrop cortico
pyelo:fievre lombaire leucocyturie hla
prostatite:fievre brulures prostdoul homme
cystite:brulures pollaki apyrexie
tburo:hematurie leucoster progressif
igh:fievre pelvien diu hla
erysipele:fievre rougeur porteent hla
necrosante:fievre rougeur peaucyan hla cpk
arthrite:fievre monoart hla artpnn
spondylo:fievre dorsal vs spondyimg
pott:dorsal progressif spondyimg abcespara amaigri
osteoaig:fievre impotence drepano hla
brucellose:fievreond sueurs lait monocytose
brucellose:fievre arthralgie betail rosebeng
boutonneuse:fievre eschare eruption thrombopenie
leptospirose:fievre ictere ira hla conjrouge
leptospirose:fievre myalgies ira thrombopenie rongeur
palu:fievre voyagetrop thrombopenie anemiehemo
palu:fievretier splenomeg sansproph
leish:fievrelongue splenomeg pancyto gammaglob
dengue:fievre myalgies leucopenie thrombopenie moustique
mononuc_d:odyno adp mononuc cytolyse
primovih:fievre eruption lymphopenie rapport adp
kawasaki:enfant fievrelongue desqdoigt thrombocytose
raa:arthralgie vs anginerec souffle
trichinel:eosino myalgies paupiere
neutrofeb:fievre chimio neutropen
infcath:fievrepic hemodial catheter
shu:sang ira anemiehemo thrombopenie
noninf:fievre blastes ldh
gazgang:fracture crepitsc gaz
tbgang:adpcerv progressif granulome caseum`.split("\n").map(l=>l.split(":"));
const b=run(1),a=b;console.log('signes',a.ns,b.ns,'liens',a.links,b.links,'dup',b.dup,'sans groupe',b.nog);
const sc=o=>[1,3].map(k=>o.filter(r=>r[0]&&r[0]<=k).length);console.log(CAS.length,'cas. top1/top3 :',sc(b.out));
CAS.forEach((c,i)=>{if(b.out[i][0]!=1||b.out[i][1])console.log(c[0],'|',c[1],'| avant',a.out[i][0],'après',b.out[i][0],b.out[i][1]?'SIGNE INCONNU':'','|',b.out[i][2])});
