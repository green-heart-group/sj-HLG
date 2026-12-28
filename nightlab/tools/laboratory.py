"""HLG late lab. All dimensions in metres. Cycles diffuse light baking, no screen-space shadows in the static pass.
 x spans the room, y runs from front entrance to tank, z is up. Engine coordinates x,z,-y.
"""
import bpy,bmesh,sys,os,json,struct,random,time,math
import mathutils as mu
import numpy as np
from pathlib import Path
from math import cos,sin,pi,sqrt,tau,atan2
from mathutils import Vector as V
rng=random.Random(11299);r=rng.random;pick=rng.choice
root=Path(__file__).resolve().parents[1]; stage=root/'bake';asset=root/'assets'
stage.mkdir(exist_ok=True)
start=time.time()
opt=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
testing='preview' in opt
SIZE=2048 if testing else 4096
SAMPLES=8 if testing else (96 if 'dark' in opt else 144)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
cp=bpy.context.preferences.addons['cycles'].preferences
if 'cpu' not in opt:
 try:
    cp.compute_device_type='OPTIX';cp.refresh_devices();count=0
    for d in cp.devices:
        d.use=d.type=='OPTIX'
        if d.use:count+=1;print('Cy device',d.name,flush=True)
    scene.cycles.device='GPU' if count else 'CPU'
 except Exception as e:print(e);scene.cycles.device='CPU'
scene.render.resolution_x=1080;scene.render.resolution_y=620;scene.render.resolution_percentage=100
scene.cycles.samples=SAMPLES;scene.cycles.use_denoising=True
scene.cycles.max_bounces=4;scene.cycles.diffuse_bounces=3;scene.cycles.glossy_bounces=1;scene.cycles.use_adaptive_sampling=True
scene.cycles.adaptive_threshold=.015
scene.cycles.sample_clamp_indirect=5
scene.render.image_settings.file_format='PNG'
scene.world=bpy.data.worlds.new('Rain on campus')
scene.world.use_nodes=True
bg=scene.world.node_tree.nodes['Background']
bg.inputs['Color'].default_value=(.10,.21,.39,1);bg.inputs['Strength'].default_value=.49
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
scene.view_settings.exposure=0.0
slot={};mats=[];mattr=[];colors=[]
def mat(name,c,kind=0,emit=0):
    srgb=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    rgb=[((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in srgb]
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree
    # Diffuse only for irradiance capture; specular response handled by Three.js.
    b=t.nodes.new('ShaderNodeBsdfDiffuse');b.inputs[0].default_value=(*rgb,1)
    if emit:
        b=t.nodes.new('ShaderNodeEmission');b.inputs[0].default_value=(*rgb,1);b.inputs[1].default_value=emit
    t.links.new(b.outputs[0],t.nodes['Material Output'].inputs['Surface'])
    slot[name]=len(mats);mats.append(m);colors.append(rgb);mattr.append([kind,emit,*rgb])
# surface key: 0 general, 1 plaster, 2 ceramic, 3 terrazzo, 4 tabletop, 5 wood, 6 steel, 7 chalk
for n,c,k in [
 ('plaster','b8b6a7',1),('mould','595f58',1),('slate','516462',1),('ceiling','999d91',1),('putty','c1c1ac',1),('tile','557970',2),('tiled','3b5756',2),('pool','b0c4b6',2),('floor','76847d',3),('base','354248',4),('black','22282c',4),('counter','46494b',4),('metal','647473',6),('iron','343c3d',6),('rust','70483b',6),('white','bac5ba',6),('nickel','a0abaa',6),('dark','11141b',0),('lock','3b5357',6),('locklight','5b7674',6),('wood','815239',5),('walnut','563a2e',5),('stool','916648',5),('door','3f5655',5),('cream','b9b698',0),('jacket','49546f',0),('red','8d2920',6),('board','254a43',7),('wallpaper','8e9b8b',1),('chalk','bbc4b1',0),('page','d5d0b4',0),('page2','bdb290',0),('blue','1a3b48',0),('green','30504a',0),('glass','315857',6),('amber','844122',6),('label','c8b591',0),('brass','b18c51',6),('vein','281f23',6),('wire','262930',0),('vine','132c2c',6),('shade','49585a',0),('teal','4c9282',0),('tankwater','164b4a',0)
]:mat(n,c,k)
mat('light','b7ffef',8,6.5);mat('exit','39ffa8',8,2.1);mat('redlamp','ff3422',8,12.0);mat('bulb','ffd68c',8,5.6);mat('poolglow','49f2c6',8,.8)
# Per-surface shaders have independent, persistent material codes. Lightmaps
# continue to encode incident light only, so a cap never paints the shelf.
for key,kind in {'lock':12,'locklight':12,'page':13,'page2':13,'cream':13,'label':17,'nickel':15,'brass':15,'metal':15,'iron':15,'counter':4,'putty':12,'door':12}.items():
    mattr[slot[key]][0]=kind
for key,hexcode in [('amber','983e15'),('walnut','773928'),('blue','225377'),('glass','5d968f'),('cream','ccdbd0'),('red','af3326'),('teal','389c89'),('metal','658995')]:
    mat('jar_'+key,hexcode,9)
    mat('vial_'+key,hexcode,14)
for key,hexcode in [('dark','302b24'),('red','9b3020'),('cream','e2d6b9'),('walnut','704d3a')]:mat('cap_'+key,hexcode,11)
for i in range(16):
    mat('tag'+str(i),'e6d5aa',10)
    mattr[-1][1]=i
mat('rack','9d6437',5);mat('bottom','363c3b',15)
mat('edge','4e5455',16);mat('bind','743327',18)
verts=[]; faces=[];indices=[];charts=[];maps=[];uvco=[]
def face(pts,m,chart,uv):
    off=len(verts)
    verts.extend([tuple(v) for v in pts]); faces.append(list(range(off,off+len(pts))))
    indices.append(slot[m]);maps.append(chart);uvco.append(uv)
rectuv=[(0,0),(1,0),(1,1),(0,1)]
def chart(w,h,density):
    charts.append((max(w,.008)*density,max(h,.008)*density));return len(charts)-1
def quad(pts,m,den=1.):
    v=[V(a)for a in pts]
    w,h=(v[1]-v[0]).length,(v[3]-v[0]).length
    face(pts,m,chart(w,h,den),rectuv)
def box(x,y,z,w,d,h,m,den=.75,rz=0):
    c=cos(rz);s=sin(rz)
    def point(i):
        u=w*(.5 if i&1 else -.5);v=d*(.5 if i&2 else -.5)
        return(x+u*c-v*s,y+u*s+v*c,z+h*(.5 if i&4 else -.5))
    pts=[point(i) for i in range(8)]
    for a in [(4,5,7,6),(2,3,1,0),(0,1,5,4),(3,2,6,7),(2,0,4,6),(1,3,7,5)]:
        quad([pts[i]for i in a],m,den)
def cyl(a,b,R,m,n=10,r2=None,cap=True,den=.49):
    if r2 is None:r2=R
    a=V(a);b=V(b);axis=(b-a);h=axis.length
    if h<.0001:return
    axis.normalize()
    u=V((0,0,1)) if abs(axis.z)<.95 else V((1,0,0));v=axis.cross(u).normalized();u=v.cross(axis).normalized()
    circ=[(cos(i*tau/n),sin(i*tau/n)) for i in range(n)]
    pts=[u*x+v*y for x,y in circ]
    lower=[a+w*R for w in pts];upper=[b+w*r2 for w in pts]
    idx=chart(tau*max(R,r2),h,den)
    for i in range(n):
        j=(i+1)%n;face([lower[i],lower[j],upper[j],upper[i]],m,idx,[(i/n,0),((i+1)/n,0),((i+1)/n,1),(i/n,1)])
    if cap:
        uv=[(.5+.5*x,.5+.5*y)for x,y in circ]
        face(lower[::-1],m,chart(2*R,2*R,den),uv[::-1]);face(upper,m,chart(2*r2,2*r2,den),uv)
def post(x,y,z,h,R,m,n=10):cyl((x,y,z),(x,y,z+h),R,m,n)
def tube(pts,R,m,n=8):
    for i in range(len(pts)-1):cyl(pts[i],pts[i+1],R,m,n,cap=False)
def power(name,pos,direction,energy,color,size,sizey=None,shape='AREA',angle=60):
    data=bpy.data.lights.new(name,shape);data.energy=energy;data.color=color
    if shape=='AREA':
        data.shape='RECTANGLE';data.size=size;data.size_y=sizey or size
    if shape=='SPOT':
        data.spot_size=math.radians(angle);data.spot_blend=.47
    if shape in ('POINT','SPOT'):data.shadow_soft_size=size
    if shape=='SUN':data.angle=size
    ob=bpy.data.objects.new(name,data);scene.collection.objects.link(ob);ob.location=pos
    ob.rotation_euler=V(direction).to_track_quat('-Z','Y').to_euler()
    return ob
def bottle(x,y,z,h,col=None):
    w=h*pick([.178,.205,.227]);col=col or pick(['glass','amber','amber','walnut','blue','cream'])
    cap='cap_'+pick(['dark','dark','red','cream','walnut'])
    body='jar_'+col;N=20 if h>.23 else 14
    label_no=(round(x*143)+round(y*47)+int(z*655))%16
    def ring(z1,z2,r1,r2,material,lid=False):
        cyl((x,y,z+h*z1),(x,y,z+h*z2),w*r1,material,N,r2=w*r2,cap=lid,den=.69)
    ring(0,.041,.89,1.,body)
    ring(.041,.639,1.,1.,body)
    ring(.639,.688,1.,.966,body)
    ring(.688,.788,.966,.5,body)
    ring(.788,.882,.5,.48,body)
    ring(.844,.867,.539,.539,body)
    ring(.87,.9,.59,.59,cap)
    ring(.9,.982,.63,.63,cap)
    ring(.982,1.,.63,.565,cap,True)
    if h>.105:
        ring(.179,.577,1.013,1.013,'tag'+str(label_no))
def port(x,y,z,dir=1,s=1.):
    post(x,y,z,.018*s,.048*s,'metal',18)
    cyl((x,y,z+.018*s),(x,y,z+.042*s),.04*s,'nickel',18,.022*s)
    path=[(x,y,z+.025*s),(x,y,z+.211*s)]
    for k in range(1,13):
        a=k*pi/12;path.append((x,y-.076*s*dir*(1-cos(a)),z+.211*s+.076*s*sin(a)))
    path.append((x,y-.152*s*dir,z+.192*s))
    tube(path,.0135*s,'nickel',16)
    post(x,y-.152*s*dir,z+.173*s,.033*s,.019*s,'metal',16)
    post(x,y-.152*s*dir,z+.177*s,.018*s,.0205*s,'nickel',16)
    post(x,y,z+.114*s,.045*s,.023*s,'metal',16)
    cyl((x-.044*s,y,z+.141*s),(x+.044*s,y,z+.141*s),.017*s,'nickel',12)
    box(x,y,z+.142*s,.155*s,.012*s,.017*s,'red',.4)
    for q in (-1,1):post(x+q*.071*s,y,z+.131*s,.022*s,.013*s,'rust',12)
def paper(x,y,z,theta=0,book=False):
    m=pick(['red','teal','walnut','blue']) if book else pick(['page','page2'])
    h=.04 if book else .004
    box(x,y,z+h*.5,.197,.266,h,m,.65,theta)
    if book:
        box(x,y,z+h+.001,.105,.070,.003,'page',.5,theta)
        box(x,y,z+h+.003,.054,.003,.003,'red',.4,theta)
    else:
        for i in range(5):box(x+i*.013*sin(theta),y-i*.013*cos(theta),z+h+.0008,.13,.002,.001,'slate',.35,theta)
def bench(x,y,s):
    top=.91;w=2.48;d=.843
    box(x,y,.1,w-.16,d-.108,.18,'base',.52);box(x,y,.5,w-.065,d-.055,.747,'lock',.65)
    box(x,y,top-.04,w,d,.08,'black',1.06)
    box(x,y,top-.013,w+.007,d+.006,.025,'counter',1.24)
    for sy in [-1,1]:
        box(x,y+sy*(d*.5+.003),top-.026,w+.009,.006,.008,'edge',.55)
        box(x,y+sy*(d*.5+.0025),top-.067,w,.005,.004,'edge',.5)
    box(x-s*(w*.5+.004),y,top-.027,.005,d+.006,.009,'edge',.65)
    for q in [-1,1]:
        yy=y+q*(d*.5-.02)
        for j in range(4):
            xx=x+(j-1.5)*.58
            box(xx,yy,.428,.561,.034,.515,'locklight',.6)
            box(xx,yy,.765,.561,.034,.127,'locklight',.6)
            box(xx,yy+.024*q,.77,.179,.026,.018,'metal',.42)
            box(xx+.21*(-1 if j%2 else 1),yy+.026*q,.478,.019,.033,.137,'metal',.33)
    xx=x-w*.5*s
    box(xx+.014*s,y,.477,.022,.69,.584,'locklight',.69)
    for zz in [.28,.32,.36,.4]:box(xx+.001*s,y,zz,.005,.37,.012,'iron',.26)
    box(xx+.001*s,y-.155,.651,.005,.125,.071,'label')
    # central service channel with sockets
    box(x,y+.21,top+.068,w-.16,.154,.136,'putty',.9)
    for q in [-1,1]:
        xx=x+q*.70
        box(xx,y+.128,top+.07,.18,.012,.09,'slate',.62)
        for k in [-1,1]:
            box(xx+k*.04,y+.118,top+.07,.053,.01,.045,'cream',.56)
            for j in (-1,1):box(xx+k*.04+j*.012,y+.112,top+.079,.006,.002,.011,'dark')
    box(x,y+.21,top+.142,w-.13,.16,.026,'black',.8)
    # sink insert
    xx=x+s*.76;yy=y-.107
    box(xx,yy,top+.005,.506,.328,.014,'metal',.8);box(xx,yy,top+.014,.466,.291,.008,'dark',.9)
    port(xx,y+.071,top)
    # reagent tray
    for i in range(4):bottle(x-s*(.3+i*.19)+r()*.026,y+.21,top+.156,.14+r()*.07)
    # test tube rack
    qx=x-s*.57
    for z0 in (.009,.094):box(qx,y-.096,top+z0,.36,.085,.014,'rack',.75)
    box(qx,y-.137,top+.045,.356,.008,.011,'rack',.5)
    for xf in (-.17,.17):
        cyl((qx+xf,y-.142,top+.097),(qx+xf,y-.146,top+.097),.005,'brass',9)
    for j in [-1,1]:box(qx+j*.174,y-.096,top+.053,.012,.092,.123,'stool',.72)
    for j in range(6):
        xx=qx+(j-2.5)*.051;zz=top+.152+r()*.046
        cyl((xx,y-.097,top+.019),(xx,y-.097,zz),.014,'vial_'+pick(['glass','amber','metal','teal','red']),14)
        post(xx,y-.097,zz,.005,.0165,'nickel',14)
    saved=rng.getstate()
    bottle(x-s*1.074,y+.21,top+.156,.336 if s>0 else .297,'amber' if s>0 else 'glass')
    bottle(x-s*.308,y-.222,top+.002,.244 if s>0 else .27,'blue' if s>0 else 'amber')
    rng.setstate(saved)
    if r()>.13:
        for i in range(2):paper(x+s*.026*i,y-.171,top+.006+i*.008,r()*.62-.31)
    if r()>.55:paper(x+s*.211,y-.139,top+.012,-.24,True)
    for dx in (-.65,.65):
        xx=x+dx+r()*.235-.11;yy=y-.725-r()*.29;rz=r()
        post(xx,yy,.496,.047,.169,'wood',20);post(xx,yy,.533,.027,.164,'stool',20)
        post(xx,yy,.341,.16,.038,'iron')
        for i in range(4):
            t=rz+i*pi/2
            a=(xx+cos(t)*.145,yy+sin(t)*.145,.022);b=(xx+cos(t)*.096,yy+sin(t)*.096,.50)
            cyl(a,b,.017,'metal',8);post(a[0],a[1],.006,.032,.021,'black')
        circ=[(xx+cos(i*tau/12)*.135,yy+sin(i*tau/12)*.135,.174)for i in range(13)]
        tube(circ,.011,'metal',6)
# Shell. Three banks of open windows on the west wall admit the exterior moonlight.
quad([(-4.4,-5.55,0),(4.4,-5.55,0),(4.4,5.45,0),(-4.4,5.45,0)],'floor',1.24)
quad([(4.4,-5.55,3.75),(-4.4,-5.55,3.75),(-4.4,5.45,3.75),(4.4,5.45,3.75)],'ceiling',.76)
for s,yy in [(1,5.45),(-1,-5.55)]:
    for z1,z2,m in [(0,.146,'base'),(.146,1.15,'tile'),(1.15,3.75,'plaster')]:
        pts=[(-4.4,yy,z1),(4.4,yy,z1),(4.4,yy,z2),(-4.4,yy,z2)]
        quad(pts if s==1 else pts[::-1],m,1.1 if s==1 else .65)
    box(0,yy-.02*s,1.15,8.8,.04,.065,'tiled')
for s,xx in [(1,4.4),(-1,-4.4)]:
    for z1,z2,m in [(0,.145,'base'),(.145,1.15,'tile'),(1.15 if s==1 else 3.07,3.75,'plaster')]:
        pts=[(xx,-5.55,z1),(xx,5.45,z1),(xx,5.45,z2),(xx,-5.55,z2)]
        quad(pts if s==-1 else pts[::-1],m,.86)
    box(xx-.02*s,-.05,1.15,.05,11,.065,'tiled')
for x in [-4.2,4.2]:
    for y in [-5.31,-1.93,1.43,5.24]:
        box(x,y,1.86,.412,.43,3.72,'plaster')
        box(x,y,.55,.42,.443,1.098,'tile')
        box(x,y,1.11,.43,.461,.039,'tiled')
for cy in (-3.59,-.25,3.29):
    sz=3.16 if cy<1 else 3.58
    box(-4.24,cy,1.131,.34,sz,.093,'putty')
    for b in range(5):
        yy=cy+sz*(b/4-.5);box(-4.32,yy,2.106,.097,.068,1.945,'iron')
        box(-4.253,yy,2.106,.021,.045,1.944,'metal')
        if b<4:box(-4.31,yy+sz/8,2.29,.058,.028,1.59,'iron',.61)
    for j in [1.193,1.46,2.53,2.61,3.059]:
        box(-4.321,cy,j,.073,sz,.052,'iron',.6)
    tube([(-4.14,cy-sz/2,3.15),(-4.14,cy+sz/2,3.15)],.025,'metal')
    for s in (-1,1):
        # folded curtains
        for k in range(11):
            yy=cy+s*(sz*.5-.043*k)
            xx=-4.085+.058*sin(k*1.73)
            h=2.10+.074*sin(k*.6)
            y2=yy-.22*s
            f=(.058*cos(k*1.8))
            pts=[(xx+.09,y2,3.08-h),(xx,yy,3.08),(xx+f,yy-s*.05,3.08),(xx+.09+f,y2-s*.05,3.074-h)]
            quad(pts if s<0 else pts[::-1],['jacket','slate','blue'][k%3],.72)
    power('Rain window',(-4.55,cy,2.20),(1,.27,-.29),82,(.32,.63,1.0),2.57,1.84)
# exterior moon casts the mullions across tile and wood
power('Moonlight',(-8,-6,5.6),(1,.56,-.48),2.52,(.33,.55,1.),.03,shape='SUN')
# doors and little windows
for s,yy in [(1,5.45),(-1,-5.55)]:
    c=3.076*s
    box(c,yy-.042*s,1.17,1.26,.08,2.34,'wood')
    box(c,yy-.087*s,1.15,1.085,.042,2.278,'door')
    for v in [-1,1]:
        box(c+v*.57,yy-.102*s,1.175,.075,.127,2.35,'iron')
        box(c+v*.51,yy-.119*s,1.15,.02,.015,2.2,'metal',.45)
    box(c,yy-.113*s,2.347,1.22,.137,.084,'iron')
    box(c,yy-.122*s,1.666,.746,.037,.817,'iron',1.05)
    box(c,yy-.146*s,1.666,.66,.026,.713,'glass',1.12)
    for i in range(4):
        box(c+(.5-i/3)*.66,yy-.164*s,1.665,.017,.019,.73,'iron',.54)
    for z in [1.31,1.665,2.01]:box(c,yy-.164*s,z,.65,.011,.015,'iron',.55)
    for z in [.219,.98]:box(c,yy-.121*s,z,.77,.027,.048,'lock')
    for k in range(7):box(c,yy-.122*s,.335+k*.038,.595,.025,.018,'iron',.49)
    box(c-.41*s,yy-.139*s,1.023,.089,.057,.186,'brass')
    box(c-.35*s,yy-.204*s,1.049,.18,.091,.033,'nickel')
    box(c,yy-.17*s,2.60,.532,.15,.226,'iron')
    box(c,yy-.25*s,2.595,.495,.017,.182,'redlamp' if s==1 else 'exit')
    power('Door warning',(c,yy-.34*s,2.64),(0,-s,-.4),28,(1,.065,.018) if s==1 else (.05,.8,.4),.23,shape='POINT')
# occult chalk drawing material receives irradiance via the same UV space
box(-.315,5.335,2.109,4.251,.105,1.82,'walnut',1.13)
box(-.315,5.266,2.109,4.168,.042,1.738,'board',1.58)
box(-.315,5.20,1.19,4.356,.315,.063,'white')
box(-.315,5.056,1.24,4.347,.023,.067,'metal')
box(-1.13,5.17,1.252,.178,.083,.055,'wood')
for x in(-1.59,-1.64,-.467,.84,1.286):cyl((x,5.175,1.25),(x+.068,5.164,1.25),.012,'chalk',8)
# clock, incident reports, and electrical switch
cyl((-3.20,5.415,2.74),(-3.2,5.297,2.74),.279,'black',40)
cyl((-3.20,5.289,2.74),(-3.2,5.271,2.74),.254,'cream',40)
box(-3.20,5.40,1.81,.878,.079,1.04,'walnut')
box(-3.20,5.351,1.81,.815,.027,.979,'wallpaper')
for x in (-2.635,2.04):
    box(x,5.368,1.537,.201,.103,.267,'locklight')
    for i in range(2):box(x-.047+i*.085,5.309,1.56,.068,.036,.107,'cream')
    tube([(x,5.365,1.67),(x,5.37,3.2),(3.08,5.37,3.2),(3.08,5.37,2.64)],.013,'metal')
# side wall service cabinet, labeled shelves
for k in range(5):
    cy=-3.86+k*1.782
    box(4.327,cy,1.43,.315,1.709,2.791,'base',.51)
    box(4.15,cy,1.75,.048,1.63,1.771,'tiled',.64)
    for s in (-1,1):
        box(3.945,cy+s*.401,.545,.315,.783,1.02,'locklight',.7)
        box(3.762,cy+s*.094,.754,.05,.026,.185,'metal',.35)
    for j in range(5):
        zz=1.05+j*.406;box(3.968,cy,zz,.52,1.701,.042,'metal',.57)
        if j<4:
            for t in range(5):
                yy=cy-.666+t*.291;xx=3.887+r()*.19
                if r()>.5:bottle(xx,yy,zz+.022,.254+r()*.108)
                else:
                    ht=.121+r()*.187;box(xx,yy,zz+.022+ht/2,.22,.206,ht,('bind' if pick(['walnut','cream','page2','teal','wood','red']) in ('red','walnut') else 'locklight'),.44)
                    box(xx-.113,yy,zz+.025+ht*.60,.009,.125,.042,'label',.34)
    for q in [-1,0,1]:
        box(3.73,cy+.823*q,1.865,.041,.045,1.635,'iron',.5)
        if q:box(3.94,cy+.835*q,1.369,.455,.027,2.738,'iron',.46)
    for q in [1.138,2.519]:box(3.733,cy,q,.043,1.702,.04,'iron',.44)
# under-window radiators
for cy in [-3.52,-.13,3.19]:
    for k in range(20):box(-4.24,cy-.942+k*.10,.541,.213,.074,.66,'metal',.385)
    for k in [.25,.84]:tube([(-4.20,cy-1.22,k),(-4.2,cy+1.22,k)],.035,'iron')
# experiment tables, left and right
for y in [-3.04,-.38,1.74]:
 for s in [-1,1]:
    bench(s*2.35,y,s)
# lectern partly visible on the left side at the entrance
box(-1.54,-4.823,.528,1.5,.751,1.056,'walnut')
box(-1.54,-4.823,1.07,1.611,.84,.073,'wood')
for k in range(4):paper(-1.38,-4.8,1.116+k*.011,-.1+k*.022)
# the ceramic bath occupies the back of the room. No water surface baked in.
cx=.234;cy=4.376;tw=3.432;td=1.29
box(cx,cy,.334,tw-.10,td-.12,.66,'tiled',.8)
box(cx,cy,.679,tw-.18,td-.17,.07,'tile',1.)
for s in (-1,1):
 box(cx+(tw/2-.069)*s,cy,.772,.138,td-.18,.415,'pool',1.24)
 box(cx,cy+(td/2-.061)*s,.55,tw,.122,.848,'pool',1.3)
 box(cx,cy+(td/2-.064)*s,.993,tw+.087,.175,.078,'putty',1.53)
 box(cx+(tw/2-.063)*s,cy,.992,.175,td-.308,.078,'putty',1.53)
for x in (-.896,.234,1.364):
 port(x,cy+.499,1.02,1,1.39)
 cyl((x,cy+.5,.99),(x,5.32,.99),.029,'iron')
box(.225,3.721,.724,.912,.021,.271,'red',1.15)
for x in [-.18,.63]:
 for z in [.641,.808]:box(x,3.697,z,.021,.022,.023,'nickel')
power("Basin",(.24,4.24,1.192),(0,.4,.5),16,(.22,.95,.82),.31,shape='POINT')
# ceiling beams, suspension, fluorescents
for yy in [-4.81,-1.8,1.57,4.86]:
    box(0,yy,3.59,8.8,.28,.31,'plaster',.61)
for xx in [-3.61,-3.42,3.48,3.62,3.81]:
    cyl((xx,-5.413,3.263),(xx,5.399,3.263),.039 if xx!=3.81 else .059,'iron',10)
    for y in [-4.81,-1.8,1.57,4.86]:
        cyl((xx,y,3.263),(xx,y+.058,3.263),.066,'rust',10)
        box(xx,y,3.436,.027,.03,.226,'metal',.4)
for i,yy in enumerate([-3.35,-.62,2.79,4.39]):
 for q in [-1,1]:
    if i==3 and q==1:continue
    xx=1.825*q if i<3 else -.16
    for j in [-1,1]:post(xx+j*.504,yy,3.17,.57,.011,'iron',6)
    box(xx,yy,3.175,1.38,.218,.09,'metal',.67)
    live=not(i==1 and q==-1 or i==2 and q==1)
    for k in (-1,1):
        cyl((xx-.651,yy+k*.058,3.107),(xx+.651,yy+k*.058,3.107),.021,'light' if live else 'slate',8)
    for j in [-1,1]:box(xx+.653*j,yy,3.115,.045,.21,.076,'putty',.5)
    if live:power('Fluorescent',(xx,yy,3.07),(0,0,-1),[27,29,23,22][i],(.61,.97,.89),1.22,.171)
# red emergency fixtures and pipes
for yy in [-3.52,1.29]:
    box(3.927,yy,2.985,.16,.42,.229,'iron')
    box(3.838,yy,2.99,.046,.375,.125,'redlamp')
    power('Safety light',(3.758,yy,3.),(-1,0,-.46),15,(1.,.049,.014),.117,shape='POINT')
# hanging cables
for i in range(8):
    y0=pick([-4.81,-1.8,1.57]);x0=(3.34+r()*.28)*pick([-1,1])
    length=.78+r()*1.33;fall=.13+r()*.63
    tube([(x0+sin(j*.4)*.08,y0+length*j/18.,3.26-sin(j/18*pi)*fall) for j in range(19)],.012,'wire',6)
# Fused roots spreading from the back door, modeled in the wall's penumbra.
for k in range(26):
    Y=5.222-r()*.037;x=pick([1.79,-2.47,2.51,3.69]);z=pick([1.21,3.05,.04,2.65])
    direction=pick([-1,1]);pts=[]
    n=9
    for i in range(n+1):
        pts.append((x,Y-.037*sin(i*.84),z))
        z=max(.02,min(3.38,z+direction*r()*.122))
        x+=r()*.138-.069
    for i in range(n):
        cyl(pts[i],pts[i+1],.016*(1-i/n)+.004,'vein',5,r2=.015*(1-(i+1)/n)+.003,cap=False,den=.4)
print('Mesh data',len(verts),len(faces),'charts',len(charts),flush=True)

# Atlas packing: individual metric charts for slabs, continuous side wall for every cylinder, 6px guard band at the production resolution.
def pack(step):
    pad=3 if testing else 6;rects=[]
    for i,(u,v)in enumerate(charts):
        w=max(3,math.ceil(u*step));h=max(3,math.ceil(v*step))
        rects.append((min(w,h)+2*pad,max(w,h)+2*pad,i,w,h))
    rects.sort(reverse=True)
    rowheight=xx=yy=0;placements=[None]*len(charts)
    for height,width,i,u,v in rects:
        if width>SIZE:return None
        if xx+width>SIZE:xx=0;yy+=rowheight;rowheight=0
        if yy+height>SIZE:return None
        placements[i]=(xx+pad+.5,yy+pad+.5,u-1,v-1)
        xx+=width;rowheight=max(height,rowheight)
    return placements
bott,top=3,200
for _ in range(10):
    mid=(top+bott)*.5
    if pack(mid) is not None:bott=mid
    else:top=mid
atlas=pack(bott)
print('Packed light atlas',SIZE,'density',bott,'texels per m',flush=True)
mesh=bpy.data.meshes.new('SchoolLab')
mesh.from_pydata(verts,[],faces)
for m in mats:mesh.materials.append(m)
mesh.polygons.foreach_set('material_index',np.asarray(indices,dtype=np.int32))
obj=bpy.data.objects.new('Classroom static',mesh);scene.collection.objects.link(obj)
bpy.context.view_layer.objects.active=obj;obj.select_set(True)
mesh.update()
unpacked=np.zeros((len(verts),2),dtype=np.float32)
tex=np.zeros((len(verts),2),dtype=np.float32)
for f,idx,uv in zip(faces,maps,uvco):
    x,y,w,h=atlas[idx]
    for i,(u,v) in zip(f,uv):
        nx,ny=(u*w,v*h)if w>=h else(v*h,u*w)
        unpacked[i,0]=(x+nx)/SIZE;unpacked[i,1]=(y+ny)/SIZE
        tex[i]=[u,v]
layer=mesh.uv_layers.new(name='Lightmap')
layer.data.foreach_set('uv',unpacked.ravel())
mesh.calc_loop_triangles()
# Exact same mesh and UVs for the game. Quantize positions to one fifth of a millimeter.
vp=np.asarray(verts,dtype='f4')[:,[0,2,1]];vp[:,2]*=-1
nv=np.zeros(len(faces)*3,dtype='f4');mesh.polygons.foreach_get('normal',nv);nv=nv.reshape(-1,3)[:,[0,2,1]];nv[:,2]*=-1
n=np.repeat(nv,[len(f)for f in faces],axis=0)
sur=np.repeat(np.array(indices,dtype='u1'),[len(f)for f in faces])
triangles=np.zeros(3*len(mesh.loop_triangles),dtype='<u4');mesh.loop_triangles.foreach_get('vertices',triangles)
# store independent arrays to zlib-compress repeated coordinates well
import zlib
data=struct.pack('<IIII',len(verts),len(triangles),len(mattr),SIZE)+np.array(mattr,dtype='<f4').tobytes()+np.rint(vp*5000).astype('<i2').tobytes()+np.rint(n*127).astype('i1').tobytes()+sur.tobytes()+np.rint(unpacked*65535).astype('<u2').tobytes()+np.rint(tex*255).astype('u1').tobytes()+triangles.tobytes()
(asset/'lab.dat').write_bytes(zlib.compress(data,8))
(stage/'metrics.json').write_text(json.dumps(dict(vertices=len(verts),tris=len(triangles)//3,density=bott,size=SIZE,samples=SAMPLES,device=scene.cycles.device,materials={k:mattr[q]for k,q in slot.items()},lights=[(o.name,o.type,o.energy)for o in bpy.data.lights]),indent=2))
print('Exported',len(mesh.loop_triangles),'tris. seconds',time.time()-start,flush=True)
if 'geo' in opt:sys.exit(0)
if 'proof'in opt:
    ca=bpy.data.cameras.new('Eye');camera=bpy.data.objects.new('Student eye',ca);scene.collection.objects.link(camera)
    scene.camera=camera;ca.lens=23;ca.sensor_width=36
    scene.cycles.samples=10
    for i,(x,y,z,rx,ry,rz) in enumerate([(.09,-4.36,1.60,.02,1.5,1.37),(-.07,-1.52,1.46,.1,3.,1.23),(.21,1.93,1.41,.34,4.01,1.34)]):
        camera.location=(x,y,z);camera.rotation_euler=(V((rx,ry,rz))-camera.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(stage/f'cam{i}.png');bpy.ops.render.render(write_still=True)
    scene.cycles.samples=SAMPLES
if 'bake'in opt:
    if 'dark' in opt:
        for ob in bpy.data.lights:
            if ob.name.startswith('Fluorescent'):ob.energy=0
        for n in mats[slot['light']].node_tree.nodes:
            if n.type=='EMISSION':n.inputs[1].default_value=.0
    im=bpy.data.images.new('Static_IRR',width=SIZE,height=SIZE,alpha=False,float_buffer=True)
    im.colorspace_settings.name='Non-Color'
    for m in mats:
        n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;n.select=True;m.node_tree.nodes.active=n
    scene.render.bake.use_clear=True;scene.render.bake.margin=2 if testing else 5;scene.render.bake.margin_type='EXTEND'
    scene.cycles.bake_type='DIFFUSE'
    scene.render.bake.use_pass_direct=True;scene.render.bake.use_pass_indirect=True;scene.render.bake.use_pass_color=False
    print('BAKING DIFFUSE direct + indirect',SAMPLES, time.time()-start,flush=True)
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=2 if testing else 5,use_clear=True)
    d=np.empty(SIZE*SIZE*4,dtype='f4');im.pixels.foreach_get(d);d=d.reshape(SIZE,SIZE,4)
    print('Capture stats',np.percentile(d[:,:,:3:2],[0,50,80,96,99,99.95,100]),flush=True)
    # Absorb the tone scale in a 2.2 power image, decode explicitly in shader.
    d[:,:,:3]=np.power(np.clip(d[:,:,:3]/5.,0.,1.),1./2.2)
    # Bilateral filter in irradiance space, constrained to the padded texel neighbourhood.
    if not testing:
        for run in (1,2):
            value=np.zeros_like(d[:,:,:3])
            for strip in range(0,SIZE,128):
                sl=d[strip:strip+128,:,:3];acc=sl*1.3;norm=np.full(sl.shape[:2]+(1,),1.3,np.float32)
                for dx,dy in ((-1,0),(1,0),(0,1),(0,-1),(-1,1),(1,1),(-1,-1),(1,-1)):
                    ii=(np.arange(strip,strip+128)+run*dy).clip(0,SIZE-1)
                    q=np.roll(d[ii,:,:3],dx*run,axis=1)
                    delta=sl-q
                    weight=np.exp(-np.sum(delta*delta,axis=-1,keepdims=True)*180.)*(.64 if dx and dy else 1.)
                    norm+=weight;acc+=weight*q
                value[strip:strip+128]=acc/norm
            d[:,:,:3]=value
    d[:,:,3]=1.;im.pixels.foreach_set(d.ravel());im.update()
    # Encode only RGB of the linear irradiance, in a precisely defined 8-bit gamma representation.
    def chunk(name,data):
        return struct.pack('>I',len(data))+name+data+struct.pack('>I',zlib.crc32(name+data)&0xffffffff)
    def packlight(a):
        ht,wd=a.shape[:2]
        RGB=(np.clip(a[::-1,:,:3],0,1)*255+.5).astype('u1')
        f=b''.join(bytes([0])+row.tobytes() for row in RGB)
        return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',wd,ht,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(f,6))+chunk(b'IEND',b'')
    (asset/('blackout.png' if 'dark' in opt else 'irradiance.png')).write_bytes(packlight(d))
    print('Finished indirect lightmap',time.time()-start,flush=True)
print('All done',time.time()-start,flush=True)

