import bpy,math,random,colorsys
from mathutils import Vector as V, Matrix, Euler, noise
pi=math.pi
C=bpy.context
def hx(h,a=1):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in c)+(a,)
def sh(h,l=1,s=1,dh=0):
    h=h.lstrip('#');r,g,b=[int(h[i:i+2],16)/255 for i in(0,2,4)];H,L,S=colorsys.rgb_to_hls(r,g,b)
    r,g,b=colorsys.hls_to_rgb((H+dh)%1,max(0,min(1,L*l)),max(0,min(1,S*s)));return '#%02x%02x%02x'%(int(r*255),int(g*255),int(b*255))
class Sc:
    def __init__(s,seed):
        bpy.ops.wm.read_factory_settings(use_empty=True);s.R=random.Random(seed);s.sc=bpy.context.scene;s.m={};s.par=None
        r=s.sc.render;r.engine='CYCLES';c=s.sc.cycles;c.device='CPU';c.samples=28;c.use_adaptive_sampling=True;c.adaptive_threshold=.06
        c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.transparent_max_bounces=12;c.caustics_reflective=False;c.caustics_refractive=False
        r.resolution_x=r.resolution_y=560;r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.threads_mode='FIXED';r.threads=1
        s.sc.view_settings.view_transform='Standard'
        w=bpy.data.worlds.new('w');s.sc.world=w;w.use_nodes=True
        bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground');bg.inputs[0].default_value=(.55,.6,.8,1);bg.inputs[1].default_value=.35
        cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);s.sc.collection.objects.link(co);co.location=(0,-14,0);co.rotation_euler=(pi/2,0,0);cam.lens=50;cam.sensor_width=36;s.sc.camera=co
        cam.dof.use_dof=True;cam.dof.focus_distance=13.3;cam.dof.aperture_fstop=.35
        for loc,e,z,col in[((-5,-7,7),900,4,(1,.96,.9)),((7,4,3),900,3,(1,.8,.9)),((-7,3,-4),500,4,(.6,.75,1)),((4,-9,-3),130,6,(1,1,1))]:
            l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=z;l.color=col;o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=(V((0,0,0))-V(loc)).to_track_quat('-Z','Y').to_euler();s.sc.collection.objects.link(o)
        s.g={}
    def mat(s,c,rough=.38,bump=.25,scale=3,sss=.25,alpha=1,c2=None,metal=0,glow=0):
        k=(c,rough,bump,scale,sss,alpha,c2,glow)
        if k in s.m:return s.m[k]
        m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');i=b.inputs
        i['Base Color'].default_value=hx(c);i['Roughness'].default_value=rough;i['Subsurface Weight'].default_value=sss;i['Subsurface Radius'].default_value=(.5,.3,.3);i['Coat Weight'].default_value=.25;i['Coat Roughness'].default_value=.2
        if glow:i['Emission Color'].default_value=hx(c);i['Emission Strength'].default_value=glow
        if bump or c2:
            t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=4
            tc=n.nodes.new('ShaderNodeTexCoord');n.links.new(tc.outputs['Object'],t.inputs['Vector'])
            if bump:
                p=n.nodes.new('ShaderNodeBump');p.inputs['Strength'].default_value=bump;p.inputs['Distance'].default_value=.12;n.links.new(t.outputs[0],p.inputs['Height']);n.links.new(p.outputs[0],i['Normal'])
            if c2:
                r=n.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=hx(c2);r.color_ramp.elements[0].position=.36;r.color_ramp.elements[1].color=hx(c);r.color_ramp.elements[1].position=.62;n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],i['Base Color'])
        if alpha<1:# enveloppe translucide : bords plus opaques
            lw=n.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.35;mp=n.nodes.new('ShaderNodeMapRange');mp.inputs[3].default_value=alpha*.35;mp.inputs[4].default_value=min(1,alpha*2.2);n.links.new(lw.outputs['Facing'],mp.inputs[0]);n.links.new(mp.outputs[0],i['Alpha']);i['Subsurface Weight'].default_value=0
        s.m[k]=m;return m
    def add(s,me,mt,loc=(0,0,0),rot=(0,0,0),sc=1,mod=None):
        o=bpy.data.objects.new('o',me);s.sc.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=(sc,)*3 if isinstance(sc,(int,float)) else sc
        if not me.materials:me.materials.append(mt)
        o.material_slots[0].link='OBJECT';o.material_slots[0].material=mt
        if s.par:o.parent=s.par
        return o
    def grp(s,loc=(0,0,0),rot=(0,0,0),sc=1,par=None):
        e=bpy.data.objects.new('e',None);s.sc.collection.objects.link(e);e.location=loc;e.rotation_euler=rot;e.scale=(sc,)*3
        if par:e.parent=par
        s.par=e;return e
    def sphme(s,sub=4,wob=0,sd=0,f=1.3,k='s'):
        key=(k,sub,wob,sd,f)
        if key in s.g:return s.g[key]
        import bmesh;me=bpy.data.meshes.new('s');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1)
        if wob:
            for v in b.verts:v.co*=1+wob*noise.noise(v.co*f+V((sd*7.3,sd*3.1,sd)))
        b.to_mesh(me);b.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));s.g[key]=me;return me
    def ball(s,p,r,mt,wob=0,sd=0,rot=(0,0,0),f=1.3,sub=4):return s.add(s.sphme(sub,wob,sd,f),mt,p,rot,r)
    def tube(s,pts,r,mt,cap=True,res=6,smooth=True):
        """pts: points ; r: rayon ou liste"""
        rs=r if isinstance(r,(list,tuple)) else[r]*len(pts)
        cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=res;cu.use_fill_caps=False
        P=[V(p) for p in pts];n=len(P)
        if cap:# bouts ronds
            def ends(a,b,ra):
                d=(a-b).normalized();return[(a+d*ra*math.sin(t),max(ra*math.cos(t),.001)) for t in(pi/2,1.35,1.1,.8,.45,.2)]
            e0=ends(P[0],P[1],rs[0]);e1=ends(P[-1],P[-2],rs[-1]);Q=e0+list(zip(P,rs))+e1[::-1]
        else:Q=list(zip(P,rs))
        sp=cu.splines.new('POLY');sp.points.add(len(Q)-1)
        for i,(p,rr) in enumerate(Q):sp.points[i].co=(*p,1);sp.points[i].radius=rr
        sp.use_smooth=True
        return s.add(cu,mt)
    def rnd(s,a,b):return s.R.uniform(a,b)
    def rr(s):return tuple(s.rnd(0,2*pi) for _ in range(3))
    def fit(s):
        """cadre tout le dessin, sans rien couper au bord"""
        bpy.context.view_layer.update();x0=z0=9;x1=z1=-9
        for o in s.sc.objects:
            if o.type not in('MESH','CURVE'):continue
            for c in o.bound_box:
                p=o.matrix_world@V(c);d=p.y+14
                if d>.5:x=p.x/d;z=p.z/d;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)
        e=max(x1-x0,z1-z0)/2;cam=s.sc.camera.data;cam.lens=max(26,min(58,.485*36/e));k=cam.lens/36;cam.shift_x=(x0+x1)/2*k;cam.shift_y=(z0+z1)/2*k
    def render(s,path,samples=None):
        s.fit()
        if samples:s.sc.cycles.samples=samples
        s.sc.render.filepath=path;bpy.ops.render.render(write_still=True)
def fib(n):
    g=pi*(3-5**.5);o=[]
    for i in range(n):
        z=1-2*(i+.5)/n;r=math.sqrt(1-z*z);o.append(V((r*math.cos(g*i),r*math.sin(g*i),z)))
    return o
