// Laboratory props, all dimensions in mm while building. The public transform is in metres.
// No asset requests: printed ephemera, book cloth and oxidised metal are drawn locally.
import * as T from './three/build/three.module.js'

const PI=Math.PI, TAU=PI*2, V=(x,y,z)=>new T.Vector3(x,y,z)
const library=new Map(), palette=new Map()
const mat=(color,roughness=.63,metalness=0,opts={})=>new T.MeshStandardMaterial({color,roughness,metalness,...opts})
function cached(name,fn){if(!palette.has(name))palette.set(name,fn());return palette.get(name)}
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function paint(w,h,seed,draw,grain=0,cloth=0){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d',{willReadFrequently:true}),r=random(seed)
 draw(c,r,w,h)
 if(grain){
  const d=c.getImageData(0,0,w,h),p=d.data
  for(let y=0,i=0;y<h;y++){
   const row=cloth*((y%4===0?-1:y%4===1?.7:0)+(r()-.5)*.4)
   for(let x=0;x<w;x++,i+=4){
    const v=grain*(r()+r()-1)+row+cloth*(x%4===0?-.82:x%4===1?.55:0)
    p[i]+=v;p[i+1]+=v;p[i+2]+=v
   }
  }
  c.putImageData(d,0,0)
 }
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 t.wrapS=t.wrapT=T.ClampToEdgeWrapping
 return t
}
function line(c,col,width,...pts){
 c.strokeStyle=col;c.lineWidth=width;c.beginPath()
 pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
}
function label(c,text,x,y,size,col,width=1000,font='"KaiTi","STKaiti","SimSun","Microsoft YaHei",serif',weight=700){
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=col
 c.font=weight+' '+size+'px '+font;c.fillText(text,x,y,width)
}
function fill(c,col,...pts){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()
}
function speckle(c,r,w,h,n,col,radius){
 c.fillStyle=col
 for(let i=0;i<n;i++){
  const x=r()*w,y=r()*h,a=r()*r()*radius
  c.fillRect(x,y,a,r()*.85*a+.15)
 }
}
function mottling(c,r,w,h,n,col,min,max){
 for(let i=0;i<n;i++){
  const x=r()*w,y=r()*h,d=min+(max-min)*r()
  const g=c.createRadialGradient(x,y,0,x,y,d);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(x-d,y-d,d*2,d*2)
 }
}
function boxRound(w,h,d,rad){
 const dims=[w,h,d],radius=Math.min(rad,w*.498,h*.498,d*.498)
 if(!radius)return new T.BoxGeometry(w,h,d)
 const geo=new T.BoxGeometry(w,h,d,5,5,5),{position:p,normal:n,uv}=geo.attributes
 // Cluster vertices along the twelve edges. Normals come from the nearest point on the core.
 const mapping=[-1,-.44,0,0,.44,1],a=V(),b=V(),base=V()
 for(let i=0;i<p.count;i++){
  base.fromBufferAttribute(n,i)
  for(let k=0;k<3;k++){
   const half=dims[k]/2,j=Math.round(5*(p.getComponent(i,k)/dims[k]+.5))
   a.setComponent(k,(j<3?-1:1)*(half-radius));b.setComponent(k,mapping[j])
  }
  b.normalize();a.addScaledVector(b,radius);p.setXYZ(i,a.x,a.y,a.z);n.setXYZ(i,b.x,b.y,b.z)
  uv.setXY(i,.5+(base.x?-base.x*a.z/d:base.z?base.z*a.x/w:a.x/w),.5+(base.y?-base.y*a.z/d:a.y/h))
 }
 return geo
}
function cutPlate(path,thickness,bevel=.55){
 const ex=new T.ExtrudeGeometry(path,{depth:thickness-2*bevel,bevelEnabled:bevel>0,bevelSegments:2,curveSegments:9,bevelSize:bevel,bevelThickness:bevel})
 ex.translate(0,0,-(thickness-2*bevel)/2)
 ex.computeBoundingBox()
 const bounds=ex.boundingBox,{position:p,uv}=ex.attributes
 for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-bounds.min.x)/(bounds.max.x-bounds.min.x),(p.getY(i)-bounds.min.y)/(bounds.max.y-bounds.min.y))
 return ex.rotateX(-PI*.5)
}
function outline(points){
 const s=new T.Shape()
 points.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();return s
}
class Parts{
 constructor(){this.pieces=new Map()}
 add(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')))
  g.translate(x,y,z)
  if(!this.pieces.has(m))this.pieces.set(m,[])
  this.pieces.get(m).push(g)
 }
 box(m,w,h,d,r,x,y,z,rx=0,ry=0,rz=0){this.add(boxRound(w,h,d,r),m,x,y,z,rx,ry,rz)}
 round(m,r,h,x,y,z,rx=0,rz=0,r2=r){this.add(new T.CylinderGeometry(r,r2,h,24),m,x,y,z,rx,0,rz)}
 ring(m,r,w,x,y,z,rx=-PI/2,ry=0,rz=0){this.add(new T.TorusGeometry(r,w,8,32),m,x,y,z,rx,ry,rz)}
 wire(m,points,r,steps=18,loop=false,sides=8){
  this.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p)),loop),steps,r,sides,loop),m)
 }
 finish(kind){
  const group=new T.Group();group.name='prop.'+kind
  // Batch rigid parts by finish so the lab pays one draw call per material.
  for(const [m,parts] of this.pieces){
   let n=0,k=0
   for(const g of parts){n+=g.attributes.position.count;k+=g.index?.count??g.attributes.position.count}
   const p=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2),ids=n>65535?new Uint32Array(k):new Uint16Array(k)
   let off=0,ith=0
   for(const g of parts){
    const a=g.attributes
    p.set(a.position.array,off*3);norm.set(a.normal.array,off*3);uv.set(a.uv.array,off*2)
    if(m.userData.patina){
     const scale=m.userData.patina
     for(let j=off;j<off+a.position.count;j++){
      const i=j*3;uv[j*2]=(p[i]+p[i+1]*.66)/scale+.52;uv[j*2+1]=(p[i+2]-p[i+1]*.79)/scale+.38
     }
    }
    if(g.index){for(const i of g.index.array)ids[ith++]=off+i}
    else for(let i=0;i<a.position.count;i++)ids[ith++]=off+i
    off+=a.position.count;g.dispose()
   }
   const geo=new T.BufferGeometry()
   for(const [key,array,size] of [['position',p,3],['normal',norm,3],['uv',uv,2]])geo.setAttribute(key,new T.BufferAttribute(array,size))
   geo.setIndex(new T.BufferAttribute(ids,1))
   const mesh=new T.Mesh(geo,m);mesh.castShadow=mesh.receiveShadow=true
   mesh.name=kind+'.'+(m.name||group.children.length);group.add(mesh)
  }
  const bb=new T.Box3().setFromObject(group),center=bb.getCenter(V())
  for(const mesh of group.children){
   const g=mesh.geometry;g.translate(-center.x,-bb.min.y,-center.z);g.scale(.001,.001,.001);g.computeBoundingSphere()
  }
  return group
 }
}
function brass(){
 return cached('brass',()=>{
  const map=paint(512,512,175,(c,r,w,h)=>{
   c.fillStyle='#be985c';c.fillRect(0,0,w,h)
   mottling(c,r,w,h,96,'#60382388',6,64)
   mottling(c,r,w,h,48,'#ffecb083',8,49)
   for(let i=0;i<238;i++){
    const x=w*r(),y=h*r(),d=2+r()**3*22
    c.fillStyle=r()<.76?'#582c1e94':'#24575392'
    for(let j=0;j<65;j++){
     const a=r()*TAU,b=r()*d
     c.fillRect(x+Math.cos(a)*b,y+Math.sin(a)*b,1+r()*2.8,1+r()*2.8)
    }
   }
   for(let j=0;j<850;j++){
    const x=w*r(),y=h*r(),a=r()*PI,d=r()**3*45+2
    line(c,r()<.6?'#fff3c581':'#34170663',r()*.85+.32,[x,y],[x+Math.sin(a)*d,y+Math.cos(a)*d])
   }
   speckle(c,r,w,h,2300,'#30150389',2);speckle(c,r,w,h,390,'#fff6c5be',1.8)
  },26)
  map.wrapS=map.wrapT=T.MirroredRepeatWrapping
  const m=mat(0xffefda,.39,.69,{map,bumpMap:map,bumpScale:.00021,envMapIntensity:1.3})
  m.name='aged-brass';m.userData.patina=93
  return m
 })
}
function hardware(){
 const aged=brass()
 const shine=mat(0xffdf9c,.25,.8,{map:aged.map,envMapIntensity:1.38})
 shine.userData.patina=78;shine.name='brushed-gold'
 const steel=mat(0xb7b4aa,.31,.73,{envMapIntensity:1.33,bumpMap:aged.map,bumpScale:.00018});steel.name='steel';steel.userData.patina=43
 const dark=mat(0x473429,.53,.55);dark.name='oxide'
 return {aged,shine,steel,dark}
}

function clothCover(front){
 return paint(768,1024,front?1903:1904,(c,r,w,h)=>{
  c.fillStyle='#81303b';c.fillRect(0,0,w,h)
  mottling(c,r,w,h,126,'#400e22a8',16,135);mottling(c,r,w,h,72,'#d4583e55',8,93)
  const fold=c.createLinearGradient(0,0,w,0)
  for(const [p,v] of [[0,'#371224c2'],[.031,'#ffd17639'],[.046,'#32142291'],[.056,'#170517b9'],[.066,'#f9b7834a'],[.094,'#530e1105'],[.978,'#3911111e'],[1,'#fbaa7c40']])fold.addColorStop(p,v)
  c.fillStyle=fold;c.fillRect(0,0,w,h)
  c.strokeStyle='#e6ac6891';c.lineWidth=3;c.strokeRect(70,34,w-102,h-68)
  c.lineWidth=1.4;c.strokeRect(78,42,w-118,h-84)
  for(const x of [73,w-35])for(const y of [37,h-37]){
   c.save();c.translate(x,y);c.scale(x>380?-1:1,y>512?-1:1)
   line(c,'#e7b479c4',3,[0,43],[11,43],[11,11],[43,11],[43,0])
   fill(c,'#d49d64cb',[25,33],[32,21],[39,33],[32,45])
   c.restore()
  }
  // Loose binding stitches, combed edge abrasion and cup rings.
  c.setLineDash([10,8]);line(c,'#d6a57597',2,[26,1],[26,h]);c.setLineDash([])
  c.save();c.translate(642,792);c.rotate(.43);c.scale(1,.95)
  for(let i=0;i<6;i++){
   c.beginPath();c.arc(0,0,133+r()*5,.2+i*.08,4.6);c.strokeStyle='#38122030';c.lineWidth=1+r()*3;c.stroke()
  }
  c.restore()
  for(let i=0;i<360;i++){
   const x=r()*w,y=r()*h,len=2+r()**4*86
   line(c,r()<.7?'#f5c79b4f':'#270a18a1',.5+r()*1.3,[x,y],[x-len*.55,y+len*.54],[x-len*.82,y+len])
  }
  c.save();c.translate(400,683)
  c.strokeStyle='#dfac69a2';c.lineWidth=4;c.beginPath();c.arc(0,0,104,0,TAU);c.stroke()
  c.lineWidth=1.7;c.beginPath();c.arc(0,0,96,0,TAU);c.stroke()
  // Old school chemistry emblem. Elliptical electron orbits behind a flask.
  for(let a of [-.58,.58]){
   c.beginPath();c.ellipse(0,0,79,29,a,0,TAU);c.stroke()
  }
  const foil='#ebbb7ead'
  fill(c,'#75323a',[-12,-47],[-12,-18],[-45,43],[45,43],[12,-18],[12,-47])
  line(c,foil,5,[-20,-47],[20,-47]);line(c,foil,5,[-12,-47],[-12,-18],[-45,43],[45,43],[12,-18],[12,-47])
  fill(c,foil,[-25,17],[0,13],[23,17],[33,36],[-33,36]);c.restore()
  label(c,'理 工 附 中   ·   化 学 教 研 组',401,866,31,'#efbf81be',495)
  line(c,'#d9b07482',2,[219,905],[586,905])
  if(front){
   c.save();c.translate(404,306);c.rotate(-.023)
   const poly=[],W=270,H=133
   for(let i=0;i<4;i++){
    const a=[[-W,-H],[W-6,-H],[W,H],[-W,H-4]][i],b=[[W-6,-H],[W,H],[-W,H-4],[-W,-H]][i]
    for(let j=0;j<55;j++){
     const t=j/55
     poly.push([a[0]*(1-t)+b[0]*t+r()*5,a[1]*(1-t)+b[1]*t+r()*6+(r()<.1?r()*7:0)])
    }
   }
   c.shadowColor='#1c0605da';c.shadowOffsetY=6;c.shadowBlur=13;fill(c,'#edd1a1',...poly)
   c.shadowColor='transparent';c.clip()
   mottling(c,r,W*2,H*2,43,'#ab5f2777',9,67)
   const paper=c.createLinearGradient(0,-H,0,H)
   for(const [p,col] of [[0,'#69321c9a'],[.08,'#85431d1c'],[.42,'#fff4c962'],[.88,'#f6d39b39'],[1,'#8a492a9d']])paper.addColorStop(p,col)
   c.fillStyle=paper;c.fillRect(-W,-H,2*W,2*H)
   c.strokeStyle='#a35239';c.lineWidth=4;c.strokeRect(-W+15,-H+17,2*W-30,2*H-34)
   c.lineWidth=1.5;c.strokeRect(-W+22,-H+24,2*W-44,2*H-48)
   line(c,'#954636',2,[-246,52],[246,52])
   label(c,'备课笔记',0,-25,113,'#231e23',456)
   label(c,'高 三 化 学    /    第 17 册',-26,83,32,'#41332e',390)
   c.restore()
   c.save();c.translate(617,435);c.rotate(-.19)
   c.globalAlpha=.77;c.strokeStyle='#b8281d';c.lineWidth=6;c.beginPath();c.arc(0,0,68,0,TAU);c.stroke()
   c.lineWidth=1.5;c.beginPath();c.arc(0,0,59,0,TAU);c.stroke()
   label(c,'教务',0,-23,42,'#a52119',98);label(c,'存档',0,21,42,'#a52119',98)
   c.restore()
  }
  for(const side of [0,1,2,3]){
   c.save();c.translate(side===1||side===2?w:0,side>=2?h:0);c.rotate(side*PI*.5)
   const len=side%2?h:w
   for(let i=0;i<890;i++){
    const x=r()*len,edge=Math.min(x,len-x),y=r()**4*(8+55*Math.exp(-edge/30))
    line(c,r()<.77?'#efc89090':'#39151380',.4+r()*2.5,[x,y],[x+r()*15,y+r()*3])
   }
   c.restore()
  }
  speckle(c,r,w,h,5800,'#31162647',3.7);speckle(c,r,w,h,5100,'#f7be7b5e',3.4)
 },25,8)
}
function book(parts){
 const cloth=mat(0x843743,.74)
 const scuff=mat(0xab6f53,.78)
 const cover=front=>{
  const map=clothCover(front)
  return mat(0xffffff,.73,0,{map,bumpMap:map,bumpScale:.00016})
 }
 const ink=cover(true),back=cover(false),paper=mat(0xe0c491,.97)
 const pageTexture=paint(512,96,21,(c,r,w,h)=>{
  c.fillStyle='#d9bc8a';c.fillRect(0,0,w,h)
  for(let i=0;i<h;i++){
   const b=Math.round(130+r()*88)
   c.fillStyle='rgba('+b+','+(b-28)+','+(b-70)+',.72)'
   c.fillRect(0,i,w,1)
  }
  mottling(c,r,w,h,110,'#78411154',3,39)
  for(let j=0;j<62;j++){const x=w*r(),y=h*r();line(c,'#fff3cc66',r()+.5,[x,y],[x+r()*175,y-r()*2])}
 },14)
 const pages=mat(0xfffbeb,.86,0,{map:pageTexture,bumpMap:pageTexture,bumpScale:.00021})
 const leaf=mat(0xffffff,.94,0,{map:paint(512,640,76,(c,r,w,h)=>{
  c.fillStyle='#e8d6af';c.fillRect(0,0,w,h)
  for(let y=39;y<633;y+=29)line(c,'#606a6b83',1.5,[0,y],[w,y])
  line(c,'#824c3888',1.5,[435,0],[435,h]);line(c,'#93423199',2,[442,0],[442,h])
  mottling(c,r,w,h,120,'#bc672d55',8,47)
  for(const y of [51,201,392,573]){
   c.fillStyle='#785033';c.beginPath();c.arc(481,y,9,0,TAU);c.fill()
  }
  label(c,'17',469,612,27,'#814939',60)
 },24)})
 // Cloth boards, rolled spine with raised bands, compact folios and loose class-register leaves.
 parts.box(cloth,253,3.9,346,1.55,0,1.95,0)
 parts.box(cloth,253,4,346,1.7,0,33,0)
 parts.box(ink,250.6,.45,343.7,.2,.1,35,0)
 parts.box(back,250.6,.45,343.7,.2,.1,0,0,PI)
 parts.box(paper,242,27.3,335,1,-1.5,17.5,0)
 const r=random(402)
 for(let j=0;j<8;j++){
  const y=5.64+j*3.36
  parts.box(pages,243+2*r(),3.38,335+3*r(),.35,-.5+r(),y,r()*2-.8,0,(r()-.5)*.0054)
 }
 ;[[.056,6.9,8,4],[-.027,13.5,12,2],[.09,20.2,6,1],[-.042,26.74,3,5]].forEach(([angle,y,x,z])=>{
  parts.box(leaf,245,.68,331,.31,x,y,z,0,angle)
 })
 const spine=mat(0x7b323a,.72,0,{bumpMap:back.map,bumpScale:.00028})
 const wrap=(m,x,y,len,z)=>parts.add(new T.CylinderGeometry(1,1,len,32).rotateX(PI/2).scale(x,y,1),m,-111.9,17.54,z)
 wrap(spine,20.1,17.85,347,0)
 for(const z of [-163,-108,107,164]){
  wrap(cloth,21.2,18.35,6.2,z)
  for(const dz of [-3,3])wrap(scuff,21.45,18.21,.76,z+dz)
 }
 parts.box(cloth,4,3.1,345,1.45,-106,34,0)
 parts.box(scuff,1.2,1.1,339,.48,-104.8,35,0)
 const tab=outline([[19,143],[33,143],[32,185],[25,179],[18,184]])
 parts.add(cutPlate(tab,.74,.23),mat(0x962a23,.83),0,12.92)
}

function clip(parts){
 const {aged:stock,shine,steel,dark}=hardware()
 const aged=stock.clone();aged.color.setHex(0xc9e0f6);aged.roughness=.47
 const rubber=mat(0x241e1c,.71,.06,{bumpMap:aged.map,bumpScale:.00025})
 const ribs=mat(0x4a433c,.57,.13)
 const pinZ=-6.8
 // Forged crossing arms. Each jaw and the opposite finger bow share one pivot layer.
 for(const s of [-1,1]){
  const y=6.1+s*1.92
  const arm=outline([[1.7,-1.6],[6.1,24],[11.9,59],[17.4,66.4],[9.9,69],[5.6,59],[-.6,21],[-5.2,-2.5],[-5.7,-10],[-7.6,-34],[-10.2,-66],[-13.2,-72],[-6.3,-75],[-4.4,-67],[-1.2,-35],[2.2,-13]].map(([x,z])=>[s*x,z]))
  parts.add(cutPlate(arm,3.85,.67),aged,0,y)
  const arc=([x,z])=>[-s*x,6.05,z]
  const shape=[[8.6,-69],[10.3,-74],[18.7,-79.8],[24,-89],[24.6,-102],[21,-116],[15,-124.5],[11.8,-126.3]]
  parts.wire(aged,shape.map(arc),3.15,33,false,10)
  // Folded bands, with grooved rubber liners inset into the two jaws.
  const inner=[[10.2,-77.2],[16.7,-82],[20.7,-90],[21.4,-101.5],[18,-114],[13.3,-121.5],[10.2,-123.8]]
  const outer=[[7.1,-78.9],[13.6,-84.7],[17.7,-91.3],[18,-101.2],[14.4,-112.6],[10.3,-119],[8.8,-121.7]]
  const arcPoints=a=>new T.CatmullRomCurve3(a.map(([x,z])=>V(-s*x,0,z))).getPoints(20).map(q=>[q.x,q.z])
  const shaped=(a,b)=>outline(arcPoints(a).concat(arcPoints(b).reverse()))
  const curve=shaped(shape,inner)
  parts.add(cutPlate(curve,10.55,.5),aged,0,6)
  parts.add(cutPlate(shaped(inner,outer),11.5,.43),rubber,0,6)
  for(let i=0;i<outer.length-1;i++){
   const a=outer[i],b=outer[i+1]
   for(let j=0;j<3;j++){
    const k=(j+.68)/3,x=a[0]*(1-k)+b[0]*k,z=a[1]*(1-k)+b[1]*k
    parts.round(ribs,.47,10.8,-s*x,6,z)
   }
  }
  parts.wire(shine,shape.map(([x,z])=>[-s*x,11.28,z]),.56,28)
  const bow=[[8,70],[13.4,66.7],[21,66],[27.7,70],[31.2,78],[33,96],[33.6,110],[30.9,120],[24.3,125.4],[16.4,126],[9.6,121.6],[6.6,114],[4.2,94],[4.2,80]].map(([x,z])=>[x*s,4.35,z])
  // Two concentric forging ridges keep the rims readable at normal first-person distance.
  parts.wire(aged,bow,3.24,58,true,10)
  parts.wire(shine,bow.map(([x,yy,z])=>[x,yy+3.05,z]),.46,58,true,6)
  parts.wire(aged,[[10.4*s,y,58],[11.7*s,(y+5)/2,62],[15.6*s,4.35,67]],3.16,12)
  parts.wire(shine,[[s*2.4,y+1.89,3],[s*5.1,y+1.89,28],[s*10.9,y+1.89,59]],.38,13,false,6)
  parts.wire(shine,[[-s*4.3,y+1.88,-14],[-s*5.8,y+1.88,-36],[-s*9,y+1.88,-66]],.35,14,false,6)
  const flange=Math.max(y+1.85,7.46)
  parts.round(dark,2.19,1.1,s*11.7,flange,65.2)
  parts.round(steel,1.55,.83,s*11.7,flange+.77,65.2)
 }
 // Slotted rivet, countersunk bearing, washers and transverse return spring.
 parts.round(dark,9.45,8.12,0,6.1,pinZ)
 parts.round(aged,9.92,4.08,0,8.19,pinZ,0,0,9.7)
 parts.ring(shine,8.64,.68,0,10.35,pinZ)
 parts.round(dark,6.1,1.52,0,10.75,pinZ)
 parts.round(steel,4.8,2.15,0,12.06,pinZ,0,0,5.29)
 parts.ring(shine,4.2,.46,0,13.05,pinZ)
 parts.box(dark,7.73,.25,1.15,.1,0,13.18,pinZ,0,.62)
 parts.round(aged,6.6,2.75,0,1.44,pinZ)
 const coil=[]
 for(let j=0;j<=90;j++){
  const q=j/90,a=q*TAU*7
  coil.push([-8.8+17.6*q,6.3+3.52*Math.cos(a),49+3.52*Math.sin(a)])
 }
 parts.wire(steel,coil,.77,109,false,6)
 for(const s of [-1,1]){
  parts.round(dark,2.5,2.8,s*7.7,6,49,0,PI/2)
  parts.ring(shine,2.45,.54,s*6.2,6,49,0,PI/2)
 }
}

function key(parts){
 const {aged,shine,steel,dark}=hardware()
 // Turned barrel and stepped bit of a warded school-door key.
 const x=-15
 parts.round(aged,3.95,60,x,5.15,-10,PI/2)
 for(const [z,r,h] of [[-40,4.25,2.4],[-14,4.48,1.8],[6,5.4,2.2],[9,4.45,2.1],[12,5.24,1.95],[15,5.8,1.6]]){
  parts.round(aged,r,h,x,5.2,z,PI/2);parts.ring(shine,r-.2,.48,x,5.2,z+h/2)
 }
 parts.round(dark,2.7,.42,x,5.15,-41.25,PI/2)
 const bit=[[2,-39],[16,-39],[16,-35],[12,-35],[12,-32],[16,-32],[16,-28],[10,-28],[10,-25],[15,-25],[15,-21],[2,-21]]
 parts.add(cutPlate(outline(bit),4,.47),aged,x,5.25)
 parts.box(shine,1.13,.63,17,.23,x+6.6,7.24,-30)
 const bow=[[-1,17],[-8,15.8],[-15.2,19.4],[-16.7,26],[-12.1,32.2],[-7.2,33.4],[0,32.2],[7.2,33.4],[12.1,32.2],[16.7,26],[15.2,19.4],[8,15.8],[1,17]]
 const bowPts=bow.slice(0,-1).map(([u,z])=>[x+u,4.91,z])
 parts.wire(aged,bowPts,3.03,60,true,10)
 parts.wire(shine,bowPts.map(([u,y,z])=>[u,y+2.85,z]),.46,58,true,6)
 parts.ring(steel,14.6,1.68,x+7.15,6.9,39.6,-PI/2+.36,0)
 parts.ring(steel,14.5,.49,x+7.15,8.22,39.6,-PI/2+.36,0)
 const string=mat(0xb88950,.89,0,{bumpMap:aged.map,bumpScale:.00014})
 const card=mat(0xffffff,.85,0,{map:paint(304,576,911,(c,r,w,h)=>{
  c.fillStyle='#f2daa2';c.fillRect(0,0,w,h);mottling(c,r,w,h,170,'#8a56274a',3,35)
  c.lineWidth=5;c.strokeStyle='#a23c2a';c.strokeRect(17,17,w-34,h-34)
  c.lineWidth=1.6;c.strokeRect(24,24,w-48,h-48)
  label(c,'化 学 实 验 室',w/2,84,37,'#4a261f',245)
  line(c,'#98472e',3,[30,126],[w-30,126])
  label(c,'后门',w/2,211,121,'#2f2622',240)
  line(c,'#98472e',3,[30,296],[w-30,296])
  label(c,'03',w/2,383,111,'#933628',205,'Georgia,serif')
  speckle(c,r,w,h,720,'#a6652c9a',3.9)
 },21)})
 const tag=outline([[-11,-34],[11,-34],[18,-27],[18,32],[16,34],[-16,34],[-18,32],[-18,-27]])
 const hole=new T.Path();hole.absarc(0,-25,2.6,0,TAU,true);tag.holes.push(hole)
 const tx=25,tz=2,ang=-.14
 parts.add(cutPlate(tag,1.75,.31),card,tx,.91,tz,0,ang)
 const a=tx+Math.sin(ang)*25,b=tz+Math.cos(ang)*25
 parts.ring(aged,3.53,.99,a,2.3,b)
 parts.round(dark,2.45,.68,a,1.55,b)
 const lanyard=new T.CatmullRomCurve3([[a,2,b],[a-1,5.1,b+3],[13,7.3,34],[7,10.8,37],[3,10.8,39],[3.3,5.2,41],[7.2,3.3,40],[13,4,38.8],[a-2,3.1,b+9.3],[a,2.1,b+2]].map(q=>V(...q)))
 const frame= lanyard.computeFrenetFrames(112,false)
 for(let j=0;j<2;j++){
  const strand=[]
  for(let i=0;i<=112;i++){
   const phase=i*TAU/9+j*PI
   const point=lanyard.getPointAt(i/112).addScaledVector(frame.normals[i],Math.cos(phase)*.59).addScaledVector(frame.binormals[i],Math.sin(phase)*.59)
   strand.push(point.toArray())
  }
  parts.wire(string,strand,.77,112,false,6)
 }
}

function milkPrint(front){
 return paint(448,672,front?71:211,(c,r,w,h)=>{
  const blue='#165476',sky='#4383a1',milk='#fff2cf',ink='#103957'
  c.fillStyle=milk;c.fillRect(0,0,w,h)
  c.fillStyle=blue;c.fillRect(0,0,w,87)
  c.fillStyle=sky;c.fillRect(0,89,w,5)
  label(c,front?'青  山  牧  场':'纯牛奶　营养成分表',w/2,47,front?41:32,milk,380)
  if(front){
   label(c,'纯牛奶',w/2,190,132,ink,396,'"SimSun","Microsoft YaHei",serif')
   label(c,'常 温 保 存    /    全 脂',w/2,292,36,blue,345)
   fill(c,'#94b8bb',[0,442],[0,399],[86,339],[164,385],[241,328],[371,388],[424,357],[448,388],[448,650],[0,650])
   fill(c,milk,[35,376],[86,339],[125,362],[89,360],[75,367],[70,362])
   fill(c,milk,[190,364],[241,328],[317,363],[260,354],[247,361],[231,354])
   c.beginPath();c.moveTo(0,462);c.quadraticCurveTo(143,390,270,427);c.lineTo(448,454);c.lineTo(448,666);c.lineTo(0,666);c.fillStyle=sky;c.fill()
   c.beginPath();c.moveTo(0,517);c.bezierCurveTo(226,571,351,411,448,403);c.lineTo(448,672);c.lineTo(0,672);c.fillStyle=blue;c.fill()
   c.strokeStyle=milk;c.lineWidth=8;c.beginPath();c.moveTo(0,470);c.quadraticCurveTo(300,605,448,473);c.stroke()
   c.save();c.translate(70,390)
   const animal=new Path2D('M57 45 L34 27 Q21 22 15 39 Q5 48 22 51 L21 86 Q19 99 37 97 L62 83 L83 94 L87 146 L107 146 L109 99 L146 109 L199 105 L213 142 L233 142 L226 100 Q248 64 236 31 Q224 11 187 16 Q127 24 104 17 Q72 10 57 45Z')
   c.lineWidth=4;c.fillStyle=milk;c.strokeStyle=ink;c.fill(animal);c.stroke(animal)
   c.save();c.clip(animal);c.fillStyle=ink
   for(const [x,y,a,b] of [[41,40,15,29],[38,93,17,8],[85,31,27,36],[98,55,17,17],[145,6,34,43],[173,45,18,24],[200,91,32,22],[211,33,30,17],[136,99,19,25]]){
    c.beginPath();c.ellipse(x,y,a,b,.28,0,TAU);c.fill()
   }
   c.restore();line(c,ink,5,[228,26],[247,48],[248,94],[255,108])
   fill(c,ink,[25,40],[5,24],[5,39],[26,50]);fill(c,ink,[52,38],[67,24],[68,34],[56,49])
   c.fillStyle=milk;c.beginPath();c.arc(39,48,3,0,TAU);c.fill();c.restore()
   label(c,'净含量  250 mL',w/2,622,39,milk,318,'"Microsoft YaHei",sans-serif')
  }else{
   const text=['项目          每100毫升','能量            274 kJ','蛋白质         3.2 g','脂肪             3.6 g','碳水化合物   4.9 g','钙               110 mg']
   for(let i=0;i<text.length;i++){
    line(c,blue,i<2?3:1,[23,119+46*i],[424,119+46*i])
    label(c,text[i],223,144+46*i,27,blue,377,'"Microsoft YaHei",sans-serif')
   }
   line(c,blue,4,[23,397],[424,397]);label(c,'配料　生牛乳',222,436,30,blue)
   label(c,'开启后请尽快饮用',222,481,28,blue)
   for(let i=0;i<110;i++){c.fillStyle=ink;c.fillRect(62+i*3,520,1+r()*2.42,74)}
   label(c,'6  901421  017034',222,617,22,ink)
  }
  mottling(c,r,w,h,126,'#a36b292c',3,51)
  for(let i=0;i<85;i++){
   const x=r()*w,y=r()*h
   line(c,'#e3c29973',.8+r()*1.5,[x,y],[x+17*r(),y+37*r()])
  }
  for(const x of [3,w-3]){line(c,'#88593078',6,[x,0],[x,h]);line(c,'#fffcd56a',2,[x-3,0],[x-3,h])}
 },14)
}
function milk(parts){
 const blue=mat(0x1c597b,.56),seam=mat(0x387a9a,.62),cream=mat(0xdec89c,.82)
 const front=mat(0xffffff,.63,0,{map:milkPrint(true)})
 const side=mat(0xffffff,.66,0,{map:milkPrint(false)})
 const top=mat(0xffffff,.61,0,{map:paint(384,210,92,(c,r,w,h)=>{
  c.fillStyle='#1b577a';c.fillRect(0,0,w,h)
  c.fillStyle='#e7dbb7';c.fillRect(0,40,w,79)
  label(c,'◀   由 此 打 开',191,81,37,'#153e53',352)
  label(c,'P  10  17    06:35   A',192,160,24,'#bddade',338,'monospace')
  speckle(c,r,w,h,250,'#bd96787c',4)
 },11)})
 parts.box(cream,61.7,92.6,61.7,1.8,0,46.8,0)
 parts.box(blue,61,3.1,61,1.42,0,1.55,0)
 for(let i=0;i<4;i++){
  const a=i*PI*.5
  parts.add(new T.PlaneGeometry(60.5,91.8),i%2?side:front,30.95*Math.sin(a),47,30.95*Math.cos(a),0,a)
 }
 // Folded triangular gussets under a peaked, sealed gable.
 // Construct the gussets explicitly, with their triangular seam crease.
 const end=new T.Shape();end.moveTo(-29.55,0);end.lineTo(0,24.3);end.lineTo(29.55,0);end.closePath()
 const roof=new T.ExtrudeGeometry(end,{depth:58.6,bevelThickness:.4,bevelSize:.45,bevelSegments:1})
 roof.translate(0,0,-29.3);parts.add(roof,seam,0,93,0,0,PI/2)
 for(const s of [-1,1]){
  parts.box(blue,61.8,1.47,39.1,.65,0,105,s*15.45,s*.673)
  const a=PI/2-.673
  parts.add(new T.PlaneGeometry(60.8,38.4),top,0,105.84,s*16.1,-a,s>0?0:PI)
  parts.wire(blue,[[s*30,93,-29],[s*30,105,0],[s*30,93,29]],.83,14)
  parts.box(cream,61.6,1.23,1.6,.45,0,93.4,s*30.1)
 }
 parts.box(blue,61,12.7,2.42,.81,0,123.75,0)
 for(let i=0;i<3;i++)parts.box(seam,60,.74,2.8,.32,0,122.4+i*2.4,0)
 parts.box(cream,61,.8,2.7,.3,0,129.95,0)
}

function tear(parts){
 // A single lathed meniscus. Bend environment rays through the surface instead of
 // triggering a second, full-screen transmission pass in each classroom reflection.
 const profile=[[0,0],[4.5,.1],[8,1.2],[11.4,3.4],[14.7,7],[16.7,12],[17.3,16.7],[16.9,21],[14.2,28.1],[11.1,34],[7.25,40],[4.2,46],[2.28,51],[1.1,55],[.38,58],[0,60]]
 const smooth=new T.SplineCurve(profile.map(q=>new T.Vector2(...q))).getPoints(40)
 const geo=new T.LatheGeometry(smooth,54)
 const glass=mat(0x1696af,.09,.15,{emissive:0x011924,transparent:true,opacity:.95,depthWrite:false,envMapIntensity:1.4})
 glass.name='soul-tear'
 glass.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',[
   'vec3 ray = normalize(vViewPosition);',
   'float incidence = clamp(dot(ray,normal),0.,1.);',
   'float rim = pow(1.-incidence,2.0);',
   'vec3 focusColor = vec3(.018,.52,.73);',
   '#ifdef ENVMAP_TYPE_CUBE_UV',
   'vec3 bend = inverseTransformDirection(refract(-ray,normal,.56),viewMatrix);',
   'focusColor += .92 * textureCubeUV(envMap,bend,.048).rgb * vec3(.14,.73,1.);',
   '#endif',
   'float glow = pow(max(0.,dot(normal,normalize(vec3(.39,-.71,.58)))),16.);',
   'vec2 n = normal.xy;',
   'vec2 streak = vec2(n.x+.53-.58*(n.y-.22),n.y-.29);',
   'float wide = dot(streak*vec2(9.,4.),streak*vec2(9.,4.));',
   'float sheen = exp(-wide)*.32 + exp(-wide*3.4);',
   'float crescent = smoothstep(.025,.39,-n.y)*exp(-pow(abs(length(n)-.795)*15.,2.));',
   'vec3 caustic = vec3(.04,.67,1.0)*(crescent*.85+pow(.5+.5*sin(incidence*14.-.8),6.)*.13);',
   'outgoingLight = outgoingLight*.63 + focusColor*(.045+glow*.94) + rim*vec3(.22,.79,1.2)+caustic+vec3(.87,1.,1.)*sheen;',
   'diffuseColor.a *= min(1.,.82+.18*rim+.19*sheen);',
   '#include <opaque_fragment>'
  ].join('\n'))
 }
 parts.add(geo,glass)
 const foam=mat(0xb9eff1,.14,.26,{emissive:0x163c43})
 const r=random(173)
 for(let i=0;i<14;i++)parts.add(new T.SphereGeometry(.27+r()**3*1.14,8,6),foam,(r()-.5)*15,7+r()*25,(r()-.5)*16)
}

// The pockets contain objects too small for fixed photographic cards. Keep all their joins,
// fasteners, opposite faces and printing on the object so they hold up while being turned.
function lathe(parts,m,profile,segments=48,x=0,y=0,z=0,rx=0,rz=0){
 const g=new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),segments)
 parts.add(g,m,x,y,z,rx,0,rz)
}
function cordMaterial(){
 return cached('waxed-hemp',()=>{
  const map=paint(256,96,417,(c,r,w,h)=>{
   c.fillStyle='#b58345';c.fillRect(0,0,w,h)
   for(let i=-6;i<9;i++){
    const a=42.67*i
    for(let j=0;j<130;j++){
     const x=a+37*r()
     line(c,j%5?'#ffe3aa7c':'#54331cb4',.45+r()*.84,[x,0],[x+85.333+r()*1.3,h])
    }
    line(c,'#4b2f1eaf',3,[a,0],[a+85.333,h])
    line(c,'#ffe5ad99',4,[a+6,0],[a+91.333,h])
   }
  },32)
  map.wrapS=map.wrapT=T.RepeatWrapping
  return mat(0xf7e1b6,.89,.01,{map,bumpMap:map,bumpScale:.00016})
 })
}
function cord(parts,path,r,segments,m=cordMaterial()){
 const curve=new T.CatmullRomCurve3(path.map(q=>V(...q)))
 const g=new T.TubeGeometry(curve,segments,r,8,false)
 const uv=g.attributes.uv,turns=curve.getLength()/(r*7.8)
 for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*turns)
 parts.add(g,m)
}
function hookHead(parts,x,y,z,angle,scale,hardwareSet){
 const {steel,aged,dark}=hardwareSet
 steel.map=cached('hook-forged',()=>{const t=paint(320,320,319,(c,r,w,h)=>{
  c.fillStyle='#eae7db';c.fillRect(0,0,w,h)
  mottling(c,r,w,h,120,'#6141274f',1.5,17)
  for(let i=0;i<420;i++){
   const u=r()*w,v=r()*h
   line(c,r()<.47?'#66503c84':'#fff8dd79',r()*.86+.25,[u,v],[u+11*r(),v+33*r()])
  }
  speckle(c,r,w,h,830,'#412d258a',2.65)
 },22);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;return t})
 steel.bumpMap=steel.map;steel.roughness=.37
 const place=([u,v,k=0])=>[x+(u*Math.cos(angle)+v*Math.sin(angle))*scale,y+k*scale,z+(v*Math.cos(angle)-u*Math.sin(angle))*scale]
 const set=(g,m)=>parts.add(g.rotateY(angle).scale(scale,scale,scale),m,x,y,z)
 // The polished steel curves continuously from the butt to a forged, tapered point.
 const curve=new T.CatmullRomCurve3([[-13,-25],[-13,-9],[-12.4,8],[-11.2,18],[-8.6,24],[-2,28.4],[5.4,28.6],[12.9,24.9],[16,16],[15.3,7.3],[11.2,-3.5]].map(([u,v])=>V(u,0,v)))
 const g=new T.TubeGeometry(curve,54,1,14,false),pos=g.attributes.position
 const v=V()
 for(let j=0;j<=54;j++){
  const t=j/54,at=curve.getPointAt(t)
  const r=2.21-.48*t-1.64*Math.pow(Math.max(0,(t-.674)/.326),1.75)
  for(let k=0;k<=14;k++){
   const i=j*15+k
   v.fromBufferAttribute(pos,i).sub(at).multiplyScalar(r).add(at)
   pos.setXYZ(i,v.x,v.y,v.z)
  }
 }
 g.computeVertexNormals()
 set(g,steel)
 const barb=outline([[15.35,6.5],[14.22,4.3],[9.56,13.2],[15.1,9.1]])
 set(cutPlate(barb,1.27,.22),steel)
 const eye=place([-13,-29.5])
 parts.ring(steel,5*scale,1.84*scale,...eye)
 for(const [v,r,w,m] of [[-22,2.58,1.15,dark],[-19.9,2.35,3.2,aged],[-18.1,2.63,.89,dark]]){
  set(new T.CylinderGeometry(r,r,w,20).rotateX(PI/2).translate(-13,0,v),m)
 }
 const wrapped=[]
 for(let i=0;i<=28;i++){
  const a=i*TAU/9;wrapped.push(place([-13+2.21*Math.cos(a),-18+i*.22,2.21*Math.sin(a)]))
 }
 parts.wire(dark,wrapped,.55*scale,37,false,6)
 return eye
}
function hook(parts){
 const set=hardware()
 hookHead(parts,0,3.9,0,0,1,set)
 // A frayed remnant of the previous knot remains on the spare.
 cord(parts,[[-13,3,-30],[-13,7,-33],[-16,7.2,-36],[-19,3.5,-35],[-17,1.85,-30],[-14,3.9,-29],[-14,8,-34],[-21,6,-38],[-26,2,-35]],1.02,42)
 for(let j=0;j<4;j++)parts.wire(cordMaterial(),[[-24,2,-36],[-26.7,1.49,-35+j*.33],[-28-j*.65,.8,-35+j*1.2]],.27,6,false,5)
}
function rod(parts,lost){
 const set=hardware(),{aged,shine,dark,steel}=set
 const x=-18,z=-11
 const core=mat(0x633729,.64,.16,{bumpMap:aged.map,bumpScale:.00026})
 // Wound sidewalls between two pierced, turned brass cheeks.
 parts.round(core,31.2,21.2,x,15,z)
 for(let i=0;i<12;i++){
  const r=31.8+.24*Math.sin(i*1.9)
  const loop=[]
  for(let j=0;j<=32;j++){
   const a=j*TAU/32
   loop.push([x+Math.sin(a)*r,5.3+1.68*i+.28*Math.sin(2*a+i*.45),z+Math.cos(a)*r])
  }
  cord(parts,loop,.94,42)
 }
 for(const side of [-1,1]){
  const y=15+side*11.85
  const plate=outline(Array.from({length:64},(_,i)=>[36.7*Math.cos(TAU*i/64),36.7*Math.sin(TAU*i/64)]))
  for(let i=0;i<8;i++){
   const q=TAU*i/8,dx=23.9*Math.sin(q),dz=23.9*Math.cos(q)
   const hole=new T.Path();hole.absarc(dx,-dz,6.13,0,TAU,true);plate.holes.push(hole)
   parts.ring(shine,6.58,.49,x+dx,y+side*1.46,z+dz)
   parts.round(dark,5.94,1,x+dx,y-side*1.96,z+dz)
   const a=q+PI/8
   parts.round(steel,1.35,.9,x+26.8*Math.sin(a),y+side*1.76,z+26.8*Math.cos(a))
  }
  parts.add(cutPlate(plate,3.35,.46),aged,x,y,z)
  for(const [r,k] of [[36.6,1.11],[33.6,.48],[15.87,.62]])parts.ring(shine,r,k,x,y+side*1.6,z)
  parts.round(aged,14.8,2.4,x,y+side*1.68,z)
  parts.ring(shine,13.9,.7,x,y+side*2.95,z)
 }
 const seal=mat(0xffffff,.47,.21,{map:paint(192,192,17,(c,r,w,h)=>{
  c.fillStyle='#77242a';c.fillRect(0,0,w,h)
  c.strokeStyle='#dfb771';c.lineWidth=4;c.beginPath();c.arc(96,96,88,0,TAU);c.stroke()
  label(c,'引魂',96,96,70,'#f5cf89',155)
  speckle(c,r,w,h,280,'#e7bb763f',3)
 },19)})
 parts.round(dark,13.1,1.1,x,30.17,z)
 parts.add(new T.CircleGeometry(12.64,36),seal,x,30.82,z,-PI/2)
 parts.round(dark,8.35,1.92,x,1.48,z)
 parts.round(steel,4.98,2,x,1.2,z)
 parts.box(dark,7.1,.26,.94,.12,x,.14,z,0,.57)
 // A tiny hardwood knob on an offset crank.
 const ax=x-8.2,az=z+21.1
 parts.round(dark,3.19,4.3,ax,29.95,az)
 parts.round(shine,2.2,8.8,ax,33.3,az)
 lathe(parts,core,[[0,32],[4.8,32],[5.8,32.7],[5.8,34],[5.1,37],[5.7,40],[5.8,41.55],[4.9,42.6],[0,42.6]],20,ax,0,az)
 parts.round(aged,2.6,1.4,ax,42.6,az)
 // Loops are actual cord with a helical fibre texture; the free lead goes through the eye.
 const eye=lost?null:hookHead(parts,51.6,3.13,21.2,-.19,.94,set)
 const loops=[]
 for(let i=0;i<=128;i++){
  const t=i/128,a=.97+t*TAU*3.12
  const d=43.4+10.4*t+Math.sin(a*3+t)*3
  loops.push([x+Math.cos(a)*d*(1.06-.12*t),1.78+t*1.88+.46*Math.sin(a*2),z+Math.sin(a)*(d+3)])
 }
 cord(parts,loops,1.34,180)
 const end=loops.at(-1)
 const lead=[[x+30,18,z-11],[x+35,12,z-23],[17,5,-43],[34,2.7,-50],[52,1.6,-43],[53,2.2,-29]]
 if(eye){
  cord(parts,lead.concat([[42,4.2,-17],[eye[0]-1,5.4,eye[2]-4],[eye[0],2.1,eye[2]],[eye[0]+1.2,6.1,eye[2]-5],[eye[0]-3,5.6,eye[2]-7]]),1.31,78)
 }else{
  // A cut, unravelled end makes the confiscated hook unambiguous from either side.
  cord(parts,lead.concat([[46,3,-13],[45,2.27,1.4],[52,1.46,11.8],[53,1.7,23]]),1.31,62)
  const rng=random(631)
  for(let i=0;i<11;i++){
   const a=TAU*i/11,dx=5.62*Math.cos(a)
   cord(parts,[[53+Math.cos(a)*.67,1.68+.53*Math.sin(a),21.9],[53+.25*dx,1.27+rng()*1.34,24.1],[52.52+.55*dx,1.08+rng()*2.17,26.7],[50.7+dx,.54+rng()*2.42,29.7+rng()*4.3]],.16+rng()*.25,9)
  }
 }
 cord(parts,[end,[end[0]-9,3.47,end[2]-2],[-52,4.23,31],[-42,7,17],[x-17,13,z+29]],1.31,43)
 const first=loops[0]
 cord(parts,[first,[first[0]+5,4,first[2]-5],[x+33,9,z+12],[x+30,11,z+4]],1.31,17)
}

function sketchEye(c,r,x,y,scale){
 c.save();c.translate(x,y);c.scale(scale,scale);c.lineCap='round';c.lineJoin='round'
 const ink='#243e48'
 function trace(a,b,d,w,col){
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 // Separate pen passes around the eyelids, pupil and irregular iris.
 for(let i=0;i<7;i++){
  const v=r()*6-3
  trace([-124+v,-3],[1+v,-94+2*v],[122,1+v],1.7,ink)
  trace([-124,-3+v],[-3+v,91+v],[122+v,1],1.4,ink)
 }
 for(let j=0;j<200;j++){
  const a=r()*TAU,u=Math.cos(a),v=Math.sin(a),p=18+5*r(),q=39+r()*6
  line(c,r()<.5?ink:'#3146529b',r()*2.1,[u*p,v*p],[u*q,v*q])
 }
 c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.arc(0,0,44,0,TAU);c.stroke()
 c.fillStyle=ink;c.beginPath();c.ellipse(0,0,18,32,.07,0,TAU);c.fill()
 c.fillStyle='#ecddb9';c.beginPath();c.arc(-10,-14,6.5,0,TAU);c.fill()
 trace([-114,-26],[-16,-113],[95,-31],2.2,ink)
 trace([-91,29],[12,86],[89,22],2.7,ink)
 for(let j=0;j<17;j++){
  const a=(j+.6)*PI/17
  line(c,ink,1+r()*2,[111*Math.cos(a),-45*Math.sin(a)],[135*Math.cos(a),-(66+19*r())*Math.sin(a)])
 }
 for(let j=0;j<7;j++)line(c,ink,1,[57+j*3,32-j*1.6],[64+j*4,40-j*1.9])
 c.restore()
}
function paperFace(copy,back){
 const w=copy?760:850,h=copy?378:600
 return paint(w,h,189+copy*13+back,(c,r)=>{
  c.fillStyle=copy?'#e8deb9':'#e4c88f';c.fillRect(0,0,w,h)
  mottling(c,r,w,h,112,'#bb732325',6,73)
  for(const [cx,cy,rad] of [[w-25,h*.7,91],[16,87,53],[w*.64,17,85],[w*.21,h+3,80]]){
   const g=c.createRadialGradient(cx,cy,0,cx,cy,rad)
   g.addColorStop(0,'#a465245b');g.addColorStop(.58,'#9963294a');g.addColorStop(.87,'#b16d2c39');g.addColorStop(.96,'#9b602644');g.addColorStop(1,'#92521900')
   c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  const pen='#253342',red='#9f392f'
  // Faint ledger stock and a rubbed crease down the middle.
  for(let y=76;y<h;y+=copy?64:70)line(c,'#34586b59',1.7,[0,y],[w,y])
  line(c,'#aa47396a',3,[75,0],[75,h]);line(c,'#aa47396a',1.4,[81,0],[81,h])
  if(copy){
   if(!back){
    label(c,'高 三（一）班',264,43,34,pen,287)
    label(c,'点 名 册 摘 录',581,43,29,red,248)
    label(c,'学号',168,201,69,pen,157)
    label(c,'号',581,198,70,pen)
   }else{
    label(c,'出 勤 登 记',383,43,31,red)
    label(c,'学号',170,197,63,pen)
    label(c,'号',580,197,65,pen)
   }
   c.save();c.translate(385,202);c.rotate(-.085);c.lineCap='round';c.lineJoin='round'
   // Two hand-written strokes instead of a typeset number.
   const color=back?'#403f35b5':'#142934'
   for(let n=0;n<3;n++){
    c.translate(r()*3-1.5,r()*4-2)
    line(c,color,16+n,[-95,-40],[-48,-82],[-53,73])
    line(c,color,13,[-84,75],[-28,74])
    line(c,color,17,[-2,-67],[97,-74],[60,-7],[29,77])
    line(c,color,9,[31,6],[87,-1])
   }
   if(!back){
    c.strokeStyle='#aa2e24d1';c.lineWidth=7;c.beginPath();c.ellipse(0,0,148,111,-.11,-.3,6.07);c.stroke()
    c.lineWidth=3;c.beginPath();c.ellipse(6,-1,153,114,-.09,2.96,5.93);c.stroke()
   }
   c.restore()
   for(let i=0;i<23;i++){
    const x=674+r()*40,y=121+r()*110
    line(c,'#1731413f',r()*5,[x,y],[x+21*r(),y+35*r()])
   }
  }else if(!back){
   label(c,'便 签  一',427,46,37,'#903129')
   line(c,red,2.5,[264,75],[596,75])
   sketchEye(c,r,419,198,1.02)
   const handwritten=(s,y,spacing)=>{
    const chars=Array.from(s)
    chars.forEach((a,i)=>{
     c.save();c.translate(w/2+(i-(chars.length-1)/2)*spacing,y+r()*9);c.rotate((r()-.58)*.12)
     label(c,a,0,0,86,pen,91);c.restore()
    })
   }
   handwritten('「要看清那一截',340,84);handwritten('袖子上的学号。」',473,84)
   line(c,'#a72922cf',6,[431,534],[533,528],[613,532]);line(c,'#a729228e',2,[425,543],[603,538])
  }else{
   c.save();c.translate(w,0);c.scale(-1,1);c.globalAlpha=.12
   sketchEye(c,r,419,198,1.02)
   label(c,'「要看清那一截',422,344,82,pen)
   label(c,'袖子上的学号。」',422,478,82,pen)
   c.restore()
   label(c,'理工附中　·　化学实验室',439,45,28,'#8c51346c')
   c.save();c.translate(185,388);c.rotate(-.25)
   for(let i=0;i<9;i++){c.strokeStyle='#98412b2d';c.lineWidth=2.8;c.beginPath();c.ellipse(0,0,37+i*4.5,64+i*4.6,0,0,TAU);c.stroke()}
   c.restore()
  }
  for(const t of [0,1]){
   c.save();if(t){c.translate(w,h);c.rotate(PI)}
   if(!t){
    for(let i=0;i<8;i++)line(c,'#7e492714',1.7,[w*.53+i,0],[w*.52+i,h])
    line(c,'#fff5c56b',3,[w*.53-3,0],[w*.52-3,h])
   }
   for(let i=0;i<1130;i++){
    const u=r(),y=r()**4*14
    c.fillStyle=r()<.69?'#8c4c2449':'#fff3c371'
    c.fillRect(u*w,y,r()*11,r()*3);c.fillRect(y,u*h,r()*4,r()*11)
   }
   c.restore()
  }
  speckle(c,r,w,h,2800,'#431c1448',3.6);speckle(c,r,w,h,2310,'#ffefd466',4.5)
 },23)
}
function slip(parts,copy){
 // A single double-sided sheet with an actual cut edge, bends, dog ears and a worn fold.
 const w=copy?98:139,d=copy?48:98,nx=48,nz=30,pts=[],edge=[],r=random(77)
 const fr=Array.from({length:nx+1},()=>r()-.5),ba=Array.from({length:nx+1},()=>r()-.5)
 const le=Array.from({length:nz+1},()=>r()-.5),ri=Array.from({length:nz+1},()=>r()-.5)
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz
  const dog=Math.max(0,(u+v-1.76)*4.1)
  const cut=Math.max(0,(1-u+v-1.86)*6)
  const x=(u-.5)*w+(i===0?le[j]:i===nx?ri[j]:0)*1.18+cut**2*1.2
  const z=(v-.5)*d+(j===0?fr[i]:j===nz?ba[i]:0)*2.2-(dog*dog+cut**2)*1.6
  const y=1.83+.88*Math.sin(v*PI*1.55+u*.72)+dog**2*5.28+cut**2*3.86+.32*Math.sin(15*u+5*v)+.8*Math.exp(-Math.abs(u-.52)*32)
  pts.push([x,y,z,u,v])
 }
 for(let i=0;i<=nx;i++)edge.push(i)
 for(let j=1;j<=nz;j++)edge.push(j*(nx+1)+nx)
 for(let i=nx-1;i>=0;i--)edge.push(nz*(nx+1)+i)
 for(let j=nz-1;j>=0;j--)edge.push(j*(nx+1))
 function grid(p,uv,tri,m){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(tri);g.computeVertexNormals();parts.add(g,m)
 }
 for(const side of [1,-1]){
  const p=[],uv=[],tri=[]
  for(const [x,y,z,u,v] of pts){p.push(x,y+side*.22,z);uv.push(side>0?u:1-u,1-v)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   const a=j*(nx+1)+i,b=a+nx+1
   if(side===1)tri.push(a,b,a+1,a+1,b,b+1)
   else tri.push(a,a+1,b,a+1,b+1,b)
  }
  const map=paperFace(copy,side<0)
  grid(p,uv,tri,mat(0xffffff,.94,0,{map,bumpMap:map,bumpScale:.000071}))
 }
 const p=[],uv=[],tri=[]
 edge.forEach((j,i)=>{
  const [x,y,z]=pts[j],a=i*2,b=(a+2)%(edge.length*2)
  p.push(x,y+.22,z,x,y-.22,z);uv.push(0,1,0,0);tri.push(a,b,a+1,b,b+1,a+1)
 })
 grid(p,uv,tri,mat(0xb48a5e,.87,0,{side:T.DoubleSide}))
 if(!copy){
  const {steel}=hardware()
  const pin=[[-50,4,-38],[-50,4.25,-21],[-52,4.28,-17],[-55,4.18,-17],[-57.1,3.89,-20],[-57.5,3.75,-48],[-57,3.3,-55],[-54,2.8,-58],[-49,1,-58],[-46,-.48,-55],[-45,-.5,-50],[-45,-.4,-20],[-46,-.4,-14],[-50,-.32,-12],[-57,-.3,-12],[-61,-.33,-15],[-62,-.36,-19],[-62,-.46,-45]]
  parts.wire(steel,pin,.91,91,false,10)
 }
}

function vesselGlass(){
 const wall=mat(0x5b9da1,.082,.18,{transparent:true,opacity:.95,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.45})
 wall.name='bottle';wall.userData.order=6
 // Angle-dependent highlights leave the centre clear enough to inspect the wick or the tear,
 // including when the preview is composited over the dark inventory panel.
 wall.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
   'vec3 eye = normalize(vViewPosition);',
   'float fresnel = 1.-clamp(dot(eye,normal),0.,1.);',
   'float f = pow(fresnel,2.1);',
   'vec3 tint = vec3(.028,.19,.23);',
   '#ifdef ENVMAP_TYPE_CUBE_UV',
   'vec3 refracted = inverseTransformDirection(refract(-eye,normal,.65),viewMatrix);',
   'tint += textureCubeUV(envMap,refracted,.093).rgb * vec3(.25,.69,.76);',
   '#endif',
   'vec2 n = normal.xy;',
   'vec2 p = vec2(n.x+.61-n.y*.29,n.y-.3);',
   'float w = exp(-p.x*p.x*430.-p.y*p.y*5.);',
   'float v = exp(-pow(abs(n.x-.73)*24.,2.)-pow(abs(n.y-.27)*2.,2.));',
   'float shine = w*.68+.48*v;',
   'float spec = max(outgoingLight.b-.29,0.);',
   'outgoingLight = outgoingLight*.65+tint*.55+f*vec3(.28,.61,.71)+shine*.82;',
   'diffuseColor.a *= clamp(.115+.074*spec+.62*f+.76*shine,.07,.93);',
   '#include <opaque_fragment>'
  ].join('\n'))
 }
 return wall
}
function flame(parts){
 const map=paint(64,192,102,(c,r,w,h)=>{
  const grad=c.createLinearGradient(0,h,0,0)
  for(const [u,col] of [[0,'#227cff64'],[.12,'#c1d8ffad'],[.32,'#fff6bfff'],[.54,'#ffcf4cf5'],[.87,'#ff6b18c3'],[1,'#f6601595']])grad.addColorStop(u,col)
  c.fillStyle=grad;c.fillRect(0,0,w,h)
 })
 const m=mat(0x291307,.73,0,{map,emissive:0xfff7df,emissiveMap:map,emissiveIntensity:1.42,transparent:true,opacity:.92,depthWrite:false})
 m.name='flame';m.userData.order=8
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',[
   'float core=pow(max(dot(normal,normalize(vViewPosition)),0.),1.5);',
   'outgoingLight *= .58+.55*core;',
   'diffuseColor.a *= .39+.61*core;',
   '#include <opaque_fragment>'
  ].join('\n'))
 }
 const points=[[0,0],[6,2],[8,7],[8.9,11],[7.7,15],[5.5,20],[4.3,24],[2.78,28],[1.55,33],[0,39]]
 const geo=new T.LatheGeometry(new T.SplineCurve(points.map(a=>new T.Vector2(...a))).getPoints(29),29)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const t=pos.getY(i)/39
  pos.setX(i,pos.getX(i)+Math.sin(t*6)*1.93+Math.pow(t,4)*5.4)
  pos.setZ(i,pos.getZ(i)*.89)
 }
 geo.computeVertexNormals();parts.add(geo,m,0,100.4,0)
}
function lamp(parts,state){
 const {steel,aged,dark,shine}=hardware()
 const wall=vesselGlass(),sealed=state==='sealed',full=state==='lamp'
 const thick=mat(0x468689,.18,.23,{transparent:true,opacity:.49,depthWrite:false,envMapIntensity:1.3})
 thick.name='glass-lip';thick.userData.order=5
 const profile=[[0,1],[23,1],[31,1.12],[35.5,2.72],[38.4,6.2],[40.2,12],[41,20],[41,36],[40.35,43],[38.78,49],[34.8,55.1],[29,59.4],[21,62.3],[16.8,64],[15.56,66.1],[15.56,73],[14.9,74.2],[0,74.2]]
 lathe(parts,wall,profile,60)
 parts.ring(thick,33.3,3.15,0,4.1,0);parts.ring(thick,34.6,1.5,0,6,0)
 parts.ring(thick,15.6,1.34,0,66.6,0)
 parts.ring(thick,11,1.3,0,4,0)
 const base=mat(0x224549,.32,.3,{transparent:true,opacity:.51,depthWrite:false})
 base.userData.order=4
 parts.round(base,33,2.66,0,2.8,0)
 // Rolled copper retaining bands. Their rolled edges, side lugs and fasteners are distinct.
 for(const [y,r,h] of [[8.4,40.15,6.45],...(sealed?[]:[[47.1,40.58,4.32]]),[69.4,17.63,4.9]]){
  lathe(parts,aged,[[r-.9,y-h/2],[r+.22,y-h*.41],[r+.24,y+h*.41],[r-.8,y+h/2],[r-2.5,y+h/2],[r-2.5,y-h/2],[r-.9,y-h/2]],56)
  for(const s of [-1,1])parts.ring(shine,r,.58,0,y+s*h*.42,0)
  for(let j=0;j<8;j++){
   if(y<20&&j===0)continue
   const a=TAU*j/8
   const pin=new T.SphereGeometry(y<20?1.47:1.1,10,7)
   parts.add(pin,shine,Math.sin(a)*(r+.16),y,Math.cos(a)*(r+.16))
  }
 }
 for(const s of [-1,1]){
  parts.box(aged,2.3,39.5,6.8,.81,41.16*s,27.21,0)
  for(const y of [9.7,45.9]){
   parts.box(dark,3.46,5.9,7.65,.76,41.22*s,y,0)
   parts.round(steel,1.56,1.3,43.03*s,y,0,0,PI/2)
  }
  parts.wire(shine,[[s*41.54,47,0],[s*39,53,0],[s*31.15,59.74,0],[s*20.76,63.6,0],[s*16.2,68.3,0]],.96,22)
 }
 // Enamelled inventory number on the front of the brass foot.
 const marker=mat(0xffffff,.62,.05,{map:paint(256,96,511,(c,r,w,h)=>{
  c.fillStyle='#ede0b2';c.fillRect(0,0,w,h)
  c.strokeStyle='#5b4234';c.lineWidth=4;c.strokeRect(5,5,w-10,h-10)
  label(c,'化 学  17',128,51,48,'#3a3027',213)
  speckle(c,r,w,h,257,'#b14a2137',4)
 },18)})
 parts.box(aged,22,9.1,2.2,1,0,9.6,40.1)
 parts.add(new T.PlaneGeometry(20,7.58),marker,0,9.6,41.26)
 if(sealed){
  // Slide the upper retaining band onto the shoulder to leave the suspended drop in view.
  lathe(parts,aged,[[31.8,57.86],[32.12,58.47],[29.82,60.17],[24.61,62.1],[23.55,61.87],[23.26,60.32],[30.58,57.4],[31.8,57.86]],56)
  parts.ring(shine,31.86,.55,0,58.38,0);parts.ring(shine,24.28,.49,0,62.07,0)
  // Use exactly the same drop as the loose item, scaled to fit and suspended in the flask.
  const inner=new Parts();tear(inner)
  for(const [m,geos] of inner.pieces){
   if(m.name==='soul-tear'){
    m.emissive.setHex(0x009bbe);m.emissiveIntensity=1.37;m.userData.order=3
    m.color.setHex(0x19e2ef)
   }
   for(const g of geos)parts.add(g.scale(.685,.685,.685),m,0,12.4,0)
  }
  const glow=mat(0x4ce8f7,.44,.12,{emissive:0x16b9d8,emissiveIntensity:.67,transparent:true,opacity:.32,depthWrite:false})
  glow.userData.order=2;parts.ring(glow,10,1.3,0,7.5,0)
  const red=mat(0x8f201a,.53,.04,{bumpMap:aged.map,bumpScale:.00028})
  lathe(parts,aged,[[0,69.8],[18.85,69.8],[19.67,71.2],[19.67,83],[18.32,84.4],[0,84.4]],42)
  for(let j=0;j<50;j++){
   const a=TAU*j/50
   parts.box(shine,1.13,8.1,1.39,.49,Math.sin(a)*19.58,77,Math.cos(a)*19.58,0,a)
  }
  parts.ring(shine,18.95,1.07,0,83.65,0);parts.ring(shine,13.56,.72,0,84.6,0)
  for(let j=0;j<3;j++)parts.ring(red,17.17,.91,0,65.62+j*1.56,0)
  for(const s of [-1,1]){
   parts.wire(red,[[s*4,66,16.6],[s*2,65.3,20.1],[s*7,63.9,23.8],[s*12,60.2,27.3]],1.02,13)
   parts.add(new T.SphereGeometry(1.29,9,6),red,12*s,60.2,27.3)
  }
  const stamp=mat(0xffffff,.72,.02,{map:paint(192,192,872,(c,r,w,h)=>{
   c.fillStyle='#8e2523';c.fillRect(0,0,w,h);c.lineWidth=6;c.strokeStyle='#d5aa6f'
   c.beginPath();c.arc(96,96,84,0,TAU);c.stroke()
   label(c,'封',96,94,127,'#ecd2a2')
  },20)})
  parts.round(red,11.5,2.46,0,85.84,0)
  parts.add(new T.CircleGeometry(10.91,32),stamp,0,87.11,0,-PI*.5)
  parts.box(red,9.5,16,2,1,0,76,20.3)
  parts.add(new T.CircleGeometry(4.25,24),stamp,0,76,21.4)
  return
 }
 // Knurled burner, perforated cap and a twisted cloth wick.
 lathe(parts,aged,[[0,68.8],[17.37,68.8],[19.8,70.1],[19.8,74.4],[16.57,75.4],[14.96,83.28],[13.46,85],[8.64,85.6],[6.15,88.9],[6.15,92.5],[0,92.5]],48)
 for(const [y,r,k] of [[70.57,19.68,.72],[74,19.78,.56],[75.53,16.96,.67],[84.28,14.47,.83],[91.45,6.36,.94]])parts.ring(shine,r,k,0,y,0)
 for(let j=0;j<16;j++){
  const a=TAU*j/16
  parts.box(dark,2.99,5.17,1.27,.61,Math.sin(a)*15.81,79.67,Math.cos(a)*15.81,-.179,a)
 }
 for(const [y,r] of [[88.63,5.95],[89.96,6.03]])parts.ring(dark,r,.49,0,y,0)
 const wick=mat(full?0x756347:0x28211f,.95,0,{map:aged.map,bumpMap:aged.map,bumpScale:.00045})
 wick.userData.patina=11
 const ash=mat(0x191616,.95,.02)
 for(let j=0;j<3;j++){
  const thread=[]
  for(let i=0;i<=18;i++){
   const a=j*TAU/3+i*.64
   thread.push([Math.sin(a)*1.57+i*.067,91+i*(full?.74:.55),Math.cos(a)*1.57])
  }
  parts.wire(wick,thread,1.41,26)
 }
 parts.add(new T.SphereGeometry(2.9,12,9),ash,1.4,full?103:100,0)
 cord(parts,[[0,73,0],[0,60,0],[-2,49,0],[-6,32,-2],[-5,20,-8],[4,12,-11],[16,8,-8],[20,7,0]],2.28,39,full?cordMaterial():wick)
 parts.add(new T.SphereGeometry(2.33,10,8),full?cordMaterial():wick,20,7,0)
 if(full){
  const fuel=mat(0x307881,.19,.13,{transparent:true,opacity:.58,depthWrite:false,emissive:0x084454})
  fuel.name='fuel';fuel.userData.order=2
  lathe(parts,fuel,[[0,5.26],[30.7,5.26],[34.8,8.4],[37.2,13.9],[38.26,21.58],[38.44,34.15],[37.86,34.7],[36.94,34.25],[0,34.25]],56)
  parts.ring(thick,37.68,.67,0,34.41,0)
  parts.ring(thick,34.18,.28,0,34.6,0)
  const r=random(414)
  for(let i=0;i<19;i++){
   const a=r()*TAU,d=26+r()*10
   parts.add(new T.SphereGeometry(.48+r()**2*1.31,8,6),thick,d*Math.sin(a),18+15*r(),d*Math.cos(a))
  }
  flame(parts)
 }else{
  const soot=mat(0x3d2f25,.91)
  parts.ring(soot,5.23,.86,0,92.49,0)
  for(let i=0;i<9;i++){
   const a=i*2.57
   parts.wire(ash,[[1,99,0],[1+Math.cos(a)*2.46,101.3+i*.26,Math.sin(a)*2.21]],.41,4,false,5)
  }
 }
}

function matchAsh(parts){
 const map=paint(512,112,742,(c,r,w,h)=>{
  const gradient=c.createLinearGradient(0,0,w,0)
  for(const [t,col] of [[0,'#151416'],[.2,'#302120'],[.37,'#70432b'],[.44,'#ca8846'],[.54,'#e8c689'],[1,'#ebc98f']])gradient.addColorStop(t,col)
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  for(let j=0;j<260;j++){
   const x=r()*w,y=r()*h
   line(c,r()<.72?'#4f281841':'#fff5be68',.35+r()*1.38,[x,y],[x+50,y+r()*5-2],[x+r()*316,y+r()*6-3])
  }
  mottling(c,r,w*.46,h,70,'#130f1299',3,36);speckle(c,r,w*.42,h,1007,'#c7b8a047',3)
 },17)
 const wood=mat(0xffffff,.9,0,{map,bumpMap:map,bumpScale:.00015})
 const stick=boxRound(29.4,2.83,2.77,.29),p=stick.attributes.position,uv=stick.attributes.uv
 for(let i=0;i<p.count;i++)uv.setX(i,.5+p.getX(i)/29.4)
 parts.add(stick,wood,.4,1.85,0,0,0,-.026)
 const charMap=paint(384,196,209,(c,r,w,h)=>{
  c.fillStyle='#342d29';c.fillRect(0,0,w,h)
  mottling(c,r,w,h,143,'#100e11ba',2,29);mottling(c,r,w,h,47,'#ad928588',4,24)
  for(let j=0;j<90;j++){
   const x=r()*w,y=r()*h
   line(c,'#0a0a09ca',1+r()*2,[x,y],[x-7,y-9],[x-3,y-13],[x-15,y-28])
  }
  speckle(c,r,w,h,1636,'#e2e0d979',2.3)
 },25)
 const emberMap=paint(384,196,231,(c,r,w,h)=>{
  c.fillStyle='#030000';c.fillRect(0,0,w,h)
  for(let i=0;i<27;i++){
   const x=r()*w,y=26+r()*(h-52)
   line(c,i%3?'#7e3012':'#ff7035',.78+r()*1.7,[x,y],[x+5,y+5],[x+2,y+10],[x+4,y+14])
   for(let j=0;j<6;j++){
    c.fillStyle='#b64116';c.fillRect(x+9*(r()-.5),y+r()*14,r()*2.8,r()*3)
   }
  }
 })
 const ash=mat(0xffeee6,.99,0,{map:charMap,bumpMap:charMap,bumpScale:.00023,emissive:0xff5919,emissiveMap:emberMap})
 const geo=new T.SphereGeometry(1,36,24)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  const n=1+.084*Math.cos(x*13+y*12-z*17)+.055*Math.sin(x*28+y*3)
  pos.setXYZ(i,x*3.97*n,y*2.18*n,z*2.28*n)
 }
 geo.computeVertexNormals()
 parts.add(geo,ash,-15.2,2.21,0)
}
const models={
 book,clip,key,milk,tear,rod:p=>rod(p,false),rodLost:p=>rod(p,true),hook,ash:matchAsh,
 lamp:p=>lamp(p,'lamp'),empty:p=>lamp(p,'empty'),sealed:p=>lamp(p,'sealed'),
 note:p=>slip(p,false),copy:p=>slip(p,true)
}
export function makeProp(kind,tex){
 if(!Object.hasOwn(models,kind))throw new Error('Unknown laboratory prop: '+kind)
 if(!library.has(kind)){
  const p=new Parts()
  models[kind](p,tex)
  library.set(kind,p.finish(kind))
 }
 // Geometry and maps stay immutable. The collector may animate each finish independently.
 const result=library.get(kind).clone()
 for(const mesh of result.children){
  const m=mesh.material
  mesh.material=m.clone()
  mesh.material.onBeforeCompile=m.onBeforeCompile
  mesh.renderOrder=m.userData.order||0
 }
 return result
}
