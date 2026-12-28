import * as T from "./three/build/three.module.js";
import {Props,signTexture} from './physical.js'
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)), ease=t=>(t=clamp(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const NOW=()=>performance.now()*.001;
const obj=(a)=>typeof a==='string'?a:(a?Object.keys(a)[0]:'');
const wallVert=
`
attribute vec2 uvLM;
attribute vec3 tint;
attribute vec2 matter;
varying vec3 wp,wn,base;
varying vec2 luv,st,attr;
void main(){
 wp=position;wn=normal;base=tint;attr=matter;luv=uvLM;st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`;
const common=`
uniform float strength,glint,cut,storm,time,quality;
uniform vec3 lamp;
uniform sampler2D shadowBuff;
uniform mat4 lampPV;
float visibility(vec3 at){
 vec4 sp=lampPV*vec4(at,1.);
 vec3 lp=sp.xyz/sp.w*.5+.5;
 if(any(lessThan(lp,vec3(0.)))||any(greaterThan(lp,vec3(1.))))return .12;
 float vis=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 delta=vec2(float(i),float(j))*.00132;
  vis+=step(lp.z-.0019,textureLod(shadowBuff,lp.xy+delta,0.).x);
 }
 return .06+.94*vis/9.;
}
vec3 grade(vec3 rgb,float dist){
 vec3 mist=vec3(.024,.049,.062);
 rgb=mix(rgb,mist,clamp(1.-exp(-.00125*dist*dist),0.,.28));
 rgb=rgb*1.145;
 rgb=rgb/(1.+.58*rgb);
 return pow(max(vec3(0.),rgb),vec3(1.105,1.069,1.045));
}
`;
const wallFrag=common+`
uniform sampler2D dayLM,offLM,ceramic,wall,stone,iron,board,reflection,surfaces,worktop,registry;
uniform mat4 reflPV;
uniform bool reflecting;
varying vec3 wp,wn,base;
varying vec2 luv,st,attr;
// Four padded swatches. Use world-space gradients before mirror wrapping to
// keep the minification filter from sampling neighbouring swatches at seams.
vec3 fabric(vec2 p,vec2 quadrant){
 vec2 d0=dFdx(p),d1=dFdy(p);
 vec2 tex=abs(fract(p*.5)*2.-1.);
 return textureGrad(surfaces,quadrant*.5+.016+.468*tex,d0*.468,d1*.468).rgb;
}
float edge2(vec2 uv){
 vec2 q=min(uv,1.-uv);return min(q.x,q.y);
}
float band(float x,float a,float b){
 return smoothstep(a-.008,a+.008,x)*(1.-smoothstep(b-.008,b+.008,x));
}
vec3 spec(vec3 N,vec3 V,vec3 light,vec3 col,float gloss){
 vec3 d=light-wp;vec3 L=normalize(d);float d2=dot(d,d);
 float s=pow(max(dot(normalize(V+L),N),0.),gloss);
 return s*col*max(dot(L,N),0.)*7./(1.+d2);
}
void main(){
 vec3 n=normalize(wn);
 if(!gl_FrontFacing)n=-n;
 int kind=int(attr.x+.1);
 if(reflecting && kind==3)discard;
 vec3 V=normalize(cameraPosition-wp);
 float dist=length(cameraPosition-wp);
 vec2 uv0=abs(n.y)>.62?wp.xz:(abs(n.x)>.68?wp.zy:wp.xy);
 vec3 color=base;
 vec3 tex=texture2D(iron,uv0*.76).rgb;
 float v=dot(tex,vec3(.28,.57,.15));
 float relief=.07,rough=.68;
 float coat=0.,vessel=0.,liquid=0.,lip=0.;
 if((kind==9||kind==10||kind==11||kind==14)&&abs(n.y)<.85){
   float t=6.2831853*st.x;float r=sqrt(max(0.,1.-n.y*n.y));
   n=normalize(mix(n,vec3(cos(t)*r,n.y,-sin(t)*r),.97));
 }
 if(kind==1){
   tex=texture2D(wall,uv0*vec2(.40,.40)).rgb;
   color*=pow(tex/vec3(.73,.74,.65),vec3(2.9));
   relief=.37;rough=.88;
 }else if(kind==2){
   tex=texture2D(ceramic,uv0/1.46).rgb;
   color*=pow(tex/vec3(.66,.70,.61),vec3(2.6));
   rough=.34;relief=.24;
 }else if(kind==3){
   tex=texture2D(stone,uv0/2.14).rgb;
   color*=pow(tex/vec3(.4,.39,.35),vec3(1.68));rough=.32;relief=.14;
 }else if(kind==4||kind==16){
   tex=texture2D(worktop,uv0*vec2(1.07,.98)+vec2(.211,.473)).rgb;
   float worn=dot(tex,vec3(.3,.6,.1));
   float chipped=smoothstep(.30,.455,worn);
   float edge=1.-smoothstep(.001,.013,edge2(st));
   color*=pow(max(tex*3.64,vec3(.1)),vec3(3.09));
   color+=vec3(.16,.144,.124)*(chipped+edge*.19);
   color*=1.12;
   rough=clamp(.24+.26*chipped+.19*worn,.15,.76);relief=.21;
   if(kind==16){color=mix(color,vec3(.17,.15,.13),.36);rough=.27;}
 }else if(kind==5){
   tex=fabric(uv0*vec2(1.78,2.89),vec2(1.,1.));
   color*=pow(max(tex/vec3(.486,.281,.153),vec3(.05)),vec3(1.64));
   float e=1.-smoothstep(.005,.051,edge2(st));
   color+=e*vec3(.059,.035,.015);
   rough=.44+tex.r*.16;relief=.18;
 }else if(kind==6||kind==15){
   tex=fabric(uv0*vec2(2.15,3.1),vec2(1.,0.));
   color*=pow(tex*1.97,vec3(1.63));rough=.16+tex.r*.27;relief=.13;
   coat=kind==15?1.:.22;
 }else if(kind==12){
   tex=fabric(uv0*1.392+vec2(.84,.33),vec2(0.,1.));
   float rust=smoothstep(.068,.232,tex.r-tex.b);
   vec2 d=min(st,1.-st);float seam=smoothstep(.0,.013,min(d.x,d.y));
   float wear=(1.-smoothstep(.005,.035,min(d.x,d.y)))*smoothstep(.35,.7,tex.r);
   color*=pow(max(tex/vec3(.613,.661,.574),vec3(.05)),vec3(2.64))*(.62+seam*.38);
   color=mix(color,vec3(.197,.075,.038)*tex.r,rust*.86);
   color+=vec3(.081,.074,.06)*wear;
   rough=.33+tex.r*.3+.22*rust;relief=.31;
 }else if(kind==13||kind==17||kind==18){
   tex=fabric(uv0*3.44+vec2(.72,.08),vec2(0.,0.));
   color*=pow(max(tex/vec3(.898,.797,.582),vec3(.15)),vec3(2.29));
   if(kind==13&&abs(n.y)>.92&&base.r>.35){
     float ink=band(st.x,.073,.92)*band(st.y,.143,.836);
     float lines=smoothstep(.79,.97,fract(st.y*16.));
     color*=1.-.48*lines*ink;
     color*=1.-.31*band(st.x,.146,.151);
   }
   if(kind==17&&abs(n.y)<.3){
     vec2 cap=fract(st+.0001);
     vec3 ink=texture2D(registry,(vec2(.019,.012)+cap*.972)*.25).rgb;
     color*=.12+.91*ink;
   }
   if(kind==18){color*=.89+.18*step(.008,edge2(st));}
   rough=.8;relief=.13;
 }else if(kind==11){
   tex=texture2D(iron,uv0*13.).rgb;
   float flute=.5+.5*cos(st.x*6.2831853*34.);
   float aa=1.-smoothstep(.008,.018,fwidth(st.x));
   float grooves=abs(n.y)<.5?mix(.57,flute,aa):.58;
   color=base*(.51+.86*grooves)*pow(max(tex*2.,vec3(.05)),vec3(.92));
   color+=vec3(.012,.013,.012)*grooves;
   rough=.28+.24*grooves;relief=.07;coat=.52;
 }else if(kind==9||kind==10||kind==14){
   tex=texture2D(iron,uv0*12.8).rgb;
   vessel=1.;
   float dust=tex.r-.47;
   float h=st.y;
   if(kind==10){
      float u=fract(st.x*2.+(wp.x>3.5?.5:0.));
      float id=floor(attr.y+.1);
      vec2 cell=vec2(mod(id,4.),3.-floor(id*.25));
      vec2 coord=clamp(vec2((u-.5)*1.49+.5,h),.012,.988);
      vec3 paper=fabric(uv0*4.36,vec2(0.,0.));
      vec3 label=texture2D(registry,(cell+coord)*.25).rgb;
      float on=band(u,.165,.835);
      color=mix(vec3(.144,.038,.018),label*pow(paper/vec3(.928,.805,.614),vec3(1.5)),on);
      vessel=1.-on;rough=.16+.67*on;relief=.075;
      tex=paper;
   }else{
      float fill=(kind==14?.54:.41)+.17*sin(floor(wp.x*3.+wp.z*2.6));
      liquid=1.-smoothstep(fill-.021,fill+.006,h);
      lip=kind==14?1.-smoothstep(.001,.041,abs(h-fill)):0.;
      float dots=step(.66,tex.r)*step(.49,tex.b);
      color=base*(.98-liquid*.41+dust*.68)+vec3(.004,.009,.011)+.017*dots;
      if(kind==14){
        color=mix(vec3(.068,.18,.19),base*1.76,liquid);
        float mark=band(fract(h*9.),.01,.146)*band(st.x,.701,.765);
        color+=vec3(.26,.31,.29)*mark;
      }
      relief=.018;rough=.087+max(0.,dust)*.34;
   }
 }else if(kind==7 && n.z>.99){
   vec2 bUV=(wp.xy-vec2(-.315,2.109))/vec2(4.168,1.738)+.5;
   tex=texture2D(board,bUV).rgb;
   color=pow(tex,vec3(1.94))*vec3(1.04,1.35,1.15);
   color+=pow(max(0.,tex.r-tex.g),.96)*vec3(.63,.057,.01);
   rough=.9;relief=.075;
 }else color*=mix(1.,2.*v,.28);
 float grey=dot(tex,vec3(.22,.71,.07));
 float lum=texture2D(wall,wp.xz*.334+wp.yy*.37).r;
 float bump=grey+.14*lum;
 vec3 dT=dFdx(wp),dB=dFdy(wp);
 vec3 R1=cross(dB,n), R2=cross(n,dT);
 float det=max(.00001,abs(dot(dT,R1)));
 vec3 slope=(R1*dFdx(bump)+R2*dFdy(bump))*.0074/det;
 n=normalize(n+relief*clamp(slope,vec3(-1.),vec3(1.)));
 vec3 lit=mix(pow(texture2D(dayLM,luv).rgb,vec3(2.2)),pow(texture2D(offLM,luv).rgb,vec3(2.2)),cut)*5.;
 lit*=1.+glint*.075;
 lit+=storm*vec3(.19,.39,.75)*max(.0,dot(n,normalize(vec3(-.9,.85,.08))));
 vec3 rgb=color*lit;
 float frost=pow(clamp(1.-dot(n,V),0.,1.),3.);
 float g=6.+137.*pow(1.-rough,1.8);
 float specularity=mix(.036,.42,pow(1.-rough,2.3))*(.44+frost);
 vec3 s=spec(n,V,vec3(-3.9,2.27,-2.61),vec3(.18,.46,.76),g);
 s+=spec(n,V,vec3(-4.,2.25,1.43),vec3(.23,.38,.69),g);
 s+=spec(n,V,vec3(3.08,2.55,-5.01),vec3(1.18,.066,.019),g*1.74);
 s+=spec(n,V,vec3(.23,1.21,-4.2),vec3(.04,.34,.28),g*1.92);
 if(cut<.99){
   vec3 lampCol=vec3(.67,.95,.91)*(1.-cut);
   s+=spec(n,V,vec3(-1.82,3.1,-2.79),lampCol,g);
   s+=spec(n,V,vec3(1.82,3.1,.62),lampCol,g);
   s+=spec(n,V,vec3(-.16,3.1,-4.39),lampCol,g);
 }
 rgb+=s*specularity;
 if(vessel>0.||coat>0.){
   // Long softbox highlights, reflected window mullions and emergency rim.
   vec3 ray=reflect(-V,n);
   float strip=pow(max(.0,1.-abs(ray.x+.58*ray.z+.30*ray.y)*.65),14.);
   float pane=smoothstep(.64,.94,-ray.x);
   float crossbar=1.-smoothstep(.055,.13,abs(sin((ray.z*2.+ray.y+1.4)*8.)));
   float hot=pow(max(0.,dot(ray,normalize(vec3(.79,.19,-.52)))),26.);
   vec3 reflectionTint=vec3(.32,.58,.76)*pane*(1.-crossbar*.77)*(.34+storm*.5);
   reflectionTint+=vec3(.88,.15,.034)*hot*.35;
   reflectionTint+=vec3(.59,.81,.88)*strip*(.37+.33*ray.y)*(1.-.68*cut);
   reflectionTint+=vec3(.25,.38,.37)*pow(max(.0,ray.y),6.)*(1.-.78*cut);
   rgb+=reflectionTint*(.54+.29*smoothstep(.05,.28,lit.g))*(.28*vessel+.62*coat);
   if(vessel>.1){
     float warmth=smoothstep(.055,.16,base.r-base.g);
     if(kind==9||kind==14){rgb=mix(rgb*1.04,rgb*vec3(1.26,.54,.24)+vec3(.051,.009,.001)*(1.-cut*.79),warmth);}
     rgb+=vessel*((.016+.21*frost)*vec3(.13,.39,.45)+vec3(.19,.23,.15)*lip*(1.-cut*.66));
     rgb+=color*vec3(.36,.24,.21)*vessel*(1.-liquid)*max(0.,-dot(n,normalize(vec3(-.4,.55,.39))));
   }
 }
 if(kind==3&&!reflecting&&quality>.45){
   vec4 q=reflPV*vec4(wp,1.);
   vec2 rUV=q.xy/q.w*.5+.5+(tex.xy-vec2(.4))*.058+(lum-.68)*.039;
   vec3 sky=texture2D(reflection,rUV).rgb;
   float wet=smoothstep(.46,.95,lum+grey*.18);
   rgb+=sky*(.12+.57*wet)*(.18+.61*frost);
 }
 if(strength>.002){
    vec3 D=lamp-wp;float d2=dot(D,D);
    float l=strength*max(dot(n,normalize(D)),0.)/(.24+d2);
    vec3 fire=vec3(1.,.351,.078);
    rgb+=(color*fire*l+spec(n,V,lamp,fire,g)*specularity*strength*.26)*visibility(wp+n*.002);
 }
 if(kind==8){rgb=base*attr.y*(attr.y>6.&&attr.y<8.?1.-cut:1.);}
 rgb=grade(rgb,dist);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}
`;
const actorVert=`
varying vec2 texcoord;varying vec3 worldPos;
void main(){texcoord=uv;vec4 v=modelMatrix*vec4(position,1.);worldPos=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}
`;
const actorFrag=common+`
uniform sampler2D actorMap;
uniform vec4 crop;
uniform float ghost;
uniform float dark;
varying vec2 texcoord;varying vec3 worldPos;
void main(){
 vec2 st=texcoord*crop.zw+crop.xy;
 vec4 t=texture2D(actorMap,st);
 if(t.a<.46)discard;
 // Paint stays rigid. A cylindrical normal field keeps the rim light facing the windows.
 vec3 rgb=pow(t.rgb,vec3(2.2));
 float x=texcoord.x*2.-1.;
 vec3 N=normalize(vec3(x*1.24,.14+(texcoord.y-.54)*.68,1.-x*x));
 vec3 W=worldPos;
 vec3 L=mix(vec3(.64,.91,.89),vec3(.11,.22,.33),cut);
 L+=vec3(.23,.52,.86)*max(dot(N,normalize(vec3(-.86,.38,-.03))),0.)*(1.+storm);
 L+=vec3(.96,.18,.073)*max(dot(N,normalize(vec3(.95,.1,-.23))),0.)*smoothstep(.0,5.,-W.z+1.1);
 L*=mix(.51,1.07,smoothstep(.01,1.8,W.y));
 L*=.77+.24*smoothstep(-2.,2.,cos(W.z*1.66)+1.);
 vec3 D=lamp-W;
 L+=max(0.,dot(normalize(D),N))*vec3(1.,.37,.105)*strength/(.16+dot(D,D));
 rgb=grade(rgb*L, length(cameraPosition-W));
 if(ghost>.3&&texcoord.y>.89){rgb+=vec3(.49,.81,.76)*max(.0,t.g-.63);}
 if(dark>.7)rgb*=.014;
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}
`;
const decode=async()=>{
 const data=await fetch("lab.dat");
 if(!data.ok)throw Error("Lab geometry");
 const buf=await new Response(data.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
 let step=0;
 const pull=(Type,count)=>{const a=new Type(buf,step,count);step+=Type.BYTES_PER_ELEMENT*count;return a;};
 const [n,t,m,S]=pull(Uint32Array,4);
 const mat=pull(Float32Array,m*5);const pos=Float32Array.from(pull(Int16Array,n*3),x=>x/5000);
 const normals=pull(Int8Array,n*3);const mID=pull(Uint8Array,n);
 const light=pull(Uint16Array,n*2),coord=pull(Uint8Array,n*2);
 const tri=new Uint32Array(buf.slice(step),0,t);let albedo=new Float32Array(n*3),types=new Float32Array(n*2);
 for(let i=0;i<n;i++){const k=mID[i]*5;types[i*2]=mat[k];types[i*2+1]=mat[k+1];albedo[i*3]=mat[k+2];albedo[i*3+1]=mat[k+3];albedo[i*3+2]=mat[k+4];}
 const geo=new T.BufferGeometry();const at=(k,arr,c,normalized=false)=>geo.setAttribute(k,new T.BufferAttribute(arr,c,normalized));
 at("position",pos,3);at("normal",normals,3,true);at("uvLM",light,2,true);at("uv",coord,2,true);at("tint",albedo,3);at("matter",types,2);geo.setIndex(new T.BufferAttribute(tri,1));geo.computeBoundingSphere();
 return geo;
};
const v=x=>({value:x});
function paper(w,h,paint){
 const c=document.createElement("canvas");c.width=w;c.height=h;let d=c.getContext('2d');paint(d,w,h);
 let p=new T.CanvasTexture(c);p.colorSpace=T.SRGBColorSpace;p.anisotropy=4;return p;
}
function tag(txt,fg="#edeacf",bg=null,w=512,h=124,scale=.56){
 return paper(w,h,(c,w,h)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h)}
 c.font='900 '+Math.floor(h*scale)+'px "Microsoft YaHei",sans-serif';
 c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h*.51,w*.94);});
}
function plane(scene,mat,x,y,z,w,h,angle=0){
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh);return mesh;
}
const BASE=[ [.08,1.61,4.58],[.065,1.64,1.58],[.035,1.69,-1.93] ];
const SPOTS=[3.10,.04,-3.34];
const AHEIGHT=1.875;
export class Lab{
 constructor(box){
 this.el=box;this.renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
 const renderer=this.renderer;
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x294052);
 this.el.appendChild(renderer.domElement);
 this.scene=new T.Scene();this.camera=new T.PerspectiveCamera(52,16/9,.035,67);this.camera.rotation.order='YXZ';
 this.camera.setViewOffset(1600,900,140,90,1600,900);
 this.M=new T.WebGLRenderTarget(676,384,{depthBuffer:true});this.M.texture.minFilter=T.LinearFilter;
 this.flipcam=this.camera.clone();this.depthCam=new T.PerspectiveCamera(117,1,.05,13);
 this.depth=new T.WebGLRenderTarget(768,768);this.depth.depthTexture=new T.DepthTexture(768,768);
 this.depthMat=new T.MeshDepthMaterial();
 this.size(1);
 this.time=0;this.aim=new T.Vector2();this.pointer=new T.Vector2();this.looking=false;this.count=0;
 this.last=NOW();this.alpha=1;this.loaded=false;this.prev=null;this.event=0;
 }
 size(n){
 if(this.quality===n)return;
 this.quality=n;let w=[1088,1600,2064][n]||1600;
 this.renderer.setSize(w,Math.round(w*9/16),false);
 if(this.u)this.u.quality.value=n;
 }
 async load(){
 const names=["irradiance","blackout","tile","lime","terrazzo","steel","chalk","still","teacher","water","cover","surfaces","worktop"];
 let loader=new T.TextureLoader();
 const [geo,assets]=await Promise.all([decode(),Promise.all(names.map(f=>loader.loadAsync(f+'.png')))]);
 this.tex=Object.fromEntries(names.map((n,i)=>[n,assets[i]]));const tx=this.tex;
 for(const k of names.slice(0,2)){tx[k].generateMipmaps=false;tx[k].minFilter=T.LinearFilter;tx[k].magFilter=T.LinearFilter;}
 for(const k of names.slice(2,6)){tx[k].wrapS=tx[k].wrapT=T.MirroredRepeatWrapping;tx[k].anisotropy=4;}
 tx.chalk.anisotropy=4;
 tx.worktop.wrapS=tx.worktop.wrapT=T.MirroredRepeatWrapping;tx.worktop.anisotropy=8;
 tx.surfaces.anisotropy=6;
 tx.registry=labelSheet();
 const u=this.u={
 dayLM:v(tx.irradiance),offLM:v(tx.blackout),ceramic:v(tx.tile),wall:v(tx.lime),stone:v(tx.terrazzo),iron:v(tx.steel),board:v(tx.chalk),registry:v(tx.registry),worktop:v(tx.worktop),surfaces:v(tx.surfaces),
 reflection:v(null),reflecting:v(false),reflPV:v(new T.Matrix4()),quality:v(this.quality),shadowBuff:v(null),lampPV:v(new T.Matrix4()),lamp:v(V(0,1,0)),strength:v(0),time:v(0),storm:v(0),glint:v(0),cut:v(0)};
 this.room=new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,vertexShader:wallVert,fragmentShader:wallFrag,side:T.DoubleSide}));
 this.scene.add(this.room);
 this.dScene=new T.Scene();this.shadowRoom=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));this.dScene.add(this.shadowRoom);
 this.actorU={...u,actorMap:v(tx.still),crop:v(new T.Vector4()),ghost:v(0),dark:v(0)};
 this.actor=plane(this.scene,new T.ShaderMaterial({uniforms:this.actorU,vertexShader:actorVert,fragmentShader:actorFrag,side:T.DoubleSide}),-.49,0,.03,1,AHEIGHT);
 this.occluder=plane(this.dScene,new T.ShaderMaterial({uniforms:this.actorU,vertexShader:actorVert,fragmentShader:`uniform sampler2D actorMap;uniform vec4 crop; varying vec2 texcoord;void main(){if(texture2D(actorMap,crop.xy+texcoord*crop.zw).a<.45)discard; gl_FragColor=vec4(1.);}`,side:T.DoubleSide}),-.49,0,.03,1,AHEIGHT);
 this.arm=plane(this.scene,new T.ShaderMaterial({uniforms:{...u,actorMap:v(tx.water),crop:v(new T.Vector4(0,0,1,1)),ghost:v(0),dark:v(0)},vertexShader:actorVert,fragmentShader:actorFrag,side:T.DoubleSide}),.69,1.115,-4.123,.407,.609);
 this.decorate();this.addWater();this.addAtmosphere();this.addShadows();
 this.goods=new Props(this.scene,tx);
 this.examine='';this.sight=0;this.screenX=140;this.screenY=90;this.lastEcho=0;
 this.loaded=true;return this;
 }

 decorate(){
 const scene=this.scene,tx=this.tex;
 const label=(t,x,y,z,w,h,col=0xd8dac9,angle=0)=>plane(scene,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:col}),x,y,z,w,h,angle);
 this.notice=label(signTexture(),-3.2,1.81,-5.326,.789,.965,0xe0e2ca)
 const shine=paper(192,192,(c)=>{
  const glow=c.createRadialGradient(96,96,0,96,96,96);glow.addColorStop(0,'rgba(255,221,142,.78)');glow.addColorStop(.44,'rgba(236,206,173,.25)');glow.addColorStop(1,'rgba(252,235,180,0)');c.fillStyle=glow;c.fillRect(0,0,192,192)
 })
 this.signGlow=plane(scene,new T.MeshBasicMaterial({map:shine,depthWrite:false,transparent:true,blending:T.AdditiveBlending}),-3.2,1.79,-5.302,1.59,1.75)
 const clock=paper(442,442,(c,w,h)=>{
 c.translate(w/2,h/2);c.fillStyle='#3b372d';c.strokeStyle='#222534';c.font='bold 38px serif';c.textAlign='center';c.textBaseline='middle';
 for(let i=0;i<60;i++){let a=Math.PI*i/30;c.rotate(a);c.fillRect(-2,-217,4,i%5==0?21:11);c.rotate(-a);if(i%5==0)c.fillText(i?i/5:12,Math.sin(a)*164,-Math.cos(a)*164);}
 for(let [t,l,w]of[[.94,90,13],[.77,157,9],[.45,189,4]]){c.rotate(Math.PI*2*t);c.fillStyle=w==4?'#93312a':'#141b20';c.fillRect(-w/2,-l,w,l+19);c.rotate(-Math.PI*2*t)}
 });
 label(clock,-3.2,2.74,-5.267,.506,.506,0x283137);
 label(tag("皂 化 池　严 禁 触 摸","#fff4ce",null,864,215,.46),.225,.724,-3.702,.82,.216,0xc9dfd2);
 label(tag("安全出口","#331411",null,384,110,.67),3.076,2.597,-5.184,.455,.15,0xffffff);
 label(tag("实验室　01","#e2c1a4","#34211c",420,128,.54),3.08,.827,-5.313,.545,.156,0xffdbc2);
 label(tag("严 谨　求 实　守 纪","#7e1916",null,1180,110,.81),-.32,3.394,-5.405,2.47,.214,0xdcbeb8);
 const tag2=tag("易 燃","#fff0c6","#98472d",390,160,.55);
 const ptag=tag("有 毒","#271f1e","#c4b672",390,160,.55);
 for(let j=0;j<5;j++)label(j%2?tag2:ptag,3.75,.67,3.86-1.782*j,.41,.17,0x88999b,-Math.PI/2);
 // The other side of the building is visible through the actual window openings.
 tx.cover.colorSpace=T.SRGBColorSpace;
 this.sky=plane(scene,new T.MeshBasicMaterial({map:tx.cover,color:0xa0bccb}),-9.55,1.9,-2.06,24.8,13.9,Math.PI/2);
 this.wet=plane(scene,new T.ShaderMaterial({uniforms:this.u,transparent:true,depthWrite:false,vertexShader:actorVert,fragmentShader:`
 varying vec2 texcoord;uniform float time;float rand(vec2 p){return fract(sin(dot(p,vec2(47.1,811.9)))*14804.133);}
 void main(){
 vec2 v=texcoord*vec2(225.,6.);
 v.y+=time*(.25+.5*rand(vec2(floor(v.x),.12)));
 float st=rand(floor(v));float x=fract(v.x)-.5;
 float ra=smoothstep(.78,1.,st)*smoothstep(.185,0.,abs(x-.04*sin(v.y*9.)))*smoothstep(.42,.016,abs(fract(v.y)-.35));
 float fog=.13+.06*sin(17.*texcoord.x+texcoord.y*32.)+.04*sin(texcoord.x*180.);
 gl_FragColor=vec4(vec3(.54,.82,.91),.38*fog+.56*ra);
 }`}),-4.385,2.14,0,10.65,1.85,Math.PI/2);
 // Movable objects are supplied by Props. The static lightmaps omit them.
 this.decals=scene.children.filter(o=>o.isMesh&&o.material.map?.isCanvasTexture);
 }
 addWater(){
 const mat=new T.ShaderMaterial({uniforms:this.u,vertexShader:`varying vec3 wp;varying vec2 surf;uniform float time;
 void main(){
 surf=uv;vec3 pos=position;float t=time;
 pos.z+=.006*sin(pos.x*14.+t*2.+cos(12.*pos.y+t))+.003*cos(length(pos.xy-vec2(.44,.28))*40.-t*3.);
 wp=(modelMatrix*vec4(pos,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,fragmentShader:common+`
 varying vec3 wp;varying vec2 surf;uniform sampler2D board;uniform sampler2D wall;
 void main(){
 vec2 st=wp.xz;float t=time;
 vec2 d=st-vec2(.69,-4.123);float radius=length(d);
 float rim=min(min(surf.x,1.-surf.x)*3.1,min(surf.y,1.-surf.y));
 float ring=sin(radius*34.-t*4.2);
 vec2 w=vec2(ring,cos(st.x*21.+sin(12.*st.y+t*4.)*.81+t*2.))*.012;
 vec3 rip=texture2D(wall,st*vec2(1.2,2.2)+w+t*.019).rgb;
 vec3 V=normalize(cameraPosition-wp);
 vec3 N=normalize(vec3(w.x*4.+rip.r*.34-.23,1.,w.y*4.+rip.b*.34-.23));
 vec3 R=reflect(-V,N);
 vec2 coord=(wp.xy+R.xy*max(.2,(wp.z+5.25)/max(.26,-R.z))-vec2(-.315,2.109))/vec2(4.17,1.74)+.5;
 vec3 reflection=texture2D(board,coord).rgb;
 float foam=smoothstep(.02,.17,max(0.,.135-rim)+(.36-.41*radius)*.34+.34*(rip.r-.77)-.02*ring);
 vec3 bright=vec3(.42,.87,.75);
 vec3 col=mix(vec3(.004,.032,.036),vec3(.017,.21,.16),clamp(.5+.12*ring+(.76-radius)*.32,0.,1.));
 col+=pow(reflection,vec3(2.3))*.32;
 col+=vec3(.3,.53,.5)*pow(max(dot(R,normalize(vec3(-.28,.92,-.3))),0.),14.);
 col=mix(col,bright,.87*foam);col*=1.-cut*.33;
 col+=vec3(.14,.66,.53)*.23*smoothstep(.89,.995,ring)*(1.-smoothstep(.21,.74,radius));
 col+=strength*vec3(.5,.15,.025)*max(dot(N,normalize(lamp-wp)),0.)/(1.+dot(wp-lamp,wp-lamp));
 gl_FragColor=vec4(grade(col,length(cameraPosition-wp)),1.);
 #include <colorspace_fragment>
 }`,side:T.DoubleSide});
 this.pool=new T.Mesh(new T.PlaneGeometry(3.19,1.061,96,32),mat);this.pool.position.set(.234,.94,-4.376);this.pool.rotation.x=-Math.PI/2;this.scene.add(this.pool);
 }
 addAtmosphere(){
 const scene=this.scene;
 this.halos=[];
 const glow=paper(128,128,(c)=>{let g=c.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(.18,"rgba(255,255,255,.57)");g.addColorStop(.42,"rgba(255,255,255,.22)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,128,128)});
 const halo=(x,y,z,w,h,col,opacity,sw=false)=>{
 const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:col,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
 s.position.set(x,y,z);s.scale.set(w,h,1);scene.add(s);this.halos.push({s,opacity,sw});return s;};
 for(let [x,z]of [[-1.825,3.35],[1.825,3.35],[1.825,.62],[-1.825,-2.79],[-.16,-4.39]]){halo(x,3.062,z,2.8,1.07,0x9cf4e0,.26,true);halo(x,3.087,z,2.24,.26,0xcdffef,.41,true)}
 halo(3.075,2.58,-5.142,1.87,1.79,0xff4c2a,.64);
 halo(3.74,2.99,-1.29,1.47,1.55,0xff4c2a,.65);
 halo(.29,1.13,-4.136,3.55,1.15,0x53f3c2,.26);
 this.fxlight=halo(-.3,1.,-1.,1.7,1.7,0xff9b39,0);
 // Dust and faint shafts under the actual fixtures.
 const pos=new Float32Array(220*3);
 for(let i=0;i<pos.length;i+=3){pos[i]=(Math.random()-.5)*7.98;pos[i+1]=.2+Math.random()*3;pos[i+2]=(Math.random()-.5)*9.86;}
 const buf=new T.BufferGeometry();buf.setAttribute('position',new T.BufferAttribute(pos,3));this.dust=new T.Points(buf,new T.PointsMaterial({size:.019,color:0xe3dbb1,map:glow,blending:T.AdditiveBlending,opacity:.47,transparent:true,depthWrite:false}));scene.add(this.dust);
 for(let z of [-3.3,.25,3.65]){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:actorVert,fragmentShader:`
 varying vec2 texcoord;
 void main(){
 float f=texcoord.y;float s=sin(texcoord.x*3.14159);float beams=pow(abs(s),2.)*(.82+.14*sin(texcoord.x*28.)+.064*sin(texcoord.x*83.));
 gl_FragColor=vec4(.235,.455,.63,beams*pow(1.-f,1.82)*.175);
 }
 `});
 const geom=new T.PlaneGeometry(1,1);let v=geom.attributes.position;
 for(let i=0;i<v.count;i++){let a=geom.attributes.uv.getX(i);let b=geom.attributes.uv.getY(i);v.setXYZ(i,-4.33+b*5.5,3.03-b*2.87,z+(a-.5)*3.-b*2.6);}
 geom.computeBoundingSphere();let mesh=new T.Mesh(geom,mat);scene.add(mesh);
 }
 }
 addShadows(){
 const tex=paper(196,128,(c)=>{
 c.save();c.translate(98,64);c.scale(1.53,1);
 let s=c.createRadialGradient(0,0,4,0,0,64);s.addColorStop(0,'rgba(0,0,0,.91)');s.addColorStop(.44,'rgba(0,0,0,.5)');s.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=s;c.fillRect(-64,-64,128,128);c.restore()});
 this.contact=plane(this.scene,new T.MeshBasicMaterial({map:tex,depthWrite:false,transparent:true,opacity:.91}),0,.004,0,.84,.57);this.contact.rotation.x=-Math.PI/2;
 const ug={...this.actorU,projector:v(V(-3.84,3.79,0))};
 this.cast=plane(this.scene,new T.ShaderMaterial({uniforms:ug,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`
 uniform vec3 projector;varying vec2 st;void main(){st=uv;vec3 world=(modelMatrix*vec4(position,1.)).xyz;float t=(.005-projector.y)/(world.y-projector.y);world=projector+t*(world-projector);gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
 `,fragmentShader:`
 varying vec2 st;uniform sampler2D actorMap;uniform vec4 crop;
 void main(){float a=texture2D(actorMap,crop.xy+crop.zw*st).a;gl_FragColor=vec4(.005,.015,.021,.45*a*(1.-st.y*.7));}
 `}),0,0,0,1,AHEIGHT);
 this.cast.frustumCulled=false;
 }

 change(s){
 this.size(s.detail);
 const old=this.s;this.prev=s.looped?null:['enter','retry','resume'].includes(s.cmd)?null:(old?.g||null);this.s=s;this.g=s.g;
 this.event=NOW();
 const g=s.g;
 if(!g)return;
 const action=obj(s.act);
 this.current=action;
 this.lookBehind=false;this.examine='';
 if(['enter','retry','resume'].includes(s.cmd)||s.looped){this.arrived=NOW();this.sight=0}
 this.fired=s.fx==='Flame';
 this.confiscated=action==='Bait'||action==='Submit'||action==='Provoke'||(action==='Spare'&&g.rule===1&&this.prev?.hand&&!g.hand)||(action==='Light'&&s.fx==='Clang')||action==='Hook'&&this.prev?.hand&&!g.hand;
 this.impulse=action==='Go'||action==='Follow'||action==='Duck';
 if(this.loaded)this.activeState();
 }
 activeState(){
 if(!this.g)return;
 const g=this.g;
 this.goods.room(g,this.prev,!this.prev||this.s.looped)
 if((g.watch?.echo||0)!==this.lastEcho){
  this.lastEcho=g.watch?.echo||0;this.notice.material.map.dispose()
  this.notice.material.map=signTexture(this.lastEcho);this.notice.material.needsUpdate=true
 }
 }
 look(x,y){this.aim.set(clamp(x,-1,1),clamp(y,-1,1))}
 turn(){this.lookBehind=!this.lookBehind;this.examine=''}
 examineAt(k){this.examine=k;this.lookBehind=false;if(k)this.viewTarget=k}
 mapChange(s){this.goods?.mapChange(s)}
 drawMap(s){if(this.loaded)this.goods.drawMap(this.renderer,NOW(),s.reduce)}
 project(x,y,z){
 const q=V(x,y,z).project(this.camera);return [800+q.x*800,450-q.y*450,q.z];
 }
 draw(now=NOW()){
 if(!this.loaded||!this.g)return;
 this.renderer.setClearColor(0x294052,1)
 const reduced=this.s.reduce;const dt=clamp(now-this.last,.001,.062);this.last=now;
 const t=this.time+=reduced?0:dt;const g=this.g;const st=this.s;const a=this.current;
 const event=now-this.event;
 const prev=this.prev||g;const lerp=ease(reduced?1:event/.83);const motion=prev.wxh!==g.wxh;
 this.pointer.lerp(this.aim,reduced?1:1.-Math.exp(-5.4*dt));const centerGaze=prev.pos===prev.wxh||g.pos===g.wxh
 const dx=reduced?0:this.pointer.x*(centerGaze?.48:1),dy=reduced?0:this.pointer.y*(centerGaze?.62:1);
 const caught=g.phase==='Catch';const aimed=caught||this.confiscated&&event<.9||this.fired&&event<.5;
 const behind=(this.lookBehind&&!aimed)||(caught&&g.pos>g.wxh);
 const past=BASE[Math.min(2,prev.pos)],dest=BASE[Math.min(2,g.pos)];
 const step=(this.impulse&&!reduced)?Math.sin(lerp*Math.PI):0;
 const pos=new T.Vector3(...past).lerp(new T.Vector3(...dest),lerp);
 pos.x+=dx*.105+.022*Math.sin(3.*t)*step;
 pos.y+=(reduced?0:Math.sin(1.5*t)*.004)+.026*Math.sin(lerp*14.)*step-.047*dy;
 let tilt=mix([-.052,-.057,-.086][Math.min(prev.pos,2)],[ -.052,-.057,-.086][Math.min(g.pos,2)],lerp);
 const reaction=caught?ease(event/.19):(prev.phase==='Catch'?1.-ease(event/.45):0.);
 tilt=mix(tilt,-.033,reaction);
 pos.y=mix(pos.y,1.739,reaction);
 const pressure=g.watch?.stress||0;
 this.crouch=mix(this.crouch||0,g.watch?.hidden&&g.phase==='Play'?1:0,reduced?1:1-Math.exp(-dt*7))
 pos.y-=.118*this.crouch;
 if(!reduced&&pressure>=4)pos.x+=.003*Math.sin(t*17)

 const jolt=(!reduced&&(st.fx==='Hit'||st.fx==='Clang'||a==='Tick'&&caught))?Math.max(0,1-event*3.):0;
 const cam=this.camera;cam.position.copy(pos);
 let yaw=behind?Math.PI:0;
 if(this.yaw===undefined||reduced)this.yaw=yaw;this.yaw=mix(this.yaw,yaw,1.-Math.exp(-dt*8.1));
 cam.rotation.set(tilt-dy*.052+(jolt*.031)*Math.sin(event*48.),this.yaw-dx*.108+(reduced?0:.0025*Math.sin(t*.66)),.004*step+.006*jolt*Math.sin(event*38.));
 this.sight=mix(this.sight,this.examine?1:0,reduced?1:1.-Math.exp(-dt*7.8))
 const look=ease(this.sight)
 if(look>.001){
  const shelf=this.viewTarget==='clip'?-1:1
  const reading=this.viewTarget==='rules'
  const goal=reading?V(-3.2,1.81,-4.095):V(1.068*shelf,1.379,-1.026)
  const view=reading?V(-3.2,1.81,-5.326):V(1.342*shelf,1.008,-1.605)
  if(!reading){goal.x+=dx*.089;goal.y+=dy*.036;view.x+=dx*.145;view.y-=dy*.079}
  else {goal.x+=dx*.025;goal.y+=dy*.013}
  const target=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(goal,view,cam.up))
  cam.position.lerp(goal,look);cam.position.y+=Math.sin(look*Math.PI)*.58
  cam.quaternion.slerp(target,look)
 }
 const ox=140*(1.-look),oy=90*(1.-look)
 if(Math.abs(ox-this.screenX)>.025||Math.abs(oy-this.screenY)>.025){cam.setViewOffset(1600,900,ox,oy,1600,900);this.screenX=ox;this.screenY=oy;}
 cam.updateMatrixWorld(true);
 const u=this.u;
 let cut=st.lightsOut||st.lightsOut===undefined&&g.blackout&&this.offTurn===g.turn?1:0;
 if(a==='Blackout'){this.offTurn=g.turn;cut=1;}
 this.dim=mix(this.dim||0,cut,1.-Math.exp(-dt*17.));
 u.cut.value=this.dim;u.time.value=t;
 u.glint.value=Math.sin(t*2.1)*.22+Math.sin(t*27.)*.062;
 u.storm.value=reduced?0:Math.pow(Math.max(0,Math.cos(t*.559+2.2)),220)*.42;
 let fire=0;
 if(this.fired)fire=ease(event/.24)*(1.-ease((event-1.12)/.59));
 if(this.confiscated&&a==='Light')fire=ease(event/.14)*(1.-ease((event-.34)/.25))*.6;
 u.strength.value=fire*(4.1+Math.sin(t*26.)*.15+Math.sin(t*11.)*.3);
 this.dust.position.y=Math.sin(t*.31)*.15;this.dust.position.x=Math.sin(t*.07)*.5;
 for(let {s,opacity,sw}of this.halos)s.material.opacity=opacity*(sw?1.-this.dim:1.)*(1.+u.glint.value*.12);
 this.fxlight.material.opacity=fire*.35;
 let index=0,front=false;
 if(!g.seen&&!g.daze&&g.pos!==g.wxh&&!this.confiscated){index=-1;}
 if(motion&&!g.daze&&lerp<.68)index=-1;
 if(this.confiscated&&event<1.02||g.phase==='Shout')index=1;
 if(caught)index=event<.147?1:2;
 if(g.daze>0)index=0;
 const actor=this.actor,U=this.actorU;
 const xmid=index<0?283:[302,765,1234][index],width=index===2?511:394;
 const bias=index===2?21:0;
 U.actorMap.value=index<0?this.tex.teacher:this.tex.still;
 U.crop.value.set((xmid-width/2+bias)/1536,3/1024,width/1536,1019/1024);
 U.ghost.value=index>0?1:0;
 const zstart=SPOTS[prev.wxh],zend=SPOTS[g.wxh];
 const distance=motion?lerp:1;
 const side=zone=>zone.pos===zone.wxh?-.205:-.486;
 let x=mix(side(prev),side(g),lerp)+Math.sin(distance*Math.PI)*.055,z=mix(zstart,zend,distance);
 if((this.impulse||motion)&&Math.abs(pos.z-z)<1.25){x-=.53*(1.-ease(Math.abs(pos.z-z)/1.25))}
 let reach=caught?(reduced?1:ease(event/.32)):(this.confiscated?Math.sin(Math.PI*clamp(event/.94))*.31:0);
 if(prev.phase==='Catch'&&!caught)reach=1.-ease(event/.42);
 z=mix(z,pos.z-.989,reach);x=mix(x,pos.x-.124,reach);
 if(g.daze>0){x-=(g.wxh===g.pos?.025:.24)*lerp;z-=.1*lerp;}
 const H=AHEIGHT+(motion&&!reduced?.025*Math.sin(lerp*Math.PI*4)*Math.sin(lerp*Math.PI):0);
 const w=H*width/1019;
 actor.scale.set(w,H/AHEIGHT,1);
 const angle=Math.atan2(cam.position.x-x,cam.position.z-z);
 actor.rotation.y=angle;
 actor.position.set(x+bias*.00186*Math.cos(angle),H*.5,z-bias*.00186*Math.sin(angle));
 for(let ob of [this.occluder,this.cast]){ob.position.copy(actor.position);ob.rotation.copy(actor.rotation);ob.scale.copy(actor.scale);}
 this.cast.material.uniforms.projector.value.set(-3.4,3.53,z+1.64);
 this.contact.position.set(x,.004,z);
 this.arm.visible=g.pool===0||(prev.pool===0&&g.pool===1&&event<.9);
 let rescued=g.pool===1?ease(event/.85):0;
 this.arm.position.y=1.068+Math.cos(t*2.5)*.029+.17*Math.sin(rescued*Math.PI)-.75*ease((rescued-.61)/.39);
 this.arm.rotation.z=-.24+Math.sin(t*1.7)*.058;
 this.arm.rotation.y=Math.atan2(cam.position.x-.69,cam.position.z+4.123);
 for(const v of this.decals)v.material.opacity=1.-this.dim*.41
 const hint=!reduced?.5+.5*Math.sin(t*2.33):.55
 const blink=Math.max(0,1.-(now-(this.arrived??-6))/6.)
 this.signGlow.material.opacity=(1.-look)*(.035+hint*(.08+blink*.32+(this.lastEcho?.2:0)))
 this.notice.material.color.setScalar(.78+.21*look-(.24-.15*look)*this.dim+.15*hint*(1-look))
 this.signGlow.position.y=1.80+.17*Math.sin(t*2.33)*(1.-look)
 
 if(fire>.001){
 const lp=V(.23,-.16,-.53).applyQuaternion(cam.quaternion).add(pos);
 u.lamp.value.copy(lp);this.fxlight.position.copy(lp);
 const d=this.depthCam;d.position.copy(lp);d.quaternion.copy(cam.quaternion);d.updateMatrixWorld();
 u.lampPV.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);
 this.renderer.setRenderTarget(this.depth);this.renderer.render(this.dScene,d);this.renderer.setRenderTarget(null);
 u.shadowBuff.value=this.depth.depthTexture;
 }
 this.taking=this.goods.draw(now,cam,this.dim,fire,u.lamp.value,reduced)
 if(this.quality&&((this.count%3)===0||lerp<1||fire>.001||caught&&event<.53)){
 const m=this.flipcam;m.position.copy(pos);m.position.y*=-1;
 const target=cam.getWorldDirection(V(0,0,0));target.y*=-1;
 m.up.set(0,-1,0);m.lookAt(target.add(m.position));m.updateMatrixWorld();
 u.reflPV.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);
 u.reflection.value=null;u.reflecting.value=true;
 this.contact.visible=false;this.cast.visible=false;
 this.renderer.setRenderTarget(this.M);this.renderer.render(this.scene,m);this.renderer.setRenderTarget(null);
 this.contact.visible=true;this.cast.visible=true;u.reflecting.value=false;u.reflection.value=this.M.texture;
 }
 this.renderer.render(this.scene,cam);this.count++;
 }
}

function labelSheet(){
 const labels=['雨 水','指示液','石 蕊','水 样','乙 醇','蒸馏水','对照组','甲 组','琥 珀','皂 液','墨 汁','铝 片','石 蜡','蓝 液','封 存','贰 号']
 const plate=paper(1536,1536,(c,w,h)=>{
  for(let i=0;i<16;i++){
   c.save();c.translate(i%4*384,Math.floor(i/4)*384)
   const ink=['#77362b','#233d40','#934022','#25575c'][i%4]
   c.fillStyle=i%2?'#dbcfaa':'#eee0bf';c.fillRect(0,0,384,384)
   c.fillStyle=ink;c.fillRect(12,14,360,58);c.fillRect(12,334,360,29)
   c.strokeStyle=ink;c.lineWidth=8;c.strokeRect(14,16,356,348);c.lineWidth=2;c.strokeRect(28,28,328,324)
   c.textAlign='center';c.font='bold 29px SimSun';c.fillStyle='#efe1b4';c.fillText('理 工 附 中　·　化 学',192,54)
   c.font='900 82px "Microsoft YaHei"';c.fillStyle='#27231e';c.fillText(labels[i],192,179,324)
   c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.moveTo(38,205);c.lineTo(346,205);c.stroke()
   c.font='bold 35px Consolas';c.fillText('LAB  /  '+(17+i).toString().padStart(3,'0'),188,248)
   c.fillStyle=ink;c.font='bold 33px SimSun';c.fillText(i%3===0?'存  档  样  本':'仅  供  教  学',188,307)
   c.restore()
  }
 })
 return plate
}

