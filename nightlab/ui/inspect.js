import * as T from './three/build/three.module.js'
import {makeProp} from './props.js'
import {environment, lightRig} from './physical.js'

// The object is centred once, then manipulated as rigid geometry rather than a
// flattened cutout. Rotation therefore works just as well on the reverse side.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const QU=(a,b,c)=>new T.Quaternion().setFromEuler(new T.Euler(a,b,c,'YXZ'))
export class Viewer {
 constructor(tex){
  this.tex=tex;this.r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
  this.r.setSize(1224,900,false);this.r.outputColorSpace=T.SRGBColorSpace;this.r.setClearColor(0x050c0d,0)
  this.el=this.r.domElement;this.el.className='modelSurface'
  this.el.setAttribute('aria-label','拖动旋转，滚轮放大物品')
  this.stage=new T.Scene()
  this.cam=new T.PerspectiveCamera(34,1224/900,.06,25)
  this.cam.position.z=4
  this.env=environment();this.light=lightRig(this.stage,this.env)
  this.stage.environmentIntensity=1.12
  this.light.fill.intensity=1.54;this.light.key.intensity=2.45
  const back=new T.DirectionalLight(0x8cdde3,2.04);back.position.set(-2,1,-3);this.stage.add(back)
  this.hand=new T.Group();this.stage.add(this.hand)
  this.storage=new Map();this.twist=new T.Vector2()
  this.drag=null;this.zoom=1;this.start=0;this.focus=null
  this.el.addEventListener('pointerdown',e=>{
    if(![0,2].includes(e.button))return
    e.preventDefault();e.stopPropagation();this.el.setPointerCapture(e.pointerId)
    this.drag=[e.clientX,e.clientY,e.button];this.twist.set(0,0);this.focus=null
    this.manual=true;this.el.classList.add('heldDown')
  })
  this.el.addEventListener('pointermove',e=>{
    if(!this.drag)return
    const dx=e.clientX-this.drag[0],dy=e.clientY-this.drag[1],s=6.5/this.el.getBoundingClientRect().width
    this.drag[0]=e.clientX;this.drag[1]=e.clientY
    if(this.drag[2]===2||e.shiftKey){
     this.hand.position.x=clamp(this.hand.position.x+dx*s*.5,-1.23,1.23)
     this.hand.position.y=clamp(this.hand.position.y-dy*s*.5,-1,1)
    }else{
     this.hand.quaternion.premultiply(QU(dy*s,dx*s,0)).normalize()
     this.twist.set(dy*s*.22,dx*s*.22).clampLength(0,.045)
    }
  })
  const release=e=>{this.drag=null;this.el.classList.remove('heldDown');e.stopPropagation()}
  for(const k of ['pointerup','pointercancel','lostpointercapture'])this.el.addEventListener(k,release)
  this.el.addEventListener('wheel',e=>{e.preventDefault();this.adjust(Math.exp(-e.deltaY*.0014))},{passive:false})
  this.el.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation()})
  this.el.ondblclick=()=>this.reset()
 }
 show(el,kind,reduce){
  this.reduce=reduce
  el.appendChild(this.el)
  if(!this.storage.has(kind)){
   const g=makeProp(kind,this.tex||{})
   const box=new T.Box3().setFromObject(g)
   const mid=box.getCenter(new T.Vector3()),ext=box.getSize(new T.Vector3())
   const ground=['rod','rodLost','book','clip','key','hook','note','copy','ash'].includes(kind)
   g.position.sub(mid)
   const factor=(kind==='sealed'?1.70:kind==='empty'?1.78:1.88)/Math.max(ext.z,ext.y,ext.x*.81)
   g.position.multiplyScalar(factor);g.scale.multiplyScalar(factor)
   const angle=['rod','rodLost','hook'].includes(kind)?QU(1.09,-.18,.19):kind==='ash'?QU(.67,-.08,-.21):kind==='book'?QU(1.29,.19,-.14):['note','copy'].includes(kind)?QU(1.38,-.04,-.109):ground?QU(1.33,-.24,.42):QU(.145,-.36,-.038)
   this.storage.set(kind,{g,angle,ext})
  }
  if(this.type!==kind||!this.live){
   this.hand.clear();this.type=kind
   const asset=this.storage.get(kind)
   this.hand.add(asset.g);this.home=asset.angle;this.start=performance.now()
   this.reset()
   this.hand.quaternion.copy(this.home)
   if(!reduce)this.hand.quaternion.premultiply(QU(.07,-.24,-.025))
  }
  this.live=true;this.draw()
 }
 reset(){
  this.focus=this.home;this.zoom=1;this.hand.position.set(0,0,0);this.manual=true;this.twist.set(0,0)
 }
 adjust(by){this.zoom=clamp(this.zoom*by,.61,3.75)}
 move(dx,dy){
  this.focus=this.hand.quaternion.clone().premultiply(QU(dy,dx,0))
  this.twist.set(0,0)
 }
 draw(){
  if(!this.live)return
  if(this.focus){this.hand.quaternion.slerp(this.focus,this.reduce?1:.2);if(this.hand.quaternion.angleTo(this.focus)<.001)this.focus=null}
  if(!this.drag&&!this.reduce&&this.twist.lengthSq()>1e-7){
    this.hand.quaternion.premultiply(QU(this.twist.x,this.twist.y,0)).normalize()
    this.twist.multiplyScalar(.87)
  }
  const dt=clamp((performance.now()-this.start)/325,0,1)
  this.hand.scale.setScalar(this.zoom*(this.reduce?1:1-.14*Math.pow(1-dt,3)))
  const n=document.getElementById('zoomLabel')
  if(n)n.textContent=Math.round(this.zoom*100)+'%'
  this.r.render(this.stage,this.cam)
 }
 close(){this.live=false;this.drag=null;this.el.remove()}
}
export const modelFor={
 'gear.rod':'rod','gear.rod.ready':'rod','gear.rod.lost':'rodLost','gear.hook':'hook',
 'gear.lamp':'lamp','gear.lamp.empty':'empty','gear.tear.sealed':'sealed',
 'gear.clip':'clip','gear.clip.map':'clip','gear.book':'book','gear.book.checked':'book','gear.handwriting':'copy',
 'gear.tear':'tear','gear.key':'key','gear.key.used':'key','gear.key.map':'key',
 'gear.milk':'milk','gear.milk.map':'milk','gear.ash':'ash','gear.note':'note'
}

