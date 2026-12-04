import math
SIL='M2 57 L10 45 L15 38 L19 33 L22 31 L25 35 L29 40 L32 37 L36 28 L40 18 L44 9 L48 16 L52 26 L57 40 L62 57 Z'
RIDGE=[(2,57),(10,45),(15,38),(19,33),(22,31),(25,35),(29,40),(32,37),(36,28),(40,18),(44,9),(48,16),(52,26),(57,40),(62,57)]
def ridge(x):
    if x<=RIDGE[0][0]: return RIDGE[0][1]
    for (x0,y0),(x1,y1) in zip(RIDGE,RIDGE[1:]):
        if x0<=x<=x1: return y0+(y1-y0)*(x-x0)/(x1-x0)
    return RIDGE[-1][1]
def line_pts(k, n, slope=0.22, wave=0.8):
    t=k/n
    pts=[]
    for i in range(0,129):
        x=i*0.5
        base=66-slope*x
        y=base+t*(ridge(x)-base)+wave*math.sin(x*0.33+k*0.9)*(1-t)*1.4
        pts.append((x,y))
    return pts
def path(pts): return 'M'+' '.join(f'{x:.1f} {y:.2f}' for x,y in pts)
def lines_svg(n, lw, top_acc=0, ink='currentColor', acc='var(--acc)'):
    ink_l=''.join(f'<path d="{path(line_pts(k,n))}" stroke="{ink}" stroke-width="{lw}"/>' for k in range(1,n))
    acc_l=''.join(f'<path d="{path(line_pts(k,n))}" stroke="{acc}" stroke-width="{lw*1.15:.2f}"/>' for k in range(1,n))
    return ink_l+f'<g clip-path="url(#summit)">{acc_l}</g>'
def bands_svg():
    e1=line_pts(5,10); e2=line_pts(8,10)
    def band(top,bot,fill):
        return f'<path d="{path(top)} L{" L".join(f"{x:.1f} {y:.2f}" for x,y in reversed(bot))} Z" {fill}/>'
    topline=[(x,-5) for x,_ in e1]; bottom=[(x,70) for x,_ in e1]
    return band(topline,e2,'fill="currentColor" fill-opacity="0.45"')+f'<g clip-path="url(#summit)">'+band(topline,e2,'fill="var(--acc)"')+'</g>'+band(e2,e1,'fill="currentColor" fill-opacity="0.7"')+band(e1,bottom,'fill="currentColor"')
def sym(id_, body, outline_w, sh=22):
    return f'''<symbol id="{id_}" viewBox="0 0 64 64"><clipPath id="c-{id_}"><path d="{SIL}"/></clipPath><clipPath id="summit-{id_}"><rect x="0" y="0" width="64" height="{sh}"/></clipPath>
<g clip-path="url(#c-{id_})" fill="none" stroke-linecap="round">{body.replace("url(#summit)","url(#summit-"+id_+")")}</g>
<path d="{SIL}" fill="none" stroke="currentColor" stroke-width="{outline_w}" stroke-linejoin="round"/></symbol>'''
defs=''
defs+=sym('p-fine', lines_svg(16,0.7), 1.3)
defs+=sym('p-mid', lines_svg(10,1.15), 1.8)
defs+=sym('p-bold', lines_svg(6,2.2), 2.6)
defs+=sym('p-four', lines_svg(5,2.5), 2.7, 27)
defs+=sym('p-three', lines_svg(4,2.7), 2.8, 29)
gap=''.join(f'<path d="{path(line_pts(k,10))}" stroke="var(--bg)" stroke-width="2.2"/>' for k in (5,8))
hair=''.join(f'<path d="{path(line_pts(k,20))}" stroke="var(--bg)" stroke-width="0.45" stroke-opacity="0.5"/>' for k in range(1,20))
defs+=sym('p-bands', bands_svg()+hair+gap, 0.01)
open('peaks_defs.txt','w').write(defs)
ids=['p-bold','p-four','p-three']
row=lambda bg,col,acc,size: f'<div style="display:flex;gap:22px;padding:14px;background:{bg};color:{col};--bg:{bg};--acc:{acc}">'+''.join(f'<svg width="{size}" height="{size}"><use href="#{i}"/></svg>' for i in ids)+'</div>'
open('peakstest.html','w').write('<!doctype html><body style="margin:0"><svg width="0" height="0" style="position:absolute"><defs>'+defs+'</defs></svg>'+row('#f3f4f6','#15171a','#1d4ed8',150)+row('#0d0c0a','#d9c28f','#5aa2d0',80)+row('#ffffff','#15171a','#1d4ed8',16)+row('#ffffff','#15171a','#1d4ed8',32)+'</body>')
