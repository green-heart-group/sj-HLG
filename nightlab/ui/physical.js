import * as T from "./three/build/three.module.js"
import {makeProp} from "./props.js"

const V=(x,y,z)=>new T.Vector3(x,y,z),Q=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z))
const sat=n=>Math.min(1,Math.max(0,n))
function ease(n){n=sat(n);return n*n*(3-2*n)}
const now=()=>performance.now()*.001
function canvas(w,h,fn){
 const c=document.createElement('canvas');c.width=w;c.height=h
 fn(c.getContext('2d'),w,h)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex
}
export function environment(){
 const t=canvas(1024,512,(c,w,h)=>{
  let wash=c.createLinearGradient(0,0,0,h)
  for(const [z,color] of [[0,'#476579'],[.41,'#41565e'],[.48,'#282629'],[.58,'#142027'],[1,'#181d1b']])wash.addColorStop(z,color)
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  for(let k=0;k<4;k++){
   c.fillStyle='#bacdd3';c.fillRect(106+k*51,142,46,102)
   c.fillStyle='#334754';c.fillRect(106+k*51,182,46,4)
  }
  c.fillStyle='#ffecc5';c.fillRect(491,57,275,22)
  c.fillStyle='#ecffff';c.fillRect(180,42,310,47)
  c.fillStyle='#b64928';c.fillRect(825,166,75,46)
 })
 t.mapping=T.EquirectangularReflectionMapping
 return t
}
export function lightRig(scene,env){
 scene.environment=env
 scene.environmentIntensity=.64
 let fill=new T.HemisphereLight(0xb5dfec,0x746650,1.04)
 let moon=new T.DirectionalLight(0xc4edf8,1.58)
 let key=new T.DirectionalLight(0xffdeb2,1.81)
 let fire=new T.PointLight(0xff8131,0,4.5,2)
 moon.position.set(-3.6,4.7,-2.6);key.position.set(2.3,3.9,3.4)
 scene.add(fill,moon,key,fire)
 return {fill,moon,key,fire}
}
function shadowMap(){
 return canvas(220,220,c=>{
  for(let i=0;i<12;i++){
    c.fillStyle='rgba(0,4,6,.15)'
    c.beginPath();c.roundRect(17+i*3,17+i*3,186-6*i,186-6*i,9);c.fill()
  }
 })
}
function shadow(scene,t,w,d,x,y,z,angle=0){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({transparent:true,opacity:.76,depthWrite:false,map:t}))
 m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,angle,0);m.position.set(x,y,z)
 scene.add(m);return m
}
const anchors={
 book:{p:[1.323,.912,-1.55],a:-.225,dx:.49,dz:.621,k:.835},
 clip:{p:[-1.322,.913,-1.58],a:.235,dx:.155,dz:.408,k:.634},
 tear:{p:[.66,1.025,-4.04],a:.24,k:.235}
}
export class Props {
 constructor(scene,tx){
  this.scene=scene;this.env=environment()
  this.rig=lightRig(scene,this.env)
  this.props={}
  const sh=shadowMap()
  for(const kind of ['book','clip','tear']){
    const m=makeProp(kind,tx),a=anchors[kind]
    m.position.set(...a.p);m.rotation.y=a.a
    scene.add(m)
    const contact=kind==='tear'?null:shadow(scene,sh,a.dx,a.dz,a.p[0]+.005,.911,a.p[2]+.008,a.a)
    this.props[kind]={kind,m,contact,a,want:kind!=='tear',time:0,dir:0}
    if(kind==='tear')m.visible=false
  }
  this.store=new T.Scene()
  this.mapCam=new T.OrthographicCamera(-800,800,450,-450,.1,5000)
  this.mapCam.position.set(0,0,1100)
  lightRig(this.store,this.env)
  const locs=[null,[501,467,351,-.055],[754,428,496,.06],[1118,438,728,-.22]]
  this.gear=[]
  for(let i=1;i<4;i++){
    const [x,y,scale,rz]=locs[i]
    const m=makeProp(['','clip','milk','key'][i],tx),pivot=new T.Group()
    pivot.add(m);pivot.scale.setScalar(scale)
    m.position.y=i===2?-.064:-.007
    pivot.position.set(x-800,450-y,2)
    pivot.rotation.set(i===1?1.5:i===2?.072:.324,i===2?-.24:0,rz)
    this.store.add(pivot)
    const base=new T.Mesh(new T.PlaneGeometry(i===1?38:i===2?58:86,i===1?8:12),new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false,opacity:.53}))
    base.position.set(x-798,450-[0,514,461,451][i],-58)
    this.store.add(base)
    this.gear.push({i,base,m:pivot,home:pivot.position.clone(),q:pivot.quaternion.clone(),scale})
  }
  this.picked=0;this.old=0;this.anim=0
 }
 room(g,prev,reset=false){
  const bookVisible=!(g.book&&!g.watch?.returned)
  const clipVisible=!!g.shelf
  let delay=0
  for(const k of Object.keys(this.props)){
    const o=this.props[k],show=k==='book'?bookVisible:k==='clip'?clipVisible:false
    const lift=k==='tear'&&g.pool===1&&prev?.pool===0
    if(!prev||reset){
      o.want=show;o.m.visible=show;o.dir=0
      if(o.contact)o.contact.visible=show
    }else if(o.want!==show||lift){
      o.time=now()+delay;o.dir=show?-1:1;o.want=show;o.m.visible=true
      delay+=.24
    }
  }
 }
 draw(t,cam,dim,fire,torch,reduce){
   this.rig.fill.intensity=.81-.54*dim
   this.rig.moon.intensity=1.12+dim*.17
   this.rig.key.intensity=1.04*(1-dim)
   this.rig.fire.intensity=fire*.2
   if(torch)this.rig.fire.position.copy(torch)
   this.scene.environmentIntensity=.65-dim*.38
   let active=false
   for(const o of Object.values(this.props)){
      const {m,a,contact,kind}=o
      let at=(t-o.time)/(reduce?.12:1.48)
      if(o.dir!==0&&at>=1){o.dir=0;m.visible=o.want}
      if(!o.dir&&!o.want){m.visible=false;if(contact)contact.visible=false;continue}
      m.position.set(...a.p);m.quaternion.copy(Q(0,a.a,0))
      if(contact){contact.visible=true;contact.material.opacity=.88}
      if(!o.dir)continue
      active=true
      let u=sat(o.dir>0?at:1-at)
      let raise=ease(u/.5),away=ease((u-.672)/.328)
      let z=a.k
      const x=kind==='clip'?-.173:kind==='book'?.137:.036
      const local=V(x-(-.085*away),-.007-.75*z*away,-z*(1.-away*.29))
      const destination=local.applyQuaternion(cam.quaternion).add(cam.position)
      m.position.lerp(destination,raise)
      m.position.y+=Math.sin(Math.PI*raise)*.235
      const orient=cam.quaternion.clone().multiply(Q(kind==='tear'?0:1.31,-.117+u*.24,kind==='book'?-.12-.34*away:.31-.19*away))
      m.quaternion.slerp(orient,ease(u/.49))
      if(contact){contact.visible=raise<.58;contact.material.opacity=.88*(1-ease(raise/.58))}
   }
   return active
 }
 mapChange(s){
    if(s.cmd==='pick'){if(this.picked!==s.gear){this.anim=now();this.old=this.picked}}
    else if(['go','resume','again'].includes(s.cmd)){this.anim=0;this.old=0}
    this.picked=s.gear
 }
 drawMap(renderer,t,reduce){
   const elapsed=this.anim? (t-this.anim)/(reduce?.10:1.21):2
   for(const item of this.gear){
     const {i,home,q,m,scale}=item,from=this.old===i
     m.visible=i!==this.picked||elapsed<1;item.base.visible=i!==this.picked
     m.position.copy(home);m.quaternion.copy(q);m.scale.setScalar(scale)
     if(elapsed<1&&(i===this.picked||from)){
       const u=from?1-sat(elapsed*1.95):sat(elapsed)
       const a=ease(u/.42),b=ease((u-.666)/.334)
       const end=V(0,74,340)
       m.position.lerp(end,a)
       m.position.y+=Math.sin(a*Math.PI)*61
       m.position.lerp(V(-414,-462,100),b)
       m.scale.setScalar(T.MathUtils.lerp(scale,[0,1100,2170,2380][i],a)*(1-.85*b))
       m.quaternion.slerp(Q(i===2?.16:1.38,.11*Math.sin(u*9.8),i===2?.04:-.21),a)
     }
   }
   renderer.setClearColor(0,0);renderer.render(this.store,this.mapCam)
 }
}

export function signTexture(echo=0){
 return canvas(1080,1320,(c,w,h)=>{
  const gr=c.createLinearGradient(0,0,w,h)
  gr.addColorStop(0,'#c7b993');gr.addColorStop(.27,'#ede4c8');gr.addColorStop(.8,'#d5d3b7');gr.addColorStop(1,'#b29978')
  c.fillStyle=gr;c.fillRect(0,0,w,h)
  let n=173
  const rand=()=>((n=(n*16807)%2147483647)/2147483647)
  for(let j=0;j<36000;j++){c.fillStyle=rand()>.5?'#51351a16':'#fffee324';c.fillRect(rand()*w,rand()*h,rand()*5+.3,rand()*4+.3)}
  for(let j=0;j<126;j++){
   c.fillStyle='rgba(103,62,24,'+(.016+rand()*.064)+')';c.beginPath();c.arc(rand()*w,rand()*h,rand()*11,0,Math.PI*2);c.fill()
  }
  c.strokeStyle='#762c23';c.lineWidth=10;c.strokeRect(25,25,w-50,h-50);c.lineWidth=2;c.strokeRect(44,44,w-88,h-88)
  c.fillStyle='#792822';c.fillRect(58,60,964,201);c.textAlign='center'
  c.fillStyle='#ffeed4';c.font='bold 85px STZhongsong,SimSun';c.fillText('化学实验室守则',540,195)
  const rows=[
   ['离开讲台前，','先在值日簿上签名。'],
   ['台上的笔记、试管夹，','用毕须放回原位。'],
   ['划过的火柴，','一律投入讲台铁盒。'],
   ['走到后门时，','请等身后的脚步跟上。']
  ]
  c.textAlign='left'
  rows.forEach(([a,b],i)=>{
    let y=355+i*188
    c.fillStyle='#742e25';c.font='bold 54px STZhongsong,SimSun';c.fillText('一二三四'[i]+'、',82,y)
    c.fillStyle='#182828';c.font='bold 60px STZhongsong,SimSun'
    c.fillText(a,200,y,807);c.fillText(b,200,y+80,807)
    if(i+1===echo){
      c.lineWidth=7;c.strokeStyle='#9b2a20';c.beginPath();c.moveTo(190,y+100)
      c.quadraticCurveTo(475,y+108,925,y+92);c.stroke()
    }
  })
  c.strokeStyle='#9d4d37';c.lineWidth=3;c.beginPath();c.moveTo(102,1080);c.lineTo(969,1080);c.stroke()
  c.fillStyle='#233435';c.font='bold 45px STZhongsong,SimSun'
  c.fillText('理 工 附 中　·　教 务 处',281,1185)
  c.save();c.translate(870,1143);c.rotate(-.19);c.globalAlpha=.64;c.strokeStyle='#a22d25';c.strokeStyle='#9c231d'
  c.lineWidth=9;c.beginPath();c.arc(0,0,108,0,Math.PI*2);c.stroke()
  c.fillStyle='#9c231d';c.textAlign='center';c.font='bold 44px SimSun';c.fillText('夜间',0,-10);c.fillText('值日',0,51);c.restore()
 })
}

