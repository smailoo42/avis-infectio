from lib import *
# Chaque forme : f(s,c,**k) ; c = couleur principale
def line(L,n=14,bend=0,wav=0,wn=2,ph=0):
    o=[]
    for i in range(n):
        t=i/(n-1);x=(t-.5)*L;o.append(V((x,math.sin(t*wn*2*pi+ph)*wav*.4,bend*(1-(2*t-1)**2)+math.sin(t*wn*2*pi+ph)*wav)))
    return o
def far(s,fn,n=5,sc=.42):
    """copies floues à l'arrière"""
    for i in range(n):
        a=s.rnd(0,2*pi);r=s.rnd(4.2,5.6);s.grp((r*math.cos(a),s.rnd(5,9),r*math.sin(a)*.95),(s.rnd(-.6,.6),s.rnd(0,6.3),s.rnd(-.6,.6)),sc*s.rnd(.8,1.6));fn()
    s.par=None
def cocci(s,c,arr='amas',cap=0,r=.78,n=18,c2=None):
    m=s.mat(c,bump=.35,scale=4,c2=c2 or sh(c,.72));mc=s.mat(sh(c,1.5,.6),alpha=.16,bump=0) if cap else None
    def b(p,q=r,sd=0):
        s.ball(p,q,m,.05,sd)
        if cap:s.ball(p,q*(1+cap),mc)
    if arr=='amas':
        P=[V((0,0,0))];t=0
        while len(P)<n and t<20000:
            t+=1;q=s.R.choice(P);d=V((s.R.gauss(0,1),s.R.gauss(0,.55),s.R.gauss(0,1))).normalized();p=q+d*1.86*r
            if abs(p.x)<3.0 and abs(p.z)<2.9 and abs(p.y)<1.5 and p.length<3.3*(.5+t/3000) and all((p-u).length>1.78*r for u in P):P.append(p)
        for i,p in enumerate(P):b(p,r*s.rnd(.94,1.05),i%5)
        far(s,lambda:[s.ball(V(q),r,m) for q in((0,0,0),(1.4,0,.2),(.6,.3,1.3),(-.9,.2,1))],5)
    if arr=='chaine':
        for (y,z,x0,nn,q,a) in((0,0,0,9,r,.75),(3.5,2.7,.6,11,r*.8,.6),(4.5,-3,-.5,12,r*.8,.7)):
            x=-(nn-1)*q*.86+x0
            for i in range(nn):
                b(V((x,y+math.sin(i*.9)*.35,z+math.sin(i*.62+y)*a)),q,i%4);x+=q*1.72*.97
    if arr in('paire','lancette','rein','tetrade'):
        def one(k=1):
            if arr=='tetrade':
                for x in(-1,1):
                    for z in(-1,1):b(V((x*r*.93,0,z*r*.93)))
                return
            for d in(-1,1):
                o=s.ball((d*r*.95,0,0),r,m,.03,1)
                if arr=='lancette':o.scale=(r*1.35,r*.92,r*.92);o.location.x=d*r*1.22
                if arr=='rein':o.scale=(r*.78,r*1.0,r*1.32);o.location.x=d*r*.83;o.rotation_euler=(0,d*.12,0)
            if cap:s.add(s.sphme(4),mc,(0,0,0),(0,0,0),(r*2.05*(1+cap),r*(1.05+cap),r*(1.05+cap)))
        k=1.12
        for p,a,z in(((-1.9,0,1.5),.5,k),((1.7,.4,.2),-.7,k),((-1.2,.2,-2),.1,k*.95),((2.4,2.5,2.9),.9,k*.8)):
            s.grp(p,(.15,a,.2),z*(.8 if cap else 1)*(.72 if arr=='tetrade' else 1));one()
        s.par=None;far(s,one,5,.6)
def rod1(s,m,L=2.6,R=.62,bend=0,cocco=0,club=0,spore=None,flag=None,bead=0,cap=0,c='#fff',wav=0):
    if wav:P=line(L,48,bend,wav,1.6);rs=[R]*48
    else:P=line(L,14,bend,wav);rs=[R]*14
    if club:rs=[R*(.62+.7*abs(2*i/13-1)**2) for i in range(14)];rs[0]*=.8
    if spore=='bout':rs=[R*.62]*14
    s.tube(P,rs,m)
    if spore:
        ms=s.mat('#fff4d8',rough=.2,bump=0,sss=.4)
        if spore=='bout':s.ball(P[-1]+V((R*.7,0,0)),R*1.35,m);s.ball(P[-1]+V((R*.7,-R*.75,0)),R*.85,ms)
        else:
            q=P[10 if spore=='sub' else 7];o=s.ball(q+V((0,-R*.42,0)),1,ms);o.scale=(R*1.05,R*.72,R*.74)
            if spore=='sub':s.add(s.sphme(4),m,q,(0,0,0),(R*1.35,R*1.12,R*1.12))
    if bead==3:
        mb=s.mat(sh(c,.42),bump=.1)
        for q in(P[0],P[-1]):s.ball(q,R*1.06,mb)
    elif bead:
        mb=s.mat(sh(c,1.35),bump=0)
        for i in range(2,12,2):s.ball(P[i],R*1.13,mb if bead==1 else m)
    if cap:
        mc=s.mat(sh(c,1.55,.6),alpha=.16,bump=0);s.tube(P,[R*(1+cap)]*14,mc)
    if flag:
        mf=s.mat(sh(c,1.2,.8),bump=0,rough=.5)
        def fl(p,d,l,sd):
            Q=[];side=d.cross(V((.3,1,.2))).normalized()
            for i in range(26):
                t=i/25;Q.append(p+d*l*t+side*math.sin(t*4.2*pi+sd)*.23*min(1,t*4)+V((0,.4*t,-.5*t*t)))
            s.tube(Q,[.055*(1-.6*i/25) for i in range(26)],mf,cap=False,res=3)
        if flag=='pol':fl(P[-1]+V((R*.8,0,0)),V((1,.1,.15)).normalized(),3.3,0)
        if flag=='touffe':
            for a in(-.45,0,.45):fl(P[-1]+V((R*.7,0,a*.4)),V((1,.1,a)).normalized(),2.6,a*4)
        if flag=='bip':fl(P[-1]+V((R*.8,0,0)),V((1,.1,.2)).normalized(),2.4,0);fl(P[0]-V((R*.8,0,0)),V((-1,.1,-.2)).normalized(),2.4,1)
        if flag=='peri':
            for i in range(13):
                a=i*2.4;q=P[1+(i*5)%12];d=V((s.rnd(-.35,.35),math.cos(a),math.sin(a))).normalized();fl(q+d*R*.9,d,s.rnd(1.7,2.5),i)
def rods(s,c,L=2.6,R=.62,n=5,bend=0,chain=0,c2=None,x=None,spread=1,emb=None,**k):
    m=s.mat(c,bump=.35,scale=3.2,c2=c2 or sh(c,.7))
    def one():
        if chain:
            for i in range(chain):
                o=s.par;s.grp(((i-(chain-1)/2)*(L+2*R)*.97,0,math.sin(i*1.3)*.12),(0,math.sin(i*2)*.1,0),1,o);rod1(s,m,L,R,bend,c=c,**k);s.par=o
        else:rod1(s,m,L,R,bend,c=c,**k)
    big=[((-1.3,0,1.6),.5),((1.9,.6,.4),-.75),((-.6,-.3,-1.6),-.18),((-3.1,2.2,-1.2),1.1),((2.7,2.4,-2.6),.6),((.7,3,3.4),-.3),((-3,3.5,3.4),1.5),((3.6,3,2.7),1.3)]
    if k.get('flag'):big=[((-.9,0,.95),.42),((1.3,1.5,-1.9),-.3)]
    if chain:big=[((0,0,.9),.35),((.4,1.8,-2.3),-.22)]
    for p,a in big[:n if not(k.get('flag') or chain) else 2]:
        s.grp((p[0]*spread,p[1],p[2]*spread),(.1,a,s.rnd(-.25,.25)));one()
    s.par=None;kk=dict(k);
    def sm():rod1(s,m,L,R,bend,c=c,**{**k,'flag':None})
    far(s,sm,6,.5)
def spiral(s,c,L=8,amp=.42,turns=9,R=.17,hook=0,n=3):
    m=s.mat(c,bump=.1,rough=.3,sss=.2,glow=.12)
    def one(q=1):
        N=int(turns*16);P=[]
        for i in range(N):
            t=i/(N-1);a=t*turns*2*pi;e=min(1,8*t,8*(1-t));P.append(V(((t-.5)*L,amp*e*math.sin(a),amp*e*math.cos(a)+.35*math.sin(t*5))))
        if hook:
            for z,d in((P[0],-1),(P[-1],1)):
                Q=[z+V((d*.5*math.sin(u),0,.5*(1-math.cos(u)))) for u in[j*.35 for j in range(9)]]
                P=(Q[::-1]+P) if d<0 else P+Q
        s.tube(P,R,m,res=4)
    for p,a,z in(((-.3,0,1.2),.45,1),((.6,.8,-1.7),-.3,.85),((-2.6,3,-2.6),1.2,.6))[:n]:s.grp(p,(.1,a,.15),z);one()
    s.par=None;far(s,one,4,.33)
def branch(s,c,gr=0,R=.17,ang=.6):
    m=s.mat(c,bump=.2,scale=4,c2=sh(c,.65))
    def br(p,d,l,n,r):
        q=p+d*l;mid=(p+q)/2+V((s.rnd(-.18,.18),s.rnd(-.2,.2),s.rnd(-.18,.18)))*l
        s.tube([p,(p*.25+mid*.5+q*.25+p*0),q] if 0 else [p,p.lerp(mid,.7),mid.lerp(q,.35),q],[r,r,r*.9,r*.85],m,res=4)
        if n:
            for a in(-1,1):
                w=ang*s.rnd(.6,1.25)*a;e=V((d.x*math.cos(w)-d.z*math.sin(w),d.y+s.rnd(-.3,.3),d.x*math.sin(w)+d.z*math.cos(w))).normalized();br(q,e,l*s.rnd(.68,.92),n-1,r*.82)
    for i in range(6):
        a=i*2*pi/6+.3;br(V((0,0,0)),V((math.cos(a),s.rnd(-.4,.3),math.sin(a))).normalized(),1.55,3,R)
    if gr:
        mg=s.mat('#ffd34d',c2='#c98a12',bump=.6,scale=3);s.ball((0,-.2,0),1.05,mg,.35,2,f=2.5)
def cell(s,c,inside,col='#cdb8ff',nuc='#6a43b5',vac=True,R=3.7,poly=0):
    """cellule de l'hôte translucide avec germes dedans"""
    s.ball((0,1.4,0),R,s.mat(col,alpha=.22,bump=.3,scale=1.4),.12,3)
    mn=s.mat(nuc,c2=sh(nuc,.6),bump=.5,scale=3)
    if poly:
        for p in((-1.9,1.5,1.3),(-.7,1.7,2.0),(.7,1.6,1.7)):s.ball(p,.98,mn,.1,1)
    else:o=s.ball((-1.7,1.6,1.25),1.3,mn,.08,1);o.scale=(1.45,1.15,1.15)
    if vac:s.ball((.65,.4,-.75),2.1,s.mat(sh(c,1.5,.5),alpha=.2,bump=0),.05,2)
    P=[];t=0
    while len(P)<15 and t<3000:
        t+=1;p=V((s.rnd(-1.6,1.6),s.rnd(-.9,.9),s.rnd(-1.6,1.6)))
        if p.length<1.75 and all((p-q).length>.72 for q in P):P.append(p)
    m=s.mat(c,bump=.2,c2=sh(c,.7))
    for p in P:
        s.grp(p+V((.65,-.2,-.75)),s.rr())
        if inside=='rod':s.tube(line(.5,6),.17,m)
        elif inside=='coc':s.ball((0,0,0),s.rnd(.22,.36),m)
        elif inside=='rein':
            for d in(-1,1):
                o=s.ball((d*.17,0,0),1,m);o.scale=(.17,.2,.27)
        elif inside=='lev':
            s.ball((0,0,0),.3,m);s.ball((.27,0,.2),.17,m)
            s.ball((0,0,0),.46,s.mat('#ffffff',alpha=.12,bump=0))
        elif inside=='am':
            o=s.ball((0,0,0),1,m);o.scale=(.42,.28,.28);s.ball((-.1,-.24,0),.14,mn);o=s.ball((.17,-.22,0),1,mn);o.scale=(.04,.05,.13)
    s.par=None
def myco(s,c):
    m=s.mat(c,c2=sh(c,.6),bump=.4,scale=4)
    for i in range(7):
        a=s.rnd(-.9,.9);s.grp((s.rnd(-2.6,2.6),s.rnd(0,3)*(i>2)+0*i,(i-3)*.95),(.1,a,.1),1);P=line(3.6,20,s.rnd(-.45,.45),.05,2);s.tube(P,[.25*(1+.16*math.sin(j*1.9)) for j in range(20)],m)
    s.par=None;ph=s.mat('#5d9be0',alpha=.16,bump=.2)
    for i in range(3):s.ball((s.rnd(-4,4),6,s.rnd(-3.5,3.5)),s.rnd(1.2,2),ph,.15,i)
def pleo(s,c):
    m=s.mat(c,c2=sh(c,.7),bump=.4)
    for i,(p,a) in enumerate((((-1.7,0,1.6),.5),((1.8,.4,1.0),2.1),((-.2,-.2,-1.5),-.6),((-3,2.5,-1.4),1),((3,2.5,-2.4),2.6),((.7,3,3.3),4))):
        s.grp(p,(0,a,.2),1.05);s.tube(line(4.2,16,.3,.12,1.4,i),[.24+.72*math.exp(-((j-6)/2.6)**2)+(.2 if j>13 else 0) for j in range(16)],m)
    s.par=None
# ---- virus
def icoV():
    p=(1+5**.5)/2;v=[V(x).normalized() for x in((-1,p,0),(1,p,0),(-1,-p,0),(1,-p,0),(0,-1,p),(0,1,p),(0,-1,-p),(0,1,-p),(p,0,-1),(p,0,1),(-p,0,-1),(-p,0,1))]
    f=[(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),(3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)]
    return v,f
def capsid(s,c,r=2.6,T=5,k=1,c2=None,fib_=0,round_=0,hol=0,core=True):
    m=s.mat(c,c2=None,bump=.25,scale=5);mp=s.mat(c2 or sh(c,1.35),bump=.2,scale=5);v,f=icoV();seen={}
    for a,b,d in f:
        for i in range(T+1):
            for j in range(T+1-i):
                p=(v[a]*i+v[b]*j+v[d]*(T-i-j))/T;key=tuple(round(x,3) for x in p)
                if key in seen:continue
                pent=max(i,j,T-i-j)==T;seen[key]=1;q=p.normalized() if round_ else p*(1.12)
                o=s.ball(q*r,r*1.05/T*k*(1.12 if pent else 1),mp if pent else m,sub=3)
    if core:
        for d in[0]:s.ball((0,0,0),r*(.93 if round_ else .84),s.mat(sh(c,.45),bump=0))
    if fib_:
        for x in v:
            s.tube([x*r*1.05,x*(r+1.15)],.07,mp,res=3);s.ball(x*(r+1.25),.2,mp,sub=3)
def env(s,c,sp='bouton',n=90,r=2.55,c2='#ffd9a0',h=.5,ell=1,cut=0,surf=None):
    m=s.mat(c,c2=surf or sh(c,.68),bump=.55,scale=2.6);mp=s.mat(c2,bump=.2,scale=6,rough=.4)
    s.ball((0,0,0),r,m,.03,1)
    for i,p in enumerate(fib(n)):
        p=(p+V((s.rnd(-.05,.05),s.rnd(-.05,.05),s.rnd(-.05,.05)))).normalized();q=p*(r+h)
        if sp=='bouton':s.tube([p*r*.98,q],.05,mp,res=2);s.ball(q,.15,mp,sub=2)
        elif sp=='couronne':
            s.tube([p*r*.98,q],[.07,.11],mp,res=2);t=p.orthogonal().normalized();u=p.cross(t)
            for j in range(3):s.ball(q+(t*math.cos(j*2.09)+u*math.sin(j*2.09))*.17+p*.05,.18,mp,sub=2)
        elif sp=='baton':
            na=i%5==0;s.tube([p*r*.98,q],[.07,.085] if not na else[.04,.04],s.mat('#9be37a',bump=0) if na else mp,res=2)
            if na:
                t=p.orthogonal().normalized();u=p.cross(t)
                for j in range(4):s.ball(q+(t*math.cos(j*1.57)+u*math.sin(j*1.57))*.1,.12,s.mat('#9be37a',bump=0),sub=2)
        elif sp=='lisse':
            t=s.add(s.sphme(2),mp,p*r*1.0,p.to_track_quat('Z','Y').to_euler(),(.34,.17,.14));
        elif sp=='court':s.ball(p*(r+.02),.2,mp,sub=2)
def cutv(s,c,kind='herpes',c2='#ffd9a0',cc='#ffb347'):
    """virus enveloppé avec enveloppe transparente et capside visible"""
    r=3.0;s.ball((0,0,0),r,s.mat(c,alpha=.3,bump=.25,scale=2.5),.03,1)
    mp=s.mat(c2,bump=.1)
    for i,p in enumerate(fib(64 if kind!='vih' else 36)):
        if p.y<-.72:continue
        q=p*(r+.42);s.tube([p*r*.98,q],.05,mp,res=2)
        if kind=='vih':
            t=p.orthogonal().normalized();u=p.cross(t)
            for j in range(3):s.ball(q+(t*math.cos(j*2.09)+u*math.sin(j*2.09))*.14,.17,mp,sub=2)
        else:s.ball(q,.13,mp,sub=2)
    if kind=='vih':
        m=s.mat(cc,c2=sh(cc,.65),bump=.6,scale=4);s.grp((0,0,0),(0,.45,.2));s.tube([V((0,0,-1.7)),V((0,0,-1.2)),V((0,0,0)),V((0,0,1.0)),V((0,0,1.45))],[.38,.5,.85,1.12,.95],m,res=8);s.par=None
    else:capsid(s,cc,1.6,4)
def multi(s,fn,xs=(((-.55,0,.45),1.02),((2.9,2.6,-2.7),.55),((-3.1,4,-2.9),.42),((3.2,5,3.2),.4))):
    for p,z in xs:
        s.grp(p,s.rr() if p!=xs[0][0] else (.3,.2,.4),z);par=s.par;fn();s.par=None
def virus(s,c,k='env',**a):
    f={'env':env,'cap':capsid,'cut':cutv}[k]
    # regrouper chaque virion sous un parent
    def go():
        p=s.par;f(s,c,**a);s.par=p
    multi(s,go) if k!='cut' else multi(s,go,(((0,0,0),.98),((3.6,4.5,-3.4),.3)))
def bullet(s,c,c2='#ffe0a8'):
    m=s.mat(c,c2=sh(c,.7),bump=.3);mp=s.mat(c2,bump=.1)
    def one():
        P=[V((-2.4,0,0))]+[V((-2.4+.15*i,0,0)) for i in range(1,33)];s.tube(P,[1.12+.09*math.sin(i*1.35) for i in range(len(P))],m,res=10)
        s.ball((2.4,0,0),1.13,m)
        for i in range(17):
            for j in range(12):
                a=j*pi/6+(i%2)*.26;x=-2.5+i*.31;d=V((0,math.cos(a),math.sin(a)));s.tube([V((x,0,0))+d*1.1,V((x,0,0))+d*1.42],.035,mp,res=1);s.ball(V((x,0,0))+d*1.47,.1,mp,sub=2)
    for p,a,z in(((-.2,0,.8),.5,1.05),((1.6,2.6,-2.5),-.35,.66)):s.grp(p,(.2,-a,.35),z);one()
    s.par=None
def fila(s,c,c2='#ffd9a0'):
    m=s.mat(c,c2=sh(c,.7),bump=.5,scale=5);mp=s.mat(c2,bump=.1)
    Q=[(-3.7,.6,-2.9),(-2.7,.2,-1.0),(-1.4,0,.9),(.3,-.1,1.7),(1.6,0,.6),(1.3,.1,-1.1),(2.3,.1,-2.4),(3.6,.4,-1.4),(3.5,.6,.7),(2.7,.8,2.6),(1.2,.8,3.3)]
    P=[]
    for i in range(len(Q)-1):
        a,b,d,e=[V(Q[max(0,min(len(Q)-1,i+k))]) for k in(-1,0,1,2)]
        for j in range(9):
            t=j/9;P.append(.5*((2*b)+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t**3))
    s.tube(P,.42,m,res=8)
    for i in range(0,len(P)-1):
        d=(P[i+1]-P[i]).normalized();t=d.orthogonal().normalized();u=d.cross(t)
        for j in range(5):
            a=j*1.257+i;w=t*math.cos(a)+u*math.sin(a);s.tube([P[i]+w*.4,P[i]+w*.58],.035,mp,res=1);s.ball(P[i]+w*.61,.085,mp,sub=2)
def brick(s,c):
    m=s.mat(c,c2=sh(c,.6),bump=1,scale=2.2)
    import bmesh
    me=bpy.data.meshes.new('b');b=bmesh.new();bmesh.ops.create_cube(b,size=2);bmesh.ops.subdivide_edges(b,edges=b.edges[:],cuts=20,use_grid_fill=True)
    for v in b.verts:
        n=v.co.normalized();v.co=v.co.lerp(n*1.25,.45);v.co=V((v.co.x*2.2,v.co.y*1.35,v.co.z*1.55));w=abs(math.sin(v.co.x*4+3*noise.noise(v.co*.8))*math.sin(v.co.z*4.5+v.co.y*3));v.co*=1+.045*w
    b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    for p,r,z in(((-.2,0,.8),(.35,-.35,.5),1.15),((2.6,3,-2.6),(.5,.6,.9),.62),((-3,4,-2.8),(1,.2,.3),.5)):s.add(me,m,p,r,z)
def rota(s,c):
    m=s.mat(c,bump=.2)
    def one():
        p=s.par;capsid(s,c,2.35,5,.98,round_=1);mp=s.mat('#ffd166',bump=.1)
        for q in fib(60):s.tube([q*2.6,q*3.05],[.1,.16],mp,res=2)
        s.par=p
    multi(s,one)
# ---- champignons
def yeast(s,c,hyph=1,bud=1,cap=0,n=6):
    m=s.mat(c,c2=sh(c,.72),bump=.35,scale=2);mc=s.mat('#e9f6ff',alpha=.2,bump=.2) if cap else None
    def one(k=1):
        o=s.ball((0,0,0),1,m,.05,1);o.scale=(1.15,1,1)
        if bud:s.ball((1.2,-.1,.75),.58,m,.04,2)
        if cap:s.ball((0,0,0),1+cap,mc)
    if hyph:
        P=[V((-4.6,1.4,-3.3)),V((-3.2,1,-2)),V((-1.7,.7,-1.1)),V((0,.5,-.3)),V((1.6,.4,1)),V((3,.6,1.7)),V((4.8,1,2.6))]
        s.tube([P[i//6].lerp(P[min(6,i//6+1)],(i%6)/6) for i in range(37)],[.46-.13*math.exp(-((i%9)-4.5)**2*0)-(.12 if i%9==0 else 0) for i in range(37)],m)
        for p,r in(((0,.2,.35),.72),((-1.7,.2,-.4),.6),((1.7,.1,.2),.62),((-.4,-.2,1.0),.5)):s.ball(p,r,m,.04,1)
        L=[((-2.3,-.2,1.9),1.05,.3),((2.3,-.3,-1.9),1.1,1.9),((-.6,.6,-2.9),.75,1)]
    else:L=[((-1.9,0,1.5),1.25,.2),((1.8,.3,.4),1.3,1.2),((-.7,-.1,-2),1.2,-.5),((-3.6,2.6,-1),1,2),((3.2,2.6,-2.8),1,3),((.6,3,3.4),1,.8)]
    for p,z,a in L[:n]:s.grp(p,(.1,a,.2),z*(.62 if cap else 1)*(1 if n>3 else 1.3));one()
    s.par=None;far(s,one,4,.4)
def mold(s,c,ang=.75,sept=1,head=None,R=.3,con=None,cc=None):
    m=s.mat(c,c2=sh(c,.72),bump=.3);cc=cc or sh(c,.75);mk=s.mat(cc,c2=sh(cc,.7),bump=.5)
    def hy(p,d,l,r,n,sg=1):
        N=int(l*5);P=[];q=V(p);dd=V(d).normalized()
        for i in range(N+1):P.append(q.copy());q+=dd*(l/N);dd=(dd+V((s.rnd(-.05,.05),s.rnd(-.04,.04),s.rnd(-.05,.05)))).normalized()
        s.tube(P,[r*(.86 if sept and i%5==0 else 1)*(1 if sept else 1+.13*math.sin(i*.55+p[0])) for i in range(N+1)],m)
        if sept:
            for i in range(5,N,5):s.ball(P[i],r*1.04,mk).scale=(r*1.05,)*3
        if n:
            for f in(.35,.62):
                k=int(N*f);w=ang*sg*(1 if f<.5 else -1);e=V((dd.x*math.cos(w)-dd.z*math.sin(w),.12,dd.x*math.sin(w)+dd.z*math.cos(w)));hy(P[k],e,l*.5,r*.88,n-1,sg)
        return P[-1],dd
    e,d=hy((-3.7,.4,-4.4),(.62,0,1),7.6 if head else 9.5,R,2);hy((.6,1.8,-4.8),(.35,.1,1),6.4,R*.85,1,-1)
    if head=='asper':
        s.ball(e,.75,m)
        for p in fib(80):
            if p.dot(d)<-.45:continue
            s.tube([e+p*.7,e+p*1.1],[.09,.12],m,res=2)
            for j in range(4):s.ball(e+p*(1.24+j*.24),.13,mk,sub=2)
    if head=='sac':
        s.ball(e,1.25,mk,.05,1,f=4)
        for p in fib(120):s.ball(e+p*1.25,.12,s.mat(sh(cc,1.25)),sub=2)
        for i in range(9):s.ball(e+V((s.rnd(-2.4,2.4),s.rnd(-1,1),s.rnd(-1.6,2))),.15,mk,sub=3)
    if con=='banane':
        for i in range(8):
            s.grp((s.rnd(-3.4,3.4),s.rnd(-1,1.5),s.rnd(-3.4,3.4)),(0,s.rnd(0,6),.2));s.tube(line(1.9,12,.42),[.08+.24*math.sin(pi*j/11) for j in range(12)],mk);s.par=None
    if con=='spores':
        for i in range(24):s.ball((s.rnd(-3.8,3.8),s.rnd(-1.2,2),s.rnd(-3.8,3.8)),s.rnd(.16,.26),mk,sub=3).scale.x*=1.4
    if con=='macro':
        for p,a in(((2.3,-.6,-2.2),.7),((-2.4,-.6,2.3),-.5)):
            s.grp(p,(0,a,.2));s.tube(line(2.9,24,.1),[.12+.42*math.sin(pi*j/23)**.7-(.07 if j%4==0 else 0) for j in range(24)],mk);s.par=None
def spherule(s,c):
    s.ball((0,.4,0),3.2,s.mat(c,alpha=.32,bump=.3),.04,1);m=s.mat(sh(c,1.1),c2=sh(c,.7),bump=.4)
    for i in range(75):
        p=V((s.R.gauss(0,1),s.R.gauss(0,1),s.R.gauss(0,1))).normalized()*2.6*s.R.random()**.4;s.ball(p+V((0,.3,0)),s.rnd(.3,.44),m,sub=3)
def cups(s,c):
    m=s.mat(c,c2=sh(c,.7),bump=.5,scale=2);md=s.mat(sh(c,.45),bump=.2)
    import bmesh
    me=bpy.data.meshes.new('q');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=5,radius=1)
    for v in b.verts:
        k=max(0,-v.co.y-.2);v.co.y+=k*1.35;v.co*=1+.05*noise.noise(v.co*2)
    b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    P=[];t=0
    while len(P)<13 and t<4000:
        t+=1;p=V((s.rnd(-3.4,3.4),s.rnd(-.6,1.8),s.rnd(-3.2,3.2)))
        if all((p-q).length>1.55 for q in P):P.append(p)
    for i,p in enumerate(P):
        o=s.add(me,m,p,(s.rnd(-.7,.7),0,s.rnd(-.8,.8)),s.rnd(.85,1.05));
        if i%2:s.ball(p+V((0,-.02,0)),.2,md)
    s.ball((0,3,0),4.3,s.mat('#dfe9c0',alpha=.12,bump=.3),.1,2)
# ---- parasites
def rbcme(s):
    if 'rbc' in s.g:return s.g['rbc']
    import bmesh;me=bpy.data.meshes.new('r');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=5,radius=1)
    for v in b.verts:
        q=math.hypot(v.co.x,v.co.z);v.co.y=(1 if v.co.y>0 else -1)*.5*math.sqrt(max(0,1-q*q))*(.32+1.9*q*q-1.2*q**4)
    b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));s.g['rbc']=me;return me
def blood(s,kind='ring',n=9):
    m=s.mat('#e0483f',c2='#b92c2c',bump=.15,rough=.3);mi=s.mat('#6a2bd1',bump=.2);mc=s.mat('#ff4fa0',bump=0);mt=s.mat('#ef6a5e',alpha=.5,bump=.1)
    P=[];t=0
    while len(P)<n and t<5000:
        t+=1;p=V((s.rnd(-3.5,3.5),s.rnd(-.3,3),s.rnd(-3.4,3.4)))
        if all((p-q).length>2.15 for q in P):P.append(p)
    P.sort(key=lambda p:p.y)
    for i,p in enumerate(P):
        inf=kind and i in(0,1,3,4);s.grp(p,(s.rnd(-.4,.4),0,s.rnd(-.4,.4)),1.28);s.add(rbcme(s),m)
        if inf and kind=='ring':
            for d in([(.3,.25)] if i else[(.35,.25),(-.35,-.2)]):
                Q=[V((d[0]+.25*math.cos(a),-.5,d[1]+.25*math.sin(a))) for a in[j*2*pi/16 for j in range(17)]];s.tube(Q,.06,mi,cap=False,res=3);s.ball((d[0]+.25,-.54,d[1]+.1),.12,mc,sub=3)
        if inf and kind=='amib':s.ball((.1,-.42,.05),.52,mi,.75,i,f=1.25,sub=5).scale.y=.18;s.ball((.35,-.56,.3),.13,mc,sub=3)
        if inf and kind=='bande':
            for x in range(-5,6):s.ball((x*.14,-.42,0),.2,mi,sub=3)
            s.ball((.1,-.6,.05),.12,mc,sub=3)
        if inf and kind=='croix':
            for a in range(4):
                o=s.ball((.27*math.cos(a*pi/2+.7),-.5,.27*math.sin(a*pi/2+.7)),1,mi);o.scale=(.27,.12,.13);o.rotation_euler=(0,-(a*pi/2+.7),0);s.ball((.44*math.cos(a*pi/2+.7),-.58,.44*math.sin(a*pi/2+.7)),.08,mc,sub=3)
    s.par=None
    if kind=='ring':
        s.grp((.3,-1.6,-1.2),(0,-.35,.2));s.tube(line(3.0,16,-.75),[.12+.38*math.sin(pi*(j+.6)/16.2)**.8 for j in range(16)],mi);s.ball((0,-.4,-.75),.26,mc);s.par=None
def flagb(s,c,n=2,L=6,R=.42,micro=0,rbc=1):
    if rbc:blood(s,None,6)
    m=s.mat(c,c2=sh(c,.7),bump=.3);mm=s.mat(sh(c,1.3),bump=.1);mn=s.mat('#ff5fa8',bump=.1)
    for p,a,z in(((-.2,-1.8,1),.35,1),((.7,-1.3,-2),-.25,.85))[:n]:
        s.grp(p,(.1,a,.1),z);P=line(L,30,0,.55,1.6);
        if micro:s.tube(P,[R*(.35+.65*min(1,(29-j)/14)) for j in range(30)],m);s.par=None;continue
        s.tube(P,[R*(.12+math.sin(pi*(j+.5)/31)**.7) for j in range(30)],m)
        W=[P[j//4].lerp(P[min(29,j//4+1)],(j%4)/4)+V((0,-.1,.42+.26*math.sin(j*.24))) for j in range(120)]+[P[-1]+V((.07*j,0,.3+.28*math.sin(28.6+j*.24))) for j in range(1,26)]
        s.tube(W,.07,mm,res=3)
        for j in range(29):
            pass
        s.ball(P[15]+V((0,-.3,0)),.27,mn);s.ball(P[1]+V((.1,-.12,0)),.12,mn);s.par=None
def amast(s,c):
    cell(s,c,'am',R=3.5);m=s.mat(sh(c,1.1),bump=.2);s.grp((2.5,-1.5,2.7),(0,.5,0),.8);P=line(2.6,16,.15);s.tube(P,[.1+.32*math.sin(pi*(j+.5)/16) for j in range(16)],m);s.tube([P[0]+V((-.22*j,0,.25*math.sin(j*.9))) for j in range(11)],.05,m,res=3);s.par=None
def cresc(s,c,n=7,gut=0):
    m=s.mat(c,c2=sh(c,.7),bump=.35);mn=s.mat('#7a3fd0')
    def one():s.tube(line(3.2,18,.7),[.1+.62*math.sin(pi*((j+.5)/18)**.8)**.9 for j in range(18)],m);s.ball((.35,-.42,.62),.3,mn)
    for p,a in(((-1.8,0,1.7),.5),((1.7,.2,1.1),2.4),((-1.0,-.2,-1.4),-.5),((2.0,.9,-2.2),1.2),((-3.4,2.5,-2.4),2),((.2,2.8,3.6),.1),((3.6,3,3.3),3.6))[:n]:s.grp(p,(.1,a,.2),1.05);one()
    s.par=None
def amoeba(s,c,rbc=1,acan=0,flag=0):
    import bmesh
    lob=[((1,0,.75),1.25),((-.8,0,1),.9),((-1,0,-.45),1.15),((.3,0,-1),1.2),((1,0,-.5),.75),((.1,0,1),.45)];L=[(V(d).normalized(),h) for d,h in lob]
    def body(q,sub,k):
        me=bpy.data.meshes.new('a');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1)
        for v in b.verts:
            n=v.co.normalized();r=1.75+sum(h*math.exp(7*(n.dot(d)-1)) for d,h in L)+.16*noise.noise(n*2.2);r*=q;v.co=V((n.x*r,n.y*r*.42,n.z*r))
        b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));return me
    s.add(body(1.12,6,0),s.mat(sh(c,1.25),alpha=.4,bump=.3,scale=1.6),(0,.2,0));s.add(body(.86,6,0),s.mat(c,c2=sh(c,.62),bump=1,scale=3.2,rough=.5),(0,.45,0))
    mn=s.mat('#8a5ad8',c2='#5a2fa8',bump=.4);o=s.ball((-.45,-.42,.35),1,mn);o.scale=(.62,.3,.6);o=s.ball((-.45,-.7,.35),1,s.mat('#ffd9f0',bump=0));o.scale=(.13,.08,.13)
    mv=s.mat('#fff3dc',alpha=.4,bump=0)
    for p,r in(((.75,-.45,.5),.3),((-1.25,-.35,-.25),.26),((.1,-.45,-.95),.34),((1.5,-.3,1.1),.22),((-.7,-.35,1.3),.2)):
        if not rbc:s.ball(p,r,mv)
    if rbc:
        mr=s.mat('#e23a36',bump=.1)
        for p in((.75,-.62,.6),(.65,-.6,-.35),(1.6,-.42,1.15),(-1.35,-.5,-.3),(.15,-.6,-1.45),(-.6,-.5,1.45)):s.add(rbcme(s),mr,p,(s.rnd(-.5,.5),0,s.rnd(-.5,.5)),.42)
    if acan:
        for i in range(46):
            a=i*2*pi/46+s.rnd(-.05,.05);n=V((math.cos(a),0,math.sin(a)));r=(1.75+sum(h*math.exp(7*(n.dot(d)-1)) for d,h in L))*1.08;s.tube([n*r+V((0,.2,0)),n*(r+s.rnd(.35,.65))+V((0,s.rnd(-.2,.3),0))],[.13,.02],s.mat(sh(c,1.15),bump=0),res=3)
    if flag:
        for d in(-.25,.25):s.tube([V((.1+d+.22*math.sin(j*.45+d*4)+d*j*.05,.1,2.2+.1*j)) for j in range(28)],.055,s.mat(sh(c,1.3),bump=0),res=3)
def giard(s,c):
    m=s.mat(c,c2=sh(c,.72),bump=.35);me=s.mat(sh(c,1.25,.8),bump=.1);mk=s.mat('#8a3fd6',bump=0)
    def one():
        s.tube([V((0,0,1.9-.25*j)) for j in range(18)],[1.62*math.sin(pi*min(1,((j+1.4)/15))**.72)**.8 if j<13 else .42-.07*(j-13) for j in range(18)],m,res=10)
        for d in(-1,1):
            o=s.ball((d*.62,-1.25,.75),1,me);o.scale=(.42,.25,.56);s.ball((d*.6,-1.47,.72),.19,mk)
            for z,l,sg in((1.4,2.2,1),(.1,2.3,-.35),(-1.2,2.0,-1),(-2.0,1.8,-1.6)):
                s.tube([V((d*(1.2 if z>-1 else .45)+d*l*j/12*(.9 if z>-1.5 else .35),-.1,z+sg*l*j/12*.7+.2*math.sin(j*.8))) for j in range(13)],[.075-.004*j for j in range(13)],m,res=3)
        s.tube([V((-.5,-1.2,-.62)),V((0,-1.42,-.5)),V((.5,-1.2,-.4))],.08,mk,res=3);s.tube([V((0,-1.45,.9)),V((0,-1.4,-.4)),V((0,-1.0,-1.5))],.045,mk,res=3)
    s.grp((-.5,0,.6),(.1,.2,.25),1.15);one();s.grp((2.8,3.5,-2.6),(.2,-.5,-.6),.62);one();s.par=None
def pear(s,c,n=4,cil=0):
    m=s.mat(c,c2=sh(c,.72),bump=.4);mn=s.mat('#8a3fd6')
    def one():
        s.tube([V((0,0,1.7-.27*j)) for j in range(17)],[1.25*math.sin(pi*min(1,(j+1.2)/12.5)**.75)**.8 if j<11 else .3-.045*(j-11) for j in range(17)],m,res=9);s.ball((0,-1.02,.75),.42,mn)
        for i in range(n):
            a=(i-(n-1)/2)*.42;s.tube([V((a*.5+math.sin(a)*2.6*j/14+.16*math.sin(j*.9+i),-.1,1.75+math.cos(a)*2.3*j/14)) for j in range(15)],[.075-.003*j for j in range(15)],m,res=3)
        s.tube([V((1.05+.28*math.sin(j*1.1),-.35,1.3-.24*j)) for j in range(12)],.1,s.mat(sh(c,1.3)),res=3)
    s.grp((-.7,0,-.1),(.1,.3,.2),1.15);one();s.grp((2.5,2.6,-1.5),(.1,-.6,-.4),.75);one();s.par=None
def oocyst(s,c,n=4,sz=1.05,num=6):
    m=s.mat(c,bump=.3,c2=sh(c,.7));mt=s.mat(sh(c,1.5,.6),alpha=.24,bump=.1)
    P=[(-1.9,0,1.6),(1.7,.3,1.2),(-.3,-.2,-1.6),(-3.3,2.6,-1.5),(3,2.4,-2.2),(.3,3,3.6)][:num]
    for p in P:
        s.grp(p,s.rr(),sz);s.ball((0,0,0),1.28,mt)
        for i in range(n):
            a=i*2*pi/n;s.grp(V(p)+V((.45*math.cos(a),0,.45*math.sin(a)))*sz,(0,a,.5),sz);s.tube(line(1.05,9,.22),[.07+.2*math.sin(pi*(j+.5)/9) for j in range(9)],m)
    s.par=None
def worm(s,c,R=.42,style='s',ring=1,egg=1,tail=.15,head='rond',n=1,eggc='#ffe9bf',L=1):
    m=s.mat(c,c2=sh(c,.78),bump=.25,scale=2)
    def path(k):
        P=[];N=90
        for i in range(N):
            t=i/(N-1)
            if style=='s':P.append(V(((t-.5)*8.6*L,math.sin(t*5)*.4,1.75*math.sin(t*5.2+.4)*(1-.2*t))))
            if style=='spire':a=t*3.6*2*pi;r=.5+2.6*t;P.append(V((r*math.cos(a),.25*math.sin(a*2.3),r*math.sin(a))))
            if style=='fouet':
                if t<.6:a=t/.6*2.2*2*pi;r=2.7-1.7*t;P.append(V((-1+r*math.cos(a)*.9,.3*math.sin(a*1.7),.8+r*math.sin(a)*.8)))
                else:u=(t-.6)/.4;P.append(V((-1+1.68*.9+ (2.6*u),0,.8+ .0 -3.6*u*u*.9+1.0*math.sin(u*pi)*.4)))
            if style=='c':a=-.4+t*3.9;P.append(V((2.6*math.cos(a),0,2.5*math.sin(a))))
            if style=='noeud':a=t*2*pi*1.6;P.append(V((3.0*math.sin(a*1.0)*(1-.2*t),.7*math.cos(a*2.1),2.6*math.sin(a*1.9+.5))))
        return P
    P=path(0);N=len(P);rs=[]
    for i in range(N):
        t=i/(N-1);r=R*min(1,.35+5*t if head=='rond' else 1)*(1 if t<.8 else 1-(1-tail)*((t-.8)/.2)**1.3)
        if style=='fouet':r=R*.27 if t<.58 else R*(.27+.73*min(1,(t-.58)/.1))
        rs.append(r*(1+(.035*math.sin(i*2.1) if ring else 0)))
    s.grp((0,0,.2),(.1,.1,0),1);s.tube(P,rs,m,res=9)
    if head=='levres':
        for a in range(3):s.ball(P[0]+V((-.1,.2*math.cos(a*2.09),.2*math.sin(a*2.09))),R*.55,m)
    if head=='crochet':
        d=(P[0]-P[2]).normalized();s.ball(P[0]+d*R*.6,R*1.15,m);mk=s.mat('#3b1405',bump=0,rough=.2);s.ball(P[0]+d*R*1.35+V((0,-.12,0)),R*.72,mk)
        for q in(-.16,.16):s.tube([P[0]+d*R*1.7+V((0,-.3,q-.02)),P[0]+d*R*2.1+V((0,-.42,q)),P[0]+d*R*2.0+V((0,-.5,q*.3))],[.09,.06,.01],s.mat('#fff2cf',bump=0),res=3)
    s.par=None
    if egg:
        me=s.mat(eggc,alpha=.4,bump=.3,scale=5);mi=s.mat(sh(c,1.1),bump=.3)
        for p,z in(((2.7,-.6,-2.6),.8),((-2.9,-.4,2.7),.68),((-2.5,1.5,-3),.6)):
            s.grp(p,(0,s.rnd(-.6,.6),.2),z);o=s.ball((0,0,0),1,me,.05 if egg!=2 else .16,2,f=6 if egg==2 else 1.3);o.scale=(1.35,1,1)
            if egg==3:
                for d in(-1,1):s.ball((d*1.35,0,0),.28,mi)
            for q in((-.35,0,.1),(.3,.1,.25),(.05,-.2,-.3),(.5,0,-.2)):s.ball(q,.42,mi,sub=3)
        s.par=None
def larvamuscle(s,c):
    mm=s.mat('#c94a45',c2='#8f2626',bump=.8,scale=1.5)
    for i in range(7):s.tube([V((-5.5,2.4+.3*(i%2),-4+1.35*i)),V((0,2.5,-4.1+1.35*i)),V((5.5,2.4,-3.9+1.35*i))],.66,mm)
    o=s.ball((0,.6,0),1,s.mat('#ffd9b0',alpha=.3,bump=.2));o.scale=(3.5,1.6,2.5);s.grp((0,-.3,0),(0,.3,0),.68);m=s.mat(c,c2=sh(c,.7));P=[]
    for i in range(80):
        t=i/79;a=t*2.7*2*pi;r=.55+2.5*t;P.append(V((r*math.cos(a)*1.15,.4*math.sin(a),r*math.sin(a)*.85)))
    s.tube(P,[.42*(.4+.6*min(1,i/20)) for i in range(80)],m,res=8);s.par=None
def fluke(s,c,cone=1,W=1):
    m=s.mat(c,c2=sh(c,.7),bump=.8,scale=2.4);import bmesh
    me=bpy.data.meshes.new('f');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=6,radius=1)
    for v in b.verts:
        z=v.co.z;w=(1.9*W*(1-.15*z)*(1 if z<.55 else max(.32,1-(z-.55)*2.2)));v.co=V((v.co.x*w,v.co.y*.42+.35*math.sin(z*2.2)-.12*v.co.x**2,z*3.6))
    b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));s.grp((0,0,0),(.1,.32,.15),1);s.add(me,m)
    d=s.mat(sh(c,.45),bump=.2);e=s.mat(sh(c,1.35),bump=.2)
    for z,r,y in((3.15,.27,-.42),(1.75,.4,-.62)):
        Q=[V((r*math.cos(a),y+.12,z+r*math.sin(a))) for a in[j*2*pi/20 for j in range(21)]];s.tube(Q,.12,e,cap=False,res=4);s.ball((0,y+.2,z),r*.8,d)
    for sg in(-1,1):
        s.tube([V((sg*(.2+.55*math.sin(pi*j/20)),-.36+.0*j-.12*math.sin(pi*j/20),1.3-.21*j)) for j in range(21)],.07,d,res=3)
        for j in range(3,18,2):s.tube([V((sg*(.2+.55*math.sin(pi*j/20)),-.42,1.3-.21*j)),V((sg*(1.25*W),-.18,1.05-.21*j))],[.055,.03],d,res=2)
    s.par=None
def schist(s,c,spine='bout'):
    m=s.mat(c,c2=sh(c,.72),bump=.9,scale=4);m2=s.mat('#ffd7a3',bump=.2);P=[V(((t-.5)*8.2,0,1.5*math.sin(t*4.4+.2)+.6)) for t in[i/59 for i in range(60)]]
    s.tube(P,[.35+.45*min(1,i/14)-.35*max(0,(i-48)/12) for i in range(60)],m,res=8)
    s.tube([q+V((.3,-.62-.1*math.sin(i*.5),.12+.45*math.sin(i*.16))) for i,q in enumerate(P)],.17,m2,res=5)
    me=s.mat('#ffe9bf',alpha=.42,bump=.1);mi=s.mat(sh(c,1.15))
    for p,z in(((2.2,-.6,-2.6),1.05),((-2.3,.2,-2.2),.8)):
        s.grp(p,(0,.5,.2),z);o=s.ball((0,0,0),1,me);o.scale=(1.45,.85,.85);o=s.ball((0,0,0),1,mi,.2,1);o.scale=(.95,.5,.5)
        s.tube([V((1.35,0,0)),V((1.85,0,.05))],[.14,.02],me) if spine=='bout' else s.tube([V((.8,0,.6)),V((1.0,0,1.25))],[.2,.03],me)
    s.par=None
def tape(s,c,hooks=1,eg=1,short=0):
    m=s.mat(c,c2=sh(c,.78),bump=.4,scale=1.5);md=s.mat(sh(c,.4),bump=.1);import bmesh
    P=[];N=5 if short else 24;q=V((-2.6,0,2.6));a=-1.1;w=.55
    s.ball(q,.92,m)
    for d in(-1,1):
        s.ball(q+V((d*.42,-.72,.12)),.32,md);r=.33;Q=[q+V((d*.42+r*math.cos(t),-.8,.12+r*math.sin(t))) for t in[j*2*pi/16 for j in range(17)]];s.tube(Q,.09,m,cap=False,res=3)
    if hooks:
        for j in range(16):
            t=j*2*pi/16;u=V((math.cos(t)*.42,math.sin(t)*.42,0));s.tube([q+V((0,0,.78))+u*.6,q+V((0,0,1.25))+u,q+V((0,0,1.12))+u*1.5],[.07,.06,.01],s.mat('#fff0c9',bump=0,rough=.2),res=2)
    me=bpy.data.meshes.new('p');b=bmesh.new();bmesh.ops.create_cube(b,size=2);bmesh.ops.bevel(b,geom=b.edges[:],offset=.3,segments=4,affect='EDGES');b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    p=q+V((.05,0,-1.0));ang=-pi/2
    for i in range(N):
        l=(.16+.021*i)*(4 if short else 1);wd=(.3+.043*i)*(1.6 if short else 1);d=V((math.cos(ang),.0,math.sin(ang)));p2=p+d*l*1.9
        s.add(me,m,(p+p2)/2,(0,-ang,0),(l*1.02,.2+.004*i,wd));p=p2;ang+=(.17 if i<9 else .13 if i<17 else .22) if not short else .12
    if eg:
        for z,k in(((-.2,-.3,.6),.7),((-3.1,.8,-2.9),.6)):s.ball(z,k*1.25,s.mat('#ffe2b0',alpha=.35,bump=.2));s.ball(z,k*.8,m,.1,1)
def hydat(s,c,multi_=0):
    if multi_:
        m=s.mat(c,alpha=.45,bump=.4)
        for i in range(42):
            p=V((s.R.gauss(0,1.25),s.rnd(-1.4,-.3),s.R.gauss(0,1.2)));s.ball(p,s.rnd(.28,.75),m,.1,i%5)
        s.ball((0,3.2,0),3.6,s.mat('#8c3b2a',bump=1,c2='#5e2218'),.3,2);return
    s.ball((0,.8,0),3.65,s.mat('#ffd9a8',alpha=.34,bump=.25),.05,1);s.ball((0,1.2,0),3.3,s.mat('#fff1d8',alpha=.14,bump=0),.03,1);mv=s.mat('#ffe9c4',alpha=.36,bump=.1);mp=s.mat(c,c2=sh(c,.7),bump=.3);P=[];t=0
    while len(P)<10 and t<6000:
        t+=1;r=s.rnd(.6,1.15);p=V((s.rnd(-2.4,2.4),s.rnd(-1,1.2),s.rnd(-2.4,2.4)))
        if p.length+r<3.1 and all((p-q[0]).length>(r+q[1])*.98 for q in P):P.append((p,r))
    for p,r in P:
        s.ball(p,r,mv)
        for j in range(7):s.ball(p+V((s.R.gauss(0,1),s.R.gauss(0,1),s.R.gauss(0,1))).normalized()*r*.55,r*.19,mp,sub=3).scale.z*=1.3
def arth(s,c,kind='acarien'):
    m=s.mat(c,c2=sh(c,.68),bump=.7,scale=2.2);d=s.mat(sh(c,.45),bump=.2)
    if kind=='acarien':
        o=s.ball((0,.2,-.3),1,m,.05,1);o.scale=(2.45,1.7,2.6)
        for i in range(9):
            z=-2.0+i*.42;w=2.35*math.sqrt(max(.05,1-((z+.3)/2.75)**2));s.tube([V((w*math.sin(a),.2-1.72*math.cos(a)*math.sqrt(max(.03,1-((z+.3)/2.6)**2)),z+.12*math.cos(a*2))) for a in[-1.1+.2*j for j in range(12)]],.055,d,res=2)
        o=s.ball((0,-.5,2.35),1,m);o.scale=(.62,.55,.6)
        L=[(-1.5,1.6,-2.5,2.9),(-.95,2.1,-1.5,3.7),(1.5,1.6,2.5,2.9),(.95,2.1,1.5,3.7),(-1.4,-1.9,-1.9,-3.1),(-.7,-2.4,-.8,-3.6),(1.4,-1.9,1.9,-3.1),(.7,-2.4,.8,-3.6)]
        for a,b,e,f in L:
            s.tube([V((a,-.5,b)),V(((a+e)/2,-.9,(b+f)/2+.1)),V((e,-.7,f))],[.33,.24,.13],m)
            s.tube([V((e,-.7,f)),V((e*1.18,-.6,f*1.08+.3)),V((e*1.3,-.5,f*1.0+(.2 if f>0 else -.8)))],.045,d,res=2)
        for i in range(12):
            x=((i%4)-1.5)*.7;z=-1.5+(i//4)*.75;s.tube([V((x,-1.25,z)),V((x*1.1,-2.0,z-.25))],[.09,.01],d,res=2)
    if kind in('pou','morpion'):
        w=1 if kind=='pou' else 1.45;h=1 if kind=='pou' else .72
        o=s.ball((0,.3,-1.3*h),1,m,.04,1);o.scale=(1.35*w,.85,2.1*h)
        for i in range(6):
            z=(-2.7+i*.52)*h;ww=1.36*w*math.sqrt(max(.05,1-((z+1.3*h)/(2.15*h))**2));s.tube([V((ww*math.sin(a),.3-.88*math.cos(a)*(ww/(1.36*w)),z)) for a in[-1.4+.2*j for j in range(15)]],.07,d,res=2)
        o=s.ball((0,.1,.95*h),1,m);o.scale=(.95*w,.75,.75);o=s.ball((0,0,2.15*h),1,m);o.scale=(.58,.5,.72)
        for g in(-1,1):
            s.ball((g*.5,-.2,2.25*h),.13,s.mat('#120603',bump=0,rough=.1));s.tube([V((g*.35,-.2,2.6*h)),V((g*.8,-.3,3*h)),V((g*1.25,-.3,3.1*h))],[.12,.1,.07],m,res=4)
            for z,e in((1.4,2.2),(.95,1.2),(.45,-.1)):
                s.tube([V((g*.7*w,-.1,z*h)),V((g*1.8*w,-.6,(z+e*.3)*h)),V((g*2.6*w,-.5,(z+e*.55)*h)),V((g*2.85*w,-.5,(z+e*.55+.55)*h))],[.27,.25,.2,.12],m);s.tube([V((g*2.85*w,-.5,(z+e*.55+.5)*h)),V((g*2.6*w,-.6,(z+e*.55+1.0)*h)),V((g*2.3*w,-.6,(z+e*.55+.95)*h))],[.1,.07,.01],d,res=3)
        s.tube([V((3.4,1.5,-4.5)),V((3.0,1.3,0)),V((3.5,1.6,4.8))],.16,d);s.tube([V((-3.5,2.2,-4.5)),V((-3.0,2,0)),V((-3.3,2.4,4.8))],.16,d)
    if kind=='puce':
        o=s.ball((0,.2,0),1,m,.04,2);o.scale=(2.4,1.0,1.75);o=s.ball((-2.2,0,.35),1,m);o.scale=(.75,.6,.72)
        for i in range(7):
            x=-1.4+i*.55;h=1.78*math.sqrt(max(.05,1-(x/2.45)**2));s.tube([V((x+.18*math.cos(a),.2-1.03*math.cos(a)*(h/1.8),h*math.sin(a))) for a in[-1.4+.2*j for j in range(15)]],.06,d,res=2)
        s.ball((-2.4,-.55,.5),.14,s.mat('#120603',bump=0))
        for x,q in((-1.4,.7),(-.5,.95),(.7,1.5)):s.tube([V((x,-.7,-1)),V((x+.7*q,-1,-1.9*q)),V((x-.35*q,-1,-2.5*q)),V((x+.6*q,-1,-3.0*q))],[.34*q,.26*q,.14*q,.07],m)
        s.tube([V((-2.7,-.1,-.05)),V((-3.0,-.2,-1.0))],[.14,.05],d)
def long(s,c):# Demodex
    m=s.mat(c,c2=sh(c,.7),bump=.4);s.grp((0,0,0),(.1,.6,.1));P=line(7.4,60,0,.12,1);s.tube(P,[(.75 if i<18 else .75-.55*(i-18)/42)*(1+(.05*math.sin(i*2.6) if i>18 else 0))*(.6+.4*min(1,i/5)) for i in range(60)],m,res=9)
    for i in range(4):
        for g in(-1,1):s.tube([P[4+i*4]+V((0,-.3,g*.55)),P[4+i*4]+V((-.15,-.4,g*1.2))],[.26,.13],m)
    s.par=None
def cilie(s,c):
    m=s.mat(c,c2=sh(c,.72),bump=.5);o=s.ball((0,.2,0),1,m,.07,2);o.scale=(2.4,1.7,2.9);mn=s.mat('#8a3fd6');s.grp((.5,-1.5,0),(0,.6,0));s.tube(line(2.2,12,.45),.4,mn);s.par=None
    mh=s.mat(sh(c,1.35),bump=0)
    for q in fib(420):
        if q.y<.4:p=V((q.x*2.38,.2+q.y*1.68,q.z*2.88));s.tube([p,p+q*.35+V((.05,0,.14)),p+q*.6+V((.1,0,.36))],[.035,.03,.012],mh,res=1,cap=False)
