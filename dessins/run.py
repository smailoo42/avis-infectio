import sys,os,time,traceback;sys.path.insert(0,'/home/claude/r3')
from scenes import *
import zlib
w,n=int(sys.argv[1]),int(sys.argv[2]);ids=sys.argv[3].split(',') if len(sys.argv)>3 and sys.argv[3] else list(X)
for i,k in enumerate(ids):
    if i%n!=w:continue
    o=f'/home/claude/r3/out/{k}.png'
    if os.path.exists(o) and len(sys.argv)<=3:continue
    try:
        t=time.time();s=Sc(zlib.crc32(k.encode())%9999);X[k](s);s.render(o,int(sys.argv[4]) if len(sys.argv)>4 else None);print('T',k,round(time.time()-t),flush=True)
    except Exception:print('ERR',k,traceback.format_exc()[-400:],flush=True)
