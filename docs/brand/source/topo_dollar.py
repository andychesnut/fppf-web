import math, random, os
SP=float(os.environ.get('SPACING','1.05')); LW=os.environ.get('LW','0.3'); RW=os.environ.get('RW','0.75'); OUT=os.environ.get('OUT','topo_full.svgfrag'); MID=os.environ.get('MID','m-full'); GREEN=os.environ.get('GREEN','1')=='1'
random.seed(7)
W,H=100,120
S=[(74,30),(66,16),(30,14),(28,32),(26,48),(46,52),(52,56),(62,61),(76,68),(72,82),(68,98),(32,98),(24,84)]
SPATH="M74 30 C66 16 30 14 28 32 C26 48 46 52 52 56 C62 61 76 68 72 82 C68 98 32 98 24 84"
def bez(p0,p1,p2,p3,n=40):
    out=[]
    for i in range(n+1):
        t=i/n; u=1-t
        out.append((u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0], u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1]))
    return out
cl=[]
for i in range(0,12,3): cl+=bez(S[i],S[i+1],S[i+2],S[i+3])
def dist_cl(x,y):
    return min((x-a)**2+(y-b)**2 for a,b in cl)**0.5
hills=[(31,27,6.5,1.0),(72,82,6.5,1.0),(49,55,5.5,0.7),(27,87,5,0.8)]
def hillsum(x,y):
    return sum(a*math.exp(-((x-cx)**2+(y-cy)**2)/(2*r*r)) for cx,cy,r,a in hills)
def height(x,y):
    d=dist_cl(x,y)
    w=1.3*math.sin(x*0.15+y*0.10)+0.7*math.sin(x*0.06-y*0.16+1.3)
    return d+w+5.5*hillsum(x,y)
N=1  # grid step in viewBox units
step=0.5
gx=int(W/step)+1; gy=int(H/step)+1
grid=[[height(i*step,j*step) for i in range(gx)] for j in range(gy)]
lo=min(min(r) for r in grid); hi=max(max(r) for r in grid)
levels=[lo+SP*k for k in range(1,int((hi-lo)/SP))]
segs=[]
def interp(p1,p2,v1,v2,t):
    f=(t-v1)/(v2-v1) if v2!=v1 else 0.5
    return (p1[0]+f*(p2[0]-p1[0]), p1[1]+f*(p2[1]-p1[1]))
for L in levels:
    for j in range(gy-1):
        for i in range(gx-1):
            v=[grid[j][i],grid[j][i+1],grid[j+1][i+1],grid[j+1][i]]
            p=[(i*step,j*step),((i+1)*step,j*step),((i+1)*step,(j+1)*step),(i*step,(j+1)*step)]
            idx=sum(1<<k for k in range(4) if v[k]>L)
            if idx in (0,15): continue
            e=[]
            for a,b in ((0,1),(1,2),(2,3),(3,0)):
                if (v[a]>L)!=(v[b]>L): e.append(interp(p[a],p[b],v[a],v[b],L))
            if len(e)==2: segs.append((e[0],e[1]))
            elif len(e)==4: segs.append((e[0],e[1])); segs.append((e[2],e[3]))
# join segments into polylines
from collections import defaultdict
key=lambda p:(round(p[0],3),round(p[1],3))
adj=defaultdict(list)
for k,(a,b) in enumerate(segs): adj[key(a)].append(k); adj[key(b)].append(k)
used=[False]*len(segs); lines=[]
for k in range(len(segs)):
    if used[k]: continue
    used[k]=True; a,b=segs[k]; line=[a,b]
    for direction in (0,1):
        while True:
            end=line[-1] if direction==0 else line[0]
            nxt=None
            for m in adj[key(end)]:
                if not used[m]: nxt=m; break
            if nxt is None: break
            used[nxt]=True; c,d=segs[nxt]
            other=d if key(c)==key(end) else c
            if direction==0: line.append(other)
            else: line.insert(0,other)
    lines.append(line)
def pl(line): 
    pts=line[::2]+([line[-1]] if len(line)%2==0 else [])
    return 'M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in pts)
def chaikin(pts,it=2):
    for _ in range(it):
        out=[pts[0]]
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            out+= [(0.75*x0+0.25*x1,0.75*y0+0.25*y1),(0.25*x0+0.75*x1,0.25*y0+0.75*y1)]
        out.append(pts[-1]); pts=out
    return pts
def pl2(line):
    pts=chaikin(line[::3]+[line[-1]])
    return 'M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in pts)
MINLEN=int(os.environ.get('MINLEN','24'))
paths=' '.join(pl2(l) for l in lines if len(l)>MINLEN)
# green relief cells (run-length rects) for the upper heights
rects=[]
for thr,op in ((0.45,0.38),(0.7,0.5)):
    for j in range(gy-1):
        i=0
        while i<gx-1:
            if hillsum(i*step,j*step)>thr:
                s0=i
                while i<gx-1 and hillsum(i*step,j*step)>thr: i+=1
                rects.append(f'<rect x="{s0*step:.1f}" y="{j*step:.1f}" width="{(i-s0)*step:.1f}" height="{step+0.05:.2f}" fill-opacity="{op}"/>')
            i+=1
green=''.join(f'<circle cx="{cx}" cy="{cy}" r="{r*1.9:.1f}" fill="url(#GRAD)" opacity="{0.75*a:.2f}"/>' for cx,cy,r,a in hills)
# river: offset centreline, middle stretch only
rv=[]
for i in range(10,150):
    (x0,y0),(x1,y1)=cl[i-1],cl[i+1]
    nx,ny=-(y1-y0),(x1-x0); n=math.hypot(nx,ny) or 1
    o=1.4*math.sin(i*0.16)
    rv.append((cl[i][0]+o*nx/n, cl[i][1]+o*ny/n))
river='M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in rv)
mask=f'<mask id="MASKID"><rect width="100" height="120" fill="black"/><path d="{SPATH}" fill="none" stroke="white" stroke-width="24"/><rect x="45.5" y="5" width="9" height="110" fill="white"/></mask>'
def full(mid,ink='#d9c28f',ground='#16140f',green_col='#7c9a3a',river_col='#3f97c2'):
    m=mask.replace('MASKID',mid)
    return f'''{m}<g mask="url(#{mid})"><rect width="100" height="120" fill="{ground}"/>{('<radialGradient id="'+mid+'-g"><stop offset="0" stop-color="'+green_col+'" stop-opacity="0.85"/><stop offset="1" stop-color="'+green_col+'" stop-opacity="0"/></radialGradient>'+green.replace('GRAD',mid+'-g')) if GREEN else ''}
<path d="{paths}" fill="none" stroke="{ink}" stroke-width="{LW}" stroke-linecap="round" stroke-linejoin="round"/>
<path d="{river}" fill="none" stroke="{river_col}" stroke-width="{RW}" stroke-linecap="round"/></g>
<path d="{SPATH}" fill="none" stroke="{ink}" stroke-width="0.6" transform="translate(0,0)" opacity="0"/>'''
open(OUT,'w').write(full(MID))
print(len(lines), len(paths)//1000,'k chars', len(rects),'rects')
