(()=>{var qu=0,Qc=1,Yu=2;var eh=1,Zu=2,Kn=3,di=0,sn=1,Ct=2,gi=0,os=1,ki=2,th=3,nh=4,Ju=5,Di=100,Ku=101,ju=102,Qu=103,ed=104,td=200,nd=201,id=202,sd=203,xo=204,_o=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,$o=0,Xo=1,qo=2,ls=3,Yo=4,Zo=5,Jo=6,Ko=7,ih=0,pd=1,md=2,vi=0,gd=1,vd=2,xd=3,_d=4,yd=5,bd=6,Md=7;var sh=300,bs=301,Ms=302,pr=303,jo=304,_a=306,tr=1e3,Wn=1001,qn=1002,Tn=1003,Sd=1004;var ya=1005;var en=1006,Qo=1007;var zi=1008;var jn=1009,rh=1010,ah=1011,mr=1012,el=1013,Vi=1014,Qn=1015,gr=1016,tl=1017,nl=1018,Ss=1020,oh=35902,lh=1021,ch=1022,Cn=1023,hh=1024,uh=1025,as=1026,cs=1027,dh=1028,il=1029,fh=1030,sl=1031;var rl=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37808,pl=37809,ml=37810,gl=37811,vl=37812,xl=37813,_l=37814,yl=37815,bl=37816,Ml=37817,Sl=37818,wl=37819,Tl=37820,El=37821,Ta=36492,Al=36494,Cl=36495,ph=36283,Rl=36284,Pl=36285,Il=36286;var qr=2300,yo=2301,vo=2302,Vc=2400,Hc=2401,Gc=2402;var wd=3200,Td=3201;var mh=0,Ed=1,xi="",Mt="srgb",hs="srgb-linear",Yr="linear",gt="srgb";var rs=7680;var Wc=519,Ad=512,Cd=513,Rd=514,gh=515,Pd=516,Id=517,Ld=518,Dd=519,bo=35044;var vh="300 es",$n=2e3,Zr=2001;var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,Gr=Math.PI/180,nr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function xh(n,e){return(n%e+e)%e}function up(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dp(n,e,t){return n!==e?(t-n)/(e-n):0}function Wr(n,e,t){return(1-t)*n+t*e}function fp(n,e,t,i){return Wr(n,e,1-Math.exp(-t*i))}function pp(n,e=1){return e-Math.abs(xh(n,e*2)-e)}function mp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xp(n,e){return n+Math.random()*(e-n)}function _p(n){return n*(.5-Math.random())}function yp(n){n!==void 0&&(xu=n);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(n){return n*Gr}function Mp(n){return n*nr}function Sp(n){return(n&n-1)===0&&n!==0}function wp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ep(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _h={DEG2RAD:Gr,RAD2DEG:nr,generateUUID:Xn,clamp:Ze,euclideanModulo:xh,mapLinear:up,inverseLerp:dp,lerp:Wr,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:vp,randFloat:xp,randFloatSpread:_p,seededRandom:yp,degToRad:bp,radToDeg:Mp,isPowerOfTwo:Sp,ceilPowerOfTwo:wp,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ep,normalize:mt,denormalize:Un},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],y=s[1],_=s[4],x=s[7],E=s[2],S=s[5],R=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*m+o*_+l*S,r[6]=a*f+o*x+l*R,r[1]=c*v+u*y+h*E,r[4]=c*m+u*_+h*S,r[7]=c*f+u*x+h*R,r[2]=d*v+p*y+g*E,r[5]=d*m+p*_+g*S,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new We;function yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ud(){let n=ir("canvas");return n.style.display="block",n}var _u={};function Hi(n){n in _u||(_u[n]=!0,console.warn(n))}function Nd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Fd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Od(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var yu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){let n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:e,whitePoint:i,transfer:Yr,toXYZ:yu,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:yu,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var nt=Ap();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,Mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ir("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,tn=class n extends fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=en,a=zi,o=Cn,l=jn,c=n.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Xn(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case qn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case qn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=sh;tn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,E=(f+1)/2,S=(u+d)/4,R=(h+v)/4,I=(g+m)/4;return _>x&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=R/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=I/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends So{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jr=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==p||u!==g){let m=1-o,f=l*d+c*p+u*g+h*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,f*y);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E}let x=o*y;if(l=l*m+d*x,c=c*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new D,Mu=new nn,En=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),$a.subVectors(this.max,Nr),Os.subVectors(e.a,Nr),Bs.subVectors(e.b,Nr),ks.subVectors(e.c,Nr),Ai.subVectors(Bs,Os),Ci.subVectors(ks,Bs),ts.subVectors(Os,ks);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-ts.z,ts.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,ts.z,0,-ts.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-ts.y,ts.x,0];return!xc(t,Os,Bs,ks,$a)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Os,Bs,ks,$a))?!1:(Xa.crossVectors(Ai,Ci),t=[Xa.x,Xa.y,Xa.z],xc(t,Os,Bs,ks,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],In=new D,Wa=new En,Os=new D,Bs=new D,ks=new D,Ai=new D,Ci=new D,ts=new D,Nr=new D,$a=new D,Xa=new D,ns=new D;function xc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Pp=new En,Fr=new D,_c=new D,us=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(_c)),this.expandByPoint(Fr.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new D,yc=new D,qa=new D,Ri=new D,bc=new D,Ya=new D,Mc=new D,Kr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Ri.dot(this.direction),l=-Ri.dot(qa),c=Ri.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yc).addScaledVector(qa,d),p}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,s,r){bc.subVectors(t,e),Ya.subVectors(i,e),Mc.crossVectors(bc,Ya);let a=this.direction.dot(Mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(Ya.crossVectors(Ri,Ya));if(l<0)return null;let c=o*this.direction.dot(bc.cross(Ri));if(c<0||l+c>a)return null;let u=-o*Ri.dot(Mc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Lp)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Pi.crossVectors(i,hn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Pi.crossVectors(i,hn)),Pi.normalize(),Za.crossVectors(hn,Pi),s[0]=Pi.x,s[4]=Za.x,s[8]=hn.x,s[1]=Pi.y,s[5]=Za.y,s[9]=hn.y,s[2]=Pi.z,s[6]=Za.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],y=i[3],_=i[7],x=i[11],E=i[15],S=s[0],R=s[4],I=s[8],T=s[12],b=s[1],L=s[5],k=s[9],O=s[13],V=s[2],X=s[6],$=s[10],ie=s[14],G=s[3],ue=s[7],de=s[11],_e=s[15];return r[0]=a*S+o*b+l*V+c*G,r[4]=a*R+o*L+l*X+c*ue,r[8]=a*I+o*k+l*$+c*de,r[12]=a*T+o*O+l*ie+c*_e,r[1]=u*S+h*b+d*V+p*G,r[5]=u*R+h*L+d*X+p*ue,r[9]=u*I+h*k+d*$+p*de,r[13]=u*T+h*O+d*ie+p*_e,r[2]=g*S+v*b+m*V+f*G,r[6]=g*R+v*L+m*X+f*ue,r[10]=g*I+v*k+m*$+f*de,r[14]=g*T+v*O+m*ie+f*_e,r[3]=y*S+_*b+x*V+E*G,r[7]=y*R+_*L+x*X+E*ue,r[11]=y*I+_*k+x*$+E*de,r[15]=y*T+_*O+x*ie+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*p-i*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=h*m*c-v*d*c+v*l*p-o*m*p-h*l*f+o*d*f,_=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,x=u*v*c-g*h*c+g*o*p-a*v*p-u*o*f+a*h*f,E=g*h*l-u*v*l-g*o*d+a*v*d+u*o*m-a*h*m,S=t*y+i*_+s*x+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=y*R,e[1]=(v*d*r-h*m*r-v*s*p+i*m*p+h*s*f-i*d*f)*R,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*f+i*l*f)*R,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*p-i*l*p)*R,e[4]=_*R,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=x*R,e[9]=(g*h*r-u*v*r-g*i*p+t*v*p+u*i*f-t*h*f)*R,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*f+t*o*f)*R,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*R,e[12]=E*R,e[13]=(u*v*s-g*h*s+g*i*d-t*v*d-u*i*m+t*h*m)*R,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,v=a*u,m=a*h,f=o*h,y=l*c,_=l*u,x=l*h,E=i.x,S=i.y,R=i.z;return s[0]=(1-(v+f))*E,s[1]=(p+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(d+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*R,s[9]=(m-y)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),o=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let c=1/r,u=1/a,h=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=$n){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===$n)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=$n){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,p=(i+s)*u,g,v;if(o===$n)g=(a+r)*h,v=-2*h;else if(o===Zr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new D,Ln=new at,Ip=new D(0,0,0),Lp=new D(1,1,1),Pi=new D,Za=new D,hn=new D,Su=new at,wu=new nn,Wt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,Tu=new D,Vs=new nn,oi=new at,Ja=new D,Or=new D,Up=new D,Np=new nn,Eu=new D(1,0,0),Au=new D(0,1,0),Cu=new D(0,0,1),Ru={type:"added"},Fp={type:"removed"},Hs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Vt=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Wt,i=new nn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new We}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ja.copy(e):Ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Or,Ja,this.up):oi.lookAt(Ja,Or,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(oi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new D(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new D,li=new D,wc=new D,ci=new D,Gs=new D,Ws=new D,Pu=new D,Tc=new D,Ec=new D,Ac=new D,Cc=new rt,Rc=new rt,Pc=new rt,hi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),li.subVectors(i,t),wc.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(li),l=Dn.dot(wc),c=li.dot(li),u=li.dot(wc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Cc.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),li.subVectors(e,t),Dn.cross(li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Dn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Ws.subVectors(r,i),Tc.subVectors(e,i);let l=Gs.dot(Tc),c=Ws.dot(Tc);if(l<=0&&c<=0)return t.copy(i);Ec.subVectors(e,s);let u=Gs.dot(Ec),h=Ws.dot(Ec);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Gs,a);Ac.subVectors(e,r);let p=Gs.dot(Ac),g=Ws.dot(Ac);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ws,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Pu.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Pu,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=xh(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ic(a,r,e+1/3),this.g=Ic(a,r,e),this.b=Ic(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=Bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return nt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Ze(Yt.r*255,0,255))*65536+Math.round(Ze(Yt.g*255,0,255))*256+Math.round(Ze(Yt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Mt){nt.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ka);let i=Wr(Ii.h,Ka.h,t),s=Wr(Ii.s,Ka.s,t),r=Wr(Ii.l,Ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Je;Je.NAMES=Bd;var Op=0,Yn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=os,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=_o,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xo&&(i.blendSrc=this.blendSrc),this.blendDst!==_o&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new D,ja=new re,Bp=0,Rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bo,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}};var Qr=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},kp=0,wn=new at,Lc=new Vt,$s=new D,un=new En,Br=new En,zt=new D,wt=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?ea:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(un.min,Br.min),un.expandByPoint(zt),zt.addVectors(un.max,Br.max),un.expandByPoint(zt)):(un.expandByPoint(Br.min),un.expandByPoint(Br.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)zt.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(e,c),zt.add($s)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new D,l[I]=new D;let c=new D,u=new D,h=new D,d=new re,p=new re,g=new re,v=new D,m=new D;function f(I,T,b){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),o[I].add(v),o[T].add(v),o[b].add(v),l[I].add(m),l[T].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,T=y.length;I<T;++I){let b=y[I],L=b.start,k=b.count;for(let O=L,V=L+k;O<V;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new D,x=new D,E=new D,S=new D;function R(I){E.fromBufferAttribute(s,I),S.copy(E);let T=o[I];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),x.crossVectors(S,T);let L=x.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,T=y.length;I<T;++I){let b=y[I],L=b.start,k=b.count;for(let O=L,V=L+k;O<V;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Rt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Iu=new at,is=new Kr,Qa=new us,Lu=new D,eo=new D,to=new D,no=new D,Dc=new D,io=new D,Du=new D,so=new D,Tt=class extends Vt{constructor(e=new wt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Dc.fromBufferAttribute(h,e),a?io.addScaledVector(Dc,u):io.addScaledVector(Dc.sub(t),u))}t.add(io)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Qa.containsPoint(is.origin)===!1&&(is.intersectSphere(Qa,Lu)===null||is.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),is.copy(e.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,E=_;x<E;x+=3){let S=o.getX(x),R=o.getX(x+1),I=o.getX(x+2);s=ro(this,f,e,i,c,u,h,S,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=ro(this,a,e,i,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,E=_;x<E;x+=3){let S=x,R=x+1,I=x+2;s=ro(this,f,e,i,c,u,h,S,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let y=m,_=m+1,x=m+2;s=ro(this,a,e,i,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zp(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===di,o),l===null)return null;so.copy(o),so.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:n}}function ro(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,eo),n.getVertexPosition(l,to),n.getVertexPosition(c,no);let u=zp(n,e,t,i,eo,to,no,Du);if(u){let h=new D;hi.getBarycoord(Du,eo,to,no,h),s&&(u.uv=hi.getInterpolatedAttribute(s,o,l,c,h,new re)),r&&(u.uv1=hi.getInterpolatedAttribute(r,o,l,c,h,new re)),a&&(u.normal=hi.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};hi.getNormal(eo,to,no,d.normal),u.face=d,u.barycoord=h}return u}var pi=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(v,m,f,y,_,x,E,S,R,I,T){let b=x/R,L=E/I,k=x/2,O=E/2,V=S/2,X=R+1,$=I+1,ie=0,G=0,ue=new D;for(let de=0;de<$;de++){let _e=de*L-O;for(let Ue=0;Ue<X;Ue++){let Ge=Ue*b-k;ue[v]=Ge*y,ue[m]=_e*_,ue[f]=V,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[m]=0,ue[f]=S>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Ue/R),h.push(1-de/I),ie+=1}}for(let de=0;de<I;de++)for(let _e=0;_e<R;_e++){let Ue=d+_e+X*de,Ge=d+_e+X*(de+1),J=d+(_e+1)+X*(de+1),le=d+(_e+1)+X*de;l.push(Ue,Ge,le),l.push(Ge,J,le),G+=6}o.addGroup(p,G,T),p+=G,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Vp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var kd={clone:ws,merge:Jt},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ta=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new D,Uu=new re,Nu=new re,Dt=class extends ta{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Nu),t.subVectors(Nu,Uu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,qs=1,To=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Xs,qs,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Xs,qs,e,t);r.layers=this.layers,this.add(r);let a=new Dt(Xs,qs,e,t);a.layers=this.layers,this.add(a);let o=new Dt(Xs,qs,e,t);o.layers=this.layers,this.add(o);let l=new Dt(Xs,qs,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Xs,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},na=class extends tn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:bs,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pi(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:gi});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=en),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},dn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Zn=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bo,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new D,ia=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ys,kr=new D,Zs=new D,Js=new D,Ks=new re,zr=new re,zd=new at,ao=new D,Vr=new D,oo=new D,Fu=new re,Uc=new re,Ou=new re,sa=class extends Vt{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ao(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ia(i,3,0,!1)),Ys.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;lo(ao.set(-.5,-.5,0),Js,a,Zs,s,r),lo(Vr.set(.5,-.5,0),Js,a,Zs,s,r),lo(oo.set(.5,.5,0),Js,a,Zs,s,r),Fu.set(0,0),Uc.set(1,0),Ou.set(1,1);let o=e.ray.intersectTriangle(ao,Vr,oo,!1,kr);if(o===null&&(lo(Vr.set(-.5,.5,0),Js,a,Zs,s,r),Uc.set(0,1),o=e.ray.intersectTriangle(ao,oo,Vr,!1,kr),o===null))return;let l=e.ray.origin.distanceTo(kr);l<e.near||l>e.far||t.push({distance:l,point:kr.clone(),uv:hi.getInterpolation(kr,ao,Vr,oo,Fu,Uc,Ou,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lo(n,e,t,i,s,r){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(zr.x=r*Ks.x-s*Ks.y,zr.y=s*Ks.x+r*Ks.y):zr.copy(Ks),n.copy(e),n.x+=zr.x,n.y+=zr.y,n.applyMatrix4(zd)}var Nc=new D,$p=new D,Xp=new We,Gn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nc.subVectors(i,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xp.getNormalMatrix(e),s=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new us,co=new D,or=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],y=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,m-p,x-f).normalize(),i[1].setComponents(l+r,d+c,m+p,x+f).normalize(),i[2].setComponents(l+a,d+u,m+g,x+y).normalize(),i[3].setComponents(l-a,d-u,m-g,x-y).normalize(),i[4].setComponents(l-o,d-h,m-v,x-_).normalize(),t===$n)i[5].setComponents(l+o,d+h,m+v,x+_).normalize();else if(t===Zr)i[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bu=new at,$c=new Kr,ho=new us,uo=new D,ra=class extends Vt{constructor(e=new wt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;Bu.copy(s).invert(),$c.copy(e.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let m=c.getX(g);uo.fromBufferAttribute(h,m),ku(uo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,v=p;g<v;g++)uo.fromBufferAttribute(h,g),ku(uo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ku(n,e,t,i,s,r,a){let o=$c.distanceSqToPoint(n);if(o<t){let l=new D;$c.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mi=class extends tn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends tn{constructor(e,t,i,s,r,a,o,l,c,u=as){if(u!==as&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===as&&(i=Vi),i===void 0&&u===cs&&(i=Ss),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new at;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ze(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends pn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends cr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var fo=new D,Fc=new Mh,Oc=new Mh,Bc=new Mh,Jn=class extends pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),c=fo);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Fc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),Oc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),Bc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Oc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function qp(n,e){let t=1-n;return t*t*e}function Yp(n,e){return 2*(1-n)*n*e}function Zp(n,e){return n*n*e}function $r(n,e,t,i){return qp(n,e)+Yp(n,t)+Zp(n,i)}function Jp(n,e){let t=1-n;return t*t*t*e}function Kp(n,e){let t=1-n;return 3*t*t*n*e}function jp(n,e){return 3*(1-n)*n*n*e}function Qp(n,e){return n*n*n*e}function Xr(n,e,t,i,s){return Jp(n,e)+Kp(n,t)+jp(n,i)+Qp(n,s)}var aa=class extends pn{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends pn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends pn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends pn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends pn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends pn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(zu(o,l.x,c.x,u.x,h.x),zu(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Io=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Jn,CubicBezierCurve:aa,CubicBezierCurve3:Ro,EllipseCurve:cr,LineCurve:oa,LineCurve3:Po,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:Ui}),Lo=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Io[s.type]().fromJSON(s))}return this}},Ni=class extends Lo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new oa(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new la(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new aa(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ui(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new cr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class n extends wt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new D,d=new re,p=new D,g=new D,v=new D,m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=t;y++){let _=i+y*u*s,x=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);let R=l[3*S+0]*x,I=l[3*S+1],T=l[3*S+0]*E;c.push(R,I,T)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,E=x,S=x+e.length,R=x+e.length+1,I=x+1;r.push(E,S,I),r.push(R,I,S)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ps=class n extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ms=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,v=[],m=i/2,f=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(p,2));function y(){let x=new D,E=new D,S=0,R=(t-e)/i;for(let I=0;I<=r;I++){let T=[],b=I/r,L=b*(t-e)+e;for(let k=0;k<=s;k++){let O=k/s,V=O*l+o,X=Math.sin(V),$=Math.cos(V);E.x=L*X,E.y=-b*i+m,E.z=L*$,h.push(E.x,E.y,E.z),x.set(X,R,$).normalize(),d.push(x.x,x.y,x.z),p.push(O,1-b),T.push(g++)}v.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let b=v[T][I],L=v[T+1][I],k=v[T+1][I+1],O=v[T][I+1];(e>0||T!==0)&&(u.push(b,L,O),S+=3),(t>0||T!==r-1)&&(u.push(L,k,O),S+=3)}c.addGroup(f,S,0),f+=S}function _(x){let E=g,S=new re,R=new D,I=0,T=x===!0?e:t,b=x===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let V=k/s*l+o,X=Math.cos(V),$=Math.sin(V);R.x=T*$,R.y=m*b,R.z=T*X,h.push(R.x,R.y,R.z),d.push(0,b,0),S.x=X*.5+.5,S.y=$*.5*b+.5,p.push(S.x,S.y),g++}for(let k=0;k<s;k++){let O=E+k,V=L+k;x===!0?u.push(V,V+1,O):u.push(V+1,V,O),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gs=class extends Ni{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}},Xc=class{static triangulate(e,t,i=2){let s=t&&t.length,r=s?t[0]*i:e.length,a=Vd(e,0,r,i,!0),o=[];if(!a||a.next===a.prev)return o;let l,c,u,h,d,p,g;if(s&&(a=sm(e,t,a,i)),e.length>80*i){l=u=e[0],c=h=e[1];for(let v=i;v<r;v+=i)d=e[v],p=e[v+1],d<l&&(l=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return ha(a,o,i,l,c,g,0),o}};function Vd(n,e,t,i,s){let r,a;if(s===mm(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Vu(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Vu(r,n[r],n[r+1],a);return a&&Ll(a,a.next)&&(da(a),a=a.next),a}function vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ll(t,t.next)||St(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ha(n,e,t,i,s,r,a){if(!n)return;!a&&r&&cm(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?tm(n,i,s,r):em(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),da(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=nm(vs(n),e,t),ha(n,e,t,i,s,r,2)):a===2&&im(n,e,t,i,s,r):ha(vs(n),e,t,i,s,r,1);break}}}function em(n){let e=n.prev,t=n,i=n.next;if(St(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&js(s,o,r,l,a,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(St(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,f=qc(p,g,e,t,i),y=qc(v,m,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=f&&x&&x.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&js(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&js(o,u,l,h,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&js(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&js(o,u,l,h,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function nm(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ll(s,r)&&Hd(s,i,i.next,r)&&ua(s,r)&&ua(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),da(i),da(i.next),i=n=r),i=i.next}while(i!==n);return vs(i)}function im(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dm(a,o)){let l=Gd(a,o);a=vs(a,a.next),l=vs(l,l.next),ha(a,e,t,i,s,r,0),ha(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function sm(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Vd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(um(c));for(s.sort(rm),r=0;r<s.length;r++)t=am(s[r],t);return t}function rm(n,e){return n.x-e.x}function am(n,e){let t=om(n,e);if(!t)return e;let i=Gd(t,n);return vs(i,i.next),vs(t,t.next)}function om(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&js(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),ua(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&lm(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function lm(n,e){return St(n.prev,n,e.prev)<0&&St(e.next,n,n.next)<0}function cm(n,e,t,i){let s=n;do s.z===0&&(s.z=qc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function qc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function um(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function js(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function dm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fm(n,e)&&(ua(n,e)&&ua(e,n)&&pm(n,e)&&(St(n.prev,n,e.prev)||St(n,e.prev,e))||Ll(n,e)&&St(n.prev,n,n.next)>0&&St(e.prev,e,e.next)>0)}function St(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ll(n,e){return n.x===e.x&&n.y===e.y}function Hd(n,e,t,i){let s=mo(St(n,e,t)),r=mo(St(n,e,i)),a=mo(St(t,i,n)),o=mo(St(t,i,e));return!!(s!==r&&a!==o||s===0&&po(n,t,e)||r===0&&po(n,i,e)||a===0&&po(t,n,i)||o===0&&po(t,e,i))}function po(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function mo(n){return n>0?1:n<0?-1:0}function fm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ua(n,e){return St(n.prev,n,n.next)<0?St(n,e,n.next)>=0&&St(n,n.prev,e)>=0:St(n,e,n.prev)<0||St(n,n.next,e)<0}function pm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Gd(n,e){let t=new Yc(n.i,n.x,n.y),i=new Yc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vu(n,e,t,i){let s=new Yc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var er=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Hu(e),Gu(i,e);let a=e.length;t.forEach(Hu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gu(i,t[l]);let o=Xc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hr=class n extends wt{constructor(e=new gs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:gm,_,x=!1,E,S,R,I;f&&(_=f.getSpacedPoints(u),x=!0,d=!1,E=f.computeFrenetFrames(u,!1),S=new D,R=new D,I=new D),d||(m=0,p=0,g=0,v=0);let T=o.extractPoints(c),b=T.shape,L=T.holes;if(!er.isClockWise(b)){b=b.reverse();for(let q=0,Y=L.length;q<Y;q++){let A=L[q];er.isClockWise(A)&&(L[q]=A.reverse())}}let O=er.triangulateShape(b,L),V=b;for(let q=0,Y=L.length;q<Y;q++){let A=L[q];b=b.concat(A)}function X(q,Y,A){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Y,A)}let $=b.length,ie=O.length;function G(q,Y,A){let Re,ae,Me,ee=q.x-Y.x,Te=q.y-Y.y,fe=A.x-q.x,C=A.y-q.y,M=ee*ee+Te*Te,B=ee*C-Te*fe;if(Math.abs(B)>Number.EPSILON){let K=Math.sqrt(M),se=Math.sqrt(fe*fe+C*C),j=Y.x-Te/K,Pe=Y.y+ee/K,ge=A.x-C/se,Se=A.y+fe/se,Ke=((ge-j)*C-(Se-Pe)*fe)/(ee*C-Te*fe);Re=j+ee*Ke-q.x,ae=Pe+Te*Ke-q.y;let ce=Re*Re+ae*ae;if(ce<=2)return new re(Re,ae);Me=Math.sqrt(ce/2)}else{let K=!1;ee>Number.EPSILON?fe>Number.EPSILON&&(K=!0):ee<-Number.EPSILON?fe<-Number.EPSILON&&(K=!0):Math.sign(Te)===Math.sign(C)&&(K=!0),K?(Re=-Te,ae=ee,Me=Math.sqrt(M)):(Re=ee,ae=Te,Me=Math.sqrt(M/2))}return new re(Re/Me,ae/Me)}let ue=[];for(let q=0,Y=V.length,A=Y-1,Re=q+1;q<Y;q++,A++,Re++)A===Y&&(A=0),Re===Y&&(Re=0),ue[q]=G(V[q],V[A],V[Re]);let de=[],_e,Ue=ue.concat();for(let q=0,Y=L.length;q<Y;q++){let A=L[q];_e=[];for(let Re=0,ae=A.length,Me=ae-1,ee=Re+1;Re<ae;Re++,Me++,ee++)Me===ae&&(Me=0),ee===ae&&(ee=0),_e[Re]=G(A[Re],A[Me],A[ee]);de.push(_e),Ue=Ue.concat(_e)}for(let q=0;q<m;q++){let Y=q/m,A=p*Math.cos(Y*Math.PI/2),Re=g*Math.sin(Y*Math.PI/2)+v;for(let ae=0,Me=V.length;ae<Me;ae++){let ee=X(V[ae],ue[ae],Re);he(ee.x,ee.y,-A)}for(let ae=0,Me=L.length;ae<Me;ae++){let ee=L[ae];_e=de[ae];for(let Te=0,fe=ee.length;Te<fe;Te++){let C=X(ee[Te],_e[Te],Re);he(C.x,C.y,-A)}}}let Ge=g+v;for(let q=0;q<$;q++){let Y=d?X(b[q],Ue[q],Ge):b[q];x?(R.copy(E.normals[0]).multiplyScalar(Y.x),S.copy(E.binormals[0]).multiplyScalar(Y.y),I.copy(_[0]).add(R).add(S),he(I.x,I.y,I.z)):he(Y.x,Y.y,0)}for(let q=1;q<=u;q++)for(let Y=0;Y<$;Y++){let A=d?X(b[Y],Ue[Y],Ge):b[Y];x?(R.copy(E.normals[q]).multiplyScalar(A.x),S.copy(E.binormals[q]).multiplyScalar(A.y),I.copy(_[q]).add(R).add(S),he(I.x,I.y,I.z)):he(A.x,A.y,h/u*q)}for(let q=m-1;q>=0;q--){let Y=q/m,A=p*Math.cos(Y*Math.PI/2),Re=g*Math.sin(Y*Math.PI/2)+v;for(let ae=0,Me=V.length;ae<Me;ae++){let ee=X(V[ae],ue[ae],Re);he(ee.x,ee.y,h+A)}for(let ae=0,Me=L.length;ae<Me;ae++){let ee=L[ae];_e=de[ae];for(let Te=0,fe=ee.length;Te<fe;Te++){let C=X(ee[Te],_e[Te],Re);x?he(C.x,C.y+_[u-1].y,_[u-1].x+A):he(C.x,C.y,h+A)}}}J(),le();function J(){let q=s.length/3;if(d){let Y=0,A=$*Y;for(let Re=0;Re<ie;Re++){let ae=O[Re];Ie(ae[2]+A,ae[1]+A,ae[0]+A)}Y=u+m*2,A=$*Y;for(let Re=0;Re<ie;Re++){let ae=O[Re];Ie(ae[0]+A,ae[1]+A,ae[2]+A)}}else{for(let Y=0;Y<ie;Y++){let A=O[Y];Ie(A[2],A[1],A[0])}for(let Y=0;Y<ie;Y++){let A=O[Y];Ie(A[0]+$*u,A[1]+$*u,A[2]+$*u)}}i.addGroup(q,s.length/3-q,0)}function le(){let q=s.length/3,Y=0;me(V,Y),Y+=V.length;for(let A=0,Re=L.length;A<Re;A++){let ae=L[A];me(ae,Y),Y+=ae.length}i.addGroup(q,s.length/3-q,1)}function me(q,Y){let A=q.length;for(;--A>=0;){let Re=A,ae=A-1;ae<0&&(ae=q.length-1);for(let Me=0,ee=u+m*2;Me<ee;Me++){let Te=$*Me,fe=$*(Me+1),C=Y+Re+Te,M=Y+ae+Te,B=Y+ae+fe,K=Y+Re+fe;H(C,M,B,K)}}}function he(q,Y,A){l.push(q),l.push(Y),l.push(A)}function Ie(q,Y,A){te(q),te(Y),te(A);let Re=s.length/3,ae=y.generateTopUV(i,s,Re-3,Re-2,Re-1);Q(ae[0]),Q(ae[1]),Q(ae[2])}function H(q,Y,A,Re){te(q),te(Y),te(Re),te(Y),te(A),te(Re);let ae=s.length/3,Me=y.generateSideWallUV(i,s,ae-6,ae-3,ae-2,ae-1);Q(Me[0]),Q(Me[1]),Q(Me[3]),Q(Me[1]),Q(Me[2]),Q(Me[3])}function te(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function Q(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Io[s.type]().fromJSON(s)),new n(i,e.options)}},gm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-h),new re(d,1-g),new re(v,1-f)]:[new re(o,1-l),new re(u,1-h),new re(p,1-g),new re(m,1-f)]}};function vm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zt=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let y=f*d-a;for(let _=0;_<c;_++){let x=_*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let _=y+c*f,x=y+c*(f+1),E=y+1+c*(f+1),S=y+1+c*f;p.push(_,x,S),p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nn=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,d=new D,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let y=[],_=f/i,x=0;f===0&&a===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let S=E/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+x,1-_),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let _=u[f][y+1],x=u[f][y],E=u[f+1][y],S=u[f+1][y+1];(f!==0||a>0)&&p.push(_,x,S),(f!==i-1||l<Math.PI)&&p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fa=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new D,h=new D,d=new D;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(v,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xs=class n extends wt{constructor(e=new ca(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new re,u=new D,h=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(p,2));function v(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),f()}function m(_){u=e.getPointAt(_/t,u);let x=a.normals[_],E=a.binormals[_];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,I=Math.sin(R),T=-Math.cos(R);l.x=T*x.x+I*E.x,l.y=T*x.y+I*E.y,l.z=T*x.z+I*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),R=(s+1)*_+x,I=(s+1)*(_-1)+x;g.push(E,S,I),g.push(S,R,I)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pa=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ur=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function go(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-i;break;case Gc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,l=2*i-t;break;case Gc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let E=0;E!==o;++E)r[E]=f*a[u+E]+y*a[c+E]+_*a[l+E]+x*a[h+E];return r}},No=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Fo=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=yo;var Fi=class extends An{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=qr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends An{};Oo.prototype.ValueTypeName="color";var Bo=class extends An{};Bo.prototype.ValueTypeName="number";var ko=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends An{InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends An{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=qr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends An{};zo.prototype.ValueTypeName="vector";var Zc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Vo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Wd=new Vo,dr=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends dr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ir("img");function l(){u(),Zc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ga=class extends dr{constructor(e){super(e)}load(e,t,i,s){let r=new tn,a=new Ho(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},fr=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},va=class extends fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kc=new at,Wu=new D,$u=new D,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xu=new at,Hr=new D,zc=new D,Jc=class extends Go{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Hr),zc.copy(i.position),zc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zc),i.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Xu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},xa=class extends fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends ta{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends Go{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wo=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Sh="\\[\\]\\.:\\/",_m=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",ym="[^"+Sh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",wh),Mm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Tm=new RegExp("^"+bm+Mm+Sm+wm+"$"),Em=["material","materials","bones","map"],jc=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=jc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);function Th(n,e,t,i){let s=Am(i);switch(t){case lh:return n*e;case hh:return n*e;case uh:return n*e*2;case dh:return n*e/s.components*s.byteLength;case il:return n*e/s.components*s.byteLength;case fh:return n*e*2/s.components*s.byteLength;case sl:return n*e*2/s.components*s.byteLength;case ch:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case rl:return n*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(n,16)*Math.max(e,8)/4;case al:case ll:return Math.max(n,8)*Math.max(e,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ta:case Al:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ph:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(n){switch(n){case jn:case rh:return{byteLength:1,components:1};case mr:case ah:case gr:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Vi:case el:case Qn:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function mf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rm(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,p0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Um,alphatest_pars_fragment:Nm,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:zm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:xg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:bg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:$g,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:v0,skinnormal_vertex:x0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:b0,tonemapping_pars_fragment:M0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:C0,background_vert:R0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:k0,equirect_frag:z0,linedashed_vert:V0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:$0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ei={basic:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Jt([pe.common,pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Jt([pe.lights,pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ei.physical={uniforms:Jt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Dl={r:0,b:0,g:0},Ts=new Wt,cv=new at;function hv(n,e,t,i,s,r,a){let o=new Je(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,E=g(_);E===null?f(o,l):E&&E.isColor&&(f(E,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===_a)?(u===void 0&&(u=new Tt(new pi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ws(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ts.copy(x.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(Ts)),u.material.toneMapped=nt.getTransfer(E.colorSpace)!==gt,(h!==E||d!==E.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Tt(new Zt(2,2),new Ut({name:"BackgroundMaterial",uniforms:ws(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=nt.getTransfer(E.colorSpace)!==gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,x){_.getRGB(Dl,bh(n)),i.buffers.color.setClear(Dl.r,Dl.g,Dl.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:v,addToRenderList:m,dispose:y}}function uv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,L,k,O,V){let X=!1,$=h(O,k,L);r!==$&&(r=$,c(r.object)),X=p(b,O,k,V),X&&g(b,O,k,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(b,L,k,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,L,k){let O=k.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let X=V[L.id];X===void 0&&(X={},V[L.id]=X);let $=X[O];return $===void 0&&($=d(l()),X[O]=$),$}function d(b){let L=[],k=[],O=[];for(let V=0;V<t;V++)L[V]=0,k[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,L,k,O){let V=r.attributes,X=L.attributes,$=0,ie=k.getAttributes();for(let G in ie)if(ie[G].location>=0){let de=V[G],_e=X[G];if(_e===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),de===void 0||de.attribute!==_e||_e&&de.data!==_e.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(b,L,k,O){let V={},X=L.attributes,$=0,ie=k.getAttributes();for(let G in ie)if(ie[G].location>=0){let de=X[G];de===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let _e={};_e.attribute=de,de&&de.data&&(_e.data=de.data),V[G]=_e,$++}r.attributes=V,r.attributesNum=$,r.index=O}function v(){let b=r.newAttributes;for(let L=0,k=b.length;L<k;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){let k=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;k[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),V[b]!==L&&(n.vertexAttribDivisor(b,L),V[b]=L)}function y(){let b=r.newAttributes,L=r.enabledAttributes;for(let k=0,O=L.length;k<O;k++)L[k]!==b[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function _(b,L,k,O,V,X,$){$===!0?n.vertexAttribIPointer(b,L,k,V,X):n.vertexAttribPointer(b,L,k,O,V,X)}function x(b,L,k,O){v();let V=O.attributes,X=k.getAttributes(),$=L.defaultAttributeValues;for(let ie in X){let G=X[ie];if(G.location>=0){let ue=V[ie];if(ue===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){let de=ue.normalized,_e=ue.itemSize,Ue=e.get(ue);if(Ue===void 0)continue;let Ge=Ue.buffer,J=Ue.type,le=Ue.bytesPerElement,me=J===n.INT||J===n.UNSIGNED_INT||ue.gpuType===el;if(ue.isInterleavedBufferAttribute){let he=ue.data,Ie=he.stride,H=ue.offset;if(he.isInstancedInterleavedBuffer){for(let te=0;te<G.locationSize;te++)f(G.location+te,he.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let te=0;te<G.locationSize;te++)_(G.location+te,_e/G.locationSize,J,de,Ie*le,(H+_e/G.locationSize*te)*le,me)}else{if(ue.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)f(G.location+he,ue.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let he=0;he<G.locationSize;he++)_(G.location+he,_e/G.locationSize,J,de,_e*le,_e/G.locationSize*he*le,me)}}else if($!==void 0){let de=$[ie];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(G.location,de);break;case 3:n.vertexAttrib3fv(G.location,de);break;case 4:n.vertexAttrib4fv(G.location,de);break;default:n.vertexAttrib1fv(G.location,de)}}}}y()}function E(){I();for(let b in i){let L=i[b];for(let k in L){let O=L[k];for(let V in O)u(O[V].object),delete O[V];delete L[k]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let k in L){let O=L[k];for(let V in O)u(O[V].object),delete O[V];delete L[k]}delete i[b.id]}function R(b){for(let L in i){let k=i[L];if(k[b.id]===void 0)continue;let O=k[b.id];for(let V in O)u(O[V].object),delete O[V];delete k[b.id]}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function dv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Cn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qn&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:S}}function pv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,_=y*4,x=f.clippingState||null;l.value=x,x=u(g,d,_,p);for(let E=0;E!==_;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function mv(n){let e=new WeakMap;function t(a,o){return o===pr?a.mapping=bs:o===jo&&(a.mapping=Ms),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pr||o===jo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Eo(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var xr=4,$d=[.125,.215,.35,.446,.526,.582],Cs=20,Eh=new ys,Xd=new Je,Ah=null,Ch=0,Rh=0,Ph=!1,As=(1+Math.sqrt(5))/2,vr=1/As,qd=[new D(-As,vr,0),new D(As,vr,0),new D(-vr,0,As),new D(vr,0,As),new D(0,As,-vr),new D(0,As,vr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gv=new D,Fl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=gv}=r;Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Ch,Rh),this._renderer.xr.enabled=Ph,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:gr,format:Cn,colorSpace:hs,depthBuffer:!1},s=Yd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=xv(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Eh)}_sceneToCubeUV(e,t,i,s,r){let l=new Dt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Xd),h.toneMapping=vi,h.autoClear=!1;let g=new on({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),v=new Tt(new pi,g),m=!1,f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(Xd),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let x=this._cubeSize;Ul(s,_*x,y>2?x:0,x,x),h.setRenderTarget(s),m&&h.render(v,l),h.render(e,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===bs||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ul(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Eh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qd[(s-r-1)%qd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Tt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Cs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let f=[],y=0;for(let R=0;R<Cs;++R){let I=R/v,T=Math.exp(-I*I/2);f.push(T),R===0?y+=T:R<m&&(y+=2*T)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let x=this._sizeLods[s],E=3*x*(s>_-xr?s-_+xr:0),S=4*(this._cubeSize-x);Ul(t,E,S,3*x,2*x),l.setRenderTarget(t),l.render(h,Eh)}};function vv(n){let e=[],t=[],i=[],s=n,r=n-xr+1+$d.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-xr?l=$d[a-n+xr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let S=0;S<p;S++){let R=S%3*2/3-1,I=S>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];y.set(T,v*g*S),_.set(d,m*g*S);let b=[S,S,S,S,S,S];x.set(b,f*g*S)}let E=new wt;E.setAttribute("position",new Rt(y,v)),E.setAttribute("uv",new Rt(_,m)),E.setAttribute("faceIndex",new Rt(x,f)),e.push(E),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yd(n,e,t){let i=new fn(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ul(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function xv(n,e,t){let i=new Float32Array(Cs),s=new D(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Zd(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Jd(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _v(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===pr||l===jo,u=l===bs||l===Ms;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Fl(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Fl(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function yv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bv(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){let E=y[_+0],S=y[_+1],R=y[_+2];d.push(E,S,S,R,R,E)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let E=_+0,S=_+1,R=_+2;d.push(E,S,S,R,R,E)}}else return;let m=new(yh(d)?ea:Qr)(d,1);m.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Mv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*v[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let T=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*h),R=new Jr(S,x,E,h);R.type=Qn,R.needsUpdate=!0;let I=_*4;for(let b=0;b<h;b++){let L=m[b],k=f[b],O=y[b],V=x*E*4*b;for(let X=0;X<L.count;X++){let $=X*I;p===!0&&(s.fromBufferAttribute(L,X),S[V+$+0]=s.x,S[V+$+1]=s.y,S[V+$+2]=s.z,S[V+$+3]=0),g===!0&&(s.fromBufferAttribute(k,X),S[V+$+4]=s.x,S[V+$+5]=s.y,S[V+$+6]=s.z,S[V+$+7]=0),v===!0&&(s.fromBufferAttribute(O,X),S[V+$+8]=s.x,S[V+$+9]=s.y,S[V+$+10]=s.z,S[V+$+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new re(x,E)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var gf=new tn,Kd=new ds(1,1),vf=new Jr,xf=new wo,_f=new na,jd=[],Qd=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ol(n,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function Pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;nf.set(i),n.uniformMatrix2fv(this.addr,!1,nf),Ot(t,i)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;tf.set(i),n.uniformMatrix3fv(this.addr,!1,tf),Ot(t,i)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;ef.set(i),n.uniformMatrix4fv(this.addr,!1,ef),Ot(t,i)}}function Dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kd.compareFunction=gh,r=Kd):r=gf,t.setTexture2D(e||r,s)}function Hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xf,s)}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||_f,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vf,s)}function $v(n){switch(n){case 5126:return Ev;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function Yv(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function Zv(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function Jv(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kv(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jv(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qv(n,e){n.uniform1iv(this.addr,e)}function ex(n,e){n.uniform2iv(this.addr,e)}function tx(n,e){n.uniform3iv(this.addr,e)}function nx(n,e){n.uniform4iv(this.addr,e)}function ix(n,e){n.uniform1uiv(this.addr,e)}function sx(n,e){n.uniform2uiv(this.addr,e)}function rx(n,e){n.uniform3uiv(this.addr,e)}function ax(n,e){n.uniform4uiv(this.addr,e)}function ox(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gf,r[a])}function lx(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xf,r[a])}function cx(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||_f,r[a])}function hx(n,e,t){let i=this.cache,s=e.length,r=Ol(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vf,r[a])}function ux(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var Lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}},Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function sf(n,e){n.seq.push(e),n.map[e.id]=e}function dx(n,e,t){let i=n.name,s=i.length;for(Ih.lastIndex=0;;){let r=Ih.exec(i),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sf(t,c===void 0?new Lh(o,n,e):new Dh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Uh(o),sf(t,h)),t=h}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fx=37297,px=0;function mx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var af=new We;function gx(n){nt._getMatrix(af,nt.workingColorSpace,n);let e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Yr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function of(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mx(n.getShaderSource(e),a)}else return s}function vx(n,e){let t=gx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xx(n,e){let t;switch(e){case gd:t="Linear";break;case vd:t="Reinhard";break;case xd:t="Cineon";break;case _d:t="ACESFilmic";break;case bd:t="AgX";break;case Md:t="Neutral";break;case yd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new D;function _x(){nt.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function bx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ea(n){return n!==""}function lf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(n){return n.replace(Sx,Tx)}var wx=new Map;function Tx(n,e){let t=Ye[e];if(t===void 0){let i=wx.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nh(t)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(n){return n.replace(Ex,Ax)}function Ax(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function Rx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bs:case Ms:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Px(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function Ix(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function Lx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Cx(t),c=Rx(t),u=Px(t),h=Ix(t),d=Lx(t),p=yx(t),g=bx(r),v=s.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),f.length>0&&(f+=`
`)):(m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),f=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==vi?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Nh(a),a=lf(a,t),a=cf(a,t),o=Nh(o),o=lf(o,t),o=cf(o,t),a=hf(a),o=hf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=y+m+a,x=y+f+o,E=rf(s,s.VERTEX_SHADER,_),S=rf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(E).trim(),V=s.getShaderInfoLog(S).trim(),X=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,S);else{let ie=of(s,E,"vertex"),G=of(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+ie+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||V==="")&&($=!1);$&&(L.diagnostics={runnable:X,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:f}})}s.deleteShader(E),s.deleteShader(S),I=new _r(s,v),T=Mx(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,fx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}var Ux=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Oh(e),t.set(e,i)),i}},Oh=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function Nx(n,e,t,i,s,r,a){let o=new jr,l=new Fh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,L,k,O){let V=k.fog,X=O.geometry,$=T.isMeshStandardMaterial?k.environment:null,ie=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),G=ie&&ie.mapping===_a?ie.image.height:null,ue=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=de!==void 0?de.length:0,Ue=0;X.morphAttributes.position!==void 0&&(Ue=1),X.morphAttributes.normal!==void 0&&(Ue=2),X.morphAttributes.color!==void 0&&(Ue=3);let Ge,J,le,me;if(ue){let pt=ei[ue];Ge=pt.vertexShader,J=pt.fragmentShader}else Ge=T.vertexShader,J=T.fragmentShader,l.update(T),le=l.getVertexShaderID(T),me=l.getFragmentShaderID(T);let he=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),H=O.isInstancedMesh===!0,te=O.isBatchedMesh===!0,Q=!!T.map,q=!!T.matcap,Y=!!ie,A=!!T.aoMap,Re=!!T.lightMap,ae=!!T.bumpMap,Me=!!T.normalMap,ee=!!T.displacementMap,Te=!!T.emissiveMap,fe=!!T.metalnessMap,C=!!T.roughnessMap,M=T.anisotropy>0,B=T.clearcoat>0,K=T.dispersion>0,se=T.iridescence>0,j=T.sheen>0,Pe=T.transmission>0,ge=M&&!!T.anisotropyMap,Se=B&&!!T.clearcoatMap,Ke=B&&!!T.clearcoatNormalMap,ce=B&&!!T.clearcoatRoughnessMap,Ee=se&&!!T.iridescenceMap,Ne=se&&!!T.iridescenceThicknessMap,Oe=j&&!!T.sheenColorMap,Ae=j&&!!T.sheenRoughnessMap,je=!!T.specularMap,qe=!!T.specularColorMap,_t=!!T.specularIntensityMap,U=Pe&&!!T.transmissionMap,ve=Pe&&!!T.thicknessMap,Z=!!T.gradientMap,ne=!!T.alphaMap,be=T.alphaTest>0,ye=!!T.alphaHash,Xe=!!T.extensions,Et=vi;T.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Et=n.toneMapping);let Xt={shaderID:ue,shaderType:T.type,shaderName:T.name,vertexShader:Ge,fragmentShader:J,defines:T.defines,customVertexShaderID:le,customFragmentShaderID:me,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:te,batchingColor:te&&O._colorsTexture!==null,instancing:H,instancingColor:H&&O.instanceColor!==null,instancingMorph:H&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:hs,alphaToCoverage:!!T.alphaToCoverage,map:Q,matcap:q,envMap:Y,envMapMode:Y&&ie.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Re,bumpMap:ae,normalMap:Me,displacementMap:d&&ee,emissiveMap:Te,normalMapObjectSpace:Me&&T.normalMapType===Ed,normalMapTangentSpace:Me&&T.normalMapType===mh,metalnessMap:fe,roughnessMap:C,anisotropy:M,anisotropyMap:ge,clearcoat:B,clearcoatMap:Se,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ce,dispersion:K,iridescence:se,iridescenceMap:Ee,iridescenceThicknessMap:Ne,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:Ae,specularMap:je,specularColorMap:qe,specularIntensityMap:_t,transmission:Pe,transmissionMap:U,thicknessMap:ve,gradientMap:Z,opaque:T.transparent===!1&&T.blending===os&&T.alphaToCoverage===!1,alphaMap:ne,alphaTest:be,alphaHash:ye,combine:T.combine,mapUv:Q&&v(T.map.channel),aoMapUv:A&&v(T.aoMap.channel),lightMapUv:Re&&v(T.lightMap.channel),bumpMapUv:ae&&v(T.bumpMap.channel),normalMapUv:Me&&v(T.normalMap.channel),displacementMapUv:ee&&v(T.displacementMap.channel),emissiveMapUv:Te&&v(T.emissiveMap.channel),metalnessMapUv:fe&&v(T.metalnessMap.channel),roughnessMapUv:C&&v(T.roughnessMap.channel),anisotropyMapUv:ge&&v(T.anisotropyMap.channel),clearcoatMapUv:Se&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(T.sheenRoughnessMap.channel),specularMapUv:je&&v(T.specularMap.channel),specularColorMapUv:qe&&v(T.specularColorMap.channel),specularIntensityMapUv:_t&&v(T.specularIntensityMap.channel),transmissionMapUv:U&&v(T.transmissionMap.channel),thicknessMapUv:ve&&v(T.thicknessMap.channel),alphaMapUv:ne&&v(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Q||ne),fog:!!V,useFog:T.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ie,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:Q&&T.map.isVideoTexture===!0&&nt.getTransfer(T.map.colorSpace)===gt,decodeVideoTextureEmissive:Te&&T.emissiveMap.isVideoTexture===!0&&nt.getTransfer(T.emissiveMap.colorSpace)===gt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ct,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&T.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function f(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)b.push(L),b.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(y(b,T),_(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function _(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){let b=g[T.type],L;if(b){let k=ei[b];L=kd.clone(k.uniforms)}else L=T.uniforms;return L}function E(T,b){let L;for(let k=0,O=u.length;k<O;k++){let V=u[k];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Dx(n,b,T,r),u.push(L)),L}function S(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function R(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:I}}function Fx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ox(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ff(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function o(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Ox),i.length>1&&i.sort(d||df),s.length>1&&s.sort(d||df)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Bx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ff,n.set(i,[a])):s>=r.length?(a=new ff,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Je};break;case"SpotLight":t={position:new D,direction:new D,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vx=0;function Hx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gx(n){let e=new kx,t=zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new at,a=new at;function o(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,y=0,_=0,x=0,E=0,S=0,R=0;c.sort(Hx);for(let T=0,b=c.length;T<b;T++){let L=c[T],k=L.color,O=L.intensity,V=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=k.r*O,h+=k.g*O,d+=k.b*O;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],O);R++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ie=L.shadow,G=t.get(L);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=$,p++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(k).multiplyScalar(O),$.distance=V,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[v]=$;let ie=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,ie.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[v]=ie.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=X,x++}v++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(k).multiplyScalar(O),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=$,m++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ie=L.shadow,G=t.get(L);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,G.shadowCameraNear=ie.camera.near,G.shadowCameraFar=ie.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(O),$.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[f]=$,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=R,i.version=Vx++)}function l(c,u){let h=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let _=c[f];if(_.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function pf(n){let e=new Gx(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pf(n),e.set(s,[o])):r>=a.length?(o=new pf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qx(n,e,t){let i=new or,s=new re,r=new re,a=new rt,o=new ur({depthPacking:Td}),l=new Do,c={},u=t.maxTextureSize,h={[di]:sn,[sn]:di,[Ct]:Ct},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:$x,fragmentShader:Xx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let f=this.type;this.render=function(S,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=f!==Kn&&this.type===Kn,V=f===Kn&&this.type!==Kn;for(let X=0,$=S.length;X<$;X++){let ie=S[X],G=ie.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ue=G.getFrameExtents();if(s.multiply(ue),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,G.mapSize.y=r.y)),G.map===null||O===!0||V===!0){let _e=this.type!==Kn?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new fn(s.x,s.y,_e),G.map.texture.name=ie.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let de=G.getViewportCount();for(let _e=0;_e<de;_e++){let Ue=G.getViewport(_e);a.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),k.viewport(a),G.updateMatrices(ie,_e),i=G.getFrustum(),x(R,I,G.camera,ie,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&y(G,I),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,b,L)};function y(S,R){let I=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,I,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,I,p,v,null)}function _(S,R,I,T){let b=null,L=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=b.uuid,O=R.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let X=V[O];X===void 0&&(X=b.clone(),V[O]=X,R.addEventListener("dispose",E)),b=X}if(b.visible=R.visible,b.wireframe=R.wireframe,T===Kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=n.properties.get(b);k.light=I}return b}function x(S,R,I,T,b){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Kn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let X=O.groups;for(let $=0,ie=X.length;$<ie;$++){let G=X[$],ue=V[G.materialIndex];if(ue&&ue.visible){let de=_(S,ue,T,b);S.onBeforeShadow(n,S,R,I,O,de,G),n.renderBufferDirect(I,null,O,de,S,G),S.onAfterShadow(n,S,R,I,O,de,G)}}}else if(V.visible){let X=_(S,V,T,b);S.onBeforeShadow(n,S,R,I,O,X,null),n.renderBufferDirect(I,null,O,X,S,null),S.onAfterShadow(n,S,R,I,O,X,null)}}let k=S.children;for(let O=0,V=k.length;O<V;O++)x(k[O],R,I,T,b)}function E(S){S.target.removeEventListener("dispose",E);for(let I in c){let T=c[I],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Yx={[$o]:Xo,[qo]:Jo,[Yo]:Ko,[ls]:Zo,[Xo]:$o,[Jo]:qo,[Ko]:Yo,[Zo]:ls};function Zx(n,e){function t(){let U=!1,ve=new rt,Z=null,ne=new rt(0,0,0,0);return{setMask:function(be){Z!==be&&!U&&(n.colorMask(be,be,be,be),Z=be)},setLocked:function(be){U=be},setClear:function(be,ye,Xe,Et,Xt){Xt===!0&&(be*=Et,ye*=Et,Xe*=Et),ve.set(be,ye,Xe,Et),ne.equals(ve)===!1&&(n.clearColor(be,ye,Xe,Et),ne.copy(ve))},reset:function(){U=!1,Z=null,ne.set(-1,0,0,0)}}}function i(){let U=!1,ve=!1,Z=null,ne=null,be=null;return{setReversed:function(ye){if(ve!==ye){let Xe=e.get("EXT_clip_control");ve?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let Et=be;be=null,this.setClear(Et)}ve=ye},getReversed:function(){return ve},setTest:function(ye){ye?he(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(ye){Z!==ye&&!U&&(n.depthMask(ye),Z=ye)},setFunc:function(ye){if(ve&&(ye=Yx[ye]),ne!==ye){switch(ye){case $o:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case ls:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=ye}},setLocked:function(ye){U=ye},setClear:function(ye){be!==ye&&(ve&&(ye=1-ye),n.clearDepth(ye),be=ye)},reset:function(){U=!1,Z=null,ne=null,be=null,ve=!1}}}function s(){let U=!1,ve=null,Z=null,ne=null,be=null,ye=null,Xe=null,Et=null,Xt=null;return{setTest:function(pt){U||(pt?he(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!U&&(n.stencilMask(pt),ve=pt)},setFunc:function(pt,Rn,si){(Z!==pt||ne!==Rn||be!==si)&&(n.stencilFunc(pt,Rn,si),Z=pt,ne=Rn,be=si)},setOp:function(pt,Rn,si){(ye!==pt||Xe!==Rn||Et!==si)&&(n.stencilOp(pt,Rn,si),ye=pt,Xe=Rn,Et=si)},setLocked:function(pt){U=pt},setClear:function(pt){Xt!==pt&&(n.clearStencil(pt),Xt=pt)},reset:function(){U=!1,ve=null,Z=null,ne=null,be=null,ye=null,Xe=null,Et=null,Xt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,E=null,S=null,R=new Je(0,0,0),I=0,T=!1,b=null,L=null,k=null,O=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ie=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=ie>=2);let ue=null,de={},_e=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Ge=new rt().fromArray(_e),J=new rt().fromArray(Ue);function le(U,ve,Z,ne){let be=new Uint8Array(4),ye=n.createTexture();n.bindTexture(U,ye),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<Z;Xe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ve+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return ye}let me={};me[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ls),ae(!1),Me(Qc),he(n.CULL_FACE),A(gi);function he(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Ie(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function H(U,ve){return h[U]!==ve?(n.bindFramebuffer(U,ve),h[U]=ve,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ve),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function te(U,ve){let Z=p,ne=!1;if(U){Z=d.get(ve),Z===void 0&&(Z=[],d.set(ve,Z));let be=U.textures;if(Z.length!==be.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Xe=be.length;ye<Xe;ye++)Z[ye]=n.COLOR_ATTACHMENT0+ye;Z.length=be.length,ne=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ne=!0);ne&&n.drawBuffers(Z)}function Q(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let q={[Di]:n.FUNC_ADD,[Ku]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};q[Qu]=n.MIN,q[ed]=n.MAX;let Y={[td]:n.ZERO,[nd]:n.ONE,[id]:n.SRC_COLOR,[xo]:n.SRC_ALPHA,[cd]:n.SRC_ALPHA_SATURATE,[od]:n.DST_COLOR,[rd]:n.DST_ALPHA,[sd]:n.ONE_MINUS_SRC_COLOR,[_o]:n.ONE_MINUS_SRC_ALPHA,[ld]:n.ONE_MINUS_DST_COLOR,[ad]:n.ONE_MINUS_DST_ALPHA,[hd]:n.CONSTANT_COLOR,[ud]:n.ONE_MINUS_CONSTANT_COLOR,[dd]:n.CONSTANT_ALPHA,[fd]:n.ONE_MINUS_CONSTANT_ALPHA};function A(U,ve,Z,ne,be,ye,Xe,Et,Xt,pt){if(U===gi){v===!0&&(Ie(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),U!==Ju){if(U!==m||pt!==T){if((f!==Di||x!==Di)&&(n.blendEquation(n.FUNC_ADD),f=Di,x=Di),pt)switch(U){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.ONE,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,E=null,S=null,R.set(0,0,0),I=0,m=U,T=pt}return}be=be||ve,ye=ye||Z,Xe=Xe||ne,(ve!==f||be!==x)&&(n.blendEquationSeparate(q[ve],q[be]),f=ve,x=be),(Z!==y||ne!==_||ye!==E||Xe!==S)&&(n.blendFuncSeparate(Y[Z],Y[ne],Y[ye],Y[Xe]),y=Z,_=ne,E=ye,S=Xe),(Et.equals(R)===!1||Xt!==I)&&(n.blendColor(Et.r,Et.g,Et.b,Xt),R.copy(Et),I=Xt),m=U,T=!1}function Re(U,ve){U.side===Ct?Ie(n.CULL_FACE):he(n.CULL_FACE);let Z=U.side===sn;ve&&(Z=!Z),ae(Z),U.blending===os&&U.transparent===!1?A(gi):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ne=U.stencilWrite;o.setTest(ne),ne&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Me(U){U!==qu?(he(n.CULL_FACE),U!==L&&(U===Qc?n.cullFace(n.BACK):U===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),L=U}function ee(U){U!==k&&($&&n.lineWidth(U),k=U)}function Te(U,ve,Z){U?(he(n.POLYGON_OFFSET_FILL),(O!==ve||V!==Z)&&(n.polygonOffset(ve,Z),O=ve,V=Z)):Ie(n.POLYGON_OFFSET_FILL)}function fe(U){U?he(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+X-1),ue!==U&&(n.activeTexture(U),ue=U)}function M(U,ve,Z){Z===void 0&&(ue===null?Z=n.TEXTURE0+X-1:Z=ue);let ne=de[Z];ne===void 0&&(ne={type:void 0,texture:void 0},de[Z]=ne),(ne.type!==U||ne.texture!==ve)&&(ue!==Z&&(n.activeTexture(Z),ue=Z),n.bindTexture(U,ve||me[U]),ne.type=U,ne.texture=ve)}function B(){let U=de[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(U){Ge.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ge.copy(U))}function Ae(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function je(U,ve){let Z=c.get(ve);Z===void 0&&(Z=new WeakMap,c.set(ve,Z));let ne=Z.get(U);ne===void 0&&(ne=n.getUniformBlockIndex(ve,U.name),Z.set(U,ne))}function qe(U,ve){let ne=c.get(ve).get(U);l.get(ve)!==ne&&(n.uniformBlockBinding(ve,ne,U.__bindingPointIndex),l.set(ve,ne))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,de={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,E=null,S=null,R=new Je(0,0,0),I=0,T=!1,b=null,L=null,k=null,O=null,V=null,Ge.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ie,bindFramebuffer:H,drawBuffers:te,useProgram:Q,setBlending:A,setMaterial:Re,setFlipSided:ae,setCullFace:Me,setLineWidth:ee,setPolygonOffset:Te,setScissorTest:fe,activeTexture:C,bindTexture:M,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:se,texImage2D:Ee,texImage3D:Ne,updateUBOMapping:je,uniformBlockBinding:qe,texStorage2D:Ke,texStorage3D:ce,texSubImage2D:j,texSubImage3D:Pe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Se,scissor:Oe,viewport:Ae,reset:_t}}function Jx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):ir("canvas")}function v(C,M,B){let K=1,se=fe(C);if((se.width>B||se.height>B)&&(K=B/Math.max(se.width,se.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(K*se.width),Pe=Math.floor(K*se.height);h===void 0&&(h=g(j,Pe));let ge=M?g(j,Pe):h;return ge.width=j,ge.height=Pe,ge.getContext("2d").drawImage(C,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+Pe+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,M,B,K,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=M;if(M===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),M===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),M===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){let Pe=se?Yr:nt.getTransfer(K);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Pe===gt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,M){let B;return C?M===null||M===Vi||M===Ss?B=n.DEPTH24_STENCIL8:M===Qn?B=n.DEPTH32F_STENCIL8:M===mr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===Ss?B=n.DEPTH_COMPONENT24:M===Qn?B=n.DEPTH_COMPONENT32F:M===mr&&(B=n.DEPTH_COMPONENT16),B}function E(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tn&&C.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function S(C){let M=C.target;M.removeEventListener("dispose",S),I(M),M.isVideoTexture&&u.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),b(M)}function I(C){let M=i.get(C);if(M.__webglInit===void 0)return;let B=C.source,K=d.get(B);if(K){let se=K[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(C),Object.keys(K).length===0&&d.delete(B)}i.remove(C)}function T(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let B=C.source,K=d.get(B);delete K[M.__cacheKey],a.memory.textures--}function b(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let se=0;se<M.__webglFramebuffer[K].length;se++)n.deleteFramebuffer(M.__webglFramebuffer[K][se]);else n.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)n.deleteFramebuffer(M.__webglFramebuffer[K]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=C.textures;for(let K=0,se=B.length;K<se;K++){let j=i.get(B[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(C)}let L=0;function k(){L=0}function O(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function V(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){let B=i.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,C,M);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function $(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){J(B,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function ie(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){J(B,C,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function G(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){le(B,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let ue={[tr]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[qn]:n.MIRRORED_REPEAT},de={[Tn]:n.NEAREST,[Sd]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Qo]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},_e={[Ad]:n.NEVER,[Dd]:n.ALWAYS,[Cd]:n.LESS,[gh]:n.LEQUAL,[Rd]:n.EQUAL,[Ld]:n.GEQUAL,[Pd]:n.GREATER,[Id]:n.NOTEQUAL};function Ue(C,M){if(M.type===Qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===Qo||M.magFilter===ya||M.magFilter===zi||M.minFilter===en||M.minFilter===Qo||M.minFilter===ya||M.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ue[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ue[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ue[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,de[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tn||M.minFilter!==ya&&M.minFilter!==zi||M.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ge(C,M){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",S));let K=M.source,se=d.get(K);se===void 0&&(se={},d.set(K,se));let j=V(M);if(j!==C.__cacheKey){se[j]===void 0&&(se[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[j].usedTimes++;let Pe=se[C.__cacheKey];Pe!==void 0&&(se[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&T(M)),C.__cacheKey=j,C.__webglTexture=se[j].texture}return B}function J(C,M,B){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);let se=Ge(C,M),j=M.source;t.bindTexture(K,C.__webglTexture,n.TEXTURE0+B);let Pe=i.get(j);if(j.version!==Pe.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let ge=nt.getPrimaries(nt.workingColorSpace),Se=M.colorSpace===xi?null:nt.getPrimaries(M.colorSpace),Ke=M.colorSpace===xi||ge===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ce=v(M.image,!1,s.maxTextureSize);ce=Te(M,ce);let Ee=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),Oe=_(M.internalFormat,Ee,Ne,M.colorSpace,M.isVideoTexture);Ue(K,M);let Ae,je=M.mipmaps,qe=M.isVideoTexture!==!0,_t=Pe.__version===void 0||se===!0,U=j.dataReady,ve=E(M,ce);if(M.isDepthTexture)Oe=x(M.format===cs,M.type),_t&&(qe?t.texStorage2D(n.TEXTURE_2D,1,Oe,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Ee,Ne,null));else if(M.isDataTexture)if(je.length>0){qe&&_t&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,je[0].width,je[0].height);for(let Z=0,ne=je.length;Z<ne;Z++)Ae=je[Z],qe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Ee,Ne,Ae.data):t.texImage2D(n.TEXTURE_2D,Z,Oe,Ae.width,Ae.height,0,Ee,Ne,Ae.data);M.generateMipmaps=!1}else qe?(_t&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,ce.width,ce.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,Ee,Ne,ce.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Ee,Ne,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){qe&&_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Oe,je[0].width,je[0].height,ce.depth);for(let Z=0,ne=je.length;Z<ne;Z++)if(Ae=je[Z],M.format!==Cn)if(Ee!==null)if(qe){if(U)if(M.layerUpdates.size>0){let be=Th(Ae.width,Ae.height,M.format,M.type);for(let ye of M.layerUpdates){let Xe=Ae.data.subarray(ye*be/Ae.data.BYTES_PER_ELEMENT,(ye+1)*be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ye,Ae.width,Ae.height,1,Ee,Xe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,ce.depth,Ee,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Oe,Ae.width,Ae.height,ce.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,ce.depth,Ee,Ne,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,Oe,Ae.width,Ae.height,ce.depth,0,Ee,Ne,Ae.data)}else{qe&&_t&&t.texStorage2D(n.TEXTURE_2D,ve,Oe,je[0].width,je[0].height);for(let Z=0,ne=je.length;Z<ne;Z++)Ae=je[Z],M.format!==Cn?Ee!==null?qe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,Oe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Ee,Ne,Ae.data):t.texImage2D(n.TEXTURE_2D,Z,Oe,Ae.width,Ae.height,0,Ee,Ne,Ae.data)}else if(M.isDataArrayTexture)if(qe){if(_t&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Oe,ce.width,ce.height,ce.depth),U)if(M.layerUpdates.size>0){let Z=Th(ce.width,ce.height,M.format,M.type);for(let ne of M.layerUpdates){let be=ce.data.subarray(ne*Z/ce.data.BYTES_PER_ELEMENT,(ne+1)*Z/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,Ee,Ne,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,Ne,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,Ee,Ne,ce.data);else if(M.isData3DTexture)qe?(_t&&t.texStorage3D(n.TEXTURE_3D,ve,Oe,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,Ne,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,Ee,Ne,ce.data);else if(M.isFramebufferTexture){if(_t)if(qe)t.texStorage2D(n.TEXTURE_2D,ve,Oe,ce.width,ce.height);else{let Z=ce.width,ne=ce.height;for(let be=0;be<ve;be++)t.texImage2D(n.TEXTURE_2D,be,Oe,Z,ne,0,Ee,Ne,null),Z>>=1,ne>>=1}}else if(je.length>0){if(qe&&_t){let Z=fe(je[0]);t.texStorage2D(n.TEXTURE_2D,ve,Oe,Z.width,Z.height)}for(let Z=0,ne=je.length;Z<ne;Z++)Ae=je[Z],qe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ee,Ne,Ae):t.texImage2D(n.TEXTURE_2D,Z,Oe,Ee,Ne,Ae);M.generateMipmaps=!1}else if(qe){if(_t){let Z=fe(ce);t.texStorage2D(n.TEXTURE_2D,ve,Oe,Z.width,Z.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ne,ce)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ee,Ne,ce);m(M)&&f(K),Pe.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function le(C,M,B){if(M.image.length!==6)return;let K=Ge(C,M),se=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let j=i.get(se);if(se.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+B);let Pe=nt.getPrimaries(nt.workingColorSpace),ge=M.colorSpace===xi?null:nt.getPrimaries(M.colorSpace),Se=M.colorSpace===xi||Pe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ke=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let ne=0;ne<6;ne++)!Ke&&!ce?Ee[ne]=v(M.image[ne],!0,s.maxCubemapSize):Ee[ne]=ce?M.image[ne].image:M.image[ne],Ee[ne]=Te(M,Ee[ne]);let Ne=Ee[0],Oe=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),je=_(M.internalFormat,Oe,Ae,M.colorSpace),qe=M.isVideoTexture!==!0,_t=j.__version===void 0||K===!0,U=se.dataReady,ve=E(M,Ne);Ue(n.TEXTURE_CUBE_MAP,M);let Z;if(Ke){qe&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,je,Ne.width,Ne.height);for(let ne=0;ne<6;ne++){Z=Ee[ne].mipmaps;for(let be=0;be<Z.length;be++){let ye=Z[be];M.format!==Cn?Oe!==null?qe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,ye.width,ye.height,Oe,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,je,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,ye.width,ye.height,Oe,Ae,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,je,ye.width,ye.height,0,Oe,Ae,ye.data)}}}else{if(Z=M.mipmaps,qe&&_t){Z.length>0&&ve++;let ne=fe(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee[ne].width,Ee[ne].height,Oe,Ae,Ee[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Ee[ne].width,Ee[ne].height,0,Oe,Ae,Ee[ne].data);for(let be=0;be<Z.length;be++){let Xe=Z[be].image[ne].image;qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,Xe.width,Xe.height,Oe,Ae,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,je,Xe.width,Xe.height,0,Oe,Ae,Xe.data)}}else{qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe,Ae,Ee[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Oe,Ae,Ee[ne]);for(let be=0;be<Z.length;be++){let ye=Z[be];qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,Oe,Ae,ye.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,je,Oe,Ae,ye.image[ne])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),j.__version=se.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,B,K,se,j){let Pe=r.convert(B.format,B.colorSpace),ge=r.convert(B.type),Se=_(B.internalFormat,Pe,ge,B.colorSpace),Ke=i.get(M),ce=i.get(B);if(ce.__renderTarget=M,!Ke.__hasExternalTextures){let Ee=Math.max(1,M.width>>j),Ne=Math.max(1,M.height>>j);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Se,Ee,Ne,M.depth,0,Pe,ge,null):t.texImage2D(se,j,Se,Ee,Ne,0,Pe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Me(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,se,ce.__webglTexture,0,ae(M)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,se,ce.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(C,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,se=K&&K.isDepthTexture?K.type:null,j=x(M.stencilBuffer,se),Pe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ae(M);Me(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,j,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,C)}else{let K=M.textures;for(let se=0;se<K.length;se++){let j=K[se],Pe=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),Se=_(j.internalFormat,Pe,ge,j.colorSpace),Ke=ae(M);B&&Me(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Se,M.width,M.height):Me(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let se=K.__webglTexture,j=ae(M);if(M.depthTexture.format===as)Me(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(M.depthTexture.format===cs)Me(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function H(C){let M=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,C)}else if(B){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=n.createRenderbuffer(),he(M.__webglDepthbuffer[K],C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),he(M.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(C,M,B){let K=i.get(C);M!==void 0&&me(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&H(C)}function Q(C){let M=C.texture,B=i.get(C),K=i.get(M);C.addEventListener("dispose",R);let se=C.textures,j=C.isWebGLCubeRenderTarget===!0,Pe=se.length>1;if(Pe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let Se=0;Se<M.mipmaps.length;Se++)B.__webglFramebuffer[ge][Se]=n.createFramebuffer()}else B.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)B.__webglFramebuffer[ge]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ge=0,Se=se.length;ge<Se;ge++){let Ke=i.get(se[ge]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){let Se=se[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);let Ke=r.convert(Se.format,Se.colorSpace),ce=r.convert(Se.type),Ee=_(Se.internalFormat,Ke,ce,Se.colorSpace,C.isXRRenderTarget===!0),Ne=ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),he(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me(B.__webglFramebuffer[ge][Se],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else me(B.__webglFramebuffer[ge],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,Se=se.length;ge<Se;ge++){let Ke=se[ge],ce=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),Ue(n.TEXTURE_2D,Ke),me(B.__webglFramebuffer,C,Ke,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m(Ke)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,K.__webglTexture),Ue(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)me(B.__webglFramebuffer[Se],C,M,n.COLOR_ATTACHMENT0,ge,Se);else me(B.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,ge,0);m(M)&&f(ge),t.unbindTexture()}C.depthBuffer&&H(C)}function q(C){let M=C.textures;for(let B=0,K=M.length;B<K;B++){let se=M[B];if(m(se)){let j=y(C),Pe=i.get(se).__webglTexture;t.bindTexture(j,Pe),f(j),t.unbindTexture()}}}let Y=[],A=[];function Re(C){if(C.samples>0){if(Me(C)===!1){let M=C.textures,B=C.width,K=C.height,se=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(C),ge=M.length>1;if(ge)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ke=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,se,n.NEAREST),l===!0&&(Y.length=0,A.length=0,Y.push(n.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Y.push(j),A.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ke=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ae(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ee(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Te(C,M){let B=C.colorSpace,K=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==hs&&B!==xi&&(nt.getTransfer(B)===gt?(K!==Cn||se!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=ie,this.setTextureCube=G,this.rebindTextures=te,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Me}function Kx(n,e){function t(i,s=xi){let r,a=nt.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.BYTE;if(i===ah)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===Cn)return n.RGBA;if(i===hh)return n.LUMINANCE;if(i===uh)return n.LUMINANCE_ALPHA;if(i===as)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===il)return n.RED_INTEGER;if(i===fh)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===ba||i===Ma||i===Sa||i===wa)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===ol||i===ll||i===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fl||i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===yl||i===bl||i===Ml||i===Sl||i===wl||i===Tl||i===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ta||i===Al||i===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ta)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ph||i===Rl||i===Pl||i===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,v=new Bh,m=t.getContextAttributes(),f=null,y=null,_=[],x=[],E=new re,S=null,R=new Dt;R.viewport=new rt;let I=new Dt;I.viewport=new rt;let T=[R,I],b=new Wo,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=_[J];return le===void 0&&(le=new rr,_[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=_[J];return le===void 0&&(le=new rr,_[J]=le),le.getGripSpace()},this.getHand=function(J){let le=_[J];return le===void 0&&(le=new rr,_[J]=le),le.getHandSpace()};function O(J){let le=x.indexOf(J.inputSource);if(le===-1)return;let me=_[le];me!==void 0&&(me.update(J.inputSource,J.frame,c||a),me.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let J=0;J<_.length;J++){let le=x[J];le!==null&&(x[J]=null,_[J].disconnect(le))}L=null,k=null,v.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,y=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,he=null,Ie=null;m.depth&&(Ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?cs:as,he=m.stencil?Ss:Vi);let H={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(H),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fn(d.textureWidth,d.textureHeight,{format:Cn,type:jn,depthTexture:new ds(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new fn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(J){for(let le=0;le<J.removed.length;le++){let me=J.removed[le],he=x.indexOf(me);he>=0&&(x[he]=null,_[he].disconnect(me))}for(let le=0;le<J.added.length;le++){let me=J.added[le],he=x.indexOf(me);if(he===-1){for(let H=0;H<_.length;H++)if(H>=x.length){x.push(me),he=H;break}else if(x[H]===null){x[H]=me,he=H;break}if(he===-1)break}let Ie=_[he];Ie&&Ie.connect(me)}}let $=new D,ie=new D;function G(J,le,me){$.setFromMatrixPosition(le.matrixWorld),ie.setFromMatrixPosition(me.matrixWorld);let he=$.distanceTo(ie),Ie=le.projectionMatrix.elements,H=me.projectionMatrix.elements,te=Ie[14]/(Ie[10]-1),Q=Ie[14]/(Ie[10]+1),q=(Ie[9]+1)/Ie[5],Y=(Ie[9]-1)/Ie[5],A=(Ie[8]-1)/Ie[0],Re=(H[8]+1)/H[0],ae=te*A,Me=te*Re,ee=he/(-A+Re),Te=ee*-A;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Te),J.translateZ(ee),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ie[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let fe=te+ee,C=Q+ee,M=ae-Te,B=Me+(he-Te),K=q*Q/C*fe,se=Y*Q/C*fe;J.projectionMatrix.makePerspective(M,B,K,se,fe,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ue(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let le=J.near,me=J.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(me=v.depthFar)),b.near=I.near=R.near=le,b.far=I.far=R.far=me,(L!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,k=b.far),R.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,b.layers.mask=R.layers.mask|I.layers.mask;let he=J.parent,Ie=b.cameras;ue(b,he);for(let H=0;H<Ie.length;H++)ue(Ie[H],he);Ie.length===2?G(b,R,I):b.projectionMatrix.copy(R.projectionMatrix),de(J,b,he)};function de(J,le,me){me===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=nr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let _e=null;function Ue(J,le){if(u=le.getViewerPose(c||a),g=le,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let he=!1;me.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let te=0;te<me.length;te++){let Q=me[te],q=null;if(p!==null)q=p.getViewport(Q);else{let A=h.getViewSubImage(d,Q);q=A.viewport,te===0&&(e.setRenderTargetTextures(y,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(y))}let Y=T[te];Y===void 0&&(Y=new Dt,Y.layers.enable(te),Y.viewport=new rt,T[te]=Y),Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(q.x,q.y,q.width,q.height),te===0&&(b.matrix.copy(Y.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(Y)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let te=h.getDepthInformation(me[0]);te&&te.isValid&&te.texture&&v.init(e,te,s.renderState)}}for(let me=0;me<_.length;me++){let he=x[me],Ie=_[me];he!==null&&Ie!==void 0&&Ie.update(he,le,c||a)}_e&&_e(J,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ge=new mf;Ge.setAnimationLoop(Ue),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},Es=new Wt,e_=new at;function t_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,bh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Es.copy(x),Es.x*=-1,Es.y*=-1,Es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(Es)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;i.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));let E=_.program;i.updateUBOMapping(y,E);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function u(y){let _=h();y.__bindingPointIndex=_;let x=n.createBuffer(),E=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],x=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,R=x.length;S<R;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,b=I.length;T<b;T++){let L=I[T];if(p(L,S,T,E)===!0){let k=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],V=0;for(let X=0;X<O.length;X++){let $=O[X],ie=v($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,k+V,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,x,E){let S=y.value,R=_+"_"+x;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:E[R]=S.clone(),!0;{let I=E[R];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return E[R]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(y){let _=y.uniforms,x=0,E=16;for(let R=0,I=_.length;R<I;R++){let T=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,L=T.length;b<L;b++){let k=T[b],O=Array.isArray(k.value)?k.value:[k.value];for(let V=0,X=O.length;V<X;V++){let $=O[V],ie=v($),G=x%E,ue=G%ie.boundary,de=G+ue;x+=ue,de!==0&&E-de<ie.storage&&(x+=E-de),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=ie.storage}}}let S=x%E;return S>0&&(x+=E-S),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var yr=class{constructor(e={}){let{canvas:t=Ud(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=vi,this.toneMappingExposure=1;let x=this,E=!1,S=0,R=0,I=null,T=-1,b=null,L=new rt,k=new rt,O=null,V=new Je(0),X=0,$=t.width,ie=t.height,G=1,ue=null,de=null,_e=new rt(0,0,$,ie),Ue=new rt(0,0,$,ie),Ge=!1,J=new or,le=!1,me=!1;this.transmissionResolutionScale=1;let he=new at,Ie=new at,H=new D,te=new rt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Y(){return I===null?G:1}let A=i;function Re(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),A===null){let N="webgl2";if(A=Re(N,w),A===null)throw Re(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,Me,ee,Te,fe,C,M,B,K,se,j,Pe,ge,Se,Ke,ce,Ee,Ne,Oe,Ae,je,qe,_t,U;function ve(){ae=new yv(A),ae.init(),qe=new Kx(A,ae),Me=new fv(A,ae,e,qe),ee=new Zx(A,ae),Me.reverseDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),Te=new Sv(A),fe=new Fx,C=new Jx(A,ae,ee,fe,Me,qe,Te),M=new mv(x),B=new _v(x),K=new Rm(A),_t=new uv(A,K),se=new bv(A,K,Te,_t),j=new Tv(A,se,K,Te),Oe=new wv(A,Me,C),ce=new pv(fe),Pe=new Nx(x,M,B,ae,Me,_t,ce),ge=new t_(x,fe),Se=new Bx,Ke=new Wx(ae),Ne=new hv(x,M,B,ee,j,p,l),Ee=new qx(x,j,Me),U=new n_(A,Te,Me,ee),Ae=new dv(A,ae,Te),je=new Mv(A,ae,Te),Te.programs=Pe.programs,x.capabilities=Me,x.extensions=ae,x.properties=fe,x.renderLists=Se,x.shadowMap=Ee,x.state=ee,x.info=Te}ve();let Z=new kh(x,A);this.xr=Z,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize($,ie,!1))},this.getSize=function(w){return w.set($,ie)},this.setSize=function(w,N,z=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,ie=N,t.width=Math.floor(w*G),t.height=Math.floor(N*G),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set($*G,ie*G).floor()},this.setDrawingBufferSize=function(w,N,z){$=w,ie=N,G=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,N,z,W){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,N,z,W),ee.viewport(L.copy(_e).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,N,z,W){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,N,z,W),ee.scissor(k.copy(Ue).multiplyScalar(G).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){ee.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){de=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let W=0;if(w){let F=!1;if(I!==null){let oe=I.texture.format;F=oe===rl||oe===sl||oe===il}if(F){let oe=I.texture.type,xe=oe===jn||oe===Vi||oe===mr||oe===Ss||oe===tl||oe===nl,we=Ne.getClearColor(),Ce=Ne.getClearAlpha(),Be=we.r,ke=we.g,Le=we.b;xe?(g[0]=Be,g[1]=ke,g[2]=Le,g[3]=Ce,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Be,v[1]=ke,v[2]=Le,v[3]=Ce,A.clearBufferiv(A.COLOR,0,v))}else W|=A.COLOR_BUFFER_BIT}N&&(W|=A.DEPTH_BUFFER_BIT),z&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ne.dispose(),Se.dispose(),Ke.dispose(),fe.dispose(),M.dispose(),B.dispose(),j.dispose(),_t.dispose(),U.dispose(),Pe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",uu),Z.removeEventListener("sessionend",du),Qi.stop()};function ne(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Te.autoReset,N=Ee.enabled,z=Ee.autoUpdate,W=Ee.needsUpdate,F=Ee.type;ve(),Te.autoReset=w,Ee.enabled=N,Ee.autoUpdate=z,Ee.needsUpdate=W,Ee.type=F}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let N=w.target;N.removeEventListener("dispose",Xe),Et(N)}function Et(w){Xt(w),fe.remove(w)}function Xt(w){let N=fe.get(w).programs;N!==void 0&&(N.forEach(function(z){Pe.releaseProgram(z)}),w.isShaderMaterial&&Pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,W,F,oe){N===null&&(N=Q);let xe=F.isMesh&&F.matrixWorld.determinant()<0,we=rp(w,N,z,W,F);ee.setMaterial(W,xe);let Ce=z.index,Be=1;if(W.wireframe===!0){if(Ce=se.getWireframeAttribute(z),Ce===void 0)return;Be=2}let ke=z.drawRange,Le=z.attributes.position,tt=ke.start*Be,ut=(ke.start+ke.count)*Be;oe!==null&&(tt=Math.max(tt,oe.start*Be),ut=Math.min(ut,(oe.start+oe.count)*Be)),Ce!==null?(tt=Math.max(tt,0),ut=Math.min(ut,Ce.count)):Le!=null&&(tt=Math.max(tt,0),ut=Math.min(ut,Le.count));let It=ut-tt;if(It<0||It===1/0)return;_t.setup(F,W,we,z,Ce);let At,st=Ae;if(Ce!==null&&(At=K.get(Ce),st=je,st.setIndex(At)),F.isMesh)W.wireframe===!0?(ee.setLineWidth(W.wireframeLinewidth*Y()),st.setMode(A.LINES)):st.setMode(A.TRIANGLES);else if(F.isLine){let De=W.linewidth;De===void 0&&(De=1),ee.setLineWidth(De*Y()),F.isLineSegments?st.setMode(A.LINES):F.isLineLoop?st.setMode(A.LINE_LOOP):st.setMode(A.LINE_STRIP)}else F.isPoints?st.setMode(A.POINTS):F.isSprite&&st.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let De=F._multiDrawStarts,Gt=F._multiDrawCounts,dt=F._multiDrawCount,Pn=Ce?K.get(Ce).bytesPerElement:1,Ns=fe.get(W).currentProgram.getUniforms();for(let cn=0;cn<dt;cn++)Ns.setValue(A,"_gl_DrawID",cn),st.render(De[cn]/Pn,Gt[cn])}else if(F.isInstancedMesh)st.renderInstances(tt,It,F.count);else if(z.isInstancedBufferGeometry){let De=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Gt=Math.min(z.instanceCount,De);st.renderInstances(tt,It,Gt)}else st.render(tt,It)};function pt(w,N,z){w.transparent===!0&&w.side===Ct&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,Ga(w,N,z),w.side=di,w.needsUpdate=!0,Ga(w,N,z),w.side=Ct):Ga(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),f=Ke.get(z),f.init(N),_.push(f),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let we=oe[xe];pt(we,z,F),W.add(we)}else pt(oe,z,F),W.add(oe)}),f=_.pop(),W},this.compileAsync=function(w,N,z=null){let W=this.compile(w,N,z);return new Promise(F=>{function oe(){if(W.forEach(function(xe){fe.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){F(w);return}setTimeout(oe,10)}ae.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Rn=null;function si(w){Rn&&Rn(w)}function uu(){Qi.stop()}function du(){Qi.start()}let Qi=new mf;Qi.setAnimationLoop(si),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){Rn=w,Z.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},Z.addEventListener("sessionstart",uu),Z.addEventListener("sessionend",du),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,I),f=Ke.get(w,_.length),f.init(N),_.push(f),Ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(Ie),me=this.localClippingEnabled,le=ce.init(this.clippingPlanes,me),m=Se.get(w,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&fc(oe,N,-1/0,x.sortObjects)}fc(w,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ue,de),q=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,q&&Ne.addToRenderList(m,w),this.info.render.frame++,le===!0&&ce.beginShadows();let z=f.state.shadowsArray;Ee.render(z,w,N),le===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let oe=N.cameras;if(F.length>0)for(let xe=0,we=oe.length;xe<we;xe++){let Ce=oe[xe];pu(W,F,w,Ce)}q&&Ne.render(w);for(let xe=0,we=oe.length;xe<we;xe++){let Ce=oe[xe];fu(m,w,Ce,Ce.viewport)}}else F.length>0&&pu(W,F,w,N),q&&Ne.render(w),fu(m,w,N);I!==null&&R===0&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,N),_t.resetDefaultState(),T=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],le===!0&&ce.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function fc(w,N,z,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){W&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let xe=j.update(w),we=w.material;we.visible&&m.push(w,xe,we,z,te.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let xe=j.update(w),we=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),te.copy(xe.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(we)){let Ce=xe.groups;for(let Be=0,ke=Ce.length;Be<ke;Be++){let Le=Ce[Be],tt=we[Le.materialIndex];tt&&tt.visible&&m.push(w,xe,tt,z,te.z,Le)}}else we.visible&&m.push(w,xe,we,z,te.z,null)}}let oe=w.children;for(let xe=0,we=oe.length;xe<we;xe++)fc(oe[xe],N,z,W)}function fu(w,N,z,W){let F=w.opaque,oe=w.transmissive,xe=w.transparent;f.setupLightsView(z),le===!0&&ce.setGlobalState(x.clippingPlanes,z),W&&ee.viewport(L.copy(W)),F.length>0&&Ha(F,N,z),oe.length>0&&Ha(oe,N,z),xe.length>0&&Ha(xe,N,z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function pu(w,N,z,W){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?gr:jn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let oe=f.state.transmissionRenderTarget[W.id],xe=W.viewport||L;oe.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let we=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(V),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),q&&Ne.render(z);let Ce=x.toneMapping;x.toneMapping=vi;let Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),le===!0&&ce.setGlobalState(x.clippingPlanes,W),Ha(w,z,W),C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Le=0,tt=N.length;Le<tt;Le++){let ut=N[Le],It=ut.object,At=ut.geometry,st=ut.material,De=ut.group;if(st.side===Ct&&It.layers.test(W.layers)){let Gt=st.side;st.side=sn,st.needsUpdate=!0,mu(It,z,W,At,st,De),st.side=Gt,st.needsUpdate=!0,ke=!0}}ke===!0&&(C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe))}x.setRenderTarget(we),x.setClearColor(V,X),Be!==void 0&&(W.viewport=Be),x.toneMapping=Ce}function Ha(w,N,z){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,oe=w.length;F<oe;F++){let xe=w[F],we=xe.object,Ce=xe.geometry,Be=W===null?xe.material:W,ke=xe.group;we.layers.test(z.layers)&&mu(we,N,z,Ce,Be,ke)}}function mu(w,N,z,W,F,oe){w.onBeforeRender(x,N,z,W,F,oe),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,N,z,W,w,oe),F.transparent===!0&&F.side===Ct&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,x.renderBufferDirect(z,N,W,F,w,oe),F.side=di,F.needsUpdate=!0,x.renderBufferDirect(z,N,W,F,w,oe),F.side=Ct):x.renderBufferDirect(z,N,W,F,w,oe),w.onAfterRender(x,N,z,W,F,oe)}function Ga(w,N,z){N.isScene!==!0&&(N=Q);let W=fe.get(w),F=f.state.lights,oe=f.state.shadowsArray,xe=F.state.version,we=Pe.getParameters(w,F.state,oe,N,z),Ce=Pe.getProgramCacheKey(we),Be=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",Xe),Be=new Map,W.programs=Be);let ke=Be.get(Ce);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===xe)return vu(w,we),ke}else we.uniforms=Pe.getUniforms(w),w.onBeforeCompile(we,x),ke=Pe.acquireProgram(we,Ce),Be.set(Ce,ke),W.uniforms=we.uniforms;let Le=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=ce.uniform),vu(w,we),W.needsLights=op(w),W.lightsStateVersion=xe,W.needsLights&&(Le.ambientLightColor.value=F.state.ambient,Le.lightProbe.value=F.state.probe,Le.directionalLights.value=F.state.directional,Le.directionalLightShadows.value=F.state.directionalShadow,Le.spotLights.value=F.state.spot,Le.spotLightShadows.value=F.state.spotShadow,Le.rectAreaLights.value=F.state.rectArea,Le.ltc_1.value=F.state.rectAreaLTC1,Le.ltc_2.value=F.state.rectAreaLTC2,Le.pointLights.value=F.state.point,Le.pointLightShadows.value=F.state.pointShadow,Le.hemisphereLights.value=F.state.hemi,Le.directionalShadowMap.value=F.state.directionalShadowMap,Le.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Le.spotShadowMap.value=F.state.spotShadowMap,Le.spotLightMatrix.value=F.state.spotLightMatrix,Le.spotLightMap.value=F.state.spotLightMap,Le.pointShadowMap.value=F.state.pointShadowMap,Le.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function gu(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function vu(w,N){let z=fe.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function rp(w,N,z,W,F){N.isScene!==!0&&(N=Q),C.resetTextureUnits();let oe=N.fog,xe=W.isMeshStandardMaterial?N.environment:null,we=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hs,Ce=(W.isMeshStandardMaterial?B:M).get(W.envMap||xe),Be=W.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,ke=!!z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!z.morphAttributes.position,tt=!!z.morphAttributes.normal,ut=!!z.morphAttributes.color,It=vi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=x.toneMapping);let At=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=At!==void 0?At.length:0,De=fe.get(W),Gt=f.state.lights;if(le===!0&&(me===!0||w!==b)){let jt=w===b&&W.id===T;ce.setState(W,w,jt)}let dt=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Gt.state.version||De.outputColorSpace!==we||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==Ce||W.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ce.numPlanes||De.numIntersection!==ce.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==ke||De.morphTargets!==Le||De.morphNormals!==tt||De.morphColors!==ut||De.toneMapping!==It||De.morphTargetsCount!==st)&&(dt=!0):(dt=!0,De.__version=W.version);let Pn=De.currentProgram;dt===!0&&(Pn=Ga(W,N,F));let Ns=!1,cn=!1,Ur=!1,bt=Pn.getUniforms(),Mn=De.uniforms;if(ee.useProgram(Pn.program)&&(Ns=!0,cn=!0,Ur=!0),W.id!==T&&(T=W.id,cn=!0),Ns||b!==w){ee.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),Fd(he),Od(he),bt.setValue(A,"projectionMatrix",he)):bt.setValue(A,"projectionMatrix",w.projectionMatrix),bt.setValue(A,"viewMatrix",w.matrixWorldInverse);let an=bt.map.cameraPosition;an!==void 0&&an.setValue(A,H.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,cn=!0,Ur=!0)}if(F.isSkinnedMesh){bt.setOptional(A,F,"bindMatrix"),bt.setOptional(A,F,"bindMatrixInverse");let jt=F.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),bt.setValue(A,"boneTexture",jt.boneTexture,C))}F.isBatchedMesh&&(bt.setOptional(A,F,"batchingTexture"),bt.setValue(A,"batchingTexture",F._matricesTexture,C),bt.setOptional(A,F,"batchingIdTexture"),bt.setValue(A,"batchingIdTexture",F._indirectTexture,C),bt.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(A,"batchingColorTexture",F._colorsTexture,C));let Sn=z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&Oe.update(F,z,Pn),(cn||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,bt.setValue(A,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Mn.envMap.value=Ce,Mn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Mn.envMapIntensity.value=N.environmentIntensity),cn&&(bt.setValue(A,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&ap(Mn,Ur),oe&&W.fog===!0&&ge.refreshFogUniforms(Mn,oe),ge.refreshMaterialUniforms(Mn,W,G,ie,f.state.transmissionRenderTarget[w.id]),_r.upload(A,gu(De),Mn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(A,gu(De),Mn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(A,"center",F.center),bt.setValue(A,"modelViewMatrix",F.modelViewMatrix),bt.setValue(A,"normalMatrix",F.normalMatrix),bt.setValue(A,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let jt=W.uniformsGroups;for(let an=0,pc=jt.length;an<pc;an++){let es=jt[an];U.update(es,Pn),U.bind(es,Pn)}}return Pn}function ap(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function op(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,z){fe.get(w.texture).__webglTexture=N,fe.get(w.depthTexture).__webglTexture=z;let W=fe.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=z===void 0,W.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let z=fe.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let lp=A.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){I=w,S=N,R=z;let W=!0,F=null,oe=!1,xe=!1;if(w){let Ce=fe.get(w);if(Ce.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(Ce.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ce.__hasExternalTextures)C.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Le=w.depthTexture;if(Ce.__boundDepthTexture!==Le){if(Le!==null&&fe.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);let ke=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?F=ke[N][z]:F=ke[N],oe=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?F=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?F=ke[z]:F=ke,L.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else L.copy(_e).multiplyScalar(G).floor(),k.copy(Ue).multiplyScalar(G).floor(),O=Ge;if(z!==0&&(F=lp),ee.bindFramebuffer(A.FRAMEBUFFER,F)&&W&&ee.drawBuffers(w,F),ee.viewport(L),ee.scissor(k),ee.setScissorTest(O),oe){let Ce=fe.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,z)}else if(xe){let Ce=fe.get(w.texture),Be=N;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ce.__webglTexture,z,Be)}else if(w!==null&&z!==0){let Ce=fe.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ce.__webglTexture,z)}T=-1},this.readRenderTargetPixels=function(w,N,z,W,F,oe,xe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){ee.bindFramebuffer(A.FRAMEBUFFER,we);try{let Ce=w.texture,Be=Ce.format,ke=Ce.type;if(!Me.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&z>=0&&z<=w.height-F&&A.readPixels(N,z,W,F,qe.convert(Be),qe.convert(ke),oe)}finally{let Ce=I!==null?fe.get(I).__webglFramebuffer:null;ee.bindFramebuffer(A.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,W,F,oe,xe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){let Ce=w.texture,Be=Ce.format,ke=Ce.type;if(!Me.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-W&&z>=0&&z<=w.height-F){ee.bindFramebuffer(A.FRAMEBUFFER,we);let Le=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Le),A.bufferData(A.PIXEL_PACK_BUFFER,oe.byteLength,A.STREAM_READ),A.readPixels(N,z,W,F,qe.convert(Be),qe.convert(ke),0);let tt=I!==null?fe.get(I).__webglFramebuffer:null;ee.bindFramebuffer(A.FRAMEBUFFER,tt);let ut=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Nd(A,ut,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Le),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,oe),A.deleteBuffer(Le),A.deleteSync(ut),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,z=0){w.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-z),F=Math.floor(w.image.width*W),oe=Math.floor(w.image.height*W),xe=N!==null?N.x:0,we=N!==null?N.y:0;C.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,xe,we,F,oe),ee.unbindTexture()};let cp=A.createFramebuffer(),hp=A.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,W=null,F=0,oe=null){w.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],N=arguments[2],oe=arguments[3]||0,z=null),oe===null&&(F!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let xe,we,Ce,Be,ke,Le,tt,ut,It,At=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(z!==null)xe=z.max.x-z.min.x,we=z.max.y-z.min.y,Ce=z.isBox3?z.max.z-z.min.z:1,Be=z.min.x,ke=z.min.y,Le=z.isBox3?z.min.z:0;else{let Sn=Math.pow(2,-F);xe=Math.floor(At.width*Sn),we=Math.floor(At.height*Sn),w.isDataArrayTexture?Ce=At.depth:w.isData3DTexture?Ce=Math.floor(At.depth*Sn):Ce=1,Be=0,ke=0,Le=0}W!==null?(tt=W.x,ut=W.y,It=W.z):(tt=0,ut=0,It=0);let st=qe.convert(N.format),De=qe.convert(N.type),Gt;N.isData3DTexture?(C.setTexture3D(N,0),Gt=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Gt=A.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Gt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);let dt=A.getParameter(A.UNPACK_ROW_LENGTH),Pn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ns=A.getParameter(A.UNPACK_SKIP_PIXELS),cn=A.getParameter(A.UNPACK_SKIP_ROWS),Ur=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,At.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,At.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,ke),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Le);let bt=w.isDataArrayTexture||w.isData3DTexture,Mn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Sn=fe.get(w),jt=fe.get(N),an=fe.get(Sn.__renderTarget),pc=fe.get(jt.__renderTarget);ee.bindFramebuffer(A.READ_FRAMEBUFFER,an.__webglFramebuffer),ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,pc.__webglFramebuffer);for(let es=0;es<Ce;es++)bt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,F,Le+es),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,fe.get(N).__webglTexture,oe,It+es)),A.blitFramebuffer(Be,ke,xe,we,tt,ut,xe,we,A.DEPTH_BUFFER_BIT,A.NEAREST);ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||fe.has(w)){let Sn=fe.get(w),jt=fe.get(N);ee.bindFramebuffer(A.READ_FRAMEBUFFER,cp),ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,hp);for(let an=0;an<Ce;an++)bt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Sn.__webglTexture,F,Le+an):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Sn.__webglTexture,F),Mn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,oe,It+an):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,oe),F!==0?A.blitFramebuffer(Be,ke,xe,we,tt,ut,xe,we,A.COLOR_BUFFER_BIT,A.NEAREST):Mn?A.copyTexSubImage3D(Gt,oe,tt,ut,It+an,Be,ke,xe,we):A.copyTexSubImage2D(Gt,oe,tt,ut,Be,ke,xe,we);ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Mn?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(Gt,oe,tt,ut,It,xe,we,Ce,st,De,At.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Gt,oe,tt,ut,It,xe,we,Ce,st,At.data):A.texSubImage3D(Gt,oe,tt,ut,It,xe,we,Ce,st,De,At):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,oe,tt,ut,xe,we,st,De,At.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,oe,tt,ut,At.width,At.height,st,At.data):A.texSubImage2D(A.TEXTURE_2D,oe,tt,ut,xe,we,st,De,At);A.pixelStorei(A.UNPACK_ROW_LENGTH,dt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Pn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ns),A.pixelStorei(A.UNPACK_SKIP_ROWS,cn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ur),oe===0&&N.generateMipmaps&&A.generateMipmap(Gt),ee.unbindTexture()},this.copyTextureToTexture3D=function(w,N,z=null,W=null,F=0){return w.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,W=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,z,W,F)},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){S=0,R=0,I=null,ee.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var xt=Math.PI,ot=xt*2,ti=(n,e,t)=>new D(n,e,t),Vh=new Map,Hh=new Map,He=(n,e=.63,t=0,i={})=>new pa({color:n,roughness:e,metalness:t,...i});function Wh(n,e){return Hh.has(n)||Hh.set(n,e()),Hh.get(n)}function Mr(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function $t(n,e,t,i,s=0,r=0){let a=document.createElement("canvas");a.width=n,a.height=e;let o=a.getContext("2d",{willReadFrequently:!0}),l=Mr(t);if(i(o,l,n,e),s){let u=o.getImageData(0,0,n,e),h=u.data;for(let d=0,p=0;d<e;d++){let g=r*((d%4===0?-1:d%4===1?.7:0)+(l()-.5)*.4);for(let v=0;v<n;v++,p+=4){let m=s*(l()+l()-1)+g+r*(v%4===0?-.82:v%4===1?.55:0);h[p]+=m,h[p+1]+=m,h[p+2]+=m}}o.putImageData(u,0,0)}let c=new mi(a);return c.colorSpace=Mt,c.anisotropy=8,c.wrapS=c.wrapT=Wn,c}function ze(n,e,t,...i){n.strokeStyle=e,n.lineWidth=t,n.beginPath(),i.forEach(([s,r],a)=>a?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()}function Qe(n,e,t,i,s,r,a=1e3,o='"KaiTi","STKaiti","SimSun","Microsoft YaHei",serif',l=700){n.textAlign="center",n.textBaseline="middle",n.fillStyle=r,n.font=l+" "+s+"px "+o,n.fillText(e,t,i,a)}function yi(n,e,...t){n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fillStyle=e,n.fill()}function mn(n,e,t,i,s,r,a){n.fillStyle=r;for(let o=0;o<s;o++){let l=e()*t,c=e()*i,u=e()*e()*a;n.fillRect(l,c,u,e()*.85*u+.15)}}function ln(n,e,t,i,s,r,a,o){for(let l=0;l<s;l++){let c=e()*t,u=e()*i,h=a+(o-a)*e(),d=n.createRadialGradient(c,u,0,c,u,h);d.addColorStop(0,r),d.addColorStop(1,r.slice(0,7)+"00"),n.fillStyle=d,n.fillRect(c-h,u-h,h*2,h*2)}}function Tf(n,e,t,i){let s=[n,e,t],r=Math.min(i,n*.498,e*.498,t*.498);if(!r)return new pi(n,e,t);let a=new pi(n,e,t,5,5,5),{position:o,normal:l,uv:c}=a.attributes,u=[-1,-.44,0,0,.44,1],h=ti(),d=ti(),p=ti();for(let g=0;g<o.count;g++){p.fromBufferAttribute(l,g);for(let v=0;v<3;v++){let m=s[v]/2,f=Math.round(5*(o.getComponent(g,v)/s[v]+.5));h.setComponent(v,(f<3?-1:1)*(m-r)),d.setComponent(v,u[f])}d.normalize(),h.addScaledVector(d,r),o.setXYZ(g,h.x,h.y,h.z),l.setXYZ(g,d.x,d.y,d.z),c.setXY(g,.5+(p.x?-p.x*h.z/t:p.z?p.z*h.x/n:h.x/n),.5+(p.y?-p.y*h.z/t:h.y/e))}return a}function Gi(n,e,t=.55){let i=new hr(n,{depth:e-2*t,bevelEnabled:t>0,bevelSegments:2,curveSegments:9,bevelSize:t,bevelThickness:t});i.translate(0,0,-(e-2*t)/2),i.computeBoundingBox();let s=i.boundingBox,{position:r,uv:a}=i.attributes;for(let o=0;o<r.count;o++)a.setXY(o,(r.getX(o)-s.min.x)/(s.max.x-s.min.x),(r.getY(o)-s.min.y)/(s.max.y-s.min.y));return i.rotateX(-xt*.5)}function Ps(n){let e=new gs;return n.forEach(([t,i],s)=>s?e.lineTo(t,-i):e.moveTo(t,-i)),e.closePath(),e}var kl=class{constructor(){this.pieces=new Map}add(e,t,i=0,s=0,r=0,a=0,o=0,l=0){(a||o||l)&&e.applyMatrix4(new at().makeRotationFromEuler(new Wt(a,o,l,"YXZ"))),e.translate(i,s,r),this.pieces.has(t)||this.pieces.set(t,[]),this.pieces.get(t).push(e)}box(e,t,i,s,r,a,o,l,c=0,u=0,h=0){this.add(Tf(t,i,s,r),e,a,o,l,c,u,h)}round(e,t,i,s,r,a,o=0,l=0,c=t){this.add(new ms(t,c,i,24),e,s,r,a,o,0,l)}ring(e,t,i,s,r,a,o=-xt/2,l=0,c=0){this.add(new fa(t,i,8,32),e,s,r,a,o,l,c)}wire(e,t,i,s=18,r=!1,a=8){this.add(new xs(new Jn(t.map(o=>ti(...o)),r),s,i,a,r),e)}finish(e){let t=new dn;t.name="prop."+e;for(let[r,a]of this.pieces){let o=0,l=0;for(let f of a)o+=f.attributes.position.count,l+=f.index?.count??f.attributes.position.count;let c=new Float32Array(o*3),u=new Float32Array(o*3),h=new Float32Array(o*2),d=o>65535?new Uint32Array(l):new Uint16Array(l),p=0,g=0;for(let f of a){let y=f.attributes;if(c.set(y.position.array,p*3),u.set(y.normal.array,p*3),h.set(y.uv.array,p*2),r.userData.patina){let _=r.userData.patina;for(let x=p;x<p+y.position.count;x++){let E=x*3;h[x*2]=(c[E]+c[E+1]*.66)/_+.52,h[x*2+1]=(c[E+2]-c[E+1]*.79)/_+.38}}if(f.index)for(let _ of f.index.array)d[g++]=p+_;else for(let _=0;_<y.position.count;_++)d[g++]=p+_;p+=y.position.count,f.dispose()}let v=new wt;for(let[f,y,_]of[["position",c,3],["normal",u,3],["uv",h,2]])v.setAttribute(f,new Rt(y,_));v.setIndex(new Rt(d,1));let m=new Tt(v,r);m.castShadow=m.receiveShadow=!0,m.name=e+"."+(r.name||t.children.length),t.add(m)}let i=new En().setFromObject(t),s=i.getCenter(ti());for(let r of t.children){let a=r.geometry;a.translate(-s.x,-i.min.y,-s.z),a.scale(.001,.001,.001),a.computeBoundingSphere()}return t}};function i_(){return Wh("brass",()=>{let n=$t(512,512,175,(t,i,s,r)=>{t.fillStyle="#be985c",t.fillRect(0,0,s,r),ln(t,i,s,r,96,"#60382388",6,64),ln(t,i,s,r,48,"#ffecb083",8,49);for(let a=0;a<238;a++){let o=s*i(),l=r*i(),c=2+i()**3*22;t.fillStyle=i()<.76?"#582c1e94":"#24575392";for(let u=0;u<65;u++){let h=i()*ot,d=i()*c;t.fillRect(o+Math.cos(h)*d,l+Math.sin(h)*d,1+i()*2.8,1+i()*2.8)}}for(let a=0;a<850;a++){let o=s*i(),l=r*i(),c=i()*xt,u=i()**3*45+2;ze(t,i()<.6?"#fff3c581":"#34170663",i()*.85+.32,[o,l],[o+Math.sin(c)*u,l+Math.cos(c)*u])}mn(t,i,s,r,2300,"#30150389",2),mn(t,i,s,r,390,"#fff6c5be",1.8)},26);n.wrapS=n.wrapT=qn;let e=He(16773082,.39,.69,{map:n,bumpMap:n,bumpScale:21e-5,envMapIntensity:1.3});return e.name="aged-brass",e.userData.patina=93,e})}function Sr(){let n=i_(),e=He(16768924,.25,.8,{map:n.map,envMapIntensity:1.38});e.userData.patina=78,e.name="brushed-gold";let t=He(12039338,.31,.73,{envMapIntensity:1.33,bumpMap:n.map,bumpScale:18e-5});t.name="steel",t.userData.patina=43;let i=He(4666409,.53,.55);return i.name="oxide",{aged:n,shine:e,steel:t,dark:i}}function s_(n){return $t(768,1024,n?1903:1904,(e,t,i,s)=>{e.fillStyle="#81303b",e.fillRect(0,0,i,s),ln(e,t,i,s,126,"#400e22a8",16,135),ln(e,t,i,s,72,"#d4583e55",8,93);let r=e.createLinearGradient(0,0,i,0);for(let[o,l]of[[0,"#371224c2"],[.031,"#ffd17639"],[.046,"#32142291"],[.056,"#170517b9"],[.066,"#f9b7834a"],[.094,"#530e1105"],[.978,"#3911111e"],[1,"#fbaa7c40"]])r.addColorStop(o,l);e.fillStyle=r,e.fillRect(0,0,i,s),e.strokeStyle="#e6ac6891",e.lineWidth=3,e.strokeRect(70,34,i-102,s-68),e.lineWidth=1.4,e.strokeRect(78,42,i-118,s-84);for(let o of[73,i-35])for(let l of[37,s-37])e.save(),e.translate(o,l),e.scale(o>380?-1:1,l>512?-1:1),ze(e,"#e7b479c4",3,[0,43],[11,43],[11,11],[43,11],[43,0]),yi(e,"#d49d64cb",[25,33],[32,21],[39,33],[32,45]),e.restore();e.setLineDash([10,8]),ze(e,"#d6a57597",2,[26,1],[26,s]),e.setLineDash([]),e.save(),e.translate(642,792),e.rotate(.43),e.scale(1,.95);for(let o=0;o<6;o++)e.beginPath(),e.arc(0,0,133+t()*5,.2+o*.08,4.6),e.strokeStyle="#38122030",e.lineWidth=1+t()*3,e.stroke();e.restore();for(let o=0;o<360;o++){let l=t()*i,c=t()*s,u=2+t()**4*86;ze(e,t()<.7?"#f5c79b4f":"#270a18a1",.5+t()*1.3,[l,c],[l-u*.55,c+u*.54],[l-u*.82,c+u])}e.save(),e.translate(400,683),e.strokeStyle="#dfac69a2",e.lineWidth=4,e.beginPath(),e.arc(0,0,104,0,ot),e.stroke(),e.lineWidth=1.7,e.beginPath(),e.arc(0,0,96,0,ot),e.stroke();for(let o of[-.58,.58])e.beginPath(),e.ellipse(0,0,79,29,o,0,ot),e.stroke();let a="#ebbb7ead";if(yi(e,"#75323a",[-12,-47],[-12,-18],[-45,43],[45,43],[12,-18],[12,-47]),ze(e,a,5,[-20,-47],[20,-47]),ze(e,a,5,[-12,-47],[-12,-18],[-45,43],[45,43],[12,-18],[12,-47]),yi(e,a,[-25,17],[0,13],[23,17],[33,36],[-33,36]),e.restore(),Qe(e,"\u7406 \u5DE5 \u9644 \u4E2D   \xB7   \u5316 \u5B66 \u6559 \u7814 \u7EC4",401,866,31,"#efbf81be",495),ze(e,"#d9b07482",2,[219,905],[586,905]),n){e.save(),e.translate(404,306),e.rotate(-.023);let o=[],l=270,c=133;for(let h=0;h<4;h++){let d=[[-l,-c],[l-6,-c],[l,c],[-l,c-4]][h],p=[[l-6,-c],[l,c],[-l,c-4],[-l,-c]][h];for(let g=0;g<55;g++){let v=g/55;o.push([d[0]*(1-v)+p[0]*v+t()*5,d[1]*(1-v)+p[1]*v+t()*6+(t()<.1?t()*7:0)])}}e.shadowColor="#1c0605da",e.shadowOffsetY=6,e.shadowBlur=13,yi(e,"#edd1a1",...o),e.shadowColor="transparent",e.clip(),ln(e,t,l*2,c*2,43,"#ab5f2777",9,67);let u=e.createLinearGradient(0,-c,0,c);for(let[h,d]of[[0,"#69321c9a"],[.08,"#85431d1c"],[.42,"#fff4c962"],[.88,"#f6d39b39"],[1,"#8a492a9d"]])u.addColorStop(h,d);e.fillStyle=u,e.fillRect(-l,-c,2*l,2*c),e.strokeStyle="#a35239",e.lineWidth=4,e.strokeRect(-l+15,-c+17,2*l-30,2*c-34),e.lineWidth=1.5,e.strokeRect(-l+22,-c+24,2*l-44,2*c-48),ze(e,"#954636",2,[-246,52],[246,52]),Qe(e,"\u5907\u8BFE\u7B14\u8BB0",0,-25,113,"#231e23",456),Qe(e,"\u9AD8 \u4E09 \u5316 \u5B66    /    \u7B2C 17 \u518C",-26,83,32,"#41332e",390),e.restore(),e.save(),e.translate(617,435),e.rotate(-.19),e.globalAlpha=.77,e.strokeStyle="#b8281d",e.lineWidth=6,e.beginPath(),e.arc(0,0,68,0,ot),e.stroke(),e.lineWidth=1.5,e.beginPath(),e.arc(0,0,59,0,ot),e.stroke(),Qe(e,"\u6559\u52A1",0,-23,42,"#a52119",98),Qe(e,"\u5B58\u6863",0,21,42,"#a52119",98),e.restore()}for(let o of[0,1,2,3]){e.save(),e.translate(o===1||o===2?i:0,o>=2?s:0),e.rotate(o*xt*.5);let l=o%2?s:i;for(let c=0;c<890;c++){let u=t()*l,h=Math.min(u,l-u),d=t()**4*(8+55*Math.exp(-h/30));ze(e,t()<.77?"#efc89090":"#39151380",.4+t()*2.5,[u,d],[u+t()*15,d+t()*3])}e.restore()}mn(e,t,i,s,5800,"#31162647",3.7),mn(e,t,i,s,5100,"#f7be7b5e",3.4)},25,8)}function r_(n){let e=He(8664899,.74),t=He(11235155,.78),i=g=>{let v=s_(g);return He(16777215,.73,0,{map:v,bumpMap:v,bumpScale:16e-5})},s=i(!0),r=i(!1),a=He(14730385,.97),o=$t(512,96,21,(g,v,m,f)=>{g.fillStyle="#d9bc8a",g.fillRect(0,0,m,f);for(let y=0;y<f;y++){let _=Math.round(130+v()*88);g.fillStyle="rgba("+_+","+(_-28)+","+(_-70)+",.72)",g.fillRect(0,y,m,1)}ln(g,v,m,f,110,"#78411154",3,39);for(let y=0;y<62;y++){let _=m*v(),x=f*v();ze(g,"#fff3cc66",v()+.5,[_,x],[_+v()*175,x-v()*2])}},14),l=He(16776171,.86,0,{map:o,bumpMap:o,bumpScale:21e-5}),c=He(16777215,.94,0,{map:$t(512,640,76,(g,v,m,f)=>{g.fillStyle="#e8d6af",g.fillRect(0,0,m,f);for(let y=39;y<633;y+=29)ze(g,"#606a6b83",1.5,[0,y],[m,y]);ze(g,"#824c3888",1.5,[435,0],[435,f]),ze(g,"#93423199",2,[442,0],[442,f]),ln(g,v,m,f,120,"#bc672d55",8,47);for(let y of[51,201,392,573])g.fillStyle="#785033",g.beginPath(),g.arc(481,y,9,0,ot),g.fill();Qe(g,"17",469,612,27,"#814939",60)},24)});n.box(e,253,3.9,346,1.55,0,1.95,0),n.box(e,253,4,346,1.7,0,33,0),n.box(s,250.6,.45,343.7,.2,.1,35,0),n.box(r,250.6,.45,343.7,.2,.1,0,0,xt),n.box(a,242,27.3,335,1,-1.5,17.5,0);let u=Mr(402);for(let g=0;g<8;g++){let v=5.64+g*3.36;n.box(l,243+2*u(),3.38,335+3*u(),.35,-.5+u(),v,u()*2-.8,0,(u()-.5)*.0054)}[[.056,6.9,8,4],[-.027,13.5,12,2],[.09,20.2,6,1],[-.042,26.74,3,5]].forEach(([g,v,m,f])=>{n.box(c,245,.68,331,.31,m,v,f,0,g)});let h=He(8073786,.72,0,{bumpMap:r.map,bumpScale:28e-5}),d=(g,v,m,f,y)=>n.add(new ms(1,1,f,32).rotateX(xt/2).scale(v,m,1),g,-111.9,17.54,y);d(h,20.1,17.85,347,0);for(let g of[-163,-108,107,164]){d(e,21.2,18.35,6.2,g);for(let v of[-3,3])d(t,21.45,18.21,.76,g+v)}n.box(e,4,3.1,345,1.45,-106,34,0),n.box(t,1.2,1.1,339,.48,-104.8,35,0);let p=Ps([[19,143],[33,143],[32,185],[25,179],[18,184]]);n.add(Gi(p,.74,.23),He(9841187,.83),0,12.92)}function a_(n){let{aged:e,shine:t,steel:i,dark:s}=Sr(),r=e.clone();r.color.setHex(13230326),r.roughness=.47;let a=He(2367004,.71,.06,{bumpMap:r.map,bumpScale:25e-5}),o=He(4866876,.57,.13),l=-6.8;for(let u of[-1,1]){let h=6.1+u*1.92,d=Ps([[1.7,-1.6],[6.1,24],[11.9,59],[17.4,66.4],[9.9,69],[5.6,59],[-.6,21],[-5.2,-2.5],[-5.7,-10],[-7.6,-34],[-10.2,-66],[-13.2,-72],[-6.3,-75],[-4.4,-67],[-1.2,-35],[2.2,-13]].map(([S,R])=>[u*S,R]));n.add(Gi(d,3.85,.67),r,0,h);let p=([S,R])=>[-u*S,6.05,R],g=[[8.6,-69],[10.3,-74],[18.7,-79.8],[24,-89],[24.6,-102],[21,-116],[15,-124.5],[11.8,-126.3]];n.wire(r,g.map(p),3.15,33,!1,10);let v=[[10.2,-77.2],[16.7,-82],[20.7,-90],[21.4,-101.5],[18,-114],[13.3,-121.5],[10.2,-123.8]],m=[[7.1,-78.9],[13.6,-84.7],[17.7,-91.3],[18,-101.2],[14.4,-112.6],[10.3,-119],[8.8,-121.7]],f=S=>new Jn(S.map(([R,I])=>ti(-u*R,0,I))).getPoints(20).map(R=>[R.x,R.z]),y=(S,R)=>Ps(f(S).concat(f(R).reverse())),_=y(g,v);n.add(Gi(_,10.55,.5),r,0,6),n.add(Gi(y(v,m),11.5,.43),a,0,6);for(let S=0;S<m.length-1;S++){let R=m[S],I=m[S+1];for(let T=0;T<3;T++){let b=(T+.68)/3,L=R[0]*(1-b)+I[0]*b,k=R[1]*(1-b)+I[1]*b;n.round(o,.47,10.8,-u*L,6,k)}}n.wire(t,g.map(([S,R])=>[-u*S,11.28,R]),.56,28);let x=[[8,70],[13.4,66.7],[21,66],[27.7,70],[31.2,78],[33,96],[33.6,110],[30.9,120],[24.3,125.4],[16.4,126],[9.6,121.6],[6.6,114],[4.2,94],[4.2,80]].map(([S,R])=>[S*u,4.35,R]);n.wire(r,x,3.24,58,!0,10),n.wire(t,x.map(([S,R,I])=>[S,R+3.05,I]),.46,58,!0,6),n.wire(r,[[10.4*u,h,58],[11.7*u,(h+5)/2,62],[15.6*u,4.35,67]],3.16,12),n.wire(t,[[u*2.4,h+1.89,3],[u*5.1,h+1.89,28],[u*10.9,h+1.89,59]],.38,13,!1,6),n.wire(t,[[-u*4.3,h+1.88,-14],[-u*5.8,h+1.88,-36],[-u*9,h+1.88,-66]],.35,14,!1,6);let E=Math.max(h+1.85,7.46);n.round(s,2.19,1.1,u*11.7,E,65.2),n.round(i,1.55,.83,u*11.7,E+.77,65.2)}n.round(s,9.45,8.12,0,6.1,l),n.round(r,9.92,4.08,0,8.19,l,0,0,9.7),n.ring(t,8.64,.68,0,10.35,l),n.round(s,6.1,1.52,0,10.75,l),n.round(i,4.8,2.15,0,12.06,l,0,0,5.29),n.ring(t,4.2,.46,0,13.05,l),n.box(s,7.73,.25,1.15,.1,0,13.18,l,0,.62),n.round(r,6.6,2.75,0,1.44,l);let c=[];for(let u=0;u<=90;u++){let h=u/90,d=h*ot*7;c.push([-8.8+17.6*h,6.3+3.52*Math.cos(d),49+3.52*Math.sin(d)])}n.wire(i,c,.77,109,!1,6);for(let u of[-1,1])n.round(s,2.5,2.8,u*7.7,6,49,0,xt/2),n.ring(t,2.45,.54,u*6.2,6,49,0,xt/2)}function o_(n){let{aged:e,shine:t,steel:i,dark:s}=Sr(),r=-15;n.round(e,3.95,60,r,5.15,-10,xt/2);for(let[x,E,S]of[[-40,4.25,2.4],[-14,4.48,1.8],[6,5.4,2.2],[9,4.45,2.1],[12,5.24,1.95],[15,5.8,1.6]])n.round(e,E,S,r,5.2,x,xt/2),n.ring(t,E-.2,.48,r,5.2,x+S/2);n.round(s,2.7,.42,r,5.15,-41.25,xt/2);let a=[[2,-39],[16,-39],[16,-35],[12,-35],[12,-32],[16,-32],[16,-28],[10,-28],[10,-25],[15,-25],[15,-21],[2,-21]];n.add(Gi(Ps(a),4,.47),e,r,5.25),n.box(t,1.13,.63,17,.23,r+6.6,7.24,-30);let l=[[-1,17],[-8,15.8],[-15.2,19.4],[-16.7,26],[-12.1,32.2],[-7.2,33.4],[0,32.2],[7.2,33.4],[12.1,32.2],[16.7,26],[15.2,19.4],[8,15.8],[1,17]].slice(0,-1).map(([x,E])=>[r+x,4.91,E]);n.wire(e,l,3.03,60,!0,10),n.wire(t,l.map(([x,E,S])=>[x,E+2.85,S]),.46,58,!0,6),n.ring(i,14.6,1.68,r+7.15,6.9,39.6,-xt/2+.36,0),n.ring(i,14.5,.49,r+7.15,8.22,39.6,-xt/2+.36,0);let c=He(12093776,.89,0,{bumpMap:e.map,bumpScale:14e-5}),u=He(16777215,.85,0,{map:$t(304,576,911,(x,E,S,R)=>{x.fillStyle="#f2daa2",x.fillRect(0,0,S,R),ln(x,E,S,R,170,"#8a56274a",3,35),x.lineWidth=5,x.strokeStyle="#a23c2a",x.strokeRect(17,17,S-34,R-34),x.lineWidth=1.6,x.strokeRect(24,24,S-48,R-48),Qe(x,"\u5316 \u5B66 \u5B9E \u9A8C \u5BA4",S/2,84,37,"#4a261f",245),ze(x,"#98472e",3,[30,126],[S-30,126]),Qe(x,"\u540E\u95E8",S/2,211,121,"#2f2622",240),ze(x,"#98472e",3,[30,296],[S-30,296]),Qe(x,"03",S/2,383,111,"#933628",205,"Georgia,serif"),mn(x,E,S,R,720,"#a6652c9a",3.9)},21)}),h=Ps([[-11,-34],[11,-34],[18,-27],[18,32],[16,34],[-16,34],[-18,32],[-18,-27]]),d=new Ni;d.absarc(0,-25,2.6,0,ot,!0),h.holes.push(d);let p=25,g=2,v=-.14;n.add(Gi(h,1.75,.31),u,p,.91,g,0,v);let m=p+Math.sin(v)*25,f=g+Math.cos(v)*25;n.ring(e,3.53,.99,m,2.3,f),n.round(s,2.45,.68,m,1.55,f);let y=new Jn([[m,2,f],[m-1,5.1,f+3],[13,7.3,34],[7,10.8,37],[3,10.8,39],[3.3,5.2,41],[7.2,3.3,40],[13,4,38.8],[m-2,3.1,f+9.3],[m,2.1,f+2]].map(x=>ti(...x))),_=y.computeFrenetFrames(112,!1);for(let x=0;x<2;x++){let E=[];for(let S=0;S<=112;S++){let R=S*ot/9+x*xt,I=y.getPointAt(S/112).addScaledVector(_.normals[S],Math.cos(R)*.59).addScaledVector(_.binormals[S],Math.sin(R)*.59);E.push(I.toArray())}n.wire(c,E,.77,112,!1,6)}}function yf(n){return $t(448,672,n?71:211,(e,t,i,s)=>{let r="#165476",a="#4383a1",o="#fff2cf",l="#103957";if(e.fillStyle=o,e.fillRect(0,0,i,s),e.fillStyle=r,e.fillRect(0,0,i,87),e.fillStyle=a,e.fillRect(0,89,i,5),Qe(e,n?"\u9752  \u5C71  \u7267  \u573A":"\u7EAF\u725B\u5976\u3000\u8425\u517B\u6210\u5206\u8868",i/2,47,n?41:32,o,380),n){Qe(e,"\u7EAF\u725B\u5976",i/2,190,132,l,396,'"SimSun","Microsoft YaHei",serif'),Qe(e,"\u5E38 \u6E29 \u4FDD \u5B58    /    \u5168 \u8102",i/2,292,36,r,345),yi(e,"#94b8bb",[0,442],[0,399],[86,339],[164,385],[241,328],[371,388],[424,357],[448,388],[448,650],[0,650]),yi(e,o,[35,376],[86,339],[125,362],[89,360],[75,367],[70,362]),yi(e,o,[190,364],[241,328],[317,363],[260,354],[247,361],[231,354]),e.beginPath(),e.moveTo(0,462),e.quadraticCurveTo(143,390,270,427),e.lineTo(448,454),e.lineTo(448,666),e.lineTo(0,666),e.fillStyle=a,e.fill(),e.beginPath(),e.moveTo(0,517),e.bezierCurveTo(226,571,351,411,448,403),e.lineTo(448,672),e.lineTo(0,672),e.fillStyle=r,e.fill(),e.strokeStyle=o,e.lineWidth=8,e.beginPath(),e.moveTo(0,470),e.quadraticCurveTo(300,605,448,473),e.stroke(),e.save(),e.translate(70,390);let c=new Path2D("M57 45 L34 27 Q21 22 15 39 Q5 48 22 51 L21 86 Q19 99 37 97 L62 83 L83 94 L87 146 L107 146 L109 99 L146 109 L199 105 L213 142 L233 142 L226 100 Q248 64 236 31 Q224 11 187 16 Q127 24 104 17 Q72 10 57 45Z");e.lineWidth=4,e.fillStyle=o,e.strokeStyle=l,e.fill(c),e.stroke(c),e.save(),e.clip(c),e.fillStyle=l;for(let[u,h,d,p]of[[41,40,15,29],[38,93,17,8],[85,31,27,36],[98,55,17,17],[145,6,34,43],[173,45,18,24],[200,91,32,22],[211,33,30,17],[136,99,19,25]])e.beginPath(),e.ellipse(u,h,d,p,.28,0,ot),e.fill();e.restore(),ze(e,l,5,[228,26],[247,48],[248,94],[255,108]),yi(e,l,[25,40],[5,24],[5,39],[26,50]),yi(e,l,[52,38],[67,24],[68,34],[56,49]),e.fillStyle=o,e.beginPath(),e.arc(39,48,3,0,ot),e.fill(),e.restore(),Qe(e,"\u51C0\u542B\u91CF  250 mL",i/2,622,39,o,318,'"Microsoft YaHei",sans-serif')}else{let c=["\u9879\u76EE          \u6BCF100\u6BEB\u5347","\u80FD\u91CF            274 kJ","\u86CB\u767D\u8D28         3.2 g","\u8102\u80AA             3.6 g","\u78B3\u6C34\u5316\u5408\u7269   4.9 g","\u9499               110 mg"];for(let u=0;u<c.length;u++)ze(e,r,u<2?3:1,[23,119+46*u],[424,119+46*u]),Qe(e,c[u],223,144+46*u,27,r,377,'"Microsoft YaHei",sans-serif');ze(e,r,4,[23,397],[424,397]),Qe(e,"\u914D\u6599\u3000\u751F\u725B\u4E73",222,436,30,r),Qe(e,"\u5F00\u542F\u540E\u8BF7\u5C3D\u5FEB\u996E\u7528",222,481,28,r);for(let u=0;u<110;u++)e.fillStyle=l,e.fillRect(62+u*3,520,1+t()*2.42,74);Qe(e,"6  901421  017034",222,617,22,l)}ln(e,t,i,s,126,"#a36b292c",3,51);for(let c=0;c<85;c++){let u=t()*i,h=t()*s;ze(e,"#e3c29973",.8+t()*1.5,[u,h],[u+17*t(),h+37*t()])}for(let c of[3,i-3])ze(e,"#88593078",6,[c,0],[c,s]),ze(e,"#fffcd56a",2,[c-3,0],[c-3,s])},14)}function l_(n){let e=He(1857915,.56),t=He(3701402,.62),i=He(14600348,.82),s=He(16777215,.63,0,{map:yf(!0)}),r=He(16777215,.66,0,{map:yf(!1)}),a=He(16777215,.61,0,{map:$t(384,210,92,(c,u,h,d)=>{c.fillStyle="#1b577a",c.fillRect(0,0,h,d),c.fillStyle="#e7dbb7",c.fillRect(0,40,h,79),Qe(c,"\u25C0   \u7531 \u6B64 \u6253 \u5F00",191,81,37,"#153e53",352),Qe(c,"P  10  17    06:35   A",192,160,24,"#bddade",338,"monospace"),mn(c,u,h,d,250,"#bd96787c",4)},11)});n.box(i,61.7,92.6,61.7,1.8,0,46.8,0),n.box(e,61,3.1,61,1.42,0,1.55,0);for(let c=0;c<4;c++){let u=c*xt*.5;n.add(new Zt(60.5,91.8),c%2?r:s,30.95*Math.sin(u),47,30.95*Math.cos(u),0,u)}let o=new gs;o.moveTo(-29.55,0),o.lineTo(0,24.3),o.lineTo(29.55,0),o.closePath();let l=new hr(o,{depth:58.6,bevelThickness:.4,bevelSize:.45,bevelSegments:1});l.translate(0,0,-29.3),n.add(l,t,0,93,0,0,xt/2);for(let c of[-1,1]){n.box(e,61.8,1.47,39.1,.65,0,105,c*15.45,c*.673);let u=xt/2-.673;n.add(new Zt(60.8,38.4),a,0,105.84,c*16.1,-u,c>0?0:xt),n.wire(e,[[c*30,93,-29],[c*30,105,0],[c*30,93,29]],.83,14),n.box(i,61.6,1.23,1.6,.45,0,93.4,c*30.1)}n.box(e,61,12.7,2.42,.81,0,123.75,0);for(let c=0;c<3;c++)n.box(t,60,.74,2.8,.32,0,122.4+c*2.4,0);n.box(i,61,.8,2.7,.3,0,129.95,0)}function Ef(n){let e=[[0,0],[4.5,.1],[8,1.2],[11.4,3.4],[14.7,7],[16.7,12],[17.3,16.7],[16.9,21],[14.2,28.1],[11.1,34],[7.25,40],[4.2,46],[2.28,51],[1.1,55],[.38,58],[0,60]],t=new Ui(e.map(o=>new re(...o))).getPoints(40),i=new fs(t,54),s=He(1480367,.09,.15,{emissive:71972,transparent:!0,opacity:.95,depthWrite:!1,envMapIntensity:1.4});s.name="soul-tear",s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",["vec3 ray = normalize(vViewPosition);","float incidence = clamp(dot(ray,normal),0.,1.);","float rim = pow(1.-incidence,2.0);","vec3 focusColor = vec3(.018,.52,.73);","#ifdef ENVMAP_TYPE_CUBE_UV","vec3 bend = inverseTransformDirection(refract(-ray,normal,.56),viewMatrix);","focusColor += .92 * textureCubeUV(envMap,bend,.048).rgb * vec3(.14,.73,1.);","#endif","float glow = pow(max(0.,dot(normal,normalize(vec3(.39,-.71,.58)))),16.);","vec2 n = normal.xy;","vec2 streak = vec2(n.x+.53-.58*(n.y-.22),n.y-.29);","float wide = dot(streak*vec2(9.,4.),streak*vec2(9.,4.));","float sheen = exp(-wide)*.32 + exp(-wide*3.4);","float crescent = smoothstep(.025,.39,-n.y)*exp(-pow(abs(length(n)-.795)*15.,2.));","vec3 caustic = vec3(.04,.67,1.0)*(crescent*.85+pow(.5+.5*sin(incidence*14.-.8),6.)*.13);","outgoingLight = outgoingLight*.63 + focusColor*(.045+glow*.94) + rim*vec3(.22,.79,1.2)+caustic+vec3(.87,1.,1.)*sheen;","diffuseColor.a *= min(1.,.82+.18*rim+.19*sheen);","#include <opaque_fragment>"].join(`
`))},n.add(i,s);let r=He(12185585,.14,.26,{emissive:1457219}),a=Mr(173);for(let o=0;o<14;o++)n.add(new Nn(.27+a()**3*1.14,8,6),r,(a()-.5)*15,7+a()*25,(a()-.5)*16)}function Rs(n,e,t,i=48,s=0,r=0,a=0,o=0,l=0){let c=new fs(t.map(u=>new re(...u)),i);n.add(c,e,s,r,a,o,0,l)}function zl(){return Wh("waxed-hemp",()=>{let n=$t(256,96,417,(e,t,i,s)=>{e.fillStyle="#b58345",e.fillRect(0,0,i,s);for(let r=-6;r<9;r++){let a=42.67*r;for(let o=0;o<130;o++){let l=a+37*t();ze(e,o%5?"#ffe3aa7c":"#54331cb4",.45+t()*.84,[l,0],[l+85.333+t()*1.3,s])}ze(e,"#4b2f1eaf",3,[a,0],[a+85.333,s]),ze(e,"#ffe5ad99",4,[a+6,0],[a+91.333,s])}},32);return n.wrapS=n.wrapT=tr,He(16245174,.89,.01,{map:n,bumpMap:n,bumpScale:16e-5})})}function _i(n,e,t,i,s=zl()){let r=new Jn(e.map(c=>ti(...c))),a=new xs(r,i,t,8,!1),o=a.attributes.uv,l=r.getLength()/(t*7.8);for(let c=0;c<o.count;c++)o.setX(c,o.getX(c)*l);n.add(a,s)}function Af(n,e,t,i,s,r,a){let{steel:o,aged:l,dark:c}=a;o.map=Wh("hook-forged",()=>{let _=$t(320,320,319,(x,E,S,R)=>{x.fillStyle="#eae7db",x.fillRect(0,0,S,R),ln(x,E,S,R,120,"#6141274f",1.5,17);for(let I=0;I<420;I++){let T=E()*S,b=E()*R;ze(x,E()<.47?"#66503c84":"#fff8dd79",E()*.86+.25,[T,b],[T+11*E(),b+33*E()])}mn(x,E,S,R,830,"#412d258a",2.65)},22);return _.wrapS=_.wrapT=qn,_}),o.bumpMap=o.map,o.roughness=.37;let u=([_,x,E=0])=>[e+(_*Math.cos(s)+x*Math.sin(s))*r,t+E*r,i+(x*Math.cos(s)-_*Math.sin(s))*r],h=(_,x)=>n.add(_.rotateY(s).scale(r,r,r),x,e,t,i),d=new Jn([[-13,-25],[-13,-9],[-12.4,8],[-11.2,18],[-8.6,24],[-2,28.4],[5.4,28.6],[12.9,24.9],[16,16],[15.3,7.3],[11.2,-3.5]].map(([_,x])=>ti(_,0,x))),p=new xs(d,54,1,14,!1),g=p.attributes.position,v=ti();for(let _=0;_<=54;_++){let x=_/54,E=d.getPointAt(x),S=2.21-.48*x-1.64*Math.pow(Math.max(0,(x-.674)/.326),1.75);for(let R=0;R<=14;R++){let I=_*15+R;v.fromBufferAttribute(g,I).sub(E).multiplyScalar(S).add(E),g.setXYZ(I,v.x,v.y,v.z)}}p.computeVertexNormals(),h(p,o);let m=Ps([[15.35,6.5],[14.22,4.3],[9.56,13.2],[15.1,9.1]]);h(Gi(m,1.27,.22),o);let f=u([-13,-29.5]);n.ring(o,5*r,1.84*r,...f);for(let[_,x,E,S]of[[-22,2.58,1.15,c],[-19.9,2.35,3.2,l],[-18.1,2.63,.89,c]])h(new ms(x,x,E,20).rotateX(xt/2).translate(-13,0,_),S);let y=[];for(let _=0;_<=28;_++){let x=_*ot/9;y.push(u([-13+2.21*Math.cos(x),-18+_*.22,2.21*Math.sin(x)]))}return n.wire(c,y,.55*r,37,!1,6),f}function c_(n){let e=Sr();Af(n,0,3.9,0,0,1,e),_i(n,[[-13,3,-30],[-13,7,-33],[-16,7.2,-36],[-19,3.5,-35],[-17,1.85,-30],[-14,3.9,-29],[-14,8,-34],[-21,6,-38],[-26,2,-35]],1.02,42);for(let t=0;t<4;t++)n.wire(zl(),[[-24,2,-36],[-26.7,1.49,-35+t*.33],[-28-t*.65,.8,-35+t*1.2]],.27,6,!1,5)}function bf(n,e){let t=Sr(),{aged:i,shine:s,dark:r,steel:a}=t,o=-18,l=-11,c=He(6502185,.64,.16,{bumpMap:i.map,bumpScale:26e-5});n.round(c,31.2,21.2,o,15,l);for(let y=0;y<12;y++){let _=31.8+.24*Math.sin(y*1.9),x=[];for(let E=0;E<=32;E++){let S=E*ot/32;x.push([o+Math.sin(S)*_,5.3+1.68*y+.28*Math.sin(2*S+y*.45),l+Math.cos(S)*_])}_i(n,x,.94,42)}for(let y of[-1,1]){let _=15+y*11.85,x=Ps(Array.from({length:64},(E,S)=>[36.7*Math.cos(ot*S/64),36.7*Math.sin(ot*S/64)]));for(let E=0;E<8;E++){let S=ot*E/8,R=23.9*Math.sin(S),I=23.9*Math.cos(S),T=new Ni;T.absarc(R,-I,6.13,0,ot,!0),x.holes.push(T),n.ring(s,6.58,.49,o+R,_+y*1.46,l+I),n.round(r,5.94,1,o+R,_-y*1.96,l+I);let b=S+xt/8;n.round(a,1.35,.9,o+26.8*Math.sin(b),_+y*1.76,l+26.8*Math.cos(b))}n.add(Gi(x,3.35,.46),i,o,_,l);for(let[E,S]of[[36.6,1.11],[33.6,.48],[15.87,.62]])n.ring(s,E,S,o,_+y*1.6,l);n.round(i,14.8,2.4,o,_+y*1.68,l),n.ring(s,13.9,.7,o,_+y*2.95,l)}let u=He(16777215,.47,.21,{map:$t(192,192,17,(y,_,x,E)=>{y.fillStyle="#77242a",y.fillRect(0,0,x,E),y.strokeStyle="#dfb771",y.lineWidth=4,y.beginPath(),y.arc(96,96,88,0,ot),y.stroke(),Qe(y,"\u5F15\u9B42",96,96,70,"#f5cf89",155),mn(y,_,x,E,280,"#e7bb763f",3)},19)});n.round(r,13.1,1.1,o,30.17,l),n.add(new ps(12.64,36),u,o,30.82,l,-xt/2),n.round(r,8.35,1.92,o,1.48,l),n.round(a,4.98,2,o,1.2,l),n.box(r,7.1,.26,.94,.12,o,.14,l,0,.57);let h=o-8.2,d=l+21.1;n.round(r,3.19,4.3,h,29.95,d),n.round(s,2.2,8.8,h,33.3,d),Rs(n,c,[[0,32],[4.8,32],[5.8,32.7],[5.8,34],[5.1,37],[5.7,40],[5.8,41.55],[4.9,42.6],[0,42.6]],20,h,0,d),n.round(i,2.6,1.4,h,42.6,d);let p=e?null:Af(n,51.6,3.13,21.2,-.19,.94,t),g=[];for(let y=0;y<=128;y++){let _=y/128,x=.97+_*ot*3.12,E=43.4+10.4*_+Math.sin(x*3+_)*3;g.push([o+Math.cos(x)*E*(1.06-.12*_),1.78+_*1.88+.46*Math.sin(x*2),l+Math.sin(x)*(E+3)])}_i(n,g,1.34,180);let v=g.at(-1),m=[[o+30,18,l-11],[o+35,12,l-23],[17,5,-43],[34,2.7,-50],[52,1.6,-43],[53,2.2,-29]];if(p)_i(n,m.concat([[42,4.2,-17],[p[0]-1,5.4,p[2]-4],[p[0],2.1,p[2]],[p[0]+1.2,6.1,p[2]-5],[p[0]-3,5.6,p[2]-7]]),1.31,78);else{_i(n,m.concat([[46,3,-13],[45,2.27,1.4],[52,1.46,11.8],[53,1.7,23]]),1.31,62);let y=Mr(631);for(let _=0;_<11;_++){let x=ot*_/11,E=5.62*Math.cos(x);_i(n,[[53+Math.cos(x)*.67,1.68+.53*Math.sin(x),21.9],[53+.25*E,1.27+y()*1.34,24.1],[52.52+.55*E,1.08+y()*2.17,26.7],[50.7+E,.54+y()*2.42,29.7+y()*4.3]],.16+y()*.25,9)}}_i(n,[v,[v[0]-9,3.47,v[2]-2],[-52,4.23,31],[-42,7,17],[o-17,13,l+29]],1.31,43);let f=g[0];_i(n,[f,[f[0]+5,4,f[2]-5],[o+33,9,l+12],[o+30,11,l+4]],1.31,17)}function Mf(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s,s),n.lineCap="round",n.lineJoin="round";let r="#243e48";function a(o,l,c,u,h){n.beginPath(),n.moveTo(...o),n.quadraticCurveTo(...l,...c),n.strokeStyle=h,n.lineWidth=u,n.stroke()}for(let o=0;o<7;o++){let l=e()*6-3;a([-124+l,-3],[1+l,-94+2*l],[122,1+l],1.7,r),a([-124,-3+l],[-3+l,91+l],[122+l,1],1.4,r)}for(let o=0;o<200;o++){let l=e()*ot,c=Math.cos(l),u=Math.sin(l),h=18+5*e(),d=39+e()*6;ze(n,e()<.5?r:"#3146529b",e()*2.1,[c*h,u*h],[c*d,u*d])}n.strokeStyle=r,n.lineWidth=4,n.beginPath(),n.arc(0,0,44,0,ot),n.stroke(),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,18,32,.07,0,ot),n.fill(),n.fillStyle="#ecddb9",n.beginPath(),n.arc(-10,-14,6.5,0,ot),n.fill(),a([-114,-26],[-16,-113],[95,-31],2.2,r),a([-91,29],[12,86],[89,22],2.7,r);for(let o=0;o<17;o++){let l=(o+.6)*xt/17;ze(n,r,1+e()*2,[111*Math.cos(l),-45*Math.sin(l)],[135*Math.cos(l),-(66+19*e())*Math.sin(l)])}for(let o=0;o<7;o++)ze(n,r,1,[57+o*3,32-o*1.6],[64+o*4,40-o*1.9]);n.restore()}function h_(n,e){let t=n?760:850,i=n?378:600;return $t(t,i,189+n*13+e,(s,r)=>{s.fillStyle=n?"#e8deb9":"#e4c88f",s.fillRect(0,0,t,i),ln(s,r,t,i,112,"#bb732325",6,73);for(let[l,c,u]of[[t-25,i*.7,91],[16,87,53],[t*.64,17,85],[t*.21,i+3,80]]){let h=s.createRadialGradient(l,c,0,l,c,u);h.addColorStop(0,"#a465245b"),h.addColorStop(.58,"#9963294a"),h.addColorStop(.87,"#b16d2c39"),h.addColorStop(.96,"#9b602644"),h.addColorStop(1,"#92521900"),s.fillStyle=h,s.fillRect(0,0,t,i)}let a="#253342",o="#9f392f";for(let l=76;l<i;l+=n?64:70)ze(s,"#34586b59",1.7,[0,l],[t,l]);if(ze(s,"#aa47396a",3,[75,0],[75,i]),ze(s,"#aa47396a",1.4,[81,0],[81,i]),n){e?(Qe(s,"\u51FA \u52E4 \u767B \u8BB0",383,43,31,o),Qe(s,"\u5B66\u53F7",170,197,63,a),Qe(s,"\u53F7",580,197,65,a)):(Qe(s,"\u9AD8 \u4E09\uFF08\u4E00\uFF09\u73ED",264,43,34,a,287),Qe(s,"\u70B9 \u540D \u518C \u6458 \u5F55",581,43,29,o,248),Qe(s,"\u5B66\u53F7",168,201,69,a,157),Qe(s,"\u53F7",581,198,70,a)),s.save(),s.translate(385,202),s.rotate(-.085),s.lineCap="round",s.lineJoin="round";let l=e?"#403f35b5":"#142934";for(let c=0;c<3;c++)s.translate(r()*3-1.5,r()*4-2),ze(s,l,16+c,[-95,-40],[-48,-82],[-53,73]),ze(s,l,13,[-84,75],[-28,74]),ze(s,l,17,[-2,-67],[97,-74],[60,-7],[29,77]),ze(s,l,9,[31,6],[87,-1]);e||(s.strokeStyle="#aa2e24d1",s.lineWidth=7,s.beginPath(),s.ellipse(0,0,148,111,-.11,-.3,6.07),s.stroke(),s.lineWidth=3,s.beginPath(),s.ellipse(6,-1,153,114,-.09,2.96,5.93),s.stroke()),s.restore();for(let c=0;c<23;c++){let u=674+r()*40,h=121+r()*110;ze(s,"#1731413f",r()*5,[u,h],[u+21*r(),h+35*r()])}}else if(e){s.save(),s.translate(t,0),s.scale(-1,1),s.globalAlpha=.12,Mf(s,r,419,198,1.02),Qe(s,"\u300C\u8981\u770B\u6E05\u90A3\u4E00\u622A",422,344,82,a),Qe(s,"\u8896\u5B50\u4E0A\u7684\u5B66\u53F7\u3002\u300D",422,478,82,a),s.restore(),Qe(s,"\u7406\u5DE5\u9644\u4E2D\u3000\xB7\u3000\u5316\u5B66\u5B9E\u9A8C\u5BA4",439,45,28,"#8c51346c"),s.save(),s.translate(185,388),s.rotate(-.25);for(let l=0;l<9;l++)s.strokeStyle="#98412b2d",s.lineWidth=2.8,s.beginPath(),s.ellipse(0,0,37+l*4.5,64+l*4.6,0,0,ot),s.stroke();s.restore()}else{Qe(s,"\u4FBF \u7B7E  \u4E00",427,46,37,"#903129"),ze(s,o,2.5,[264,75],[596,75]),Mf(s,r,419,198,1.02);let l=(c,u,h)=>{let d=Array.from(c);d.forEach((p,g)=>{s.save(),s.translate(t/2+(g-(d.length-1)/2)*h,u+r()*9),s.rotate((r()-.58)*.12),Qe(s,p,0,0,86,a,91),s.restore()})};l("\u300C\u8981\u770B\u6E05\u90A3\u4E00\u622A",340,84),l("\u8896\u5B50\u4E0A\u7684\u5B66\u53F7\u3002\u300D",473,84),ze(s,"#a72922cf",6,[431,534],[533,528],[613,532]),ze(s,"#a729228e",2,[425,543],[603,538])}for(let l of[0,1]){if(s.save(),l&&(s.translate(t,i),s.rotate(xt)),!l){for(let c=0;c<8;c++)ze(s,"#7e492714",1.7,[t*.53+c,0],[t*.52+c,i]);ze(s,"#fff5c56b",3,[t*.53-3,0],[t*.52-3,i])}for(let c=0;c<1130;c++){let u=r(),h=r()**4*14;s.fillStyle=r()<.69?"#8c4c2449":"#fff3c371",s.fillRect(u*t,h,r()*11,r()*3),s.fillRect(h,u*i,r()*4,r()*11)}s.restore()}mn(s,r,t,i,2800,"#431c1448",3.6),mn(s,r,t,i,2310,"#ffefd466",4.5)},23)}function Sf(n,e){let t=e?98:139,i=e?48:98,s=48,r=30,a=[],o=[],l=Mr(77),c=Array.from({length:s+1},()=>l()-.5),u=Array.from({length:s+1},()=>l()-.5),h=Array.from({length:r+1},()=>l()-.5),d=Array.from({length:r+1},()=>l()-.5);for(let f=0;f<=r;f++)for(let y=0;y<=s;y++){let _=y/s,x=f/r,E=Math.max(0,(_+x-1.76)*4.1),S=Math.max(0,(1-_+x-1.86)*6),R=(_-.5)*t+(y===0?h[f]:y===s?d[f]:0)*1.18+S**2*1.2,I=(x-.5)*i+(f===0?c[y]:f===r?u[y]:0)*2.2-(E*E+S**2)*1.6,T=1.83+.88*Math.sin(x*xt*1.55+_*.72)+E**2*5.28+S**2*3.86+.32*Math.sin(15*_+5*x)+.8*Math.exp(-Math.abs(_-.52)*32);a.push([R,T,I,_,x])}for(let f=0;f<=s;f++)o.push(f);for(let f=1;f<=r;f++)o.push(f*(s+1)+s);for(let f=s-1;f>=0;f--)o.push(r*(s+1)+f);for(let f=r-1;f>=0;f--)o.push(f*(s+1));function p(f,y,_,x){let E=new wt;E.setAttribute("position",new it(f,3)),E.setAttribute("uv",new it(y,2)),E.setIndex(_),E.computeVertexNormals(),n.add(E,x)}for(let f of[1,-1]){let y=[],_=[],x=[];for(let[S,R,I,T,b]of a)y.push(S,R+f*.22,I),_.push(f>0?T:1-T,1-b);for(let S=0;S<r;S++)for(let R=0;R<s;R++){let I=S*(s+1)+R,T=I+s+1;f===1?x.push(I,T,I+1,I+1,T,T+1):x.push(I,I+1,T,I+1,T+1,T)}let E=h_(e,f<0);p(y,_,x,He(16777215,.94,0,{map:E,bumpMap:E,bumpScale:71e-6}))}let g=[],v=[],m=[];if(o.forEach((f,y)=>{let[_,x,E]=a[f],S=y*2,R=(S+2)%(o.length*2);g.push(_,x+.22,E,_,x-.22,E),v.push(0,1,0,0),m.push(S,R,S+1,R,R+1,S+1)}),p(g,v,m,He(11831902,.87,0,{side:Ct})),!e){let{steel:f}=Sr(),y=[[-50,4,-38],[-50,4.25,-21],[-52,4.28,-17],[-55,4.18,-17],[-57.1,3.89,-20],[-57.5,3.75,-48],[-57,3.3,-55],[-54,2.8,-58],[-49,1,-58],[-46,-.48,-55],[-45,-.5,-50],[-45,-.4,-20],[-46,-.4,-14],[-50,-.32,-12],[-57,-.3,-12],[-61,-.33,-15],[-62,-.36,-19],[-62,-.46,-45]];n.wire(f,y,.91,91,!1,10)}}function u_(){let n=He(6004129,.082,.18,{transparent:!0,opacity:.95,side:Ct,depthWrite:!1,envMapIntensity:1.45});return n.name="bottle",n.userData.order=6,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",["vec3 eye = normalize(vViewPosition);","float fresnel = 1.-clamp(dot(eye,normal),0.,1.);","float f = pow(fresnel,2.1);","vec3 tint = vec3(.028,.19,.23);","#ifdef ENVMAP_TYPE_CUBE_UV","vec3 refracted = inverseTransformDirection(refract(-eye,normal,.65),viewMatrix);","tint += textureCubeUV(envMap,refracted,.093).rgb * vec3(.25,.69,.76);","#endif","vec2 n = normal.xy;","vec2 p = vec2(n.x+.61-n.y*.29,n.y-.3);","float w = exp(-p.x*p.x*430.-p.y*p.y*5.);","float v = exp(-pow(abs(n.x-.73)*24.,2.)-pow(abs(n.y-.27)*2.,2.));","float shine = w*.68+.48*v;","float spec = max(outgoingLight.b-.29,0.);","outgoingLight = outgoingLight*.65+tint*.55+f*vec3(.28,.61,.71)+shine*.82;","diffuseColor.a *= clamp(.115+.074*spec+.62*f+.76*shine,.07,.93);","#include <opaque_fragment>"].join(`
`))},n}function d_(n){let e=$t(64,192,102,(a,o,l,c)=>{let u=a.createLinearGradient(0,c,0,0);for(let[h,d]of[[0,"#227cff64"],[.12,"#c1d8ffad"],[.32,"#fff6bfff"],[.54,"#ffcf4cf5"],[.87,"#ff6b18c3"],[1,"#f6601595"]])u.addColorStop(h,d);a.fillStyle=u,a.fillRect(0,0,l,c)}),t=He(2691847,.73,0,{map:e,emissive:16775135,emissiveMap:e,emissiveIntensity:1.42,transparent:!0,opacity:.92,depthWrite:!1});t.name="flame",t.userData.order=8,t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",["float core=pow(max(dot(normal,normalize(vViewPosition)),0.),1.5);","outgoingLight *= .58+.55*core;","diffuseColor.a *= .39+.61*core;","#include <opaque_fragment>"].join(`
`))};let i=[[0,0],[6,2],[8,7],[8.9,11],[7.7,15],[5.5,20],[4.3,24],[2.78,28],[1.55,33],[0,39]],s=new fs(new Ui(i.map(a=>new re(...a))).getPoints(29),29),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getY(a)/39;r.setX(a,r.getX(a)+Math.sin(o*6)*1.93+Math.pow(o,4)*5.4),r.setZ(a,r.getZ(a)*.89)}s.computeVertexNormals(),n.add(s,t,0,100.4,0)}function Gh(n,e){let{steel:t,aged:i,dark:s,shine:r}=Sr(),a=u_(),o=e==="sealed",l=e==="lamp",c=He(4621961,.18,.23,{transparent:!0,opacity:.49,depthWrite:!1,envMapIntensity:1.3});c.name="glass-lip",c.userData.order=5,Rs(n,a,[[0,1],[23,1],[31,1.12],[35.5,2.72],[38.4,6.2],[40.2,12],[41,20],[41,36],[40.35,43],[38.78,49],[34.8,55.1],[29,59.4],[21,62.3],[16.8,64],[15.56,66.1],[15.56,73],[14.9,74.2],[0,74.2]],60),n.ring(c,33.3,3.15,0,4.1,0),n.ring(c,34.6,1.5,0,6,0),n.ring(c,15.6,1.34,0,66.6,0),n.ring(c,11,1.3,0,4,0);let h=He(2245961,.32,.3,{transparent:!0,opacity:.51,depthWrite:!1});h.userData.order=4,n.round(h,33,2.66,0,2.8,0);for(let[v,m,f]of[[8.4,40.15,6.45],...o?[]:[[47.1,40.58,4.32]],[69.4,17.63,4.9]]){Rs(n,i,[[m-.9,v-f/2],[m+.22,v-f*.41],[m+.24,v+f*.41],[m-.8,v+f/2],[m-2.5,v+f/2],[m-2.5,v-f/2],[m-.9,v-f/2]],56);for(let y of[-1,1])n.ring(r,m,.58,0,v+y*f*.42,0);for(let y=0;y<8;y++){if(v<20&&y===0)continue;let _=ot*y/8,x=new Nn(v<20?1.47:1.1,10,7);n.add(x,r,Math.sin(_)*(m+.16),v,Math.cos(_)*(m+.16))}}for(let v of[-1,1]){n.box(i,2.3,39.5,6.8,.81,41.16*v,27.21,0);for(let m of[9.7,45.9])n.box(s,3.46,5.9,7.65,.76,41.22*v,m,0),n.round(t,1.56,1.3,43.03*v,m,0,0,xt/2);n.wire(r,[[v*41.54,47,0],[v*39,53,0],[v*31.15,59.74,0],[v*20.76,63.6,0],[v*16.2,68.3,0]],.96,22)}let d=He(16777215,.62,.05,{map:$t(256,96,511,(v,m,f,y)=>{v.fillStyle="#ede0b2",v.fillRect(0,0,f,y),v.strokeStyle="#5b4234",v.lineWidth=4,v.strokeRect(5,5,f-10,y-10),Qe(v,"\u5316 \u5B66  17",128,51,48,"#3a3027",213),mn(v,m,f,y,257,"#b14a2137",4)},18)});if(n.box(i,22,9.1,2.2,1,0,9.6,40.1),n.add(new Zt(20,7.58),d,0,9.6,41.26),o){Rs(n,i,[[31.8,57.86],[32.12,58.47],[29.82,60.17],[24.61,62.1],[23.55,61.87],[23.26,60.32],[30.58,57.4],[31.8,57.86]],56),n.ring(r,31.86,.55,0,58.38,0),n.ring(r,24.28,.49,0,62.07,0);let v=new kl;Ef(v);for(let[_,x]of v.pieces){_.name==="soul-tear"&&(_.emissive.setHex(39870),_.emissiveIntensity=1.37,_.userData.order=3,_.color.setHex(1696495));for(let E of x)n.add(E.scale(.685,.685,.685),_,0,12.4,0)}let m=He(5040375,.44,.12,{emissive:1489368,emissiveIntensity:.67,transparent:!0,opacity:.32,depthWrite:!1});m.userData.order=2,n.ring(m,10,1.3,0,7.5,0);let f=He(9379866,.53,.04,{bumpMap:i.map,bumpScale:28e-5});Rs(n,i,[[0,69.8],[18.85,69.8],[19.67,71.2],[19.67,83],[18.32,84.4],[0,84.4]],42);for(let _=0;_<50;_++){let x=ot*_/50;n.box(r,1.13,8.1,1.39,.49,Math.sin(x)*19.58,77,Math.cos(x)*19.58,0,x)}n.ring(r,18.95,1.07,0,83.65,0),n.ring(r,13.56,.72,0,84.6,0);for(let _=0;_<3;_++)n.ring(f,17.17,.91,0,65.62+_*1.56,0);for(let _ of[-1,1])n.wire(f,[[_*4,66,16.6],[_*2,65.3,20.1],[_*7,63.9,23.8],[_*12,60.2,27.3]],1.02,13),n.add(new Nn(1.29,9,6),f,12*_,60.2,27.3);let y=He(16777215,.72,.02,{map:$t(192,192,872,(_,x,E,S)=>{_.fillStyle="#8e2523",_.fillRect(0,0,E,S),_.lineWidth=6,_.strokeStyle="#d5aa6f",_.beginPath(),_.arc(96,96,84,0,ot),_.stroke(),Qe(_,"\u5C01",96,94,127,"#ecd2a2")},20)});n.round(f,11.5,2.46,0,85.84,0),n.add(new ps(10.91,32),y,0,87.11,0,-xt*.5),n.box(f,9.5,16,2,1,0,76,20.3),n.add(new ps(4.25,24),y,0,76,21.4);return}Rs(n,i,[[0,68.8],[17.37,68.8],[19.8,70.1],[19.8,74.4],[16.57,75.4],[14.96,83.28],[13.46,85],[8.64,85.6],[6.15,88.9],[6.15,92.5],[0,92.5]],48);for(let[v,m,f]of[[70.57,19.68,.72],[74,19.78,.56],[75.53,16.96,.67],[84.28,14.47,.83],[91.45,6.36,.94]])n.ring(r,m,f,0,v,0);for(let v=0;v<16;v++){let m=ot*v/16;n.box(s,2.99,5.17,1.27,.61,Math.sin(m)*15.81,79.67,Math.cos(m)*15.81,-.179,m)}for(let[v,m]of[[88.63,5.95],[89.96,6.03]])n.ring(s,m,.49,0,v,0);let p=He(l?7693127:2629919,.95,0,{map:i.map,bumpMap:i.map,bumpScale:45e-5});p.userData.patina=11;let g=He(1644054,.95,.02);for(let v=0;v<3;v++){let m=[];for(let f=0;f<=18;f++){let y=v*ot/3+f*.64;m.push([Math.sin(y)*1.57+f*.067,91+f*(l?.74:.55),Math.cos(y)*1.57])}n.wire(p,m,1.41,26)}if(n.add(new Nn(2.9,12,9),g,1.4,l?103:100,0),_i(n,[[0,73,0],[0,60,0],[-2,49,0],[-6,32,-2],[-5,20,-8],[4,12,-11],[16,8,-8],[20,7,0]],2.28,39,l?zl():p),n.add(new Nn(2.33,10,8),l?zl():p,20,7,0),l){let v=He(3176577,.19,.13,{transparent:!0,opacity:.58,depthWrite:!1,emissive:541780});v.name="fuel",v.userData.order=2,Rs(n,v,[[0,5.26],[30.7,5.26],[34.8,8.4],[37.2,13.9],[38.26,21.58],[38.44,34.15],[37.86,34.7],[36.94,34.25],[0,34.25]],56),n.ring(c,37.68,.67,0,34.41,0),n.ring(c,34.18,.28,0,34.6,0);let m=Mr(414);for(let f=0;f<19;f++){let y=m()*ot,_=26+m()*10;n.add(new Nn(.48+m()**2*1.31,8,6),c,_*Math.sin(y),18+15*m(),_*Math.cos(y))}d_(n)}else{let v=He(4009765,.91);n.ring(v,5.23,.86,0,92.49,0);for(let m=0;m<9;m++){let f=m*2.57;n.wire(g,[[1,99,0],[1+Math.cos(f)*2.46,101.3+m*.26,Math.sin(f)*2.21]],.41,4,!1,5)}}}function f_(n){let e=$t(512,112,742,(h,d,p,g)=>{let v=h.createLinearGradient(0,0,p,0);for(let[m,f]of[[0,"#151416"],[.2,"#302120"],[.37,"#70432b"],[.44,"#ca8846"],[.54,"#e8c689"],[1,"#ebc98f"]])v.addColorStop(m,f);h.fillStyle=v,h.fillRect(0,0,p,g);for(let m=0;m<260;m++){let f=d()*p,y=d()*g;ze(h,d()<.72?"#4f281841":"#fff5be68",.35+d()*1.38,[f,y],[f+50,y+d()*5-2],[f+d()*316,y+d()*6-3])}ln(h,d,p*.46,g,70,"#130f1299",3,36),mn(h,d,p*.42,g,1007,"#c7b8a047",3)},17),t=He(16777215,.9,0,{map:e,bumpMap:e,bumpScale:15e-5}),i=Tf(29.4,2.83,2.77,.29),s=i.attributes.position,r=i.attributes.uv;for(let h=0;h<s.count;h++)r.setX(h,.5+s.getX(h)/29.4);n.add(i,t,.4,1.85,0,0,0,-.026);let a=$t(384,196,209,(h,d,p,g)=>{h.fillStyle="#342d29",h.fillRect(0,0,p,g),ln(h,d,p,g,143,"#100e11ba",2,29),ln(h,d,p,g,47,"#ad928588",4,24);for(let v=0;v<90;v++){let m=d()*p,f=d()*g;ze(h,"#0a0a09ca",1+d()*2,[m,f],[m-7,f-9],[m-3,f-13],[m-15,f-28])}mn(h,d,p,g,1636,"#e2e0d979",2.3)},25),o=$t(384,196,231,(h,d,p,g)=>{h.fillStyle="#030000",h.fillRect(0,0,p,g);for(let v=0;v<27;v++){let m=d()*p,f=26+d()*(g-52);ze(h,v%3?"#7e3012":"#ff7035",.78+d()*1.7,[m,f],[m+5,f+5],[m+2,f+10],[m+4,f+14]);for(let y=0;y<6;y++)h.fillStyle="#b64116",h.fillRect(m+9*(d()-.5),f+d()*14,d()*2.8,d()*3)}}),l=He(16772838,.99,0,{map:a,bumpMap:a,bumpScale:23e-5,emissive:16734489,emissiveMap:o}),c=new Nn(1,36,24),u=c.attributes.position;for(let h=0;h<u.count;h++){let d=u.getX(h),p=u.getY(h),g=u.getZ(h),v=1+.084*Math.cos(d*13+p*12-g*17)+.055*Math.sin(d*28+p*3);u.setXYZ(h,d*3.97*v,p*2.18*v,g*2.28*v)}c.computeVertexNormals(),n.add(c,l,-15.2,2.21,0)}var wf={book:r_,clip:a_,key:o_,milk:l_,tear:Ef,rod:n=>bf(n,!1),rodLost:n=>bf(n,!0),hook:c_,ash:f_,lamp:n=>Gh(n,"lamp"),empty:n=>Gh(n,"empty"),sealed:n=>Gh(n,"sealed"),note:n=>Sf(n,!1),copy:n=>Sf(n,!0)};function Aa(n,e){if(!Object.hasOwn(wf,n))throw new Error("Unknown laboratory prop: "+n);if(!Vh.has(n)){let i=new kl;wf[n](i,e),Vh.set(n,i.finish(n))}let t=Vh.get(n).clone();for(let i of t.children){let s=i.material;i.material=s.clone(),i.material.onBeforeCompile=s.onBeforeCompile,i.renderOrder=s.userData.order||0}return t}var $h=(n,e,t)=>new D(n,e,t),Xh=(n,e,t)=>new nn().setFromEuler(new Wt(n,e,t)),Vl=n=>Math.min(1,Math.max(0,n));function wr(n){return n=Vl(n),n*n*(3-2*n)}var Cf=()=>performance.now()*.001;function qh(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new mi(i);return s.colorSpace=Mt,s.anisotropy=8,s}function Yh(){let n=qh(1024,512,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);for(let[r,a]of[[0,"#476579"],[.41,"#41565e"],[.48,"#282629"],[.58,"#142027"],[1,"#181d1b"]])s.addColorStop(r,a);e.fillStyle=s,e.fillRect(0,0,t,i);for(let r=0;r<4;r++)e.fillStyle="#bacdd3",e.fillRect(106+r*51,142,46,102),e.fillStyle="#334754",e.fillRect(106+r*51,182,46,4);e.fillStyle="#ffecc5",e.fillRect(491,57,275,22),e.fillStyle="#ecffff",e.fillRect(180,42,310,47),e.fillStyle="#b64928",e.fillRect(825,166,75,46)});return n.mapping=pr,n}function Hl(n,e){n.environment=e,n.environmentIntensity=.64;let t=new va(11919340,7628368,1.04),i=new Bi(12905976,1.58),s=new Bi(16768690,1.81),r=new xa(16744753,0,4.5,2);return i.position.set(-3.6,4.7,-2.6),s.position.set(2.3,3.9,3.4),n.add(t,i,s,r),{fill:t,moon:i,key:s,fire:r}}function p_(){return qh(220,220,n=>{for(let e=0;e<12;e++)n.fillStyle="rgba(0,4,6,.15)",n.beginPath(),n.roundRect(17+e*3,17+e*3,186-6*e,186-6*e,9),n.fill()})}function m_(n,e,t,i,s,r,a,o=0){let l=new Tt(new Zt(t,i),new on({transparent:!0,opacity:.76,depthWrite:!1,map:e}));return l.rotation.order="YXZ",l.rotation.set(-Math.PI/2,o,0),l.position.set(s,r,a),n.add(l),l}var g_={book:{p:[1.323,.912,-1.55],a:-.225,dx:.49,dz:.621,k:.835},clip:{p:[-1.322,.913,-1.58],a:.235,dx:.155,dz:.408,k:.634},tear:{p:[.66,1.025,-4.04],a:.24,k:.235}},Gl=class{constructor(e,t){this.scene=e,this.env=Yh(),this.rig=Hl(e,this.env),this.props={};let i=p_();for(let r of["book","clip","tear"]){let a=Aa(r,t),o=g_[r];a.position.set(...o.p),a.rotation.y=o.a,e.add(a);let l=r==="tear"?null:m_(e,i,o.dx,o.dz,o.p[0]+.005,.911,o.p[2]+.008,o.a);this.props[r]={kind:r,m:a,contact:l,a:o,want:r!=="tear",time:0,dir:0},r==="tear"&&(a.visible=!1)}this.store=new Zn,this.mapCam=new ys(-800,800,450,-450,.1,5e3),this.mapCam.position.set(0,0,1100),Hl(this.store,this.env);let s=[null,[501,467,351,-.055],[754,428,496,.06],[1118,438,728,-.22]];this.gear=[];for(let r=1;r<4;r++){let[a,o,l,c]=s[r],u=Aa(["","clip","milk","key"][r],t),h=new dn;h.add(u),h.scale.setScalar(l),u.position.y=r===2?-.064:-.007,h.position.set(a-800,450-o,2),h.rotation.set(r===1?1.5:r===2?.072:.324,r===2?-.24:0,c),this.store.add(h);let d=new Tt(new Zt(r===1?38:r===2?58:86,r===1?8:12),new on({map:i,transparent:!0,depthWrite:!1,opacity:.53}));d.position.set(a-798,450-[0,514,461,451][r],-58),this.store.add(d),this.gear.push({i:r,base:d,m:h,home:h.position.clone(),q:h.quaternion.clone(),scale:l})}this.picked=0,this.old=0,this.anim=0}room(e,t,i=!1){let s=!(e.book&&!e.watch?.returned),r=!!e.shelf,a=0;for(let o of Object.keys(this.props)){let l=this.props[o],c=o==="book"?s:o==="clip"?r:!1,u=o==="tear"&&e.pool===1&&t?.pool===0;!t||i?(l.want=c,l.m.visible=c,l.dir=0,l.contact&&(l.contact.visible=c)):(l.want!==c||u)&&(l.time=Cf()+a,l.dir=c?-1:1,l.want=c,l.m.visible=!0,a+=.24)}}draw(e,t,i,s,r,a){this.rig.fill.intensity=.81-.54*i,this.rig.moon.intensity=1.12+i*.17,this.rig.key.intensity=1.04*(1-i),this.rig.fire.intensity=s*.2,r&&this.rig.fire.position.copy(r),this.scene.environmentIntensity=.65-i*.38;let o=!1;for(let l of Object.values(this.props)){let{m:c,a:u,contact:h,kind:d}=l,p=(e-l.time)/(a?.12:1.48);if(l.dir!==0&&p>=1&&(l.dir=0,c.visible=l.want),!l.dir&&!l.want){c.visible=!1,h&&(h.visible=!1);continue}if(c.position.set(...u.p),c.quaternion.copy(Xh(0,u.a,0)),h&&(h.visible=!0,h.material.opacity=.88),!l.dir)continue;o=!0;let g=Vl(l.dir>0?p:1-p),v=wr(g/.5),m=wr((g-.672)/.328),f=u.k,x=$h((d==="clip"?-.173:d==="book"?.137:.036)- -.085*m,-.007-.75*f*m,-f*(1-m*.29)).applyQuaternion(t.quaternion).add(t.position);c.position.lerp(x,v),c.position.y+=Math.sin(Math.PI*v)*.235;let E=t.quaternion.clone().multiply(Xh(d==="tear"?0:1.31,-.117+g*.24,d==="book"?-.12-.34*m:.31-.19*m));c.quaternion.slerp(E,wr(g/.49)),h&&(h.visible=v<.58,h.material.opacity=.88*(1-wr(v/.58)))}return o}mapChange(e){e.cmd==="pick"?this.picked!==e.gear&&(this.anim=Cf(),this.old=this.picked):["go","resume","again"].includes(e.cmd)&&(this.anim=0,this.old=0),this.picked=e.gear}drawMap(e,t,i){let s=this.anim?(t-this.anim)/(i?.1:1.21):2;for(let r of this.gear){let{i:a,home:o,q:l,m:c,scale:u}=r,h=this.old===a;if(c.visible=a!==this.picked||s<1,r.base.visible=a!==this.picked,c.position.copy(o),c.quaternion.copy(l),c.scale.setScalar(u),s<1&&(a===this.picked||h)){let d=h?1-Vl(s*1.95):Vl(s),p=wr(d/.42),g=wr((d-.666)/.334),v=$h(0,74,340);c.position.lerp(v,p),c.position.y+=Math.sin(p*Math.PI)*61,c.position.lerp($h(-414,-462,100),g),c.scale.setScalar(_h.lerp(u,[0,1100,2170,2380][a],p)*(1-.85*g)),c.quaternion.slerp(Xh(a===2?.16:1.38,.11*Math.sin(d*9.8),a===2?.04:-.21),p)}}e.setClearColor(0,0),e.render(this.store,this.mapCam)}};function Zh(n=0){return qh(1080,1320,(e,t,i)=>{let s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,"#c7b993"),s.addColorStop(.27,"#ede4c8"),s.addColorStop(.8,"#d5d3b7"),s.addColorStop(1,"#b29978"),e.fillStyle=s,e.fillRect(0,0,t,i);let r=173,a=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<36e3;l++)e.fillStyle=a()>.5?"#51351a16":"#fffee324",e.fillRect(a()*t,a()*i,a()*5+.3,a()*4+.3);for(let l=0;l<126;l++)e.fillStyle="rgba(103,62,24,"+(.016+a()*.064)+")",e.beginPath(),e.arc(a()*t,a()*i,a()*11,0,Math.PI*2),e.fill();e.strokeStyle="#762c23",e.lineWidth=10,e.strokeRect(25,25,t-50,i-50),e.lineWidth=2,e.strokeRect(44,44,t-88,i-88),e.fillStyle="#792822",e.fillRect(58,60,964,201),e.textAlign="center",e.fillStyle="#ffeed4",e.font="bold 85px STZhongsong,SimSun",e.fillText("\u5316\u5B66\u5B9E\u9A8C\u5BA4\u5B88\u5219",540,195);let o=[["\u79BB\u5F00\u8BB2\u53F0\u524D\uFF0C","\u5148\u5728\u503C\u65E5\u7C3F\u4E0A\u7B7E\u540D\u3002"],["\u53F0\u4E0A\u7684\u7B14\u8BB0\u3001\u8BD5\u7BA1\u5939\uFF0C","\u7528\u6BD5\u987B\u653E\u56DE\u539F\u4F4D\u3002"],["\u5212\u8FC7\u7684\u706B\u67F4\uFF0C","\u4E00\u5F8B\u6295\u5165\u8BB2\u53F0\u94C1\u76D2\u3002"],["\u8D70\u5230\u540E\u95E8\u65F6\uFF0C","\u8BF7\u7B49\u8EAB\u540E\u7684\u811A\u6B65\u8DDF\u4E0A\u3002"]];e.textAlign="left",o.forEach(([l,c],u)=>{let h=355+u*188;e.fillStyle="#742e25",e.font="bold 54px STZhongsong,SimSun",e.fillText("\u4E00\u4E8C\u4E09\u56DB"[u]+"\u3001",82,h),e.fillStyle="#182828",e.font="bold 60px STZhongsong,SimSun",e.fillText(l,200,h,807),e.fillText(c,200,h+80,807),u+1===n&&(e.lineWidth=7,e.strokeStyle="#9b2a20",e.beginPath(),e.moveTo(190,h+100),e.quadraticCurveTo(475,h+108,925,h+92),e.stroke())}),e.strokeStyle="#9d4d37",e.lineWidth=3,e.beginPath(),e.moveTo(102,1080),e.lineTo(969,1080),e.stroke(),e.fillStyle="#233435",e.font="bold 45px STZhongsong,SimSun",e.fillText("\u7406 \u5DE5 \u9644 \u4E2D\u3000\xB7\u3000\u6559 \u52A1 \u5904",281,1185),e.save(),e.translate(870,1143),e.rotate(-.19),e.globalAlpha=.64,e.strokeStyle="#a22d25",e.strokeStyle="#9c231d",e.lineWidth=9,e.beginPath(),e.arc(0,0,108,0,Math.PI*2),e.stroke(),e.fillStyle="#9c231d",e.textAlign="center",e.font="bold 44px SimSun",e.fillText("\u591C\u95F4",0,-10),e.fillText("\u503C\u65E5",0,51),e.restore()})}var Ia=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),gn=n=>(n=Ia(n),n*n*(3-2*n)),Fn=(n,e,t)=>n+(e-n)*t,bi=(n,e,t)=>new D(n,e,t),Ca=()=>performance.now()*.001,v_=n=>typeof n=="string"?n:n?Object.keys(n)[0]:"",x_=`
attribute vec2 uvLM;
attribute vec3 tint;
attribute vec2 matter;
varying vec3 wp,wn,base;
varying vec2 luv,st,attr;
void main(){
 wp=position;wn=normal;base=tint;attr=matter;luv=uvLM;st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Jh=`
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
`,__=Jh+`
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
`,Ra=`
varying vec2 texcoord;varying vec3 worldPos;
void main(){texcoord=uv;vec4 v=modelMatrix*vec4(position,1.);worldPos=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}
`,Rf=Jh+`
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
`,y_=async()=>{let n=await fetch("lab.dat");if(!n.ok)throw Error("Lab geometry");let e=await new Response(n.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),t=0,i=(_,x)=>{let E=new _(e,t,x);return t+=_.BYTES_PER_ELEMENT*x,E},[s,r,a,o]=i(Uint32Array,4),l=i(Float32Array,a*5),c=Float32Array.from(i(Int16Array,s*3),_=>_/5e3),u=i(Int8Array,s*3),h=i(Uint8Array,s),d=i(Uint16Array,s*2),p=i(Uint8Array,s*2),g=new Uint32Array(e.slice(t),0,r),v=new Float32Array(s*3),m=new Float32Array(s*2);for(let _=0;_<s;_++){let x=h[_]*5;m[_*2]=l[x],m[_*2+1]=l[x+1],v[_*3]=l[x+2],v[_*3+1]=l[x+3],v[_*3+2]=l[x+4]}let f=new wt,y=(_,x,E,S=!1)=>f.setAttribute(_,new Rt(x,E,S));return y("position",c,3),y("normal",u,3,!0),y("uvLM",d,2,!0),y("uv",p,2,!0),y("tint",v,3),y("matter",m,2),f.setIndex(new Rt(g,1)),f.computeBoundingSphere(),f},ct=n=>({value:n});function Er(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new mi(i);return r.colorSpace=Mt,r.anisotropy=4,r}function Tr(n,e="#edeacf",t=null,i=512,s=124,r=.56){return Er(i,s,(a,o,l)=>{t&&(a.fillStyle=t,a.fillRect(0,0,o,l)),a.font="900 "+Math.floor(l*r)+'px "Microsoft YaHei",sans-serif',a.fillStyle=e,a.textAlign="center",a.textBaseline="middle",a.fillText(n,o/2,l*.51,o*.94)})}function Mi(n,e,t,i,s,r,a,o=0){let l=new Tt(new Zt(r,a),e);return l.position.set(t,i,s),l.rotation.y=o,n.add(l),l}var Pf=[[.08,1.61,4.58],[.065,1.64,1.58],[.035,1.69,-1.93]],If=[3.1,.04,-3.34],Pa=1.875,Wl=class{constructor(e){this.el=e,this.renderer=new yr({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});let t=this.renderer;t.outputColorSpace=Mt,t.setClearColor(2703442),this.el.appendChild(t.domElement),this.scene=new Zn,this.camera=new Dt(52,16/9,.035,67),this.camera.rotation.order="YXZ",this.camera.setViewOffset(1600,900,140,90,1600,900),this.M=new fn(676,384,{depthBuffer:!0}),this.M.texture.minFilter=en,this.flipcam=this.camera.clone(),this.depthCam=new Dt(117,1,.05,13),this.depth=new fn(768,768),this.depth.depthTexture=new ds(768,768),this.depthMat=new ur,this.size(1),this.time=0,this.aim=new re,this.pointer=new re,this.looking=!1,this.count=0,this.last=Ca(),this.alpha=1,this.loaded=!1,this.prev=null,this.event=0}size(e){if(this.quality===e)return;this.quality=e;let t=[1088,1600,2064][e]||1600;this.renderer.setSize(t,Math.round(t*9/16),!1),this.u&&(this.u.quality.value=e)}async load(){let e=["irradiance","blackout","tile","lime","terrazzo","steel","chalk","still","teacher","water","cover","surfaces","worktop"],t=new ga,[i,s]=await Promise.all([y_(),Promise.all(e.map(o=>t.loadAsync(o+".png")))]);this.tex=Object.fromEntries(e.map((o,l)=>[o,s[l]]));let r=this.tex;for(let o of e.slice(0,2))r[o].generateMipmaps=!1,r[o].minFilter=en,r[o].magFilter=en;for(let o of e.slice(2,6))r[o].wrapS=r[o].wrapT=qn,r[o].anisotropy=4;r.chalk.anisotropy=4,r.worktop.wrapS=r.worktop.wrapT=qn,r.worktop.anisotropy=8,r.surfaces.anisotropy=6,r.registry=b_();let a=this.u={dayLM:ct(r.irradiance),offLM:ct(r.blackout),ceramic:ct(r.tile),wall:ct(r.lime),stone:ct(r.terrazzo),iron:ct(r.steel),board:ct(r.chalk),registry:ct(r.registry),worktop:ct(r.worktop),surfaces:ct(r.surfaces),reflection:ct(null),reflecting:ct(!1),reflPV:ct(new at),quality:ct(this.quality),shadowBuff:ct(null),lampPV:ct(new at),lamp:ct(bi(0,1,0)),strength:ct(0),time:ct(0),storm:ct(0),glint:ct(0),cut:ct(0)};return this.room=new Tt(i,new Ut({uniforms:a,vertexShader:x_,fragmentShader:__,side:Ct})),this.scene.add(this.room),this.dScene=new Zn,this.shadowRoom=new Tt(i,new on({side:Ct})),this.dScene.add(this.shadowRoom),this.actorU={...a,actorMap:ct(r.still),crop:ct(new rt),ghost:ct(0),dark:ct(0)},this.actor=Mi(this.scene,new Ut({uniforms:this.actorU,vertexShader:Ra,fragmentShader:Rf,side:Ct}),-.49,0,.03,1,Pa),this.occluder=Mi(this.dScene,new Ut({uniforms:this.actorU,vertexShader:Ra,fragmentShader:"uniform sampler2D actorMap;uniform vec4 crop; varying vec2 texcoord;void main(){if(texture2D(actorMap,crop.xy+texcoord*crop.zw).a<.45)discard; gl_FragColor=vec4(1.);}",side:Ct}),-.49,0,.03,1,Pa),this.arm=Mi(this.scene,new Ut({uniforms:{...a,actorMap:ct(r.water),crop:ct(new rt(0,0,1,1)),ghost:ct(0),dark:ct(0)},vertexShader:Ra,fragmentShader:Rf,side:Ct}),.69,1.115,-4.123,.407,.609),this.decorate(),this.addWater(),this.addAtmosphere(),this.addShadows(),this.goods=new Gl(this.scene,r),this.examine="",this.sight=0,this.screenX=140,this.screenY=90,this.lastEcho=0,this.loaded=!0,this}decorate(){let e=this.scene,t=this.tex,i=(l,c,u,h,d,p,g=14211785,v=0)=>Mi(e,new on({map:l,transparent:!0,depthWrite:!1,color:g}),c,u,h,d,p,v);this.notice=i(Zh(),-3.2,1.81,-5.326,.789,.965,14738122);let s=Er(192,192,l=>{let c=l.createRadialGradient(96,96,0,96,96,96);c.addColorStop(0,"rgba(255,221,142,.78)"),c.addColorStop(.44,"rgba(236,206,173,.25)"),c.addColorStop(1,"rgba(252,235,180,0)"),l.fillStyle=c,l.fillRect(0,0,192,192)});this.signGlow=Mi(e,new on({map:s,depthWrite:!1,transparent:!0,blending:ki}),-3.2,1.79,-5.302,1.59,1.75);let r=Er(442,442,(l,c,u)=>{l.translate(c/2,u/2),l.fillStyle="#3b372d",l.strokeStyle="#222534",l.font="bold 38px serif",l.textAlign="center",l.textBaseline="middle";for(let h=0;h<60;h++){let d=Math.PI*h/30;l.rotate(d),l.fillRect(-2,-217,4,h%5==0?21:11),l.rotate(-d),h%5==0&&l.fillText(h?h/5:12,Math.sin(d)*164,-Math.cos(d)*164)}for(let[h,d,p]of[[.94,90,13],[.77,157,9],[.45,189,4]])l.rotate(Math.PI*2*h),l.fillStyle=p==4?"#93312a":"#141b20",l.fillRect(-p/2,-d,p,d+19),l.rotate(-Math.PI*2*h)});i(r,-3.2,2.74,-5.267,.506,.506,2634039),i(Tr("\u7682 \u5316 \u6C60\u3000\u4E25 \u7981 \u89E6 \u6478","#fff4ce",null,864,215,.46),.225,.724,-3.702,.82,.216,13230034),i(Tr("\u5B89\u5168\u51FA\u53E3","#331411",null,384,110,.67),3.076,2.597,-5.184,.455,.15,16777215),i(Tr("\u5B9E\u9A8C\u5BA4\u300001","#e2c1a4","#34211c",420,128,.54),3.08,.827,-5.313,.545,.156,16767938),i(Tr("\u4E25 \u8C28\u3000\u6C42 \u5B9E\u3000\u5B88 \u7EAA","#7e1916",null,1180,110,.81),-.32,3.394,-5.405,2.47,.214,14466744);let a=Tr("\u6613 \u71C3","#fff0c6","#98472d",390,160,.55),o=Tr("\u6709 \u6BD2","#271f1e","#c4b672",390,160,.55);for(let l=0;l<5;l++)i(l%2?a:o,3.75,.67,3.86-1.782*l,.41,.17,8952219,-Math.PI/2);t.cover.colorSpace=Mt,this.sky=Mi(e,new on({map:t.cover,color:10534091}),-9.55,1.9,-2.06,24.8,13.9,Math.PI/2),this.wet=Mi(e,new Ut({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:Ra,fragmentShader:`
 varying vec2 texcoord;uniform float time;float rand(vec2 p){return fract(sin(dot(p,vec2(47.1,811.9)))*14804.133);}
 void main(){
 vec2 v=texcoord*vec2(225.,6.);
 v.y+=time*(.25+.5*rand(vec2(floor(v.x),.12)));
 float st=rand(floor(v));float x=fract(v.x)-.5;
 float ra=smoothstep(.78,1.,st)*smoothstep(.185,0.,abs(x-.04*sin(v.y*9.)))*smoothstep(.42,.016,abs(fract(v.y)-.35));
 float fog=.13+.06*sin(17.*texcoord.x+texcoord.y*32.)+.04*sin(texcoord.x*180.);
 gl_FragColor=vec4(vec3(.54,.82,.91),.38*fog+.56*ra);
 }`}),-4.385,2.14,0,10.65,1.85,Math.PI/2),this.decals=e.children.filter(l=>l.isMesh&&l.material.map?.isCanvasTexture)}addWater(){let e=new Ut({uniforms:this.u,vertexShader:`varying vec3 wp;varying vec2 surf;uniform float time;
 void main(){
 surf=uv;vec3 pos=position;float t=time;
 pos.z+=.006*sin(pos.x*14.+t*2.+cos(12.*pos.y+t))+.003*cos(length(pos.xy-vec2(.44,.28))*40.-t*3.);
 wp=(modelMatrix*vec4(pos,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,fragmentShader:Jh+`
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
 }`,side:Ct});this.pool=new Tt(new Zt(3.19,1.061,96,32),e),this.pool.position.set(.234,.94,-4.376),this.pool.rotation.x=-Math.PI/2,this.scene.add(this.pool)}addAtmosphere(){let e=this.scene;this.halos=[];let t=Er(128,128,a=>{let o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.18,"rgba(255,255,255,.57)"),o.addColorStop(.42,"rgba(255,255,255,.22)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,128,128)}),i=(a,o,l,c,u,h,d,p=!1)=>{let g=new sa(new ar({map:t,color:h,transparent:!0,opacity:d,depthWrite:!1,blending:ki}));return g.position.set(a,o,l),g.scale.set(c,u,1),e.add(g),this.halos.push({s:g,opacity:d,sw:p}),g};for(let[a,o]of[[-1.825,3.35],[1.825,3.35],[1.825,.62],[-1.825,-2.79],[-.16,-4.39]])i(a,3.062,o,2.8,1.07,10286304,.26,!0),i(a,3.087,o,2.24,.26,13500399,.41,!0);i(3.075,2.58,-5.142,1.87,1.79,16731178,.64),i(3.74,2.99,-1.29,1.47,1.55,16731178,.65),i(.29,1.13,-4.136,3.55,1.15,5501890,.26),this.fxlight=i(-.3,1,-1,1.7,1.7,16751417,0);let s=new Float32Array(660);for(let a=0;a<s.length;a+=3)s[a]=(Math.random()-.5)*7.98,s[a+1]=.2+Math.random()*3,s[a+2]=(Math.random()-.5)*9.86;let r=new wt;r.setAttribute("position",new Rt(s,3)),this.dust=new ra(r,new lr({size:.019,color:14932913,map:t,blending:ki,opacity:.47,transparent:!0,depthWrite:!1})),e.add(this.dust);for(let a of[-3.3,.25,3.65]){let o=new Ut({transparent:!0,depthWrite:!1,side:Ct,blending:ki,vertexShader:Ra,fragmentShader:`
 varying vec2 texcoord;
 void main(){
 float f=texcoord.y;float s=sin(texcoord.x*3.14159);float beams=pow(abs(s),2.)*(.82+.14*sin(texcoord.x*28.)+.064*sin(texcoord.x*83.));
 gl_FragColor=vec4(.235,.455,.63,beams*pow(1.-f,1.82)*.175);
 }
 `}),l=new Zt(1,1),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=l.attributes.uv.getX(h),p=l.attributes.uv.getY(h);c.setXYZ(h,-4.33+p*5.5,3.03-p*2.87,a+(d-.5)*3-p*2.6)}l.computeBoundingSphere();let u=new Tt(l,o);e.add(u)}}addShadows(){let e=Er(196,128,i=>{i.save(),i.translate(98,64),i.scale(1.53,1);let s=i.createRadialGradient(0,0,4,0,0,64);s.addColorStop(0,"rgba(0,0,0,.91)"),s.addColorStop(.44,"rgba(0,0,0,.5)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(-64,-64,128,128),i.restore()});this.contact=Mi(this.scene,new on({map:e,depthWrite:!1,transparent:!0,opacity:.91}),0,.004,0,.84,.57),this.contact.rotation.x=-Math.PI/2;let t={...this.actorU,projector:ct(bi(-3.84,3.79,0))};this.cast=Mi(this.scene,new Ut({uniforms:t,transparent:!0,depthWrite:!1,side:Ct,vertexShader:`
 uniform vec3 projector;varying vec2 st;void main(){st=uv;vec3 world=(modelMatrix*vec4(position,1.)).xyz;float t=(.005-projector.y)/(world.y-projector.y);world=projector+t*(world-projector);gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
 `,fragmentShader:`
 varying vec2 st;uniform sampler2D actorMap;uniform vec4 crop;
 void main(){float a=texture2D(actorMap,crop.xy+crop.zw*st).a;gl_FragColor=vec4(.005,.015,.021,.45*a*(1.-st.y*.7));}
 `}),0,0,0,1,Pa),this.cast.frustumCulled=!1}change(e){this.size(e.detail);let t=this.s;this.prev=e.looped||["enter","retry","resume"].includes(e.cmd)?null:t?.g||null,this.s=e,this.g=e.g,this.event=Ca();let i=e.g;if(!i)return;let s=v_(e.act);this.current=s,this.lookBehind=!1,this.examine="",(["enter","retry","resume"].includes(e.cmd)||e.looped)&&(this.arrived=Ca(),this.sight=0),this.fired=e.fx==="Flame",this.confiscated=s==="Bait"||s==="Submit"||s==="Provoke"||s==="Spare"&&i.rule===1&&this.prev?.hand&&!i.hand||s==="Light"&&e.fx==="Clang"||s==="Hook"&&this.prev?.hand&&!i.hand,this.impulse=s==="Go"||s==="Follow"||s==="Duck",this.loaded&&this.activeState()}activeState(){if(!this.g)return;let e=this.g;this.goods.room(e,this.prev,!this.prev||this.s.looped),(e.watch?.echo||0)!==this.lastEcho&&(this.lastEcho=e.watch?.echo||0,this.notice.material.map.dispose(),this.notice.material.map=Zh(this.lastEcho),this.notice.material.needsUpdate=!0)}look(e,t){this.aim.set(Ia(e,-1,1),Ia(t,-1,1))}turn(){this.lookBehind=!this.lookBehind,this.examine=""}examineAt(e){this.examine=e,this.lookBehind=!1,e&&(this.viewTarget=e)}mapChange(e){this.goods?.mapChange(e)}drawMap(e){this.loaded&&this.goods.drawMap(this.renderer,Ca(),e.reduce)}project(e,t,i){let s=bi(e,t,i).project(this.camera);return[800+s.x*800,450-s.y*450,s.z]}draw(e=Ca()){if(!this.loaded||!this.g)return;this.renderer.setClearColor(2703442,1);let t=this.s.reduce,i=Ia(e-this.last,.001,.062);this.last=e;let s=this.time+=t?0:i,r=this.g,a=this.s,o=this.current,l=e-this.event,c=this.prev||r,u=gn(t?1:l/.83),h=c.wxh!==r.wxh;this.pointer.lerp(this.aim,t?1:1-Math.exp(-5.4*i));let d=c.pos===c.wxh||r.pos===r.wxh,p=t?0:this.pointer.x*(d?.48:1),g=t?0:this.pointer.y*(d?.62:1),v=r.phase==="Catch",m=v||this.confiscated&&l<.9||this.fired&&l<.5,f=this.lookBehind&&!m||v&&r.pos>r.wxh,y=Pf[Math.min(2,c.pos)],_=Pf[Math.min(2,r.pos)],x=this.impulse&&!t?Math.sin(u*Math.PI):0,E=new D(...y).lerp(new D(..._),u);E.x+=p*.105+.022*Math.sin(3*s)*x,E.y+=(t?0:Math.sin(1.5*s)*.004)+.026*Math.sin(u*14)*x-.047*g;let S=Fn([-.052,-.057,-.086][Math.min(c.pos,2)],[-.052,-.057,-.086][Math.min(r.pos,2)],u),R=v?gn(l/.19):c.phase==="Catch"?1-gn(l/.45):0;S=Fn(S,-.033,R),E.y=Fn(E.y,1.739,R);let I=r.watch?.stress||0;this.crouch=Fn(this.crouch||0,r.watch?.hidden&&r.phase==="Play"?1:0,t?1:1-Math.exp(-i*7)),E.y-=.118*this.crouch,!t&&I>=4&&(E.x+=.003*Math.sin(s*17));let T=!t&&(a.fx==="Hit"||a.fx==="Clang"||o==="Tick"&&v)?Math.max(0,1-l*3):0,b=this.camera;b.position.copy(E);let L=f?Math.PI:0;(this.yaw===void 0||t)&&(this.yaw=L),this.yaw=Fn(this.yaw,L,1-Math.exp(-i*8.1)),b.rotation.set(S-g*.052+T*.031*Math.sin(l*48),this.yaw-p*.108+(t?0:.0025*Math.sin(s*.66)),.004*x+.006*T*Math.sin(l*38)),this.sight=Fn(this.sight,this.examine?1:0,t?1:1-Math.exp(-i*7.8));let k=gn(this.sight);if(k>.001){let ee=this.viewTarget==="clip"?-1:1,Te=this.viewTarget==="rules",fe=Te?bi(-3.2,1.81,-4.095):bi(1.068*ee,1.379,-1.026),C=Te?bi(-3.2,1.81,-5.326):bi(1.342*ee,1.008,-1.605);Te?(fe.x+=p*.025,fe.y+=g*.013):(fe.x+=p*.089,fe.y+=g*.036,C.x+=p*.145,C.y-=g*.079);let M=new nn().setFromRotationMatrix(new at().lookAt(fe,C,b.up));b.position.lerp(fe,k),b.position.y+=Math.sin(k*Math.PI)*.58,b.quaternion.slerp(M,k)}let O=140*(1-k),V=90*(1-k);(Math.abs(O-this.screenX)>.025||Math.abs(V-this.screenY)>.025)&&(b.setViewOffset(1600,900,O,V,1600,900),this.screenX=O,this.screenY=V),b.updateMatrixWorld(!0);let X=this.u,$=a.lightsOut||a.lightsOut===void 0&&r.blackout&&this.offTurn===r.turn?1:0;o==="Blackout"&&(this.offTurn=r.turn,$=1),this.dim=Fn(this.dim||0,$,1-Math.exp(-i*17)),X.cut.value=this.dim,X.time.value=s,X.glint.value=Math.sin(s*2.1)*.22+Math.sin(s*27)*.062,X.storm.value=t?0:Math.pow(Math.max(0,Math.cos(s*.559+2.2)),220)*.42;let ie=0;this.fired&&(ie=gn(l/.24)*(1-gn((l-1.12)/.59))),this.confiscated&&o==="Light"&&(ie=gn(l/.14)*(1-gn((l-.34)/.25))*.6),X.strength.value=ie*(4.1+Math.sin(s*26)*.15+Math.sin(s*11)*.3),this.dust.position.y=Math.sin(s*.31)*.15,this.dust.position.x=Math.sin(s*.07)*.5;for(let{s:ee,opacity:Te,sw:fe}of this.halos)ee.material.opacity=Te*(fe?1-this.dim:1)*(1+X.glint.value*.12);this.fxlight.material.opacity=ie*.35;let G=0,ue=!1;!r.seen&&!r.daze&&r.pos!==r.wxh&&!this.confiscated&&(G=-1),h&&!r.daze&&u<.68&&(G=-1),(this.confiscated&&l<1.02||r.phase==="Shout")&&(G=1),v&&(G=l<.147?1:2),r.daze>0&&(G=0);let de=this.actor,_e=this.actorU,Ue=G<0?283:[302,765,1234][G],Ge=G===2?511:394,J=G===2?21:0;_e.actorMap.value=G<0?this.tex.teacher:this.tex.still,_e.crop.value.set((Ue-Ge/2+J)/1536,3/1024,Ge/1536,1019/1024),_e.ghost.value=G>0?1:0;let le=If[c.wxh],me=If[r.wxh],he=h?u:1,Ie=ee=>ee.pos===ee.wxh?-.205:-.486,H=Fn(Ie(c),Ie(r),u)+Math.sin(he*Math.PI)*.055,te=Fn(le,me,he);(this.impulse||h)&&Math.abs(E.z-te)<1.25&&(H-=.53*(1-gn(Math.abs(E.z-te)/1.25)));let Q=v?t?1:gn(l/.32):this.confiscated?Math.sin(Math.PI*Ia(l/.94))*.31:0;c.phase==="Catch"&&!v&&(Q=1-gn(l/.42)),te=Fn(te,E.z-.989,Q),H=Fn(H,E.x-.124,Q),r.daze>0&&(H-=(r.wxh===r.pos?.025:.24)*u,te-=.1*u);let q=Pa+(h&&!t?.025*Math.sin(u*Math.PI*4)*Math.sin(u*Math.PI):0),Y=q*Ge/1019;de.scale.set(Y,q/Pa,1);let A=Math.atan2(b.position.x-H,b.position.z-te);de.rotation.y=A,de.position.set(H+J*.00186*Math.cos(A),q*.5,te-J*.00186*Math.sin(A));for(let ee of[this.occluder,this.cast])ee.position.copy(de.position),ee.rotation.copy(de.rotation),ee.scale.copy(de.scale);this.cast.material.uniforms.projector.value.set(-3.4,3.53,te+1.64),this.contact.position.set(H,.004,te),this.arm.visible=r.pool===0||c.pool===0&&r.pool===1&&l<.9;let Re=r.pool===1?gn(l/.85):0;this.arm.position.y=1.068+Math.cos(s*2.5)*.029+.17*Math.sin(Re*Math.PI)-.75*gn((Re-.61)/.39),this.arm.rotation.z=-.24+Math.sin(s*1.7)*.058,this.arm.rotation.y=Math.atan2(b.position.x-.69,b.position.z+4.123);for(let ee of this.decals)ee.material.opacity=1-this.dim*.41;let ae=t?.55:.5+.5*Math.sin(s*2.33),Me=Math.max(0,1-(e-(this.arrived??-6))/6);if(this.signGlow.material.opacity=(1-k)*(.035+ae*(.08+Me*.32+(this.lastEcho?.2:0))),this.notice.material.color.setScalar(.78+.21*k-(.24-.15*k)*this.dim+.15*ae*(1-k)),this.signGlow.position.y=1.8+.17*Math.sin(s*2.33)*(1-k),ie>.001){let ee=bi(.23,-.16,-.53).applyQuaternion(b.quaternion).add(E);X.lamp.value.copy(ee),this.fxlight.position.copy(ee);let Te=this.depthCam;Te.position.copy(ee),Te.quaternion.copy(b.quaternion),Te.updateMatrixWorld(),X.lampPV.value.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),this.renderer.setRenderTarget(this.depth),this.renderer.render(this.dScene,Te),this.renderer.setRenderTarget(null),X.shadowBuff.value=this.depth.depthTexture}if(this.taking=this.goods.draw(e,b,this.dim,ie,X.lamp.value,t),this.quality&&(this.count%3===0||u<1||ie>.001||v&&l<.53)){let ee=this.flipcam;ee.position.copy(E),ee.position.y*=-1;let Te=b.getWorldDirection(bi(0,0,0));Te.y*=-1,ee.up.set(0,-1,0),ee.lookAt(Te.add(ee.position)),ee.updateMatrixWorld(),X.reflPV.value.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X.reflection.value=null,X.reflecting.value=!0,this.contact.visible=!1,this.cast.visible=!1,this.renderer.setRenderTarget(this.M),this.renderer.render(this.scene,ee),this.renderer.setRenderTarget(null),this.contact.visible=!0,this.cast.visible=!0,X.reflecting.value=!1,X.reflection.value=this.M.texture}this.renderer.render(this.scene,b),this.count++}};function b_(){let n=["\u96E8 \u6C34","\u6307\u793A\u6DB2","\u77F3 \u854A","\u6C34 \u6837","\u4E59 \u9187","\u84B8\u998F\u6C34","\u5BF9\u7167\u7EC4","\u7532 \u7EC4","\u7425 \u73C0","\u7682 \u6DB2","\u58A8 \u6C41","\u94DD \u7247","\u77F3 \u8721","\u84DD \u6DB2","\u5C01 \u5B58","\u8D30 \u53F7"];return Er(1536,1536,(t,i,s)=>{for(let r=0;r<16;r++){t.save(),t.translate(r%4*384,Math.floor(r/4)*384);let a=["#77362b","#233d40","#934022","#25575c"][r%4];t.fillStyle=r%2?"#dbcfaa":"#eee0bf",t.fillRect(0,0,384,384),t.fillStyle=a,t.fillRect(12,14,360,58),t.fillRect(12,334,360,29),t.strokeStyle=a,t.lineWidth=8,t.strokeRect(14,16,356,348),t.lineWidth=2,t.strokeRect(28,28,328,324),t.textAlign="center",t.font="bold 29px SimSun",t.fillStyle="#efe1b4",t.fillText("\u7406 \u5DE5 \u9644 \u4E2D\u3000\xB7\u3000\u5316 \u5B66",192,54),t.font='900 82px "Microsoft YaHei"',t.fillStyle="#27231e",t.fillText(n[r],192,179,324),t.strokeStyle=a,t.lineWidth=4,t.beginPath(),t.moveTo(38,205),t.lineTo(346,205),t.stroke(),t.font="bold 35px Consolas",t.fillText("LAB  /  "+(17+r).toString().padStart(3,"0"),188,248),t.fillStyle=a,t.font="bold 33px SimSun",t.fillText(r%3===0?"\u5B58  \u6863  \u6837  \u672C":"\u4EC5  \u4F9B  \u6559  \u5B66",188,307),t.restore()}})}var $l=(n,e,t)=>Math.max(e,Math.min(t,n)),ni=(n,e,t)=>new nn().setFromEuler(new Wt(n,e,t,"YXZ")),Xl=class{constructor(e){this.tex=e,this.r=new yr({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setSize(1224,900,!1),this.r.outputColorSpace=Mt,this.r.setClearColor(330765,0),this.el=this.r.domElement,this.el.className="modelSurface",this.el.setAttribute("aria-label","\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u653E\u5927\u7269\u54C1"),this.stage=new Zn,this.cam=new Dt(34,1224/900,.06,25),this.cam.position.z=4,this.env=Yh(),this.light=Hl(this.stage,this.env),this.stage.environmentIntensity=1.12,this.light.fill.intensity=1.54,this.light.key.intensity=2.45;let t=new Bi(9231843,2.04);t.position.set(-2,1,-3),this.stage.add(t),this.hand=new dn,this.stage.add(this.hand),this.storage=new Map,this.twist=new re,this.drag=null,this.zoom=1,this.start=0,this.focus=null,this.el.addEventListener("pointerdown",s=>{[0,2].includes(s.button)&&(s.preventDefault(),s.stopPropagation(),this.el.setPointerCapture(s.pointerId),this.drag=[s.clientX,s.clientY,s.button],this.twist.set(0,0),this.focus=null,this.manual=!0,this.el.classList.add("heldDown"))}),this.el.addEventListener("pointermove",s=>{if(!this.drag)return;let r=s.clientX-this.drag[0],a=s.clientY-this.drag[1],o=6.5/this.el.getBoundingClientRect().width;this.drag[0]=s.clientX,this.drag[1]=s.clientY,this.drag[2]===2||s.shiftKey?(this.hand.position.x=$l(this.hand.position.x+r*o*.5,-1.23,1.23),this.hand.position.y=$l(this.hand.position.y-a*o*.5,-1,1)):(this.hand.quaternion.premultiply(ni(a*o,r*o,0)).normalize(),this.twist.set(a*o*.22,r*o*.22).clampLength(0,.045))});let i=s=>{this.drag=null,this.el.classList.remove("heldDown"),s.stopPropagation()};for(let s of["pointerup","pointercancel","lostpointercapture"])this.el.addEventListener(s,i);this.el.addEventListener("wheel",s=>{s.preventDefault(),this.adjust(Math.exp(-s.deltaY*.0014))},{passive:!1}),this.el.addEventListener("contextmenu",s=>{s.preventDefault(),s.stopPropagation()}),this.el.ondblclick=()=>this.reset()}show(e,t,i){if(this.reduce=i,e.appendChild(this.el),!this.storage.has(t)){let s=Aa(t,this.tex||{}),r=new En().setFromObject(s),a=r.getCenter(new D),o=r.getSize(new D),l=["rod","rodLost","book","clip","key","hook","note","copy","ash"].includes(t);s.position.sub(a);let c=(t==="sealed"?1.7:t==="empty"?1.78:1.88)/Math.max(o.z,o.y,o.x*.81);s.position.multiplyScalar(c),s.scale.multiplyScalar(c);let u=["rod","rodLost","hook"].includes(t)?ni(1.09,-.18,.19):t==="ash"?ni(.67,-.08,-.21):t==="book"?ni(1.29,.19,-.14):["note","copy"].includes(t)?ni(1.38,-.04,-.109):l?ni(1.33,-.24,.42):ni(.145,-.36,-.038);this.storage.set(t,{g:s,angle:u,ext:o})}if(this.type!==t||!this.live){this.hand.clear(),this.type=t;let s=this.storage.get(t);this.hand.add(s.g),this.home=s.angle,this.start=performance.now(),this.reset(),this.hand.quaternion.copy(this.home),i||this.hand.quaternion.premultiply(ni(.07,-.24,-.025))}this.live=!0,this.draw()}reset(){this.focus=this.home,this.zoom=1,this.hand.position.set(0,0,0),this.manual=!0,this.twist.set(0,0)}adjust(e){this.zoom=$l(this.zoom*e,.61,3.75)}move(e,t){this.focus=this.hand.quaternion.clone().premultiply(ni(t,e,0)),this.twist.set(0,0)}draw(){if(!this.live)return;this.focus&&(this.hand.quaternion.slerp(this.focus,this.reduce?1:.2),this.hand.quaternion.angleTo(this.focus)<.001&&(this.focus=null)),!this.drag&&!this.reduce&&this.twist.lengthSq()>1e-7&&(this.hand.quaternion.premultiply(ni(this.twist.x,this.twist.y,0)).normalize(),this.twist.multiplyScalar(.87));let e=$l((performance.now()-this.start)/325,0,1);this.hand.scale.setScalar(this.zoom*(this.reduce?1:1-.14*Math.pow(1-e,3)));let t=document.getElementById("zoomLabel");t&&(t.textContent=Math.round(this.zoom*100)+"%"),this.r.render(this.stage,this.cam)}close(){this.live=!1,this.drag=null,this.el.remove()}},ql={"gear.rod":"rod","gear.rod.ready":"rod","gear.rod.lost":"rodLost","gear.hook":"hook","gear.lamp":"lamp","gear.lamp.empty":"empty","gear.tear.sealed":"sealed","gear.clip":"clip","gear.clip.map":"clip","gear.book":"book","gear.book.checked":"book","gear.handwriting":"copy","gear.tear":"tear","gear.key":"key","gear.key.used":"key","gear.key.map":"key","gear.milk":"milk","gear.milk.map":"milk","gear.ash":"ash","gear.note":"note"};var Kh={name:"HLG",version:1,entries:{"bio.0":"\u201C\u8BDA\u4FE1\u6C34\u7AD9\u66FE\u7ECF\u7684\u8D1F\u8D23\u4EBA\uFF0C\u8BFE\u4EE3\u8868\u642C\u4F5C\u4E1A\u7684\u65F6\u5019\u6C38\u8FDC\u7684\u795E\u201D","bio.1":"\u201C\u7A97\u5916\u7684\u9EBB\u96C0\uFF0C\u5728\u7535\u7EBF\u6746\u4E0A\u591A\u5634\u201D","bio.2":"\u4F53\u80B2\u751F\u8BF4\u662F","bio.3":"\u4ECE\u4E0D\u5199\u5316\u5B66\u4F5C\u4E1A\u4E4B\u4EBA","bio.4":"\u201C\u8FD8\u6709\u8FD9\u4E2A\u804C\u4F4D\uFF1F\u6211\u548B\u4E0D\u77E5\u9053\u201D","bio.5":"\u6253\u68D2\u7403\u7684\u4F53\u80B2\u751F\u8BF4\u662F","bio.6":"\u201C\u6211\u4E5F\u4E0D\u77E5\u9053\u554A\uFF0C\u4ED6\u4EEC\u600E\u4E48\u6BCF\u6B21\u53EA\u8003\u6211\u80CC\u8FC7\u7684\u53E4\u8BD7\uFF1F\u201D","bio.7":"\u201C\u505A\u4F60\u81EA\u5DF1\u201D","site.desk":"\u6211\u4ECE\u6765\u5C31\u4E0D\u77E5\u9053\u8FD9\u4E2A\u5730\u65B9\u662F\u5E72\u4EC0\u4E48\u7528\u7684"}};var Pt=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Wi=["map.stairs","gear.clip.map","gear.milk.map","gear.key.map","map.door"],Qh=["move","use","look","strike","defend"].map(n=>"action."+n),Lf=["site.desk","site.bench","site.pool","site.wxh","gear.note"],La=["duty.seal","duty.water","duty.checkout"],Zl=["\u5C01\u5B58\u8BD5\u5242","\u590D\u6838\u6C34\u4F4D","\u63D0\u524D\u7B7E\u9000"],jh=["\u968F\u8EAB\u7269\u54C1","\u5B9E\u9A8C\u5BA4","\u8D70\u5ECA","\u884C\u52A8\u724C","\u6280\u5DE7\u724C","\u5E38\u9A7B\u7279\u957F","\u4EBA\u7269","\u503C\u65E5\u987B\u77E5","\u72B6\u6001","\u7269\u54C1\u8BB2\u89E3"],Is=Pt,Yl=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);function $i(n,e=""){if(typeof n=="number")return`<span class="itemimg ${e}" style="background-position:${n%3*50}% ${~~(n/3)*100}%"></span>`;let t=+n.slice(1);return n[0]==="o"||n[0]==="p"?`<span class="itemimg sheet ${n[0]==="p"?"talents":"objects"} ${e}" style="background-position:${t%4*100/3}% ${~~(t/4)*100/3}%"></span>`:`<span class="ill ${e} ${n.startsWith("t")?"techart":""}" style="--pos:${t%3*50}% ${~~(t/3)*50}%"></span>`}function S_(n,e){let t=[],i=(h,d,p,g,v,m)=>t.push({id:h,name:d,cat:jh[p],pic:g,desc:v,loc:m}),s=(h,d,p,g,v="\u80CC\u5305")=>i("gear."+h,d,0,p,g,v);s("rod","\u5F15\u9B42\u9493",3,"\u7AD9\u5728\u6C60\u8FB9\u53EF\u4EE5\u4E0B\u94A9\u3002\u9493\u7AFF\u63D0\u4F9B 2 \u70B9\u52A0\u503C\u3002\u5148\u8C03\u67E5\u5B9E\u9A8C\u53F0\uFF0C\u5907\u597D\u9493\u7EBF\u518D\u51FA\u624B\u3002","\u80CC\u5305 \xB7 \u5C1A\u672A\u5907\u7EBF"),s("rod.ready","\u5F15\u9B42\u9493 \xB7 \u5DF2\u5907\u7EBF",3,"\u9493\u7EBF\u5DF2\u7ECF\u6536\u7D27\u3002\u9664\u4E86\u9493\u7AFF\u7684 2 \u70B9\uFF0C\u6302\u94A9\u6CD5\u8FD8\u80FD\u7ED9\u6551\u63F4\u52A0 3 \u70B9\u3002","\u80CC\u5305 \xB7 \u5B66\u4F1A\u6302\u94A9\u6CD5\u540E"),s("rod.lost","\u5F15\u9B42\u9493 \xB7 \u7F3A\u94A9",3,"\u4E3B\u4EFB\u6536\u8D70\u4E86\u9493\u94A9\u3002\u82B1\u4E00\u5F20\u8C03\u67E5\u724C\u63A5\u4E0A\u5907\u7528\u94A9\uFF0C\u5C31\u80FD\u7EE7\u7EED\u6551\u4EBA\u3002","\u80CC\u5305 \xB7 \u94A9\u5B50\u88AB\u6536\u8D70\u540E"),s("hook","\u5907\u7528\u94A9",3,"\u5939\u5728\u8896\u53E3\u7684\u5907\u7528\u94A9\u8FD8\u80FD\u6551\u6025\u3002\u63A5\u597D\u5B83\u4E5F\u5C31\u5907\u597D\u4E86\u9493\u7EBF\u3002","\u80CC\u5305 \xB7 \u94A9\u5B50\u88AB\u6536\u8D70\u540E"),s("lamp","\u81EA\u5236\u9152\u7CBE\u706F",2,"\u5148\u6D88\u8017\u4E3B\u4EFB\u7684\u5904\u7F6E\u518D\u70B9\u706F\u3002\u706F\u6CB9\u53EA\u591F\u9A71\u79BB\u4E00\u6B21\uFF0C\u751F\u9B42\u4E4B\u6CEA\u4E5F\u53EF\u4EE5\u88C5\u8FDB\u706F\u74F6\u91CC\u3002"),s("lamp.empty","\u9152\u7CBE\u706F \xB7 \u6CB9\u5C3D",2,"\u653E\u5230\u8033\u8FB9\u6447\u4E00\u6447\uFF0C\u7A7A\u74F6\u91CC\u4E5F\u6709\u811A\u6B65\u58F0\u3002","\u80CC\u5305 \xB7 \u70B9\u71C3\u540E"),s("tear.sealed","\u5C01\u5B58\u7684\u751F\u9B42\u4E4B\u6CEA","o2","\u706B\u5149\u7184\u4E86\u3002\u6C34\u6EF4\u4E0D\u518D\u6572\u6253\u6211\u7684\u638C\u5FC3\u3002","\u80CC\u5305 \xB7 \u88C5\u5165\u706F\u74F6\u540E"),s("handwriting","\u5B66\u53F7\u6284\u4EF6","o0","\u4FBF\u7B7E\u80CC\u9762\u7684\u5B57\u8FD8\u6CA1\u6709\u5E72\u3002\u7528\u8FD9\u4E2A\u53F7\u7801\u6838\u5BF9\u70B9\u540D\u518C\u3002","\u80CC\u5305 \xB7 \u5F52\u8FD8\u7B14\u8BB0\u540E"),s("ash","\u7184\u706D\u7684\u706B\u67F4","o10","\u706B\u7130\u65E9\u5C31\u706D\u4E86\uFF0C\u7070\u70EC\u8FD8\u5728\u53D1\u70EB\u3002","\u80CC\u5305 \xB7 \u5212\u8FC7\u706B\u67F4\u540E"),s("note","\u4FBF\u7B7E\u4E00",0,"\u300C\u8981\u770B\u6E05\u90A3\u4E00\u622A\u8896\u5B50\u4E0A\u7684\u5B66\u53F7\u3002\u300D"),s("clip","\u5E9F\u8BD5\u7BA1\u5939",1,"\u628A\u5E9F\u5939\u4F38\u8FDB\u6C60\u5B50\uFF0C\u9A97\u4E3B\u4EFB\u628A\u5B83\u6536\u8D70\u3002\u4ED6\u8FD9\u8F6E\u5C31\u4E0D\u80FD\u518D\u6CA1\u6536\u9493\u94A9\u3002","\u80CC\u5305 \xB7 \u6301\u6709\u65F6"),s("milk","\u725B\u5976",4,"\u89E3\u9664\u7682\u5316\uFF0C\u6062\u590D 8 \u751F\u547D\u30012 \u4F53\u529B\uFF0C\u538B\u529B\u964D\u4F4E 2\u3002","\u80CC\u5305 \xB7 \u6301\u6709\u65F6"),s("key","\u540E\u95E8\u94A5\u5319",5,"\u7AD9\u5728\u6C60\u8FB9\uFF0C\u7528\u4E00\u5F20\u64CD\u4F5C\u724C\u6253\u5F00\u540E\u95E8\u3002\u79BB\u5F00\u8FD8\u9700\u4E00\u5F20\u79FB\u52A8\u3002","\u80CC\u5305 \xB7 \u5F00\u95E8\u524D"),s("key.used","\u540E\u95E8\u94A5\u5319 \xB7 \u5DF2\u5F00\u9501",5,"\u94A5\u5319\u8FD8\u6E7F\u7740\u3002\u540E\u95E8\u5DF2\u5F00\uFF0C\u53EF\u4EE5\u4ECE\u6C60\u8FB9\u79BB\u5F00\u3002","\u80CC\u5305 \xB7 \u5F00\u95E8\u540E"),s("tear","\u751F\u9B42\u4E4B\u6CEA","c8","\u5B66\u957F\u7559\u4E0B\u7684\u6C34\u6EF4\uFF0C\u6478\u4E0A\u53BB\u8FD8\u662F\u6E29\u7684\u3002","\u80CC\u5305 \xB7 \u5B66\u957F\u8131\u9669\u540E"),s("book","\u5907\u8BFE\u7B14\u8BB0",0,"\u5B57\u8FF9\u5728\u6162\u6162\u53D8\u6DE1\u3002\u56DE\u5230\u524D\u95E8\u8BB2\u53F0\uFF0C\u7FFB\u5F00\u70B9\u540D\u518C\u6838\u5B9E\u5B66\u53F7\u3002","\u80CC\u5305 \xB7 \u6838\u5BF9\u524D"),s("book.checked","\u5907\u8BFE\u7B14\u8BB0 \xB7 \u5DF2\u6838\u5BF9",0,"\u70B9\u540D\u518C\u4E0A\u4E5F\u6709\u8FD9\u4E2A\u5B66\u53F7\u3002\u7B7E\u540D\u5904\u7684\u58A8\u8FF9\u8FD8\u6CA1\u6709\u5E72\u3002","\u80CC\u5305 \xB7 \u6838\u5BF9\u540E");let r=(h,d,p,g,v="\u573A\u666F\u56FE\u9274")=>i("site."+h,d,1,p,g,v);r("desk","\u524D\u95E8\u8BB2\u53F0",0,"\u684C\u4E0A\u644A\u7740\u503C\u65E5\u987B\u77E5\u548C\u70B9\u540D\u518C\u3002\u8FD9\u9053\u95E8\u4E00\u76F4\u80FD\u63A8\u5F00\u3002","\u8BB2\u53F0\u6807\u8BB0 \xB7 \u573A\u666F\u56FE\u9274"),r("bench","\u4E2D\u6392\u5B9E\u9A8C\u53F0","c2","\u8BD5\u7BA1\u67B6\u65C1\u538B\u7740\u4E00\u672C\u5907\u8BFE\u7B14\u8BB0\u3002\u767B\u8BB0\u7C3F\u7684\u80CC\u9762\u753B\u7740\u6302\u94A9\u6CD5\u3002","\u5B9E\u9A8C\u53F0\u6807\u8BB0 \xB7 \u573A\u666F\u56FE\u9274"),r("pool","\u540E\u6392\u7682\u5316\u6C60","c8","\u6C60\u6CBF\u9732\u51FA\u4E00\u622A\u6821\u670D\u3002\u6C34\u9762\u4E0B\u4F20\u6765\u7684\u6572\u51FB\u58F0\uFF0C\u8D8A\u6765\u8D8A\u8F7B\u3002","\u7682\u5316\u6C60\u6807\u8BB0 \xB7 \u573A\u666F\u56FE\u9274"),r("pool.saved","\u7682\u5316\u6C60 \xB7 \u5DF2\u6551\u51FA","c8","\u6C34\u91CC\u53EA\u5269\u4E0B\u4E00\u622A\u767D\u7EBF\u3002\u6821\u670D\u8896\u53E3\u7684\u6C34\u8FD8\u5728\u5F80\u5730\u4E0A\u6EF4\u3002","\u7682\u5316\u6C60\u6807\u8BB0 \xB7 \u5B66\u957F\u8131\u9669\u540E"),r("pool.late","\u7682\u5316\u6C60 \xB7 \u6765\u8FDF","c8","\u6307\u8282\u6572\u51FB\u642A\u74F7\u7684\u58F0\u97F3\u6D88\u5931\u4E86\u3002\u6C34\u9762\u5E73\u5F97\u50CF\u4E00\u5F20\u767D\u7EB8\u3002","\u7682\u5316\u6C60\u6807\u8BB0 \xB7 \u9519\u8FC7\u6551\u63F4\u540E"),r("wxh","\u5E74\u7EA7\u4E3B\u4EFB WXH","c6","\u4ED6\u628A\u4E24\u624B\u80CC\u5728\u8EAB\u540E\uFF0C\u624B\u91CC\u7684\u70B9\u540D\u518C\u7EB9\u4E1D\u4E0D\u52A8\u3002\u552F\u4E00\u4E0D\u5BF9\u52B2\u7684\u662F\u4ED6\u7684\u5634\u3002","\u4E3B\u4EFB\u6807\u8BB0 \xB7 \u573A\u666F\u56FE\u9274"),r("roll","\u70B9\u540D\u518C",0,"\u7B2C\u5341\u4E03\u884C\u7684\u540D\u5B57\u88AB\u6C34\u6D78\u900F\u3002\u62FF\u5230\u5907\u8BFE\u7B14\u8BB0\u4EE5\u540E\uFF0C\u518D\u6765\u6838\u5BF9\u3002"),r("sign","\u503C\u65E5\u987B\u77E5",0,"\u4ECA\u591C\u53EA\u6709\u4E00\u6761\u4E34\u65F6\u89C4\u5B9A\u3002\u5148\u67E5\u9605\uFF0C\u5C31\u80FD\u770B\u6E05\u5DE1\u89C6\u65B9\u5411\u3002"),r("log","\u5B9E\u9A8C\u767B\u8BB0\u7C3F",0,"\u5B9E\u9A8C\u65E5\u671F\u505C\u5728\u4E0A\u4E2A\u661F\u671F\u3002\u7EB8\u9875\u80CC\u9762\u7684\u7EBF\u6761\u50CF\u662F\u4E00\u5F20\u6551\u4EBA\u7528\u7684\u56FE\u3002"),r("matches","\u706B\u67F4",2,"\u76D2\u5B50\u91CC\u4F20\u51FA\u7802\u7EB8\u7684\u6469\u64E6\u58F0\u3002\u4E3B\u4EFB\u4F1A\u7528\u5634\u91CC\u7684\u624B\u637B\u706D\u706B\u67F4\u3002"),r("plate","\u642A\u74F7\u76D8","c3","\u6572\u4E00\u4E0B\uFF0C\u58F0\u97F3\u4F1A\u6CBF\u7740\u957F\u684C\u4F20\u8FC7\u53BB\u3002\u4ED6\u5F97\u6765\u5236\u6B62\u4F60\u3002"),r("bag","\u4E66\u5305","c4","\u628A\u4E66\u5305\u6321\u5728\u80F8\u524D\uFF0C\u7ED9\u81EA\u5DF1\u591A\u7559\u4E00\u70B9\u9000\u8DEF\u3002"),r("leave","\u8BF7\u5047\u6761",0,"\u73ED\u4E3B\u4EFB\u7684\u7B7E\u540D\u8FD8\u5728\u3002\u771F\u6B63\u88AB\u6293\u4F4F\u65F6\u624D\u7528\u5F97\u4E0A\u3002"),r("work","\u4F5C\u4E1A\u6536\u4EA4\u8868",0,"\u6700\u540E\u4E00\u680F\u7559\u7ED9\u5E74\u7EA7\u4E3B\u4EFB\u7B7E\u5B57\u3002"),r("switch","\u6697\u95F8","c1","\u51E0\u6839\u7535\u7EBF\u85CF\u5728\u4E2D\u6392\u684C\u5E95\u3002\u77E5\u9053\u7EBF\u8DEF\u8D70\u5411\u7684\u4EBA\uFF0C\u53EF\u4EE5\u8BA9\u6574\u95F4\u6559\u5BA4\u6697\u4E0B\u6765\u3002"),r("ruler","\u6C34\u4F4D\u5C3A","c8","\u523B\u5EA6\u4E00\u76F4\u5728\u4E0A\u5347\u3002\u590D\u6838\u6C34\u4F4D\u65F6\uFF0C\u4ED6\u5F97\u81EA\u5DF1\u6309\u4F4F\u8FD9\u628A\u91CF\u5C3A\u3002"),r("seal","\u8BD5\u5242\u5C01\u6761",1,"\u7EA2\u7EBF\u5728\u74F6\u53E3\u7ED5\u4E86\u4E09\u5708\u3002\u4E3B\u4EFB\u8981\u505C\u4E0B\u6765\u9010\u9879\u6838\u5BF9\u3002"),r("back","\u540E\u95E8",5,"\u5B89\u5168\u51FA\u53E3\u7684\u706F\u662F\u7EA2\u7684\u3002\u95E8\u9501\u53EF\u4EE5\u7528\u95E8\u536B\u503C\u73ED\u53F0\u7684\u94A5\u5319\u6253\u5F00\u3002"),r("bottle","\u73BB\u7483\u74F6","c1","\u8F7B\u8F7B\u63A8\u4E00\u4E0B\uFF0C\u5B83\u5C31\u4F1A\u6CBF\u684C\u8FB9\u6EDA\u5411\u53E6\u4E00\u5934\u3002"),r("junk","\u8C03\u5305\u7528\u7684\u6742\u7269","t4","\u7F20\u5728\u9493\u7AFF\u4E0A\u7684\u788E\u5E03\u548C\u7EBF\u5934\uFF0C\u6478\u8D77\u6765\u50CF\u4E00\u6BB5\u677E\u5F00\u7684\u9493\u7EBF\u3002"),n.desc.forEach((h,d)=>i(Wi[d],d>0&&d<4?n.goods[d]+" \xB7 \u8D70\u5ECA":n.places[d],2,[0,1,4,5,2][d],h,"\u8D70\u5ECA \xB7 "+n.places[d]));let a=["\u6362\u4F4D\u5230\u76F8\u90BB\u533A\u57DF\u3002\u7559\u5230\u4E3B\u4EFB\u884C\u52A8\u65F6\uFF0C\u53EF\u4EE5\u8EB2\u5F00\u6293\u6355\u3002","\u62FF\u4E1C\u897F\u3001\u64CD\u4F5C\u5668\u5177\u6216\u6551\u4EBA\u3002\u7528\u5B9E\u9A8C\u59D4\u5458\u7279\u957F\uFF0C\u6BCF\u8F6E\u53EF\u591A\u62FF\u4E00\u5F20\u3002","\u68C0\u67E5\u5B9E\u9A8C\u53F0\uFF0C\u9605\u8BFB\u987B\u77E5\uFF0C\u67E5\u9A8C\u7B14\u8BB0\u6216\u63A5\u4E0A\u5907\u7528\u94A9\u3002","\u8FD1\u8EAB\u70B9\u706F\uFF0C\u6216\u6572\u54CD\u642A\u74F7\u76D8\u5F15\u5F00\u4E3B\u4EFB\u7684\u624B\u3002","\u53EF\u4EE5\u63D0\u524D\u4E3E\u8D77\u4E66\u5305\uFF0C\u4E5F\u53EF\u4EE5\u7559\u5230\u4E3B\u4EFB\u6293\u4F60\u65F6\u683C\u6321\u3002"];n.cards.forEach((h,d)=>i(Qh[d],h,3,"c"+d,a[d],"\u624B\u724C \xB7 \u6307\u5411\u884C\u52A8\u724C")),i("wxh.walk","\u5DE1\u89C6",3,"c0","\u4E3B\u4EFB\u53EF\u4EE5\u79FB\u52A8\u4E00\u4E2A\u533A\u57DF\u3002\u8FFD\u8E2A\u65F6\uFF0C\u4ED6\u4F1A\u53BB\u4F60\u6700\u540E\u51FA\u73B0\u7684\u4F4D\u7F6E\u3002","\u4E3B\u4EFB \xB7 \u5DE1\u89C6"),i("wxh.act","\u5904\u7F6E",3,"c6","\u6CA1\u6536\u5668\u5177\u3001\u6390\u706D\u706B\u67F4\u548C\u6293\u6355\u5171\u7528\u8FD9\u5F20\u724C\u3002\u8017\u6389\u540E\uFF0C\u540C\u4E00\u8F6E\u4E0D\u80FD\u518D\u7528\u3002","\u4E3B\u4EFB \xB7 \u5904\u7F6E"),n.tc.forEach(([h,d],p)=>i("tech."+p,h,4,"t"+p,d,"\u6280\u5DE7\u624B\u724C \xB7 \u67E5\u770B\u8BE6\u60C5")),n.perks.forEach(([h,d,p],g)=>i("perk."+g,h,5,"c"+(g>>1),p,"\u8F66\u5361\u4E0E\u80CC\u5305 \xB7 "+n.sk[g>>1])),n.names.forEach((h,d)=>i("bio."+d,h,6,"c"+d,n.bios[d],"\u5B66\u751F\u6863\u6848 \xB7 \u81EA\u8FF0")),i("bio.7","\u81EA\u9009\u7279\u957F\u751F",6,"c2","\u6BD4\u8D77\u7167\u7740\u73ED\u4E3B\u4EFB\u7684\u5B89\u6392\uFF0C\u6211\u8FD8\u662F\u66F4\u613F\u610F\u81EA\u5DF1\u8BD5\u8BD5\u3002","\u5B66\u751F\u6863\u6848 \xB7 \u81EA\u5B9A\u4E49\u5C5E\u6027"),["\u5728\u4E2D\u6392\u4EA4\u51FA\u4E00\u5F20\u9632\u5FA1\u724C\uFF0C\u8BF7\u4E3B\u4EFB\u68C0\u67E5\u8BD5\u5242\u5C01\u6761\u3002\u4ED6\u5C06\u8017\u6389\u5DE1\u89C6\uFF0C\u7559\u5728\u539F\u5904\u3002","\u5728\u6C60\u8FB9\u4EA4\u51FA\u4E00\u5F20\u8C03\u67E5\u724C\uFF0C\u8BF7\u4E3B\u4EFB\u6838\u5BF9\u6C34\u4F4D\u3002\u4ED6\u5C31\u6CA1\u6709\u5904\u7F6E\u6765\u6536\u8D70\u9493\u94A9\u4E86\u3002","\u6551\u63F4\u6709\u4E86\u7ED3\u679C\u540E\uFF0C\u56DE\u8BB2\u53F0\u7528\u4E00\u5F20\u64CD\u4F5C\u724C\u7B7E\u9000\uFF0C\u7ACB\u5373\u8865\u4E00\u5F20\u79FB\u52A8\u3002"].forEach((h,d)=>i(La[d],Zl[d],7,[1,"c8",0][d],h,"\u80CC\u5305 \xB7 \u7FFB\u9605\u987B\u77E5\u540E")),[["soap","\u7682\u5316","\u6CE1\u6CAB\u5DF2\u7ECF\u722C\u4E0A\u624B\u80CC\u3002\u6BCF\u8F6E\u672B\u4F53\u529B\u51CF 1\uFF0C\u559D\u725B\u5976\u53EF\u4EE5\u89E3\u9664\u3002"],["fire","\u706F\u706B\u9A71\u79BB","\u672C\u8F6E\u4ED6\u65E0\u6CD5\u884C\u52A8\u3002\u6012\u6C14\u8FBE\u5230 3 \u683C\u6216\u5904\u4E8E\u7EDD\u5883\u65F6\uFF0C\u989D\u5916\u505C\u624B\u4E00\u8F6E\uFF0C\u5426\u5219\u989D\u5916\u505C\u624B\u4E24\u8F6E\u3002"],["guard","\u67B6\u9632","\u672C\u8F6E\u7684\u9632\u5FA1\u9AB0\u589E\u52A0\u56DB\u9762\u3002\u6293\u6355\u65F6\u53EF\u4EE5\u76F4\u63A5\u7528\u4E66\u5305\u683C\u6321\u3002"],["dark","\u65AD\u7535","\u590D\u7535\u4F1A\u62D6\u4F4F\u4E3B\u4EFB\u3002\u4E0B\u4E00\u8F6E\u706F\u5149\u5C31\u4F1A\u6062\u590D\u3002"],["quiet","\u5C4F\u606F","\u672C\u8F6E\u6F5C\u884C +25\u3002\u88AB\u8FFD\u8E2A\u65F6\u79FB\u52A8\u53EF\u4EE5\u6682\u65F6\u9690\u853D\uFF0C\u4E0B\u4E00\u8F6E\u4E3B\u4EFB\u4ECD\u4F1A\u8FFD\u6765\u3002"],["steal","\u987A\u624B\u7275\u7F8A","\u8FDB\u5165\u4E2D\u6392\u65F6\u987A\u624B\u53D6\u8D70\u5939\u5B50\u548C\u7B14\u8BB0\uFF0C\u5907\u597D\u9493\u7EBF\u3002"],["sub","\u8C03\u5305","\u4E3B\u4EFB\u8FD9\u6B21\u53EA\u80FD\u62FF\u5230\u6742\u7269\u3002\u4E0B\u94A9\u4ECD\u7136\u6709\u6548\u3002"]].forEach(([h,d,p],g)=>i("status."+h,d,8,"c"+[8,1,4,6,5,2,3][g],p,"\u5F53\u524D\u72B6\u6001 \xB7 \u80CC\u5305"));for(let[h,d,p,g]of[["cover","\u9690\u853D","p11","\u672C\u8F6E\u907F\u5F00\u6293\u6355\u548C\u6CA1\u6536\u3002\u539F\u5730\u8C03\u67E5\u4E0D\u4F1A\u53D7\u8FFD\u8E2A\u5E72\u6270\u3002\u79FB\u52A8\u6216\u516C\u5F00\u51FA\u58F0\u4F1A\u66B4\u9732\u4F4D\u7F6E\u3002"],["soaked","\u6E7F\u8863","p4","\u6C34\u58F0\u66B4\u9732\u4E86\u884C\u8E2A\u3002\u76F4\u5230\u4E0B\u8F6E\u7ED3\u675F\u90FD\u65E0\u6CD5\u6F5C\u884C\u6216\u70B9\u706F\u3002"],["uneasy","\u624B\u6296","p5","\u538B\u529B\u8FBE\u5230 4 \u683C\u65F6\uFF0C\u6F5C\u884C\u4E0E\u53D7\u538B\u8C03\u67E5\u7684\u6210\u529F\u7387\u964D\u4F4E 10 \u4E2A\u767E\u5206\u70B9\u3002"],["pursuit","\u8FFD\u8E2A","p14","\u88AB\u4E3B\u4EFB\u8BB0\u4F4F\u540E\uFF0C\u8D70\u8FDC\u4E5F\u7529\u4E0D\u6389\u4ED6\u3002\u9690\u853D\u80FD\u8BA9\u4ED6\u641C\u5411\u4F60\u4E0A\u6B21\u51FA\u73B0\u7684\u4F4D\u7F6E\u3002"]])i("status."+h,d,8,p,g,"\u5F53\u524D\u72B6\u6001 \xB7 \u80CC\u5305");let l={"gear.note":"o0","gear.hook":"o1","gear.tear":"o2","site.bag":"o3","site.desk":"o4","site.bench":"o5","site.pool":"o6","site.pool.saved":"o2","site.pool.late":"o6","site.wxh":"o7","site.roll":"o8","site.sign":"o9","site.log":"o8","site.matches":"o10","site.plate":"o11","site.switch":"o12","site.ruler":"o13","site.seal":"o14","site.back":"o15","site.bottle":"o14","site.leave":"p7","site.work":"p6","site.junk":"t4","map.stairs":"p11","map.door":"o15","duty.seal":"o14","duty.water":"o13","duty.checkout":"o8","wxh.walk":"p14","wxh.act":"p15","status.fire":"p9","status.guard":"o3","status.quiet":"p4","status.dark":"o12","status.soap":"p5","bio.7":"o0"};for(let h of t)Yl(Kh.entries,h.id)&&(h.desc=Kh.entries[h.id]),h.base=h.desc,h.id.startsWith("perk.")?h.pic="p"+h.id.slice(5):h.id.startsWith("bio.")&&h.id!=="bio.7"?h.pic="p"+ +h.id.slice(4)*2:h.pic=l[h.id]??h.pic;let c=["rod","rodLost","hook","lamp","empty","sealed","note","copy","clip","milk","key","tear","book","ash"],u=["rod","rod.lost","hook","lamp","lamp.empty","tear.sealed","note","handwriting","clip","milk","key","tear","book","ash"];for(let[h,d]of c.entries()){let p=t.find(g=>g.id==="gear."+u[h]);t.push({id:"guide."+d.toLowerCase(),cat:jh[9],name:p.name+" \xB7 \u8BB2\u89E3",loc:"\u68C0\u89C6\u7269\u54C1 \xB7 \u9002\u7528\u60C5\u5F62",desc:e[d][1],base:e[d][1],pic:p.pic})}return t}function Df({root:n,post:e,notify:t,apply:i,opened:s,closed:r}){let a=document.createElement("div");a.id="archive",n.appendChild(a);let o=H=>a.querySelector(H),l=null,c=0,u=[],h=new Map,d=Object.create(null),p={},g="",v="",m="",f=!1,y="",_="",x=null,E=!1,S=!1,R="",I=!1,T="",b=H=>d[H]??h.get(H)?.desc??"",L=H=>p[H]??h.get(H)?.desc??"",k=()=>u.filter(H=>L(H.id)!==b(H.id)),O=()=>u.filter(H=>L(H.id)!==H.desc),V=()=>k().every(H=>L(H.id).trim()&&Array.from(L(H.id)).length<=240),X=()=>a.classList.contains("active");function $(H,te){u.length||(u=S_(H,te),h=new Map(u.map(Q=>[Q.id,Q])),g=u[0].id,ie("load"))}function ie(H,te){y||(y=H,e("texts",H,{entries:te,...H==="save"?{expected:d}:{}}),X()&&le())}function G(H){if(!u.length||X())return;let te=h.has(H);te&&(g=H),m="",v="",f=!1,p={...d},_="",x=null,E=!1,s(),a.classList.add("active"),a.innerHTML=`<section class="editor" role="dialog" aria-label="\u7269\u54C1\u7F16\u8F91\u53F0"><header>
  <div class="seal-stamp">\u6821<br>\u5BF9</div><div><h2>\u7269\u54C1\u7F16\u8F91\u53F0</h2><small>\u4EBA\u7C7B\u63A5\u5165  /  MCP\u3000\xB7\u3000\u6587\u5B57\u53EF\u968F\u6E38\u620F\u4E00\u8D77\u5206\u53D1</small></div>
  <button data-a="import">\u5BFC\u5165 JSON</button><button data-a="export">\u5BFC\u51FA\u6587\u5B57</button><button class="sharebtn" data-a="publish" title="\u5BFC\u51FA\u5F53\u524D\u6E38\u620F\u548C\u6587\u6848\uFF0C\u5305\u542B\u8349\u7A3F\uFF0C\u6392\u9664\u5B58\u6863">\u6253\u5305\u5206\u4EAB</button><button class="edreturn" data-a="close">\u8FD4\u56DE\u6E38\u620F\u3000Esc</button></header>
  <section class="desk"><aside>
   <input type="search" id="lookup" autocomplete="off" placeholder="\u641C\u7D22\u540D\u79F0\u3001\u5185\u5BB9\u6216\u7F16\u53F7" aria-label="\u67E5\u627E\u6761\u76EE">
   <div class="edfilter"><select id="category" aria-label="\u5206\u7C7B"><option value="">\u6240\u6709\u5206\u7C7B</option>${jh.map(Q=>"<option>"+Q+"</option>").join("")}</select><button data-a="changed">\u53EA\u770B\u4FEE\u6539</button></div>
   <div id="listcount"></div><div id="entries"></div></aside>
   <article><section class="edhead" id="entryhead"></section>
   <div class="edline"><label for="descinput">\u4FEE\u6539\u63CF\u8FF0</label><span id="count"></span></div>
   <textarea id="descinput" spellcheck="false" aria-label="\u4FEE\u6539\u63CF\u8FF0" placeholder="\u8F93\u5165\u5E0C\u671B\u5728\u6E38\u620F\u4E2D\u770B\u5230\u7684\u6587\u5B57"></textarea>
   <div class="edline"><span>\u539F\u59CB\u6587\u6848</span><button data-a="restore">\u6062\u590D\u8FD9\u6761\u539F\u6587</button></div><div id="original"></div>
   <div class="previewbox"><small>\u6E38\u620F\u5185\u9884\u89C8</small><p id="edpreview"></p></div>
   </article></section>
   <footer><div><span id="editstatus"></span><small id="editpath"></small></div>
   <button data-a="reset">\u5168\u90E8\u6062\u590D\u539F\u6587</button><button data-a="discard">\u64A4\u56DE\u672C\u6761</button><button class="edsave" data-a="save">\u4FDD\u5B58\u4FEE\u6539\u3000Ctrl S</button></footer>
   <div id="edcover"></div></section>`,o("#lookup").oninput=Q=>{v=Q.target.value.trim().toLowerCase(),Ge(!0)},o("#category").onchange=Q=>{m=Q.target.value,Ge(!0)},o("#descinput").oninput=Q=>{!I||_||y||(p[g]=Q.target.value,le(),Ge())},Ge(),J(g,!0),y||ie("load"),te?o("#descinput").focus():o("#lookup").focus()}function ue(){if(e("exit-seen"),!X()){e("exit");return}if(y==="import"||y==="export"||y==="publish"){t("\u8BF7\u5148\u5B8C\u6210\u6587\u4EF6\u64CD\u4F5C\u3002");return}if(S=!0,y==="save"){E=!0;return}if(_==="preview"||_==="reset"){me(""),S=!1;return}if(k().length){me("leave");return}_e()}function de(){if(!(y&&y!=="load")){if(_){S=!1,me("");return}if(k().length){me("leave");return}_e()}}function _e(){a.classList.remove("active"),a.innerHTML="",r(),S&&e("exit"),S=!1,p={},x=null,E=!1,_=""}function Ue(H){return L(H.id)!==b(H.id)?"\u672A\u5B58":L(H.id)!==H.desc?"\u5DF2\u6539":""}function Ge(H=!1){let te=u.filter(Y=>(!m||m===Y.cat)&&(!f||Ue(Y))&&(!v||[Y.name,Y.desc,Y.loc,Y.id,L(Y.id)].join("  ").toLowerCase().includes(v))),Q=o("#entries"),q=Q.scrollTop;o("#listcount").textContent=te.length+" / "+u.length+" \u6761",Q.innerHTML=te.map(Y=>`<button data-a="select" data-key="${Y.id}" class="${Y.id===g?"pick":""}"><span>${Is(Y.name)}<small>${Is(Y.loc)}</small></span><i>${Ue(Y)}</i></button>`).join("")||'<p class="emptylist">\u6CA1\u6709\u5339\u914D\u7684\u63CF\u8FF0</p>',Q.scrollTop=H?0:q,H&&te.length&&!te.some(Y=>Y.id===g)&&J(te[0].id,!1)}function J(H,te){if(!h.has(H))return;g=H;let Q=h.get(H);o("#entryhead").innerHTML=$i(Q.pic)+`<div><small>${Q.cat}\u3000/\u3000${Is(Q.loc)}</small><h3>${Is(Q.name)}</h3><code>${Q.id}</code></div>`,o("#descinput").value=L(H),o("#original").textContent=Q.desc,o("#entries .pick")?.classList.remove("pick");let q=o('[data-key="'+H+'"]');q?.classList.add("pick"),te&&q?.scrollIntoView({block:"nearest"}),le()}function le(){let H=L(g),te=Array.from(H).length,Q=k();o("#count").textContent=te+" / 240 \u5B57",o("#count").className=te>240||!H.trim()?"edwarn":"",o("#edpreview").textContent=H,o("#descinput").readOnly=!!y||!I,o("#editstatus").textContent=T||(I?y?"\u6B63\u5728\u5904\u7406\u2026":V()?Q.length?Q.length+" \u6761\u672A\u4FDD\u5B58\uFF0C\u5207\u6362\u6761\u76EE\u4F1A\u4FDD\u7559\u8349\u7A3F":"\u672C\u673A\u4FEE\u6539 "+O().length+" \u6761"+(c?"\u3000/\u3000\u968F\u5305\u6587\u6848 "+c+" \u6761":"\u3000/\u3000\u5DF2\u4FDD\u5B58"):"\u8BF7\u68C0\u67E5\u7A7A\u767D\u6216\u8D85\u8FC7 240 \u5B57\u7684\u63CF\u8FF0":"\u6B63\u5728\u8BFB\u53D6\u63CF\u8FF0\u2026"),o("#editstatus").className=T||!V()?"edwarn":"",o("#editpath").textContent=R?"%LOCALAPPDATA%\\HLG-NightLab-25D\\"+(R.endsWith(".bak")?"descriptions.json.bak":"descriptions.json"):"\u672C\u673A\u5355\u72EC\u5B58\u50A8\uFF0C\u91CD\u65B0\u5F00\u5C40\u4E0D\u4F1A\u6E05\u7A7A",o("#editpath").title=R;for(let q of["restore","discard","reset","save","import","export","publish"])o('[data-a="'+q+'"]').disabled=!!y||!I||q==="save"&&(!Q.length||!V())||(q==="export"||q==="publish")&&!V()||q==="reset"&&!O().length||q==="discard"&&H===b(g)||q==="restore"&&H===h.get(g).desc}function me(H){H&&!_&&(l=document.activeElement),_=H;let te=o("#edcover");if(te.classList.toggle("on",!!_),a.querySelectorAll(".editor>header,.editor>.desk,.editor>footer").forEach(A=>A.inert=!!_),!_){te.innerHTML="",l?.isConnected&&l.focus({preventScroll:!0}),l=null;return}let Q=_==="preview",q=_==="reset",Y=Q?u.filter(A=>Yl(x,A.id)&&x[A.id]!==L(A.id)):[];te.innerHTML=`<div class="edask">
  <h3>${Q?"\u5BFC\u5165\u9884\u89C8":q?"\u5168\u90E8\u6062\u590D\u539F\u59CB\u6587\u6848\uFF1F":"\u8FD8\u6709 "+k().length+" \u6761\u63CF\u8FF0\u672A\u4FDD\u5B58"}</h3>
  <p>${Q?"\u4EE5\u4E0B "+Y.length+" \u6761\u4F1A\u66FF\u6362\u8349\u7A3F\u3002\u672A\u5217\u51FA\u7684\u6761\u76EE\u4FDD\u6301\u539F\u6837\uFF0C\u4FDD\u5B58\u540E\u624D\u5199\u5165\u6E38\u620F\u3002":q?"\u6240\u6709\u5DF2\u4FEE\u6539\u7684\u6761\u76EE\u5C06\u5148\u5728\u8349\u7A3F\u4E2D\u8FD8\u539F\u3002\u4FDD\u5B58\u540E\u624D\u4F1A\u751F\u6548\u3002":"\u4FDD\u5B58\u540E\u7ACB\u523B\u5728\u6E38\u620F\u4E2D\u751F\u6548\u3002\u4F60\u4E5F\u53EF\u4EE5\u653E\u5F03\u672C\u6B21\u4FEE\u6539\u3002"}</p>
  ${Q?'<div class="diffs">'+Y.map(A=>"<p><b>"+Is(A.name)+"</b><small>"+Is(L(A.id))+"</small>"+Is(x[A.id])+"</p>").join("")+"</div>":""}
  <div><button data-a="cancel">${_==="leave"?"\u7EE7\u7EED\u7F16\u8F91":"\u53D6\u6D88"}</button>${_==="leave"?'<button data-a="forget">\u653E\u5F03\u672C\u6B21\u4FEE\u6539</button>':""}
  <button class="edsave" data-a="accept" ${_==="leave"&&!V()||Q&&!Y.length?"disabled":""}>${Q?"\u5E94\u7528\u5230\u8349\u7A3F":q?"\u6062\u590D\u5168\u90E8":S?"\u4FDD\u5B58\u5E76\u9000\u51FA":"\u4FDD\u5B58\u5E76\u8FD4\u56DE"}</button></div></div>`,te.querySelector("button").focus({preventScroll:!0})}function he(H=!1){if(y||!I||!k().length)return;if(!V()){let Q=k().find(q=>!L(q.id).trim()||Array.from(L(q.id)).length>240);Q&&J(Q.id,!0),t("\u8BF7\u586B\u5199 1 \u81F3 240 \u5B57\u7684\u63CF\u8FF0\u3002");return}E=H;let te=Object.fromEntries(Object.entries(d).filter(([Q])=>!h.has(Q)));for(let Q of O())te[Q.id]=L(Q.id);ie("save",te)}function Ie(H){if(!(!H||H.op!==y)){if(y="",H.cancel){X()&&le();return}if(!H.ok){S=!1,E=!1,T=H.error||"\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",H.op==="load"&&(I=!1,R=H.path||""),t(T),X()&&le();return}if(T=H.warning||"",T&&t(T),H.op==="load"||H.op==="save"){let te=JSON.stringify(u.map(Q=>b(Q.id)));if(H.op==="load"){c=0;for(let Q of u)Q.desc=Q.base,H.package&&Yl(H.package,Q.id)&&typeof H.package[Q.id]=="string"&&H.package[Q.id].trim()&&(Q.desc=H.package[Q.id],c++)}I=!0,d=Object.assign(Object.create(null),H.entries||{}),R=H.path||"",X()&&(p={...d},Ge(),J(g,!0)),(H.op==="save"||te!==JSON.stringify(u.map(Q=>b(Q.id))))&&i(),H.op==="save"&&(t("\u63CF\u8FF0\u5DF2\u4FDD\u5B58\uFF0C\u5373\u523B\u751F\u6548\u3002"),E&&_e())}else H.op==="export"?t("\u5168\u90E8\u63CF\u8FF0\u5DF2\u5BFC\u51FA\u4E3A JSON\u3002"):H.op==="publish"?t("\u5DF2\u751F\u6210\u6E38\u620F\u5206\u4EAB\u5305\u3002\u89E3\u538B\u6574\u4E2A\u6587\u4EF6\u5939\u5373\u53EF\u6E38\u73A9\u3002"):H.op==="import"&&X()&&(x=Object.fromEntries(Object.entries(H.entries||{}).filter(([te,Q])=>h.has(te)&&typeof Q=="string")),Object.keys(x).length?me("preview"):t("\u6CA1\u6709\u627E\u5230\u672C\u4F5C\u4F7F\u7528\u7684\u6761\u76EE\u7F16\u53F7\u3002"));X()&&le()}}a.addEventListener("click",H=>{H.stopPropagation();let te=H.target.closest("button[data-a]");if(!te||te.disabled)return;let Q=te.dataset.a;if(!(_&&!te.closest("#edcover"))){if(Q==="close"){de();return}if(Q==="select"){J(te.dataset.key,!1);return}if(Q==="changed"){f=!f,te.classList.toggle("pick",f),Ge(!0);return}if(!(y||!I)){if(Q==="save"){he();return}if(Q==="import"){ie("import");return}if(Q==="export"||Q==="publish"){ie(Q,Object.fromEntries(u.map(q=>[q.id,L(q.id)])));return}if(Q==="reset"){me("reset");return}if(Q==="cancel"){S=!1,me("");return}if(Q==="forget"){_e();return}if(Q==="restore"&&(p[g]=h.get(g).desc),Q==="discard"&&(p[g]=b(g)),Q==="accept"){let q=_;if(me(""),q==="leave"){he(!0);return}if(q==="reset"&&(p={}),q==="preview"){let Y=u.find(A=>Yl(x,A.id)&&L(A.id)!==x[A.id]);Object.assign(p,x),Y&&(g=Y.id)}}Ge(),J(g,!0)}}});for(let H of["pointerdown","pointerup","pointermove","contextmenu"])a.addEventListener(H,te=>te.stopPropagation());return document.addEventListener("keydown",H=>{if(X()&&(H.stopImmediatePropagation(),!(H.isComposing||H.keyCode===229)&&((H.key==="Escape"||H.key==="F2")&&(H.preventDefault(),H.repeat||de()),H.ctrlKey&&H.key.toLowerCase()==="s"&&(H.preventDefault(),_||he()),H.ctrlKey&&H.key.toLowerCase()==="f"&&(H.preventDefault(),_||(o("#lookup").focus(),o("#lookup").select())),H.key==="Tab"))){let te=_?o("#edcover"):a,Q=[...te.querySelectorAll("button:enabled, input, select, textarea")].filter(Y=>Y.offsetParent);if(!Q.length)return;let q=Q.indexOf(document.activeElement);(q<0||q===0&&H.shiftKey||q===Q.length-1&&!H.shiftKey)&&(H.preventDefault(),Q[H.shiftKey?Q.length-1:0].focus())}},!0),{init:$,open:G,close:de,requestExit:ue,active:X,reply:Ie,text:b,entries:()=>u,get:H=>h.get(H)}}var jl=(n,e,t)=>Math.max(e,Math.min(t,n)),vt=n=>document.getElementById(n),Ei=vt("viewport"),oc=vt("world"),Bt=vt("main"),rn=vt("dialog"),Rr=vt("phase"),w_={pen:"M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21ZM14 6L18 10M4 16L8 20M13 21H22",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM7 12A5 5 0 1 1 17 12A5 5 0 1 1 7 12M11 12A1 1 0 1 1 13 12A1 1 0 1 1 11 12",sound:"M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20",quiet:"M3 9H7L13 4V20L7 15H3ZM17 9L23 15M17 15L23 9",help:"M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M9 9A3 3 0 1 1 14 11Q12 12 12 14M12 17V17.1",full:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",pause:"M7 4H10V20H7ZM14 4H17V20H14Z",close:"M5 5L19 19M5 19L19 5",book:"M3 5Q6 2 12 5Q17 2 21 5V21Q16 18 12 21Q6 18 3 21ZM12 5V21M6 9H9M15 9H18M6 13H9M15 13H18",box:"M3 8L6 5H18L21 8V20H3ZM9 5V3H15V5M3 11H9M15 11H21M9 9H15V14H9Z",moon:"M20 17A10 10 0 0 1 7 3A10 10 0 1 0 20 17ZM15 4V10M12 7H18",bell:"M3 18H21C16 14 21 4 12 4C3 4 8 14 3 18ZM10 21Q12 23 14 21M12 2V4",time:"M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M12 5V12L17 15",repeat:"M3 12A9 9 0 1 1 6 19M3 6V12H9",star:"M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",arrow:"M4 12H21M15 6L21 12L15 18",hand:"M6 12L5 5Q6 2 8 5L10 11L10 3Q12 1 13 4L14 10L16 4Q19 3 19 6L17 12L21 9Q23 9 22 12L17 20L9 22L3 15Q0 11 3 11Z"},lt=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${w_[n]}"></path></svg>`,su=(n="eye")=>`<span class="mark">${lt(n)}</span>`,Fe=(n,e,t="",i="",s="")=>`<button class="btn ${t}" data-do="${e}" data-p="${i}" title="${s}">${n}</button>`,Pr=["#f4a47c","#98dad4","#e9cd86","#e89c94","#a3cde6","#b0d4a3","#d3b8e3"],Ua="SPECIAL",Ir=["#93e0cd","#f6cf89","#a3d4ee","#ff9d7e","#bcc6f0","#d6b9e9"],Kl=(n,e="")=>`<span class="ill ${e}" style="--pos:${n%3*50}% ${Math.floor(n/3)*50}%"></span>`;var Lr=n=>!!(P.b.mask&1<<n);var Uf=n=>[n*2,n*2+1].reduce((e,t)=>e+(Lr(t)?ht.perks[t][1]:0),0),T_=n=>["\u524D\u95E8\u8BB2\u53F0","\u4E2D\u6392\u5B9E\u9A8C\u53F0","\u7682\u5316\u6C60","\u5E74\u7EA7\u4E3B\u4EFB","\u968F\u8EAB"][n],E_=["\u63A8\u684C\u9694\u79BB \xB7 \u6B63\u9762\u7275\u5236","\u770B\u7834\u7EBF\u8DEF \xB7 \u5173\u95ED\u7535\u95F8","\u95ED\u6C14\u5165\u6C34 \xB7 \u5F3A\u884C\u6551\u63F4","\u9012\u4EA4\u4F5C\u4E1A \xB7 \u62D6\u4F4F\u4E3B\u4EFB","\u53CC\u91CD\u64CD\u4F5C \xB7 \u7559\u724C\u70B9\u706F","\u8FDE\u7EED\u6362\u4F4D \xB7 \u62A2\u5148\u4E0B\u94A9","\u5DE7\u5999\u8C03\u5305 \xB7 \u4E8C\u6B21\u673A\u4F1A"],A_=["\u751F\u547D\u4E0A\u9650\u3001\u63A8\u5F00\u91CD\u7269","\u573A\u666F\u7EBF\u7D22\u3001\u8FA8\u8BC6\u610F\u56FE","\u4F53\u529B\u4E0A\u9650\u3001\u7406\u667A\u4F59\u91CF","\u4EA4\u6D89\u548C\u62D6\u5EF6","\u5B9E\u9A8C\u64CD\u4F5C\u548C\u53CD\u5E94\u70B9\u706F","\u79FB\u52A8\u3001\u9632\u5FA1\u4E0E\u4E0B\u94A9","\u8D77\u624B\u6362\u724C\u4E0E\u5931\u8BEF\u8865\u6551"],Ff=[0,1,2,3,4,5,6,7,8],Ql=[7.6,27.3,50.1,70.5,93.6],Ds=!1,_n="",Fa=[],ru=null,Of=0,zn=null,lc="",Oa=!1,Bf=0,Hn=!1,au=0,P,ht,On=null,et="",Vn=0,$e=null,Kt=0,ec=!1;var Us=!1,kf=!0,Ve=null,yn=!1,Da=null,Yi=!1,tc=!1,tu,Cr=1,Xi=0;var Nf=performance.now();var ii=!1;var Ba=0,zf=55;var cc=n=>typeof n=="string"?n:n?Object.keys(n)[0]:"",kt=(n,e=0,t={})=>window.ipc.postMessage(JSON.stringify({cmd:n,p:e,...t})),wi=(n,e=0,t=null)=>{Us||(Us=!0,kt(n,e,{q:t,seq:P?.seq}))},xn=n=>{clearTimeout(tu),vt("toast").textContent=n,vt("toast").className="on",tu=setTimeout(()=>vt("toast").className="",2700)},Vf=()=>{let n=innerWidth,e=innerHeight;Cr=Math.min(n/1600,e/900),Ei.style.transform="scale("+Cr+")",Ei.style.left=(n-1600*Cr)/2+"px",Ei.style.top=(e-900*Cr)/2+"px"};window.addEventListener("resize",Vf);Vf();var Ht=Df({root:Ei,post:kt,notify:xn,opened(){za(),kt("editing",!0),kt("pause",!0)},closed(){kt("editing",!1),kt("pause",ec),yn&&rc()},apply(){if(!P)return;let n=rn.querySelector(".bagitems")?.scrollTop;tp(),yn&&rc(),et&&Nt(et,Vn);let e=rn.querySelector(".bagitems");e&&n&&(e.scrollTop=n)}});window.hlgTexts=Ht.reply;window.hlgAskExit=Ht.requestExit;var Hf=n=>Ht.text(n),Zi=n=>Pt(Hf(n)),Dr=(n,e="\u6539\u63CF\u8FF0")=>`<button class="editpen" data-do="archive" data-key="${n}" title="\u5728\u7269\u54C1\u7F16\u8F91\u53F0\u4E2D\u7F16\u8F91\u8FD9\u6761\u63CF\u8FF0\u3000F2">${lt("pen")}${e}</button>`,nc=n=>n===2&&P.g?.pool?P.g.pool===1?"site.pool.saved":"site.pool.late":Lf[n];function Gf(){if(!et&&bn>=0&&yn)return cu(P.offers[bn]);let n=[...document.querySelectorAll("#dialog [data-key]:hover,main [data-key]:hover")].at(-1);if(et==="inspect")return n?.dataset.key?.startsWith("guide.")?n.dataset.key:lc;if(n)return n.dataset.key;if(et==="skill")return"tech."+P.g.t[Vn];if(et==="perks")return"perk."+Vn*2;if(P.screen==="map")return Wi[P.node];if(P.screen==="build")return"bio."+P.b.style}var hc=(n=!1)=>`<div class="tools">${n?'<button data-do="bag" title="\u80CC\u5305  B" class="long">'+lt("box")+'\u80CC\u5305</button><button data-do="history" title="\u884C\u52A8\u8BB0\u5F55  J" class="long">'+lt("book")+"\u8BB0\u5F55</button>":""}<button data-do="archive" title="\u7269\u54C1\u7F16\u8F91\u53F0\u3000F2" class="${n?"":"long"}">${lt("pen")}${n?"":"\u4FEE\u6539\u63CF\u8FF0"}</button><button data-do="mute" title="\u58F0\u97F3  M">${lt(P.vol?"sound":"quiet")}</button><button data-do="help" title="\u73A9\u6CD5  F1">${lt("help")}</button><button data-do="full" title="\u5168\u5C4F  F11">${lt("full")}</button><button data-do="menu" title="\u6682\u505C\u4E0E\u8BBE\u7F6E  Esc">${lt("pause")}</button></div>`,Wf=(n,e)=>`<div class="header">${su()}<h1>${n}</h1><div class="small">${e}</div></div>${hc()}`,uc='<div class="wallpaper"></div><canvas width="1600" height="900" id="rain"></canvas><div class="atmos"></div>';function C_(){return`<div class="scene title">${uc}
 <div class="topline">${su()}<div class="brand">\u7406\u5DE5\u6050\u6016\u6545\u4E8B</div></div>
 <img class="brush" src="titlebrush.png" alt="\u8BF7\u628A\u624B\u62FF\u5F00">
 <div class="subtitle"><span>\u7B2C\u4E5D\u8282</span>\u5316\u5B66\u5B9E\u9A8C\u5BA4</div>
 <div class="tagline">\u665A\u81EA\u4E60\u5DF2\u7ECF\u7ED3\u675F\u3002<br>\u5B9E\u9A8C\u697C\u91CC\uFF0C\u8FD8\u6709\u4E00\u4E2A\u4EBA\u6CA1\u7B7E\u9000\u3002</div>
 <div class="titlemenu">
 ${P.resume?'<button data-do="resume">\u7EE7\u7EED\u591C\u95F4\u503C\u65E5<i>Enter</i></button>':""}
 <button data-do="start">\u65B0\u5EFA\u5B66\u751F\u6863\u6848${P.resume?"":"<i>Enter</i>"}</button>
 <button data-do="help">\u503C\u65E5\u987B\u77E5<i>F1</i></button><button data-do="exit">\u79BB\u5F00\u6E38\u620F</button>
 </div>
 <div class="footnote"><button class="filing" data-do="shelf" title="\u67E5\u770B\u5DF2\u89E3\u9501\u7684\u7ED3\u5C40">\u7ED3\u5C40\u6863\u6848 <span class="seal-row">${P.ends.map(n=>'<i class="'+(n?"yes":"")+'"></i>').join("")}</span> ${P.ends.filter(Boolean).length} / 6\u3000\u203A</button>
 <span class="right">HLG\u3000/\u3000\u5316\u5B66\u5B9E\u9A8C\u5BA4\u30000.6.1</span></div>
 ${hc()}</div>`}var ou=()=>`<div class="bust ${P.b.avatar?"female":""}"></div>`;function R_(){let n=P.b,e=n.style;return`<div class="scene build">${uc}${Wf("\u5B66\u751F\u6863\u6848","\u9AD8\u4E09\uFF08\u4E00\uFF09\u73ED\u3000/\u3000\u591C\u95F4\u503C\u65E5\u4EBA\u5458\u767B\u8BB0")}
 <div class="setup"><div class="papercol"><h2>\u9009\u62E9\u8D77\u70B9<span>\u6570\u5B57 1 \u2013 7</span></h2>
 ${ht.names.map((t,i)=>`<button class="arch ${e==i?"on":""}" data-do="style" data-p="${i}" style="--t:${Pr[i]}"><strong>${Ua[i]}</strong><div><b>${t}</b><i>${E_[i]}</i></div></button>`).join("")}
 </div>
 <div class="profile">
 <div class="headshot">${ou()}<div class="number">NO. 017</div><div class="stamp">\u5728\u7C4D</div></div>
 <div class="fl"><h2>${P.bname}</h2>${Fe("\u5207\u6362\u5F62\u8C61","face")}</div>
 <p class="edscroll" data-key="bio.${e}">${Zi("bio."+e)}</p>
 <div class="statsline">${P.max.map((t,i)=>`<span>${["\u751F\u547D","\u4F53\u529B","\u7406\u667A"][i]} <strong>${t}</strong></span>`).join("")}</div>
 </div>
 <div class="papercol stats"><h2>\u4EBA\u7269\u5C5E\u6027<span style="color:var(--gold)">\u5F85\u5206\u914D\u3000${P.points} / 19</span></h2>
 ${ht.sk.map((t,i)=>`<div class="stat" style="--t:${Pr[i]}"><div><b>${t}</b><span>${A_[i]}</span></div>
 <button class="pm" data-do="less" data-p="${i}" ${n.a[i]<=1?"disabled":""}>\u2212</button><strong>${n.a[i]}</strong><button data-do="more" data-p="${i}" class="pm" ${n.a[i]==5?"disabled":""}>\uFF0B</button>
 <div class="bars">${[0,1,2,3,4].map(s=>'<i class="'+(s<n.a[i]?"yes":"")+'"></i>').join("")}</div></div>`).join("")}
 </div>
 <div class="papercol overview"><h2>\u5E38\u9A7B\u7279\u957F<span>\u5360\u7528\u540C\u7C7B\u5C5E\u6027\u5BB9\u91CF</span></h2>
 <div class="perkset">${ht.perks.map(([t,i,s],r)=>Lr(r)?`<button class="effect" style="width:100%" data-do="perks" data-p="${r>>1}" title="${Zi("perk."+r)}" data-key="perk.${r}">${$i("p"+r,"perkmini")}<label style="color:${Pr[r>>1]}">${Ua[r>>1]}</label><span>${t}</span><small>\u5360 ${i} \u70B9</small></button>`:"").join("")||"\u8FD8\u6CA1\u6709\u88C5\u5907\u7279\u957F"}</div>
 ${Fe("\u67E5\u770B\u6548\u679C\u4E0E\u6362\u88C5   P","perks","",e%7)}<h2>\u884C\u52A8\u724C\u6784\u6210<span>\u6BCF\u8F6E ${P.apMax} \u70B9</span></h2>
 <div class="handcount">${ht.cards.map((t,i)=>`<span>${t}<b style="color:${P.cards[i]?Ir[i]:"#677471"}">${P.cards[i]}</b></span>`).join("")}</div>
 </div></div>
 <div class="enterbar difficulty">${Fe("\u56DE\u6807\u9898","title")}
 <div class="modes">${["\u5E38\u89C4","\u7D27\u8FEB","\u7EDD\u5883"].map((t,i)=>`<button class="${P.difficulty===t?"chosen":""}" data-do="difficulty" data-p="${i}"><b>${t}</b><small>${["3 \u8F6E\u6551\u63F4","2 \u8F6E\u6551\u63F4","\u5165\u573A\u5373\u8FFD\u8E2A"][i]}</small></button>`).join("")}</div>
 <p>${P.difficulty}\u3000\xB7\u3000\u6BCF\u8F6E ${P.apMax} \u70B9\uFF0C\u884C\u52A8\u4E0E\u53CD\u5E94\u5171\u7528<br>${n.nightmare?"\u4E24\u8F6E\u5185\u6551\u4EBA\uFF0C\u521D\u59CB\u6012\u6C14\u548C\u538B\u529B\u5404 2 \u683C\u3002":n.hard?"\u4E24\u8F6E\u5185\u6551\u4EBA\uFF0C\u5165\u573A\u538B\u529B 1 \u683C\u3002":"\u4E09\u8F6E\u5185\u6551\u4EBA\u3002\u5148\u51CF\u53BB\u4E00\u70B9\uFF0C\u518D\u5206\u914D\u7ED9\u53E6\u4E00\u9879\u5C5E\u6027\u3002"}</p>
 ${Fe("\u524D\u5F80\u5B9E\u9A8C\u697C\u3000\u2192","go","primary")}</div></div>`}function $f(n){return n?`<em class="diceface ${n.ok?"ok":"no"}">D100\u3000${n.roll} ${n.ok?"\u2264":">"} ${n.pct}</em><span>${Pt(n.note)}</span>`:""}function P_(){let n=P.node,e=P.road,t=n===4,i=n>0&&n<4,s=P.gear===n&&i,r=i&&!e.visited[n],a=i?ht.goods[n]:ht.places[n],o=t?"enter":i&&!s?"pick":"node",l=t?e.door:r?e.at:null,c=t?e.alarm?"\u4E3B\u4EFB\u5DF2\u8BB0\u4F4F\u4F60\u7684\u52A8\u9759\u3002":"\u63A8\u95E8\u5931\u624B\u5C06\u88AB\u8FFD\u8E2A\uFF0C\u6012\u6C14 +2\u3002":r?"\u9759\u53D6\u5931\u624B\u4ECD\u6709\u7269\u8D44\uFF0C\u4F46\u4F1A\u53D1\u51FA\u4E00\u6B21\u54CD\u52A8\u3002":i?"\u5DF2\u6253\u5F00\uFF0C\u6362\u56DE\u8FD9\u4EF6\u7269\u54C1\u4E0D\u7528\u518D\u63B7\u9AB0\u3002":"\u6BCF\u4EF6\u7269\u8D44\u53EA\u68C0\u5B9A\u4E00\u6B21\u3002\u53EF\u8DF3\u8FC7\u53D6\u7269\uFF0C\u76F4\u63A5\u53BB\u95E8\u53E3\u3002",u=t?"\u63A8\u95E8\u8FDB\u5165":i&&!s?(P.gear?"\u6362\u6210":"\u53D6\u8D70")+a:"\u8D70\u5230\u6559\u5BA4\u95E8\u53E3";return`<section class="scene map">${uc}${Wf("\u5B9E\u9A8C\u697C\u4E00\u5C42","\u9009\u5730\u70B9\u79FB\u52A8\u3000/\u3000\u989D\u5916\u7269\u8D44\u53EA\u80FD\u5E26\u4E00\u4EF6")}
 <div class="map-intel">
 <div><span>${lt("box")}${P.gear?"\u5DF2\u5E26\u4E0A\u3000"+ht.goods[P.gear]:"\u989D\u5916\u7269\u8D44\u3000\u7A7A"}</span>
 <span class="${e.alarm?"alerted":""}">${lt("sound")}\u54CD\u52A8 ${e.noise}\u3000${e.alarm?"\u5DF2\u60CA\u52A8\u4E3B\u4EFB":"\u4E24\u6B21\u5F15\u6765\u8FFD\u8E2A"}</span>
 ${e.listen===1?'<span class="ok">\u542C\u6E05\u4E86\u811A\u6B65\u3000\u5F00\u95E8 \uFF0B16</span>':""}</div>
 ${e.last?`<div class="lastdoor">${Pt(e.last.label)}\u3000${$f(e.last)}</div>`:""}
 </div>
 <div id="propmap"></div>
 ${ht.places.map((h,d)=>`<button data-do="node" data-p="${d}" data-key="${Wi[d]}" class="place ${d===n?"chosen":""} ${d===4?"goal":""}" style="left:${Ql[d]}%">
 <span class="pin"></span><b data-index="0${d+1}">${h}</b><i>${d===0?"\u8D77\u70B9":d===4?"\u8FDB\u5165\u6559\u5BA4":d===P.gear?"\u5DF2\u643A\u5E26":ht.goods[d]}</i></button>`).join("")}
 <div class="mapmark" id="mapplayer" style="left:${Ql[n]}%">${ou()}</div>
 <div class="mapbar ${t?"bydoor":""}">${$i(Ht.get(Wi[n]).pic,"bigitem")}
 <div class="maptext" data-key="${Wi[n]}"><h2>${a}${Dr(Wi[n])}</h2><p class="edscroll">${Zi(Wi[n])}</p></div>
 <div class="maproll"><div class="actions">
 ${t?`<button class="btn" data-do="listen" ${e.listen?"disabled":""} title="${e.at.why}"><b>${e.listen?"\u5DF2\u7ECF\u542C\u8FC7":"\u9694\u95E8\u542C\u58F0\u3000"+e.at.pct+"%"}</b><small>${e.listen?e.listen===1?"\u5DF2\u770B\u6E05\u5DE1\u89C6\u65B9\u5411":"\u60CA\u52A8\u4E86\u95E8\u91CC\u7684\u4EBA":"\u6210\u529F\u540E\u5F00\u95E8 \uFF0B16"}</small></button>
 <button class="btn" data-do="enter" data-p="1" title="${e.quietDoor.why}"><b>\u5C4F\u606F\u63A8\u95E8\u3000${e.quietDoor.pct}%</b><small>\u4F53\u529B \u22122\u3000\u6210\u529F\u53EF\u6F5C\u884C\u4E00\u6B65</small></button>`:""}
 <button class="btn ${t?"hot":"primary"}" data-do="${o}" data-p="${o==="node"?4:0}" title="${Pt(l?.why||"")}"><b>${u}${l?"\u3000"+l.pct+"%":""}</b><small>${t?"\u65E0\u58F0\u8FDB\u5165\u3000Enter":r?e.at.why:s?"\u5DF2\u653E\u8FDB\u80CC\u5305":n?"\u65E0\u9700\u63B7\u9AB0":"\u79FB\u52A8\u4E0D\u8017\u884C\u52A8\u70B9"}</small></button></div>
 <div class="doorhint">${c}${t?"\u3000\u6BCF\u6B21\u54CD\u52A8\u8BA9\u5F00\u95E8 \u22127\u3002":""}</div>
 </div></div></section>`}var I_={Play:"\u4F60\u7684\u884C\u52A8",Teacher:"\u4E3B\u4EFB\u884C\u52A8",Catch:"\u4F60\u7684\u53CD\u5E94",Follow:"\u8DDF\u6B65\u673A\u4F1A",Retry:"\u91CD\u63B7\u673A\u4F1A",Shout:"\u4F60\u7684\u53CD\u5E94",Done:"\u672C\u5C40\u7ED3\u675F"},ka=n=>String(n).padStart(2,"0"),L_=()=>P.g.pool===1?"var(--teal)":P.g.pool===-1||P.left<=1?"var(--red)":"var(--gold)",Xf=()=>P.g.pool===1?"\u5B66\u957F\u5DF2\u8131\u9669":P.g.pool===-1?"\u6551\u63F4\u5DF2\u622A\u6B62":P.left===1?"\u6551\u63F4\u6700\u540E\u4E00\u8F6E":"\u6551\u63F4\u8FD8\u5269 "+P.left+" \u8F6E",D_=n=>["\u8BB2\u53F0","\u4E2D\u6392","\u6C60\u8FB9"][n];function qf(){let n=P.g,e=Math.min(4,n.mind,n.soap?n.sp:50);return Array.from({length:Math.max(1,e)},(t,i)=>{let s=n.turn+i,r=!n.pool&&s===P.limit,a=Math.max(0,n.mind-i-1),o=n.soap?Math.max(0,n.sp-i-1):n.sp,l=P.outlook?.[i]||"",c=[],u=P.read;!l&&i<n.daze&&(l="\u505C\u624B"),l||(l=!u&&!n.seen?"\u5DE1\u5411\u672A\u77E5":"\u5F85\u4F60\u51B3\u5B9A"),n.turn+i===2&&!n.seen&&i>=n.daze&&c.push("\u7B2C\u4E8C\u904D\u70B9\u540D"),n.daze&&i===n.daze&&c.push("\u706F\u706B\u7184\u706D\uFF0C\u6062\u590D\u884C\u52A8"),i===1&&P.lightsOut&&c.push("\u6062\u590D\u4F9B\u7535"),i===1&&n.tech&&c.push("\u8865 1 \u5F20\u6280\u5DE7"),r?c.push("\u8F6E\u672B\u6551\u63F4\u622A\u6B62"):!n.pool&&s<P.limit&&c.push("\u6551\u63F4\u671F\u5185"),(!o||!a)&&c.push(o?"\u7406\u667A\u8017\u5C3D":"\u4F53\u529B\u8017\u5C3D");let h=/抓捕|疾追|喝止/.test(l),d=i===n.daze&&i>0,p=o?a?r?"\u6551\u63F4\u622A\u6B62":d?"\u6062\u590D\u884C\u52A8":P.lightsOut&&i===1?"\u6765\u7535":i===1&&n.tech?"\u8865\u6280\u5DE7":n.soap?"\u4F53\u529B\u2192"+o:"\u7406\u667A\u2192"+a:"\u7406\u667A\u8017\u5C3D":"\u4F53\u529B\u8017\u5C3D";return{k:i,turn:s,deadline:r,mind:a,sp:o,next:l,event:c,badge:p,hit:h,recovery:d}})}function U_(){let n=P.g,e=qf();return`<button class="timeline" data-do="forecast" title="\u5C55\u5F00\u56DE\u5408\u63A8\u6F14\u3000T" style="--due:${L_()}">
 <span class="timehead">${lt("time")}<b>\u56DE\u5408\u9884\u544A</b><i>${n.phase==="Follow"?"\u82E5\u4F60\u4E0D\u8DDF\u6B65":["Catch","Retry","Shout"].includes(n.phase)?"\u53CD\u5E94\u540E\u91CD\u7B97":"\u4E3B\u4EFB \xB7 \u82E5\u4F60\u539F\u5730\u7B49\u5019"}</i><em>T\u3000\u203A</em></span>
 <span class="deadline"><strong>${Xf()}</strong>${n.pool?n.id?"<small>\u8EAB\u4EFD\u5DF2\u6838\u5B9E</small>":n.book?"<small>\u5F85\u6838\u5B9E\u8EAB\u4EFD</small>":"<small>\u53EF\u7EE7\u7EED\u8C03\u67E5</small>":'<small>\u542B\u672C\u8F6E</small><span class="tracks">'+Array.from({length:P.limit},(t,i)=>'<i class="'+(i<P.left?"on":"")+'"></i>').join("")+"</span>"}</span>
 <span class="future">${e.map(t=>`<span class="tstep ${t.k?"":"now"} ${t.hit?"danger":""}"><small>${t.k?"\u7B2C "+ka(t.turn)+" \u8F6E":"\u672C\u8F6E"}</small><span class="${t.next==="\u5F85\u4F60\u51B3\u5B9A"||t.next==="\u5DE1\u5411\u672A\u77E5"?"undecided":""}">${t.k>0&&t.next===e[t.k-1].next&&["\u5F85\u4F60\u51B3\u5B9A","\u5DE1\u5411\u672A\u77E5"].includes(t.next)?"\u2014":t.next}</span><i class="${t.deadline||!t.mind||!t.sp?"urgent":t.recovery?"regen":""}">${t.badge}</i></span>`).join("")}</span>
 ${e.length<4?'<span class="dangerline">\u518D\u4E0D\u64A4\u79BB\u5C31\u6765\u4E0D\u53CA\u4E86</span>':""}
 </button>`}function N_(){let n=P.g,e=n.phase==="Follow"?"\u653E\u5F03\u8FD9\u6B21\u8DDF\u6B65":n.phase==="Shout"?"\u56DE\u5E94\u8FD9\u58F0\u559D\u6B62":n.phase==="Catch"?"\u5148\u51B3\u5B9A\u600E\u4E48\u5E94\u5BF9\u6293\u6355":n.phase==="Retry"?"\u5148\u51B3\u5B9A\u662F\u5426\u91CD\u63B7":"\u539F\u5730\u7B49\u5F85\uFF0C\u4E0D\u51FA\u724C\uFF0C\u4E5F\u4E0D\u8DDF\u6B65";return`<div class="timeread"><h3>${Xf()}</h3><span>${n.pool?"\u53EF\u7EE7\u7EED\u8C03\u67E5\uFF0C\u4E5F\u53EF\u4EE5\u4ECE\u5DF2\u6253\u5F00\u7684\u51FA\u53E3\u79BB\u5F00\u3002":"\u7B2C "+P.limit+" \u8F6E\u7ED3\u675F\u65F6\uFF0C\u6C34\u9762\u4F1A\u5B89\u9759\u4E0B\u6765\u3002"}</span></div>
 <div class="sched"><div class="shead"><b>\u8F6E\u6B21</b><b>\u4E3B\u4EFB\u884C\u52A8</b><b>\u8F6E\u672B\u7406\u667A</b><b>\u8F6E\u672B\u4F53\u529B</b><b>\u91CD\u8981\u53D8\u5316</b></div>
 ${qf().map(t=>`<div><b>${t.k?"\u7B2C "+ka(t.turn)+" \u8F6E":"\u672C\u8F6E"}</b><span style="color:${t.hit?"var(--red)":t.k<n.daze?"var(--teal)":"inherit"}">${t.next}</span><span>${t.mind} / ${P.max[2]}</span><span>${t.sp} / ${P.max[1]}</span><span style="color:${t.deadline||!t.sp||!t.mind?"var(--red)":"var(--gold)"}">${t.event.join(" \xB7 ")||"\u2014"}</span></div>`).join("")}</div>
 <section class="timefoot"><p>${n.phase==="Play"||n.phase==="Teacher"?"\u5047\u8BBE\u4F60"+e:"\u5F53\u524D\u9700\u8981"+e}\u3002\u9047\u5230\u5FC5\u987B\u7531\u4F60\u51B3\u5B9A\u7684\u53CD\u5E94\uFF0C\u4E3B\u4EFB\u4E4B\u540E\u7684\u884C\u52A8\u8981\u7B49\u4F60\u9009\u597D\u518D\u7B97\u3002</p>
 <p>\u8F6E\u672B\u6263 1 \u7406\u667A\uFF0C\u7682\u5316\u53E6\u6263 1 \u4F53\u529B\u3002\u8868\u4E2D\u53EA\u8BA1\u56FA\u5B9A\u6D88\u8017\uFF0C\u4E0D\u542B\u71C3\u706F\u3001\u6050\u614C\u6216\u53D7\u4F24\u3002\u7B2C\u4E8C\u904D\u70B9\u540D\u540E\uFF0C\u5373\u4F7F\u6CA1\u7167\u9762\uFF0C\u4E3B\u4EFB\u4E5F\u4F1A\u5F00\u59CB\u8FFD\u8E2A\u3002</p>
 <p>${n.daze?"\u706F\u706B\u4F1A\u6321\u5230\u7B2C "+(n.turn+n.daze-1)+" \u8F6E\u7ED3\u675F\uFF0C\u7B2C "+(n.turn+n.daze)+" \u8F6E\u4E3B\u4EFB\u6062\u590D\u884C\u52A8\u3002":!P.read&&!n.seen?"\u56DE\u8BB2\u53F0\u67E5\u9605\u503C\u65E5\u987B\u77E5\uFF0C\u6216\u88C5\u5907\u6D1E\u5BDF\u7279\u957F\uFF0C\u5C31\u80FD\u770B\u6E05\u672A\u53D1\u73B0\u4F60\u65F6\u7684\u5DE1\u89C6\u8DEF\u7EBF\u3002":P.intent+"\u3002"}${n.noted?"\u3000"+Zl[n.rule]+"\u3000"+(n.spare?"\u4ECA\u591C\u5DF2\u7528\u3002":"\u8FD8\u53EF\u4EE5\u7528\u4E00\u6B21\u3002"):""}</p></section>`}var Yf=(n,e)=>{let t=!!(Ds&&n.sneak&&n.act!=="Hide"),i=t?n.sneak:n.test,s=t&&n.act==="Hook"?"\u6084\u6084\u4E0B\u94A9":n.name;return{...n,i:e,silent:t,check:i,name:s}},lu=()=>P.offers.map(Yf),dc=n=>P.offers[n]?Yf(P.offers[n],n):null;function ic(n){let e=n.check;if(cc(n.act)==="Go"&&(P.g.watch.about_to_enter||P.g.quiet&&P.g.seen&&!P.g.watch.wet&&!P.g.daze))return e?"\u666E\u901A\u79FB\u52A8\u5DF2\u9690\u853D\u3002\u989D\u5916\u82B1 1 \u4F53\u529B\u518D\u8BD5\uFF0C"+e.pct+"% \u964D\u4F4E\u538B\u529B\uFF0C\u5931\u8D25\u4F1A\u66B4\u9732\u3002":"\u666E\u901A\u79FB\u52A8\u5DF2\u53D7\u5C4F\u606F\u63A9\u62A4\uFF0C\u4E0D\u9700\u8981\u518D\u82B1\u4F53\u529B\u3002";if(!e)return(n.remembered?"\u5DF2\u8BB0\u4F4F\u4F4D\u7F6E\uFF0C\u5FC5\u6210\u3002":n.covered?"\u9690\u853D\u4E2D\uFF0C\u4E0D\u4F1A\u88AB\u53D1\u73B0\u3002":"")+n.desc;let t=e.cost?"\u4F53\u529B \u22121\u3002":"",i=e.search!==null?"\u9690\u853D "+e.pct+"%\uFF0C\u67E5\u660E "+e.search+"%\u3002":e.label+" "+e.pct+"%\u3002";return n.act==="Hook"?i+t+"\u4E0B\u94A9 "+P.odds+"%\u3002"+(n.warn?"\u6F5C\u884C\u5931\u624B\u4F1A\u88AB\u6CA1\u6536\u3002":""):n.act==="Hide"?i+t+"\u85CF\u5230\u8F6E\u672B\uFF0C\u53EF\u907F\u5F00\u6293\u6355\u3002":i+t+(e.search!==null?"\u540C\u4E00\u9AB0\uFF0C\u5148\u770B\u9690\u853D\u7EBF\u3002":e.cost?"\u5931\u624B\u4F1A\u88AB\u8FFD\u8E2A\uFF0C\u52A8\u4F5C\u4ECD\u6267\u884C\u3002":"\u5931\u624B\u8017\u724C\uFF0C\u4E0B\u6B21\u67E5\u540C\u4E00\u5904\u5FC5\u6210\u3002")}function Zf(n){let e=n.check;return e?ic(n)+`
`+e.why+(e.perk?"\u3000"+e.perk:"")+(P.g.watch.stress>=4?"\u3000\u624B\u6296 \u221210":"")+`
`+(n.silent&&n.act==="Hook"&&n.warn?"\u6210\u529F\u65F6\u7ED5\u8FC7\u6CA1\u6536\uFF0C\u4ECD\u987B\u6309\u4E0B\u94A9\u6210\u529F\u7387\u6551\u4EBA\u3002":n.desc):ic(n)}function F_(){let n=P.g,e=n.phase==="Play"&&!n.daze&&!n.watch.wet&&n.sp>1&&n.ap>0,t=n.daze?"\u706F\u5149\u63A9\u62A4":n.watch.wet?"\u6E7F\u8863":n.sp<=1?"\u4F53\u529B\u4E0D\u8DB3":Ds?"\u5DF2\u9009\u6F5C\u884C":"\u6F5C\u884C";return`<div class="spend"><span>\u884C\u52A8\u70B9</span><i class="gems">${[0,1].map(i=>'<i class="'+(n.ap>i?"lit":"")+'"></i>').join("")}</i><strong>${n.ap} / ${P.apMax}</strong>${n.phase==="Play"?`<button data-do="stealth" class="${Ds?"selected":""}" ${e?"":"disabled"} title="\u5207\u6362\u4E0B\u4E00\u6B21\u6F5C\u884C\u52A8\u4F5C\u3002\u82B1 1 \u4F53\u529B\u68C0\u5B9A\uFF0C\u5931\u8D25\u4ECD\u884C\u52A8\uFF0C\u4F46\u4E3B\u4EFB\u4F1A\u5BDF\u89C9\u3002">${lt("moon")} ${t} <i>S</i></button>`:n.phase==="Teacher"?"<em>\u4FDD\u7559\u81F3\u53CD\u5E94</em>":"<em>\u7B49\u5F85\u9009\u62E9</em>"}</div>`}var Ji=()=>lu().filter(n=>!$e||n[$e.k]===$e.v&&($e.at===void 0||n.target===$e.at));function cu(n){let e=P.g,t=cc(n.act);return t==="Go"||t==="Duck"?nc(n.target):t==="Hook"||t==="Retry"?e.rod_lost?"gear.rod.lost":e.tied?"gear.rod.ready":"gear.rod":t==="Spare"?La[e.rule]:{Return:"gear.handwriting",Bottle:"gear.tear.sealed",Ash:"gear.ash",Hide:"status.cover",Muffle:"site.bag",Notice:"site.sign",Study:"site.log",Identify:"site.roll",GetBook:"gear.book",GetClip:"gear.clip",Tie:"gear.hook",Bait:"gear.clip",Light:"gear.lamp",Provoke:"site.plate",Block:"site.bag",Drink:"gear.milk",Open:"gear.key",Power:"site.bench",Blackout:"site.switch",Dive:"site.pool",Submit:"site.work",Excuse:"site.leave",Guard:"site.bag",Take:e.guard?"site.bag":"wxh.act",Leave:e.pos===2?"site.back":"site.desk"}[t]||""}var Jf=()=>P.g.phase==="Play"?"var(--teal)":P.g.phase==="Teacher"?"var(--red)":"var(--gold)";function Kf(){let n=P.g;return n.phase==="Teacher"?n.daze?"\u706F\u5149\u6321\u4F4F\u4E86\u4ED6\u3002\u4ED6\u5728\u672C\u8F6E\u4E0D\u80FD\u518D\u51FA\u724C\u3002":n.ap?"\u4E3B\u4EFB\u53EA\u4F1A\u7528\u624B\u4E0A\u5269\u4F59\u7684\u724C\u3002\u4F60\u8FD8\u53EF\u4EE5\u7528\u7559\u724C\u53CD\u5E94\u3002":"\u884C\u52A8\u70B9\u5DF2\u7ECF\u7528\u5C3D\uFF0C\u53EA\u80FD\u4F7F\u7528\u514D\u8D39\u7684\u53CD\u5E94\u3002":n.phase==="Shout"||n.ap===0&&n.phase==="Catch"||n.phase==="Play"&&n.ap===0?P.hint:n.phase==="Play"&&n.watch.about_to_enter&&n.watch.hidden?"\u5C4F\u606F\u8FDB\u95E8\u6210\u529F\u3002\u666E\u901A\u79FB\u52A8\u4ECD\u7136\u9690\u853D\uFF0C\u4E0D\u5FC5\u518D\u82B1\u4F53\u529B\u3002":Ds?"\u4E0B\u6B21\u5E26\u767E\u5206\u6BD4\u7684\u6F5C\u884C\u52A8\u4F5C\u6D88\u8017 1 \u4F53\u529B\u3002\u518D\u6309 S \u53D6\u6D88\u3002":n.phase==="Follow"?"\u8D81\u4ED6\u8D70\u8FDC\uFF0C\u6253\u51FA\u7559\u4E0B\u7684\u79FB\u52A8\u724C\uFF0C\u8DDF\u5230\u4ED6\u521A\u624D\u7AD9\u7684\u4F4D\u7F6E\u3002":n.phase==="Catch"?P.offers.some(e=>e.act==="Light")?"\u6293\u6355\u5DF2\u7ECF\u82B1\u6389\u5904\u7F6E\u3002\u6B64\u65F6\u70B9\u706F\uFF0C\u4ED6\u65E0\u6CD5\u6390\u706B\u3002":n.guard?"\u4E66\u5305\u5DF2\u7ECF\u67B6\u597D\uFF0C\u683C\u6321\u4E0D\u7528\u518D\u82B1\u724C\u3002":"\u7528\u7559\u724C\u8EB2\u95EA\u3001\u683C\u6321\u6216\u4EA4\u6D89\u3002\u4F60\u9009\u597D\u4EE5\u524D\u65F6\u95F4\u4F1A\u505C\u4F4F\u3002":n.phase==="Retry"?"\u91CD\u63B7\u4F1A\u66FF\u6362\u521A\u624D\u7684\u9AB0\u70B9\u3002\u9009\u6536\u7EBF\uFF0C\u672C\u8F6E\u5C06\u4E0D\u80FD\u518D\u4E0B\u94A9\u3002":$e&&Ji().length===0?$e.k==="target"&&$e.v<=2&&Math.abs(n.pos-$e.v)===2?"\u5148\u79FB\u52A8\u5230\u4E2D\u6392\uFF0C\u624D\u80FD\u8D70\u5230\u53E6\u4E00\u7AEF\u3002":$e.k==="cost"?["\u672C\u8F6E\u6CA1\u6709\u53EF\u8FBE\u7684\u76F8\u90BB\u4F4D\u7F6E\u3002","\u4E2D\u6392\u53EF\u53D6\u7269\uFF0C\u6C60\u8FB9\u80FD\u6551\u4EBA\u3002\u4E3B\u4EFB\u9760\u8FD1\u65F6\u4E5F\u53EF\u4EE5\u8BD5\u8BD5\u70B9\u706F\u3002","\u8BB2\u53F0\u53EF\u67E5\u987B\u77E5\u4E0E\u70B9\u540D\u518C\uFF0C\u4E2D\u6392\u53EF\u68C0\u67E5\u5B9E\u9A8C\u53F0\u3002","\u9760\u8FD1\u4E3B\u4EFB\u53EF\u4EE5\u5212\u706B\u67F4\uFF0C\u6216\u6572\u54CD\u642A\u74F7\u76D8\u3002","\u4FDD\u7559\u9632\u5FA1\uFF0C\u88AB\u6293\u65F6\u53EF\u4EE5\u683C\u6321\u3002"][$e.v]:"\u8FD9\u4E2A\u76EE\u6807\u6682\u65F6\u6CA1\u6709\u53EF\u7528\u7684\u884C\u52A8\u3002\u70B9\u300C\u5168\u90E8\u300D\u770B\u5176\u4ED6\u9009\u62E9\u3002":$e?"\u70B9\u53F3\u4FA7\u884C\u52A8\u51FA\u724C\u3002\u53F3\u952E\u6216 Esc \u53D6\u6D88\u7B5B\u9009\u3002":n.pool===0&&n.pos===2&&!n.rod_lost&&!n.busy&&n.cards[1]&&(!n.hand||n.daze||n.pos!==n.wxh||n.sub||Lr(12)&&!n.lucky)?"\u5F15\u9B42\u9493\u6210\u529F\u7387 "+P.odds+"%\u3002"+(P.odds===100?"\u4E0D\u7528\u63B7\u9AB0\u3002":"\u76EE\u6807 "+P.threshold+"\uFF0C\u5931\u8D25\u4E0B\u8F6E\u6709\u52A0\u6210\u3002"):P.hint}function jf(){let n=P.g,e=Ji(),t=Math.max(1,Math.ceil(e.length/5));Kt=Math.min(t-1,Kt);let i=n.phase,s=i==="Play",r=i==="Teacher",a=$e?$e.k==="cost"?ht.cards[$e.v]+($e.at!==void 0?" \xB7 "+["\u8BB2\u53F0","\u4E2D\u6392","\u6C60\u8FB9","\u4E3B\u4EFB","\u81EA\u5DF1"][$e.at]:"\u724C"):T_($e.v):s?"\u53EF\u7528\u884C\u52A8":r?"\u4E3B\u4EFB\u884C\u52A8":i==="Catch"?"\u5E94\u5BF9\u6293\u6355":i==="Shout"?"\u56DE\u5E94\u559D\u6B62":i==="Follow"?"\u8DDF\u6B65\u673A\u4F1A":"\u662F\u5426\u91CD\u63B7",o=e.slice(Kt*5,Kt*5+5);return`${F_()}<div class="bh"><h3>${a}</h3>${$e?'<button class="right" data-do="clear">\u5168\u90E8\u3000\xD7</button>':""}${t>1?`<div class="pg"><button data-do="prev">\u2039</button> ${Kt+1}/${t} <button data-do="next">\u203A</button></div>`:$e?"":`<span class="right">${s?"\u70B9\u51FB\u51FA\u724C\u3000\u2191\u2193":r?"\u7ED3\u7B97\u4E2D":"\u9009\u4E00\u9879\u53CD\u5E94"}</span>`}</div>
 <div class="opts">${o.map((l,c)=>`<button data-do="offer" data-key="${cu(l)}" title="${Pt(Zf(l))}" data-p="${l.i}" class="opt ${l.silent?"slink":""} ${l.warn?"warn":""}" style="--t:${l.warn?"var(--red)":Ir[l.cost]}"><small>${ht.cards[l.cost]||{Retry:"\u91CD\u8BD5",Trade:"\u8F6C\u6362"}[l.act]||"\u65E0\u9700\u724C"}</small><b>${l.name}</b><i>${s?l.check?l.check.pct+"%":l.remembered?"\u5FC5\u6210":l.act==="Hook"&&!l.warn?P.odds+"%":"\u203A":l.i+1}</i></button>`).join("")||`<div class="reflect" style="--t:${Jf()}">${lt(r?"eye":"hand")}${r?n.daze?"\u4ED6\u88AB\u706B\u5149\u903C\u9000\u4E86":n.hand&&!n.foot?"\u4ED6\u8FD8\u5728\u89C2\u5BDF\u4F60":n.foot?"\u6CE8\u610F\u4ED6\u7684\u811A\u6B65":"\u4ED6\u6CA1\u724C\u4E86":$e?"\u6CA1\u6709\u5BF9\u5E94\u52A8\u4F5C":n.ap===0?"\u884C\u52A8\u70B9\u7528\u5C3D":"\u53EF\u4EE5\u7ED3\u675F\u672C\u8F6E"}</div>`}</div>
 ${!n.ap&&P.canPush?'<button class="clutch" data-do="clutch">\u820D\u5F03\u6280\u5DE7\u3000\u5F3A\u6491\u4E00\u6B65 \u2197</button>':""}<div class="asideinfo"><small id="tipname">${s?"\u884C\u52A8\u63D0\u793A":r?"\u56DE\u5408\u7ED3\u7B97":"\u53CD\u5E94\u63D0\u793A"}</small><p id="tiptext">${Kf()}</p></div>`}function O_(){let n=P.g,e=Array.from({length:8},(t,i)=>{let s=i>=5,r=s?i-5:i,a=n.t[r],o=s?a===void 0?null:Ff[a]:r;if(o===null)return'<div class="card blank">'+lt("star")+"\u4E0B\u8F6E\u8865\u724C</div>";let l=s?+!n.tech:n.cards[r],c=s?ht.tc[a][0]:ht.cards[r],u=s?"skill":"card",h=$e?.k==="cost"&&r===$e.v&&!s,d=!["Play","Teacher"].includes(n.phase),p=d&&(s?a===3&&n.phase==="Retry"&&P.offers.some(f=>f.act==="Retry"&&f.desc.includes("\u518D\u8BD5\u4E00\u6B21")):P.offers.some(f=>f.cost===r)),g=p?lu().filter(f=>s?f.act==="Retry":f.cost===r).map(f=>f.i+1):[],v=d?g.join("/"):n.phase==="Teacher"?"":s?"QWE"[r]:r+1,m=p?"\u53EF\u53CD\u5E94":s?n.tech?"\u6280\u5DE7\u5DF2\u7528":a===3?"\u5931\u624B\u65F6\u542F\u7528":"\u6280\u5DE7":l?ht.sub[r]:P.cards[r]?"\u672C\u8F6E\u7528\u5B8C":"\u7279\u957F\u66FF\u6362";return`<button class="card ${s?"tech":""} ${l&&(!d||p)?"":"empty"} ${p?"canreply":""} ${h?"selected":""}" data-key="${s?"tech."+a:Qh[r]}" data-p="${r}" data-do="${u}" style="--t:${s?"#9cdbc6":Ir[r]};--lag:${i*44}ms"><div class="graphic">${Kl(o)}</div>${v?"<i>"+v+"</i>":""}${s?"":'<span class="copies">\xD7'+l+"</span>"}<span class="cardtit">${c}</span><span class="effectname">${m}</span></button>`});return`<div class="hand-label">\u884C\u52A8\u724C<small>${n.phase==="Play"?"\u6BCF\u6B21\u51FA\u724C 1 \u70B9\u3000/\u3000\u7559\u70B9\u624D\u80FD\u53CD\u5E94":n.phase==="Teacher"?"\u7B49\u5F85\u4E3B\u4EFB\u51FA\u724C":"\u70B9\u4EAE\u724C\u53CD\u5E94\u3000/\u3000\u6570\u5B57\u5BF9\u5E94\u53F3\u4FA7\u9009\u9879"}</small></div><div class="hand-label b">\u6280\u5DE7\u724C<small>\u724C\u5806 ${n.deck.length}\u3000\u6BCF\u8F6E\u9650\u4E00\u5F20</small></div>
 <div class="hand-deck fixed">${e.slice(0,5).join("")}</div><div class="hand-deck tactics">${e.slice(5).join("")}</div>
 <div class="endbox">
 ${n.phase==="Play"?`<button class="finish" data-do="end">${lt("bell")}<div><b>\u7ED3\u675F\u6211\u7684\u56DE\u5408</b><small>${n.ap?"\u7559 "+n.ap+" \u70B9\u53CD\u5E94":"\u65E0\u70B9\u53EF\u7559"}\u3000Space</small></div></button>`:n.phase==="Teacher"?`<button class="finish wait" data-do="skip">${lt("eye")}<div><b>\u4E3B\u4EFB\u884C\u52A8\u4E2D</b><small>\u70B9\u6B64\u8DF3\u8FC7\u8FC7\u573A</small></div></button>`:`<button disabled class="finish reply">${lt("time")}<div><b>\u7B49\u5F85\u4F60\u7684\u53CD\u5E94</b><small>\u8BF7\u5728\u53F3\u4FA7\u9009\u62E9</small></div></button>`}
 </div><div class="handfoot">F1 \u8BF4\u660E\u3000\u3000F2 \u6539\u63CF\u8FF0\u3000\u3000Esc \u8FD4\u56DE</div>`}function sc(n){return`<span class="six">${Array.from({length:6},(e,t)=>'<i class="'+(t<n?"lit":"")+'"></i>').join("")}</span>`}function B_(){let n=P.g,e=n.phase==="Play",t=n.phase==="Teacher",i=!e&&!t,s=Jf(),r=e?"play":t?"observe":"respond",a=n.watch,o=[a.hidden&&["cover","\u9690\u853D"],a.wet&&["soaked","\u6E7F\u8863"],a.stress>=4&&["uneasy","\u624B\u6296"],n.guard&&["guard","\u67B6\u9632"],n.quiet&&["quiet","\u5C4F\u606F"],n.steal&&["steal","\u987A\u624B\u7275\u7F8A"],n.sub&&["sub","\u8C03\u5305"],P.lightsOut&&["dark","\u65AD\u7535"]].filter(Boolean),l=e?`<button data-do="readwall" class="noticeHit" id="noticeHit" aria-label="\u770B\u5899\u4E0A\u7684\u544A\u793A" title="\u9760\u8FD1\u770B\u770B"></button>
 <button data-do="lookprop" data-p="0" class="smallFocus" id="bookspot" data-key="gear.book" aria-label="\u770B\u5907\u8BFE\u7B14\u8BB0">${lt("eye")}</button>
 <button data-do="lookprop" data-p="1" class="smallFocus" id="clipspot" data-key="gear.clip" aria-label="\u770B\u8BD5\u7BA1\u5939">${lt("eye")}</button>
 <button class="object bad" data-do="obj" data-p="2" data-key="${nc(2)}" id="poolspot">\u7682\u5316\u6C60</button><button class="object" data-do="obj" data-p="1" data-key="site.bench" id="table">\u5B9E\u9A8C\u53F0</button><button class="actorZone" id="actorZone" data-do="obj" data-p="3" data-key="site.wxh" aria-label="\u4E3B\u4EFB"></button>`:"",c=n.daze?"\u53D7\u706F\u706B\u538B\u5236":n.phase==="Shout"?"\u62CD\u684C\u559D\u6B62":a.hidden&&n.seen?"\u5728\u641C\u4F60\u4E0A\u6B21\u7684\u4F4D\u7F6E":n.phase==="Catch"?"\u6B63\u5728\u6293\u6355":n.seen?n.pos===n.wxh?"\u76EF\u7740\u4F60":"\u8FFD\u8E2A\u4E2D":"\u672A\u53D1\u73B0\u4F60",u=n.pool===0?n.rod_lost?"\u63A5\u56DE\u5907\u7528\u94A9":n.tied?"\u9493\u7EBF\u5DF2\u5907\u597D":"\u6C60\u8FB9\u6551\u4EBA":n.id?"\u4ECE\u51FA\u53E3\u79BB\u5F00":n.book?n.pos===0?"\u8C03\u67E5\u70B9\u540D\u518C":"\u56DE\u8BB2\u53F0\u6838\u5B9E\u8EAB\u4EFD":n.found?n.pos===1?"\u53D6\u8D70\u7B14\u8BB0":"\u56DE\u4E2D\u6392\u53D6\u7B14\u8BB0":"\u67E5\u9605\u4E2D\u6392\u7B14\u8BB0";return`<div class="scene lab ${r} ${a.stress>=4?"tremble":""}">
 <div class="atmos"></div>
 <div class="hud">${ou()}<button class="who" data-do="bag" data-key="${n.soap?"status.soap":"bio."+n.b.style}"><b>${P.bname}</b><i style="color:${n.soap?"var(--red)":""}">${n.soap?"\u7682\u5316\u4E2D":"\u9AD8\u4E09\uFF08\u4E00\uFF09\u73ED"}</i></button>
 ${["\u751F\u547D","\u4F53\u529B","\u7406\u667A"].map((h,d)=>{let p=[n.hp,n.sp,n.mind][d];return`<div class="meter" style="--t:${[Ir[3],Ir[1],Ir[0]][d]};--v:${Math.max(0,100*p/P.max[d])}%"><div class="readout"><span>${h}</span><b>${p}/${P.max[d]}</b></div><i><i></i></i></div>`}).join("")}</div>
 <button data-do="levels" class="stressbar ${a.stress>=4?"raised":""}" title="${Pt(a.why_stress||"\u67E5\u770B\u538B\u529B\u4E0E\u6012\u6C14\u3000H")}"><span>${a.stress>=4?"\u624B\u6296":"\u538B\u529B"} <b>${a.stress}/6</b></span>${sc(a.stress)}</button>
 <div class="phase-id" style="--t:${s}">${su(e?"time":t?"eye":"hand")}<small>\u7B2C ${ka(n.turn)} \u8F6E</small><b>${I_[n.phase]}</b></div>
 ${l}
 <button class="mob" data-do="obj" data-p="3" data-key="site.wxh" aria-label="\u5E74\u7EA7\u4E3B\u4EFB\u5F53\u524D\u72B6\u6001"><span class="bh"><b><span class="eyelid">WXH</span>\u5E74\u7EA7\u4E3B\u4EFB</b><span>${D_(n.wxh)}</span></span><span class="watchstate ${n.seen?"seen":""}">${lt("eye")}${c}</span>
 <span class="angerrow" title="${Pt(a.cause||"\u4E3B\u4EFB\u6012\u6C14")}"><span>\u6012\u6C14</span>${sc(a.anger)}<b>${a.anger}/6</b></span>
 <span class="fl">${["\u5DE1\u89C6","\u5904\u7F6E"].map((h,d)=>{let p=d?n.hand:n.foot&&n.phase!=="Catch";return'<i data-key="'+(d?"wxh.act":"wxh.walk")+'" class="'+(p?"":"spent")+'">'+h+"<em>"+(n.daze?"\u5C01\u9501":!d&&n.phase==="Catch"?"\u505C\u6B65":p?"\u53EF\u7528":"\u5DF2\u8017")+"</em></i>"}).join("")}</span></button>
 <button data-do="levels" class="risklink">\u538B\u529B\u4E0E\u8FFD\u8E2A\u3000H \u203A</button>
 <div class="buffs">${o.map(([h,d])=>`<button data-do="bag" data-key="status.${h}">${d}</button>`).join("")}</div>
 ${U_()}
 <div id="decide">${jf()}</div>
 ${e?`<div class="navway">${[0,1,2].map(h=>`<button class="${n.pos===h?"now":""}" data-do="obj" data-p="${h}" data-key="${nc(h)}">${n.pos===h?"\u25C6 ":""}${ht.sites[h]}</button>`).join("<i></i>")}<button class="spin" data-do="turn" title="\u6309 R \u8F6C\u8EAB">${lt("repeat")}<span id="spin">${ii?"\u8F6C\u56DE\u6765":"\u56DE\u5934\u770B"}</span></button><button class="lean" data-do="lookprop" data-p="0">\u770B\u684C\u9762 V</button></div>`:""}
 ${e?`<div class="taskline">${n.noted&&!n.spare?`<button data-do="bag" data-key="${La[n.rule]}">${lt("book")}${Zl[n.rule]}</button>`:""}<button data-do="bag">${lt(n.pool===0?"hand":"star")}${u}</button></div>`:""}
 <button class="receipt" data-do="history" title="\u6253\u5F00\u503C\u65E5\u8BB0\u5F55\u3000J"><small id="readname">${a.test&&!n.last.includes("D100")?"D100":i?"\u53CD\u5E94":t?"\u4E3B\u4EFB":"\u73B0\u573A"}</small>${a.test&&!n.last.includes("D100")?`<strong class="verdict ${a.test.ok?"pass":"miss"}">${a.test.roll} ${a.test.ok?"\u2264":">"} ${a.test.pct}</strong>`:""}<p id="readtext">${Pt(n.last)}</p>${lt("book")}</button>
 <div class="handbox ${P.fresh||P.cmd==="enter"||P.cmd==="retry"?"deal":t?"fold":""}">${O_()}</div>
 ${hc(!0)}
 <div id="nearControls"></div><div id="pickupCue"></div>
 </div>`}function k_(){let n=P.g;return`<section class="scene result">${uc}${hc()}
 <div class="result-info"><div class="labelf">\u503C\u65E5\u8BB0\u5F55\u3000 / \u3000\u7ED3\u5C40 0${n.result}\u3000 \xB7 \u3000\u7B2C ${n.turn} \u8F6E</div><h2>${P.endname}</h2><p class="resultcopy">${P.ending}</p>
 <div class="tally">${["\u751F\u9B42\u4E4B\u6CEA","\u5907\u8BFE\u7B14\u8BB0","\u6838\u5B9E\u8EAB\u4EFD"].map((e,t)=>{let i=[n.pool===1,n.book,n.id][t];return'<span class="'+(i?"yes":"")+'">'+(i?"\u25C6":"\u25C7")+"\u3000"+e+"</span>"}).join("")}</div>
 <div class="small">${P.bname}\u3000 / \u3000\u751F\u547D ${n.hp}\u3000\u3000\u4F53\u529B ${n.sp}\u3000\u3000\u7406\u667A ${n.mind}\u3000\u3000\u672C\u5C40 ${n.score} \u5206</div>
 <div class="btnrow">${Fe("\u539F\u914D\u7F6E\u91CD\u6765","retry","primary")}${Fe("\u91CD\u9009\u7269\u8D44","again")}${Fe("\u91CD\u65B0\u8F66\u5361","start")}</div>
 <button class="link" data-do="history">\u56DE\u770B\u51FA\u724C\u8BB0\u5F55</button><button class="link" data-do="shelf" data-p="${n.result-1}">\u7ED3\u5C40\u6863\u6848</button><button class="link" data-do="title">\u56DE\u5230\u6807\u9898</button></div></section>`}var z_=[[["\u6700\u540E\u4E00\u6392","\u4F60\u672C\u6765\u53EA\u662F\u6765\u9886\u4F5C\u4E1A\u3002\u6C60\u6C34\u91CC\u5374\u6709\u4E00\u53EA\u624B\u5728\u6572\u642A\u74F7\u3002\u5E38\u89C4\u6709\u4E09\u8F6E\u6551\u4EBA\uFF0C\u7D27\u8FEB\u548C\u7EDD\u5883\u53EA\u6709\u4E24\u8F6E\u3002\u6551\u4EBA\u540E\u8FD8\u53EF\u4EE5\u67E5\u8BC1\u5B66\u957F\u7684\u8EAB\u4EFD\u3002",8],["\u8D70\u5ECA\u4E0E\u95E8\u7F1D","\u53D6\u7269\u5931\u624B\u4ECD\u7136\u62FF\u5F97\u5230\uFF0C\u4F46\u4F1A\u60CA\u52A8\u95E8\u91CC\u7684\u4EBA\u3002\u542C\u95E8\u6210\u529F\u6709\u52A9\u4E8E\u5F00\u95E8\u3002\u5C4F\u606F\u63A8\u95E8\u82B1 2 \u4F53\u529B\uFF0C\u6210\u529F\u540E\u7B2C\u4E00\u6B65\u53EF\u4EE5\u4FDD\u6301\u9690\u853D\u3002",0],["\u884C\u52A8\u70B9\u548C\u624B\u724C","\u6BCF\u8F6E\u53EA\u6709 2 \u70B9\u3002\u70B9\u53F3\u4FA7\u52A8\u4F5C\uFF0C\u6216\u5148\u9009\u4E00\u5F20\u884C\u52A8\u724C\u518D\u70B9\u76EE\u6807\u3002\u6253\u51FA\u4E00\u5F20\u884C\u52A8\u724C\u82B1 1 \u70B9\uFF0C\u8D70\u4E00\u4E2A\u76F8\u90BB\u533A\u57DF\u4E5F\u8981 1 \u70B9\u3002\u7559\u724C\u65F6\u8BB0\u5F97\u7559\u70B9\u3002",2]],[["\u7559\u4E00\u624B","\u7A7A\u683C\u7ED3\u675F\u81EA\u5DF1\u7684\u56DE\u5408\u3002\u4E3B\u4EFB\u884C\u52A8\u65F6\u4ECD\u53EF\u62FF\u5269\u4E0B\u7684\u70B9\u6570\u548C\u724C\u8EB2\u95EA\u3001\u683C\u6321\u6216\u8DDF\u6B65\u3002\u53CD\u5E94\u4E0D\u4F1A\u9650\u65F6\u3002\u8F6E\u672B\u8FD8\u6709\u70B9\u6570\u65F6\uFF0C\u538B\u529B\u81EA\u52A8\u51CF 1\u3002",4],["\u4E00\u8F6E\u4E00\u6B21\u5904\u7F6E","\u6CA1\u6536\u5668\u5177\u3001\u6390\u706B\u67F4\u3001\u559D\u6B62\u548C\u6293\u6355\u5171\u7528\u4E00\u6B21\u5904\u7F6E\u3002\u53EF\u4EE5\u5148\u9012\u51FA\u5E9F\u5939\u8BF1\u654C\u3002\u4E3B\u4EFB\u8D8A\u751F\u6C14\uFF0C\u8FFD\u5F97\u8D8A\u5FEB\u3002\u6309 H \u770B\u6012\u6C14\u548C\u538B\u529B\u7684\u5177\u4F53\u5F71\u54CD\u3002",6],["\u706F\u706B\u4E0E\u4EE3\u4EF7","\u6709\u706F\u82AF\u9884\u7559\u65F6\uFF0C\u7559 1 \u70B9\u548C\u4E00\u5F20\u64CD\u4F5C\u7ED9\u6293\u6355\u53CD\u5E94\u3002\u706F\u6CB9\u53EA\u591F\u9A71\u79BB\u4E00\u6B21\u3002\u6012\u6C14\u8FBE 3 \u683C\u6216\u8EAB\u5904\u7EDD\u5883\u65F6\u53EA\u591A\u505C\u624B\u4E00\u8F6E\uFF0C\u5176\u4F59\u60C5\u51B5\u591A\u505C\u624B\u4E24\u8F6E\u3002",1]],[["\u6784\u7B51\u4E0E\u5F3A\u6491","\u4E03\u9879\u5C5E\u6027\u5408\u8BA1 19 \u70B9\u3002\u6BCF\u9879\u70B9\u6570\u4E5F\u662F\u540C\u7C7B\u7279\u957F\u7684\u5BB9\u91CF\u3002\u6280\u5DE7\u6BCF\u8F6E\u9650\u4E00\u5F20\u3002\u6BCF\u5C40\u53EF\u820D\u5F03\u4E00\u6B21\u6280\u5DE7\u5F3A\u6491\u4E00\u6B65\uFF0C\u989D\u5916\u5F97 1 \u70B9\uFF0C\u5931\u53BB 2 \u4F53\u529B\u3001\u589E\u52A0 2 \u538B\u529B\u548C 1 \u6012\u6C14\u3002",2],["\u9690\u853D\u548C\u8C03\u67E5","\u6309 S \u9009\u6F5C\u884C\uFF0C\u4E0B\u4E00\u6B21\u53EF\u6F5C\u884C\u7684\u52A8\u4F5C\u989D\u5916\u82B1 1 \u4F53\u529B\u3002\u63B7 D100\uFF0C\u4E0D\u9AD8\u4E8E\u9690\u853D\u7EBF\u5C31\u6210\u529F\u3002\u53D7\u538B\u8C03\u67E5\u4F1A\u663E\u793A\u7B2C\u4E8C\u6761\u7EBF\uFF0C\u540C\u4E00\u9AB0\u518D\u770B\u662F\u5426\u67E5\u660E\u3002\u518D\u67E5\u5931\u624B\u7684\u540C\u4E00\u5904\u5FC5\u6210\u3002",5],["\u6551\u4EBA\u7684\u9AB0\u5B50","D6 \u52A0\u654F\u6377\u3001\u9493\u7AFF 2 \u70B9\u548C\u5907\u7EBF 3 \u70B9\u3002\u5E38\u89C4\u4E0E\u7D27\u8FEB\u76EE\u6807 10\uFF0C\u7EDD\u5883 11\u3002\u7A33\u8FC7\u65F6\u4E0D\u63B7\u9AB0\u3002\u6293\u6355\u7528 D10 \u6216 D12 \u51CF\u53BB\u9632\u5FA1\u9AB0 D\uFF082 \u52A0\u654F\u6377\uFF09\uFF0C\u683C\u6321\u518D\u52A0\u56DB\u9762\u3002",7]],[["\u7406\u667A\u4E0E\u538B\u529B","\u6BCF\u8F6E\u672B\u7406\u667A\u51CF 1\u3002\u7682\u5316\u65F6\u4F53\u529B\u4E5F\u51CF 1\u3002\u538B\u529B 4 \u683C\u65F6\u624B\u6296\uFF0C6 \u683C\u65F6\u6050\u614C\uFF0C\u7406\u667A\u7ACB\u523B\u51CF 2\u3002\u751F\u547D\u3001\u4F53\u529B\u3001\u7406\u667A\u4EFB\u4E00\u5F52\u96F6\u90FD\u4F1A\u5931\u8D25\u3002\u6BCF\u6B21\u884C\u52A8\u540E\u81EA\u52A8\u4FDD\u5B58\u3002",5],["\u6309\u952E","1 \u81F3 5 \u9009\u724C\uFF0CQ W E \u770B\u6280\u5DE7\u3002\u2191 \u2193 \u9009\u884C\u52A8\uFF0CEnter \u51FA\u724C\uFF0C\u53CD\u5E94\u6309\u6570\u5B57\u3002B \u80CC\u5305\uFF0CJ \u8BB0\u5F55\uFF0CR \u56DE\u5934\uFF0CT \u63A8\u6F14\uFF0CV \u770B\u684C\u9762\uFF0CEsc \u8FD4\u56DE\u3002",0],["\u68C0\u67E5\u4E0E\u7F16\u8F91","\u80CC\u5305\u70B9\u56FE\u6807\u68C0\u89C6\u5B9E\u7269\u3002\u62D6\u52A8\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u653E\u5927\uFF0CF \u7FFB\u9762\u3002F2 \u6539\u63CF\u8FF0\u6216\u6253\u5305\u5206\u4EAB\u3002M \u9759\u97F3\uFF0CF11 \u5168\u5C4F\uFF0CEsc \u8BBE\u7F6E\u91CC\u53EF\u5355\u72EC\u8C03\u4F4E\u5C16\u53EB\u3002",8]]],Si=(...n)=>'<div class="btnrow">'+n.join("")+"</div>",Qf={rod:["\u6C34\u6C60\u8FB9\u3000\xB7\u3000\u64CD\u4F5C 1 \u70B9","\u5148\u5728\u4E2D\u6392\u5907\u7EBF\uFF0C\u4E0B\u94A9\u989D\u5916\u52A0 3\u3002\u8D34\u8EAB\u65F6\u5148\u8017\u6389\u5904\u7F6E\uFF0C\u5426\u5219\u94A9\u5B50\u4F1A\u88AB\u6536\u8D70\u3002"],rodLost:["\u9493\u94A9\u7F3A\u5931","\u9493\u7AFF\u8FD8\u5728\uFF0C\u94A9\u5B50\u88AB\u6536\u8D70\u4E86\u3002\u7528\u8C03\u67E5\u628A\u5907\u7528\u94A9\u63A5\u4E0A\uFF0C\u4ECD\u53EF\u4EE5\u4E0B\u94A9\u3002"],hook:["\u4EFB\u610F\u4F4D\u7F6E\u3000\xB7\u3000\u8C03\u67E5 1 \u70B9","\u5728\u88AB\u6CA1\u6536\u540E\u63A5\u56DE\u5F15\u9B42\u9493\u3002\u8FFD\u8E2A\u4E2D\u6709\u8C03\u67E5\u98CE\u9669\uFF0C\u5FC5\u8981\u65F6\u5148\u627E\u63A9\u62A4\u3002"],lamp:["\u8D34\u8FD1\u4E3B\u4EFB\u3000\xB7\u3000\u770B\u884C\u52A8\u63D0\u793A","\u4ED6\u6709\u5904\u7F6E\u5C31\u4F1A\u6390\u6389\u706B\u67F4\u3002\u6293\u6355\u5DF2\u8017\u6389\u5904\u7F6E\uFF0C\u7559\u597D\u884C\u52A8\u70B9\uFF0C\u6709\u706F\u82AF\u9884\u7559\u5C31\u80FD\u53CD\u5E94\u70B9\u706F\u3002"],empty:["\u5DF2\u7528\u5C3D","\u706F\u6CB9\u53EA\u591F\u9A71\u79BB\u4E00\u6B21\u3002\u4E4B\u540E\u8FD8\u53EF\u4EE5\u8EB2\u95EA\u3001\u67B6\u9632\u6216\u7528\u8BF7\u5047\u6761\u3002"],sealed:["\u81EA\u52A8\u751F\u6548","\u6C34\u6EF4\u7684\u58F0\u97F3\u6D88\u5931\u4E86\uFF0C\u4E0D\u518D\u6301\u7EED\u589E\u52A0\u538B\u529B\u3002\u74F6\u53E3\u5DF2\u5C01\u6B7B\uFF0C\u4E0D\u80FD\u518D\u70B9\u706F\u3002"],note:["\u968F\u8EAB\u7EBF\u7D22","\u6CA1\u6709\u4F7F\u7528\u8D39\u7528\u3002\u628A\u6821\u670D\u4E0A\u7684\u5B66\u53F7\u548C\u524D\u95E8\u8BB2\u53F0\u7684\u8BB0\u5F55\u5BF9\u7167\u3002"],copy:["\u524D\u95E8\u8BB2\u53F0\u3000\xB7\u3000\u8C03\u67E5 1 \u70B9","\u5E26\u7740\u6284\u4E0B\u7684\u5B66\u53F7\uFF0C\u6838\u5BF9\u70B9\u540D\u518C\u3002\u82E5\u6B63\u88AB\u8FFD\u8E2A\uFF0C\u5148\u770B\u53F3\u4FA7\u52A8\u4F5C\u7684\u6210\u529F\u7387\u3002"],clip:["\u6C60\u8FB9\u3000\xB7\u3000\u64CD\u4F5C 1 \u70B9","\u5F53\u4E3B\u4EFB\u548C\u4F60\u90FD\u5728\u6C60\u8FB9\uFF0C\u5148\u628A\u5B83\u9012\u8FDB\u6C34\u91CC\uFF0C\u903C\u4ED6\u6536\u8D70\u3002\u8FD9\u8F6E\u4ED6\u5C31\u4E0D\u80FD\u518D\u6CA1\u6536\u94A9\u5B50\u3002"],milk:["\u968F\u8EAB\u3000\xB7\u3000\u64CD\u4F5C 1 \u70B9","\u80FD\u540C\u65F6\u5904\u7406\u7682\u5316\u548C\u538B\u529B\u3002\u8D70\u5ECA\u53EA\u591F\u62FF\u4E00\u4EF6\u7269\u8D44\uFF0C\u6700\u597D\u5728\u9700\u8981\u591A\u9879\u6062\u590D\u65F6\u518D\u559D\u3002"],key:["\u6C60\u8FB9\u3000\xB7\u3000\u64CD\u4F5C 1 \u70B9","\u7528\u5B83\u5F00\u540E\u95E8\u3002\u8F6C\u52A8\u94A5\u5319\u4EE5\u540E\uFF0C\u4ED4\u7EC6\u542C\u4E00\u542C\u3002\u79BB\u5F00\u8FD8\u9700\u8981\u4E00\u5F20\u79FB\u52A8\u548C\u4E00\u4E2A\u884C\u52A8\u70B9\u3002"],tear:["\u968F\u8EAB\u3000\xB7\u3000\u88AB\u52A8\u751F\u6548","\u5B66\u957F\u5DF2\u7ECF\u8131\u9669\u3002\u88AB\u8FFD\u8E2A\u65F6\uFF0C\u8FD9\u6EF4\u6C34\u6BCF\u8F6E\u90FD\u4F1A\u5E26\u6765\u538B\u529B\u3002\u53EF\u4EE5\u7528\u5269\u4F59\u7684\u9152\u7CBE\u706F\u74F6\u5C01\u4F4F\u5B83\uFF0C\u4EE3\u4EF7\u662F\u518D\u4E5F\u4E0D\u80FD\u70B9\u706F\u3002"],book:["\u8EAB\u4EFD\u7EBF\u7D22\u3000\xB7\u3000\u8BB2\u53F0\u6838\u5BF9","\u7559\u610F\u5C01\u9762\u4E0A\u7684\u6570\u5B57\u3002\u53EF\u4EE5\u628A\u5B66\u53F7\u6284\u4E0B\u6765\uFF0C\u5E26\u7740\u6284\u4EF6\u53BB\u6838\u5BF9\u70B9\u540D\u518C\u3002"],ash:["\u968F\u8EAB\u3000\xB7\u3000\u7528\u8FC7\u7684\u706B\u67F4","\u4E00\u5C0F\u622A\u7126\u9ED1\u7684\u6728\u5934\u3002\u8BB2\u53F0\u7684\u91D1\u5C5E\u7F50\u6563\u53D1\u7740\u540C\u6837\u7684\u6C14\u5473\u3002"]};function V_(n,e){if(!e)return;let t=n.g,i=e.g,s=[];n.cmd==="pick"&&n.gear!==e.gear&&s.push(["","gear.clip","gear.milk","gear.key"][n.gear]),n.cmd==="act"&&t&&i&&n.screen==="lab"&&!n.looped&&(!i.book&&t.book&&s.push("gear.book"),!i.clip&&t.clip&&s.push("gear.clip"),i.pool===0&&t.pool===1&&s.push("gear.tear"),!i.watch.sealed&&t.watch.sealed&&s.push("gear.tear.sealed"),!i.watch.returned&&t.watch.returned&&s.push("gear.handwriting"),!i.watch.ash&&t.watch.ash&&s.push("gear.ash"),!i.rod_lost&&t.rod_lost&&s.push("gear.hook")),s.length&&(Fa=s.filter(r=>ql[r]),Oa=!1,Hn=!0,Of=performance.now()+(n.reduce?230:n.cmd==="pick"?1130:s.length>1?1660:1460),window.hlgVerify&&Va())}function Va(){if(Hn=!1,!Fa.length)return;let n=Fa.shift();ru=n,Nt("inspect",n)}function H_(){if(zn?.close(),ru=null,lc="",et="",rn.className="",rn.innerHTML="",Fa.length){Va();return}Oa&&(Oa=!1,Nt("bag"),rn.querySelector(".bagitems")&&(rn.querySelector(".bagitems").scrollTop=Bf))}function G_(n){let e=Ht.get(n),t=ql[n],i=Qf[t];lc=n,rn.className="open",rn.innerHTML=`<div class="cabinet" data-key="${n}">
 <div class="viewer"><div class="model-light"></div><div id="modelMount"></div>
 <span class="viewStamp">${lt("eye")} \u7269\u4EF6\u68C0\u89C6\u3000/\u3000${String(Ht.entries().indexOf(e)+1).padStart(2,"0")}</span>
 <div class="inspectZoom"><button data-do="zoomOut" title="\u7F29\u5C0F">\u2212</button><span id="zoomLabel">100%</span><button data-do="zoomIn" title="\u653E\u5927">\uFF0B</button></div>
 <div class="viewerTools"><span>\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB</span><button data-do="flipItem">\u7FFB\u9762\u3000F</button><button data-do="resetItem">\u590D\u4F4D\u3000R</button></div>
 </div>
 <div class="filecopy"><div class="indexlabel">${lt("box")}${ru?"\u65B0\u83B7\u5F97":"\u968F\u8EAB\u7269\u54C1"} <span>${Pt(e.cat)}</span></div>
 <h2>${Pt(e.name)}</h2>
 <p class="droptext">${Zi(n)}</p>${Dr(n,"\u4FEE\u6539\u8FD9\u6761\u63CF\u8FF0")}
 <div class="usage" data-key="guide.${t.toLowerCase()}"><h3>${Pt(i[0])}${Dr("guide."+t.toLowerCase(),"")}</h3><p class="edscroll">${Zi("guide."+t.toLowerCase())}</p></div>
 <button class="acceptItem" data-do="close">${Fa.length?"\u6536\u8D77\u5E76\u67E5\u770B\u4E0B\u4E00\u4EF6":Oa?"\u56DE\u5230\u80CC\u5305":"\u6536\u8FDB\u80CC\u5305"}<span>Enter\u3000\u21B5</span></button>
 </div></div>`;try{zn||(zn=new Xl(Ve?.tex||{})),zn.show(vt("modelMount"),t,P.reduce);for(let s of rn.querySelectorAll(".filecopy p")){if(s.scrollHeight<=s.clientHeight+2)continue;s.tabIndex=0,s.classList.add("longtext");let r=document.createElement("span");r.className="longread",r.textContent="\u5411\u4E0B\u6EDA\u52A8 \u2193",s.closest(".usage")?s.parentElement.querySelector("h3").append(r):rn.querySelector(".filecopy>.editpen").after(r),s.addEventListener("scroll",()=>{let a=s.scrollTop+s.clientHeight>=s.scrollHeight-2;s.classList.toggle("bottomtext",a),r.textContent=a?"\u5411\u4E0A\u6EDA\u52A8 \u2191":"\u5411\u4E0B\u6EDA\u52A8 \u2193"})}}catch(s){ac("Object "+t+" "+String(s)),console.error(s),vt("modelMount").innerHTML=$i(e.pic,"fallbackView")}}function vn(n,e,t=""){rn.innerHTML=`<section class="dlg ${t}"><div class="bh"><h2>${n}</h2><button class="close" data-do="close">\u8FD4\u56DE\u3000Esc\u3000${lt("close")}</button></div>${e}</section>`,rn.className="open"}function Nt(n,e=0){et=n,Vn=e;let t=P.g,i=P.b;if(n==="inspect"){G_(e);return}if(n==="levels"){let s=t.watch;vn("\u538B\u529B\u4E0E\u8FFD\u8E2A",`<div class="detaillevels">
 <section><h3>\u6211\u7684\u538B\u529B\u3000${s.stress}/6\u3000${sc(s.stress)}</h3>
 <p>${Pt(s.why_stress||"\u547C\u5438\u8FD8\u7B97\u5E73\u7A33\u3002")}<br>\u8FBE\u5230 4 \u683C\uFF0C\u6F5C\u884C\u4E0E\u53D7\u538B\u8C03\u67E5\u964D\u4F4E 10 \u4E2A\u767E\u5206\u70B9\u3002\u6EE1 6 \u683C\u65F6\u7406\u667A \u22122\uFF0C\u538B\u529B\u56DE\u843D\u5230 2\u3002</p>
 <p>\u88AB\u8FD1\u8EAB\u76EF\u4F4F\u3001\u53D7\u4F24\u3001\u60CA\u52A8\u4E3B\u4EFB\u6216\u5F3A\u6491\u90FD\u4F1A\u589E\u52A0\u538B\u529B\u3002\u9690\u853D\u6210\u529F\u53EF\u4EE5\u51CF 1\u3002\u7ED3\u7B97\u65F6\u8FD8\u6709\u884C\u52A8\u70B9\uFF0C\u81EA\u52A8\u518D\u51CF 1\u3002</p>
 <p>${t.pool===1&&!s.sealed?"\u751F\u9B42\u4E4B\u6CEA\u4ECD\u5728\u6EF4\u6C34\u3002\u4E3B\u4EFB\u8FFD\u8E2A\u65F6\uFF0C\u6C34\u58F0\u548C\u8FD1\u8EAB\u53EA\u8BA1\u4E00\u6B21\u538B\u529B\u3002":"\u4F53\u529B\u81F3\u5C11\u8981\u7559 1 \u70B9\u3002\u6F5C\u884C\u5931\u624B\u4ECD\u4F1A\u6267\u884C\u539F\u52A8\u4F5C\uFF0C\u4F46\u4F1A\u66B4\u9732\u884C\u8E2A\u3002"}</p></section>
 <section><h3>\u4E3B\u4EFB\u6012\u6C14\u3000${s.anger}/6\u3000${sc(s.anger)}</h3>
 <p>${Pt(s.cause||"\u51B7\u9759\u5DE1\u89C6\u4E2D\u3002")}<br>\u4E3B\u4EFB\u8BB0\u4F4F\u4F60\u5C31\u4F1A\u4E00\u76F4\u8FFD\u3002\u9690\u853D\u53EA\u4FDD\u672C\u8F6E\uFF0C\u4ED6\u4F1A\u5148\u67E5\u4F60\u4E0A\u6B21\u9732\u9762\u7684\u5730\u65B9\u3002</p>
 <p>2 \u683C\u3000\u9694\u7740\u684C\u5B50\u542C\u5230\u4F60\u7FFB\u627E\uFF0C\u53EF\u80FD\u5148\u559D\u6B62\u3002<br>4 \u683C\u3000\u4E00\u6B21\u5DE1\u89C6\u53EF\u4EE5\u8FFD\u8FC7\u4E24\u4E2A\u533A\u57DF\u3002<br>5 \u683C\u3000\u6293\u6355\u6539\u63B7 D12\uFF0C\u559D\u6B62\u53EF\u6263 2 \u7406\u667A\u3002</p>
 <p>\u8FFD\u8E2A\u4E2D\u62D6\u5230\u8F6E\u672B\u3001\u6545\u610F\u6311\u8845\u6216\u5F3A\u884C\u6551\u4EBA\u4F1A\u6FC0\u6012\u4ED6\u3002\u9690\u85CF\u8E2A\u8FF9\u6216\u6309\u89C4\u77E9\u56DE\u5E94\uFF0C\u53EF\u4EE5\u964D\u4F4E\u6012\u6C14\u3002</p></section></div>
 <div class="tipbar">D100 \u63B7\u70B9\u4E0D\u9AD8\u4E8E\u6210\u529F\u7387\u5C31\u901A\u8FC7\u3002\u624B\u6296\u3001\u8DDD\u79BB\u3001\u5C5E\u6027\u548C\u7279\u957F\u90FD\u5DF2\u8BA1\u5165\u3002\u60AC\u505C\u53EF\u67E5\u770B\u5355\u9879\u52A0\u503C\u3002</div>`,"wide")}else if(n==="clutch")vn("\u5F3A\u6491\u4E00\u6B65",`<p>\u820D\u5F03\u4E00\u5F20\u6280\u5DE7\uFF0C\u6362\u56DE 1 \u70B9\u884C\u52A8\u3002\u4F53\u529B \u22122\u3001\u538B\u529B +2\u3001\u6012\u6C14 +1\uFF0C\u5E76\u66B4\u9732\u4F4D\u7F6E\u3002\u6BCF\u5C40\u4E00\u6B21\u3002</p>
 <div class="trickrow">${t.t.map((s,r)=>`<button data-do="pushask" data-p="${r}">${Kl(s,"techart")}${ht.tc[s][0]}</button>`).join("")}</div>`,"compact");else if(n==="pushask")vn("\u820D\u5F03\u300C"+ht.tc[t.t[e]][0]+"\u300D\uFF1F",`<p>\u672C\u8F6E\u6280\u5DE7\u673A\u4F1A\u4E5F\u4F1A\u7528\u6389\u3002\u884C\u52A8\u70B9 +1\uFF0C\u4F53\u529B \u22122\uFF0C\u6012\u6C14 +1\uFF0C\u5E76\u66B4\u9732\u4F4D\u7F6E\u3002</p>
 <p style="margin-top:16px;color:var(--red)">${t.watch.stress>=4?"\u538B\u529B +2 \u4F1A\u5F15\u53D1\u6050\u614C\uFF0C\u7406\u667A \u22122\u3002"+(t.mind<=2?"\u4F60\u4F1A\u7ACB\u523B\u5931\u53BB\u7406\u667A\u3002":""):"\u538B\u529B +2\u3002\u6BCF\u5C40\u53EA\u80FD\u5F3A\u6491\u4E00\u6B21\u3002"}</p>
 ${Si(Fe("\u53D6\u6D88","close"),Fe("\u5F3A\u6491\u4E00\u6B65","forcepush","hot"))}`,"compact");else if(n==="menu")vn("\u503C\u65E5\u8BBE\u7F6E",`<div class="optsline"><h3>\u58F0\u97F3</h3><div class="tinybtns">${Fe("\u2212","down")}<label class="numeral">${P.vol} %</label>${Fe("\uFF0B","up")}${Fe(P.vol?"\u9759\u97F3 M":"\u5F00\u58F0\u97F3","mute")}</div></div>
 <div class="optsline"><h3>\u4E3B\u4EFB\u7684\u5C16\u53EB</h3><div class="tinybtns">${Fe("\u2212","cryDown")}<label class="numeral">${P.cryVol} %</label>${Fe("\uFF0B","cryUp")}${Fe(P.cryVol?"\u5173\u95ED":"\u5F00\u542F","cryMute")}</div></div>
 <div class="optsline"><h3>\u6E32\u67D3\u7CBE\u5EA6</h3><div class="tinybtns">${["\u6D41\u7545","\u6807\u51C6","\u9AD8\u6E05"].map((s,r)=>Fe(s,"detail",r===P.detail?"on":"",r)).join("")}</div></div>
 <div class="optsline"><h3>\u753B\u9762</h3><div class="tinybtns">${Fe("\u51CF\u5F31\u52A8\u6548\u3000"+(P.reduce?"\u5F00":"\u5173"),"reduce",P.reduce?"on":"")}${Fe("\u5168\u5C4F F11","full")}</div></div>
 <div style="margin-top:24px" class="small">\u6E38\u620F\u81EA\u52A8\u4FDD\u5B58\u6700\u8FD1\u4E00\u6B21\u884C\u52A8\u3002\u91CD\u65B0\u8FDB\u95E8\u4F1A\u4FDD\u7559\u4EBA\u7269\u548C\u7269\u8D44\uFF0C\u91CD\u65B0\u6D17\u724C\u3002</div>
 ${Si(Fe("\u7269\u54C1\u7F16\u8F91\u53F0 F2","archive"),Fe("\u6E38\u73A9\u8BF4\u660E","help"),P.screen==="lab"?Fe("\u91CD\u65B0\u8FDB\u95E8","restart"):Fe("\u8FD4\u56DE\u6807\u9898","title"),Fe("\u7EE7\u7EED","close","primary"))}
 ${Si(P.screen==="lab"?Fe("\u8FD4\u56DE\u6807\u9898","title"):"",Fe("\u9000\u51FA\u6E38\u620F","exit","hot"))}`,"compact");else if(n==="perks")vn("\u7279\u957F\u6362\u88C5",`<div class="perkgrid"><aside>${Array.from(ht.sk,(s,r)=>`<button class="${r===e?"on":""}" data-do="perks" data-p="${r}" style="--t:${Pr[r]}"><b>${Ua[r]}\u3000${s}</b><span>${Uf(r)} / ${i.a[r]}</span></button>`).join("")}</aside>
 <div><p class="small">\u540C\u7C7B\u5BB9\u91CF\u7B49\u4E8E\u5C5E\u6027\u70B9\u3002\u53EF\u4EE5\u5148\u5378\u4E0B\u5DF2\u88C5\u7279\u957F\uFF0C\u817E\u51FA\u5BB9\u91CF\u518D\u9009\u53E6\u4E00\u5F20\u3002</p>
 ${[0,1].map(s=>{let r=e*2+s,[a,o,l]=ht.perks[r],c=Lr(r);return`<div class="perkentry" data-key="perk.${r}" style="--t:${Pr[e]}"><div class="bh"><h3>${$i("p"+r,"perkmini")}${a}\u3000<span class="small">${o} \u70B9${ht.sk[e]}</span>${Dr("perk."+r,"")}</h3>
 ${c||Uf(e)+o<=i.a[e]?Fe(c?"\u5378\u4E0B":"\u88C5\u4E0A","perk",c?"on":"primary",r):'<span class="small">\u5BB9\u91CF\u4E0D\u8DB3</span>'}</div><p class="edscroll">${Zi("perk."+r)}</p></div>`}).join("")}
 </div></div>${Si(Fe("\u81EA\u52A8\u642D\u914D","preset"),Fe("\u5B8C\u6210","close","primary"))}`,"wide");else if(n==="help")vn("\u591C\u95F4\u503C\u65E5\u987B\u77E5",`<div class="manual">${["\u7B2C\u4E00\u6B21\u8FDB\u95E8","\u7559\u724C\u4E0E\u53CD\u5E94","\u8F66\u5361\u4E0E\u5224\u5B9A","\u64CD\u4F5C\u4E0E\u5B58\u6863"].map((s,r)=>Fe(s,"help",e===r?"on":"",r)).join("")}</div>
 ${z_[e].map(([s,r,a])=>`<div class="sparse">${Kl(a)}<div><h3>${s}</h3><p>${r}</p></div></div>`).join("")}
 ${Si(Fe("\u4E0A\u4E00\u9875","help","",(e+3)%4),Fe(e===3?"\u660E\u767D\u4E86":"\u4E0B\u4E00\u9875",e===3?"close":"help","primary",(e+1)%4))}`,"wide");else if(n==="skill"&&t&&e<t.t.length){let s=t.t[e],r=P.valid[e],a=t.phase==="Play"&&!t.tech;vn("\u6280\u5DE7\u624B\u724C",`<div class="row gap">${Kl(Ff[s],"sidepic techart")}<div class="skillview" data-key="tech.${s}"><h2>${ht.tc[s][0]}${Dr("tech."+s,"")}</h2><p class="edscroll" style="margin-top:14px">${Zi("tech."+s)}</p></div></div>
 <p class="small">${r?"\u6BCF\u8F6E\u9650\u7528\u4E00\u5F20\uFF0C\u4E0B\u4E00\u8F6E\u624D\u8865\u724C\u3002":a?s===3?"\u6551\u63F4\u5931\u624B\u65F6\u81EA\u52A8\u8BE2\u95EE\u3002\u8981\u4FDD\u7559\u672C\u8F6E\u7684\u6280\u5DE7\u673A\u4F1A\u3002":"\u73B0\u5728\u6CA1\u6709\u5408\u9002\u7684\u76EE\u6807\uFF0C\u6216\u5DF2\u6709\u76F8\u540C\u6548\u679C\u3002":"\u5F53\u524D\u9636\u6BB5\u4E0D\u80FD\u4F7F\u7528\u6280\u5DE7\u3002"}</p>
 ${P.canPush?`<button class="buyAP" data-do="pushask" data-p="${e}">\u820D\u5F03\u8FD9\u5F20\u724C\u5F3A\u6491\u3000+1 \u884C\u52A8\u3000/\u3000\u4F53\u529B \u22122\u3000\u538B\u529B +2\u3000\u6012\u6C14 +1</button>`:""}
 ${Si(t.turn===1&&t.swap>0&&t.phase==="Play"?Fe("\u6362\u4E00\u5F20 \xD7"+t.swap,"swap"):"",a?Fe("\u5F03\u724C","discard"):"",Fe("\u4FDD\u7559","close"),r?Fe("\u4F7F\u7528\u6280\u5DE7","trick","primary"):"")}`,"compact")}else if(n==="bag"||n==="objects"){let s=n==="bag",r=(l,c,u=!1)=>{let h=Ht.get(l);if(!h)return"";let d=$i(h.pic,"itemimg");return`<div class="invrow ${u?"read":""}" data-key="${l}">${ql[l]?`<button class="viewicon" title="\u8F6C\u52A8\u7269\u54C1" data-do="viewItem" data-key="${l}">${d}${lt("eye")}</button>`:d}<div><h3>${Pt(h.name)}${c?"<small>"+Pt(c)+"</small>":""}</h3><p>${Zi(l)}</p></div>${Dr(l,"")}</div>`},a=[],o=[];if(s){if(a.push(r(t?.rod_lost?"gear.rod.lost":t?.tied?"gear.rod.ready":"gear.rod")),t?.rod_lost&&a.push(r("gear.hook")),t?.watch.sealed||a.push(r(t?.watch.spent_lamp?"gear.lamp.empty":"gear.lamp")),a.push(r("gear.note")),t?.watch.ash&&a.push(r("gear.ash")),(t?t.clip:P.gear===1||Lr(13))&&a.push(r("gear.clip")),(t?t.milk:P.gear===2)&&a.push(r("gear.milk")),P.gear===3&&a.push(r(t?.opened?"gear.key.used":"gear.key")),t?.pool===1&&a.push(r(t.watch.sealed?"gear.tear.sealed":"gear.tear")),t?.book&&a.push(r(t.watch.returned?"gear.handwriting":t.id?"gear.book.checked":"gear.book")),t?.noted&&a.push(r(La[t.rule],t.spare?"\u5DF2\u7528":"\u4E34\u65F6\u6821\u89C4",t.spare)),t)for(let[l,c]of[["cover",t.watch.hidden],["soaked",t.watch.wet>0],["uneasy",t.watch.stress>=4],["pursuit",t.seen],["soap",t.soap],["fire",t.daze>0],["guard",t.guard],["dark",P.lightsOut],["quiet",t.quiet],["steal",t.steal],["sub",t.sub]])c&&o.push(r("status."+l,"\u5F53\u524D\u72B6\u6001"));ht.perks.forEach(([l,c],u)=>{Lr(u)&&o.push(r("perk."+u,Ua[u>>1]+" "+c))})}else{Ht.entries().filter(l=>l.cat==="\u5B9E\u9A8C\u5BA4"&&(!l.id.startsWith("site.pool")||l.id===nc(2))).forEach(l=>a.push(r(l.id)));for(let l of Ht.entries().filter(c=>c.cat==="\u884C\u52A8\u724C"||c.cat==="\u6280\u5DE7\u724C"))o.push(r(l.id,l.id.startsWith("wxh.")?"\u4E3B\u4EFB":l.cat))}vn(s?"\u968F\u8EAB\u7269\u54C1\u4E0E\u4EBA\u7269":"\u573A\u666F\u56FE\u9274\u4E0E\u5361\u724C",`<nav class="baghead">${Fe("\u968F\u8EAB\u7269\u54C1","bag",s?"on":"")}${Fe("\u573A\u666F\u56FE\u9274","objects",s?"":"on")}<span>\u70B9\u56FE\u6807\u53EF\u8F6C\u52A8\u5B9E\u7269\uFF0C\u94C5\u7B14\u6539\u63CF\u8FF0</span>${Fe(lt("pen")+" \u7269\u54C1\u7F16\u8F91\u53F0\u3000F2","archive")}</nav>
 <div class="columns"><section><h3>${s?"\u968F\u8EAB\u643A\u5E26":"\u5B9E\u9A8C\u5BA4\u7269\u4EF6"}</h3></section><section><h3>${s?P.bname+"\u3000/\u3000"+P.difficulty:"\u884C\u52A8\u724C\u4E0E\u6280\u5DE7\u724C"}</h3></section></div>
 <div class="columns bagitems"><section>${a.join("")}</section><section>${s?'<p class="attrlist">'+i.a.map((l,c)=>'<span style="color:'+Pr[c]+'">'+Ua[c]+l+"</span>").join("\u3000")+"</p>":""}${o.join("")||'<p class="small">\u672C\u5C40\u672A\u88C5\u5907\u5E38\u9A7B\u7279\u957F\u3002</p>'}</section></div>`,"bagview")}else if(n==="shelf"){let s=P.ends[e]>0,r=["\u90A3\u4EF6\u6821\u670D\u4E0A\u7684\u5B66\u53F7\u7A76\u7ADF\u662F\u8C01\u7684\uFF1F","\u6C60\u6C34\u91CC\u7684\u4E1C\u897F\uFF0C\u4E5F\u8BB8\u60F3\u8DDF\u4F60\u4E00\u8D77\u8D70\u3002","\u8FDF\u5230\u7684\u8BC1\u4EBA\u5E26\u8D70\u4E86\u4E00\u672C\u7B14\u8BB0\u3002","\u95E8\u5F00\u7740\u3002\u4F60\u672C\u6765\u5C31\u53EF\u4EE5\u79BB\u5F00\u3002","\u4E0D\u8981\u8BA9\u6CE1\u6CAB\u722C\u5230\u6307\u5C16\u3002","\u4E0B\u8BFE\u94C3\u6700\u540E\u4E00\u6B21\u54CD\u8D77\u3002"],[a,o]=ht.stories[e];vn("\u7ED3\u5C40\u6863\u6848\u3000/\u3000"+P.ends.filter(Boolean).length+" \u4E2A\u5DF2\u89E3\u9501",`<div class="shelf"><aside>${ht.stories.map(([l],c)=>`<button data-do="shelf" class="${c===e?"on":""}" data-p="${c}"><i>${ka(c+1)}</i><b>${P.ends[c]?l:"\u672A\u89E3\u9501"}</b><span>${P.ends[c]?"\xD7 "+P.ends[c]:"\u25C7"}</span></button>`).join("")}</aside>
 <section><div class="filehead">${$i(s?["p14","o2","o8","o15","p5","p3"][e]:"o0")}<div><small>\u591C\u95F4\u503C\u65E5\u3000/\u3000\u6863\u6848 ${ka(e+1)}</small><h3>${s?a:"\u5C01\u5B58\u8BB0\u5F55"}</h3></div></div>
 <p>${s?Pt(o):r[e]}</p><div class="filefoot"><span>${s?"\u5DF2\u8FBE\u6210 "+P.ends[e]+" \u6B21":"\u53EA\u7559\u4E0B\u4E86\u8FD9\u53E5\u8BDD\u3002"}</span><span>\u6700\u9AD8\u5F97\u5206\u3000${P.best}</span></div></section></div>`,"wide")}else if(n==="forecast")vn("\u56DE\u5408\u9884\u544A\u3000/\u3000\u672A\u6765\u56DB\u8F6E",N_(),"wide forecastpage");else if(n==="history"){let s=Math.ceil(t.log.length/7);vn("\u503C\u65E5\u8BB0\u5F55\u3000/\u3000\u6700\u8FD1\u7684\u5728\u524D",`<section class="notebook">${[...t.log].reverse().slice(7*e,7*e+7).map(r=>{let[a,...o]=r.split("   ");return'<div class="row"><b>'+Pt(a)+"</b><p>"+Pt(o.join("\u3000"))+"</p></div>"}).join("")}</section>${Si('<span class="small">'+(e+1)+" / "+s+"</span>",e>0?Fe("\u8F83\u65B0\u8BB0\u5F55","history","",e-1):"",e<s-1?Fe("\u8F83\u65E9\u8BB0\u5F55","history","",e+1):"",Fe("\u8FD4\u56DE","close","primary"))}`,"wide")}else if(n==="risk"){let s=dc(e);vn(s.name,"<p>"+Pt(Zf(s))+"</p>"+Si(Fe("\u5148\u7B49\u7B49","close"),Fe("\u786E\u8BA4\u6267\u884C","confirm","hot")),"compact")}else if(n==="overwrite"||n==="restart"){let s=n==="restart";vn(s?"\u56DE\u5230\u5B9E\u9A8C\u5BA4\u95E8\u53E3\uFF1F":"\u5F00\u59CB\u65B0\u4E00\u5C40\uFF1F",`<p>${s?"\u4FDD\u7559\u5F53\u524D\u4EBA\u7269\u548C\u6240\u5E26\u7269\u8D44\uFF0C\u91CD\u65B0\u6D17\u724C\uFF0C\u4ECE\u7B2C\u4E00\u8F6E\u5F00\u59CB\u3002":"\u5F53\u524D\u5C1A\u672A\u5B8C\u6210\u7684\u8FDB\u5EA6\u4F1A\u88AB\u66FF\u6362\uFF0C\u5DF2\u89E3\u9501\u7684\u7ED3\u5C40\u4E0D\u53D7\u5F71\u54CD\u3002"}</p>${Si(Fe("\u53D6\u6D88","close"),Fe(s?"\u91CD\u65B0\u5165\u573A":"\u8FDB\u5165\u8D70\u5ECA",s?"retry":"new","hot"))}`,"compact")}}function Ti(){if(et==="inspect"){H_();return}et="",rn.innerHTML="",rn.className=""}function nu(n,e){let t=lu().filter(i=>i.cost===n&&i.target===e);if(t.length===1){ji(t[0].i);return}$e={k:"cost",v:n},Kt=0,t.length&&($e.at=e),Ki(),t.length||xn(n===0&&e<3&&Math.abs(P.g.pos-e)===2?"\u4E24\u5904\u4E0D\u76F8\u90BB\u3002\u8BF7\u5148\u8D70\u5230\u4E2D\u6392\u3002":"\u8FD9\u91CC\u6682\u65F6\u7528\u4E0D\u4E86\u8FD9\u5F20\u724C\u3002\u53EF\u4EE5\u6362\u4E00\u4E2A\u76EE\u6807\u3002")}function W_(n,e){if(P.g?.phase==="Play"){if(n==="target"&&$e?.k==="cost"){nu($e.v,e);return}if(n==="cost"&&$e?.k==="target"){nu(e,$e.v);return}$e=$e?.k===n&&$e.v===e?null:{k:n,v:e},Kt=0,Ki()}}function Ki(){P.screen==="lab"&&(bn=-1,Na=null,Bt.querySelectorAll(".card.aiming").forEach(n=>n.classList.remove("aiming")),vt("decide").innerHTML=jf(),Bt.querySelectorAll("[data-do=card]").forEach(n=>n.classList.toggle("selected",$e?.k==="cost"&&$e.v===+n.dataset.p)),Bt.querySelectorAll("[data-do=obj]").forEach(n=>n.classList.toggle("active",$e?.k==="target"&&$e.v===+n.dataset.p||$e?.at===+n.dataset.p)))}function $_(n=!1){let e=P.g,t=n?e.ap?"\u7559\u4E86 "+e.ap+" \u70B9\u3000 \xB7\u3000 \u53EF\u51FA\u724C\u53CD\u5E94":"\u884C\u52A8\u70B9\u5DF2\u7528\u5C3D\u3000 \xB7\u3000 \u7B49\u4ED6\u51FA\u624B":P.fresh&&On?.g?.t.length<e.t.length?"\u884C\u52A8\u724C\u5DF2\u5237\u65B0\u3000 \xB7\u3000 \u8865\u5230\u300C"+ht.tc[e.t.at(-1)][0]+"\u300D":P.fresh?"\u884C\u52A8\u724C\u5DF2\u5237\u65B0\u3000 \xB7\u3000 \u4FDD\u7559\u5168\u90E8\u6280\u5DE7":e.watch.test?.label==="\u65E0\u58F0\u8FDB\u95E8"?e.watch.test.line||"\u8FDB\u95E8 D100\u3000"+e.watch.test.roll+" / "+e.watch.test.pct+"\u3000\xB7\u3000"+e.watch.test.note:"\u6C60\u5B50\u91CC\u8FD8\u6709\u4EBA\u3000 \xB7\u3000 \u6CE8\u610F\u4ED6\u7684\u624B",i=++Ba;Rr.innerHTML=`<div class="ribbon" style="--wash:${n?"#67281ee6":"#103835ed"};--t:${n?"#ffb092":"#9de4cd"}">${lt(n?"eye":"bell")}<div><b>${n?"\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u3000/\u3000\u4E3B\u4EFB\u884C\u52A8":"\u7B2C "+("0"+e.turn).slice(-2)+" \u8F6E\u5F00\u59CB\u3000/\u3000\u4F60\u7684\u884C\u52A8"}</b><span>${t}</span></div></div>`,setTimeout(()=>{i===Ba&&(Rr.innerHTML="")},1530)}function X_(){let n=cc(P.act),e=P.g;if(!e)return;if(P.looped){let i=++Ba;au=performance.now()+(P.reduce?350:1320),Rr.innerHTML='<section class="loopDoor"><i></i><b>\u7B2C 01 \u8F6E</b><span>\u95E8\u5916\uFF0C\u8FD8\u662F\u8FD9\u95F4\u6559\u5BA4\u3002</span></section>',setTimeout(()=>{Ba===i&&(Rr.innerHTML="")},1660);return}if(On?.g?.watch&&e.watch.shocks>On.g.watch.shocks){let i=document.createElement("div");i.className="shockAlert",i.textContent="\u6050\u614C\u3000/\u3000\u7406\u667A \u22122",Bt.appendChild(i),setTimeout(()=>i.remove(),1650)}if(e.watch.test&&P.cmd==="act"&&n!=="Hide"&&!e.last.includes("D100")){let i=e.watch.test,s=document.createElement("div");s.className="checkresult",s.innerHTML="<b>"+i.label+"</b>"+$f(i),Bt.appendChild(s),setTimeout(()=>s.remove(),2170)}if(Number.isInteger(P.cry)){let i=document.createElement("div");i.className="shout",i.innerHTML=lt("sound")+(e.phase==="Shout"?"\u684C\u5B50\u731B\u5730\u4E00\u9707\uFF0C\u559D\u58F0\u76F4\u94BB\u8033\u819C\u3002":["\u4E00\u58F0\u77ED\u5578\u3002\u4ED6\u6CE8\u610F\u5230\u4E86\u6211\u3002","\u4E3B\u4EFB\u5589\u4E2D\u4F20\u51FA\u5C16\u53EB\u3002","\u5C16\u53EB\u88AB\u706B\u5149\u622A\u65AD\u3002"][P.cry]),Bt.appendChild(i),setTimeout(()=>i.remove(),1600)}if(n==="End"||P.fresh||["enter","retry"].includes(P.cmd)){$_(n==="End");return}Rr.innerHTML="";let t=e.watch.test?.note.includes("\u8C03\u67E5\u5931\u8D25")?-1:n==="Light"?0:n==="Hook"||n==="Retry"?1:n==="Bait"?2:["Notice","Identify","Submit","Excuse"].includes(n)?3:-1;if(t!==-1){let i=document.createElement("div");i.className="held"+(t===0?" lit":""),i.style.backgroundPosition=(t%2?"100%":"0%")+" "+(t>1?"100%":"0%"),Bt.appendChild(i),P.reduce&&setTimeout(()=>i.remove(),610)}if(e.die&&["Hook","Retry","Take","Guard"].includes(n)){let i=document.createElement("div");if(i.className="die",i.innerHTML="<b>"+e.die+"</b>"+(e.op_die?"\u9632\u5FA1\u3000/\u3000\u653B\u51FB "+e.op_die:"\u6551\u63F4\u9AB0 D6"),Bt.appendChild(i),!P.reduce){let s=0,r=setInterval(()=>{i.firstChild.textContent=1+Math.floor(Math.random()*6),++s===6&&(clearInterval(r),i.firstChild.textContent=e.die)},43)}setTimeout(()=>i.remove(),1400)}}function qi(n){!Ve?.loaded||!yn||P.g.phase!=="Play"||Hn||(_n=n,ii=!1,kt("facing",!1),Ve.examineAt(n),kt("tap"),ep())}function ep(){let n=vt("nearControls"),e=Bt.querySelector(".lab");if(!n||!e)return;if(e.classList.toggle("inscene",!!_n),!_n){n.innerHTML="";return}let t=_n==="rules",i=_n==="book",s=P.g,r=i?"\u5907\u8BFE\u7B14\u8BB0":"\u5E9F\u8BD5\u7BA1\u5939",a=i?s.book&&!s.watch.returned?"Return":s.found?"GetBook":"Study":s.shelf?"GetClip":"Return",o=P.offers.findIndex(c=>c.act===a),l=s.pos===1&&o>=0;n.innerHTML=`<div class="closeLook">${t?"":`<button data-do="lookprop" data-p="${i?1:0}">${i?"\u2190 \u5DE6\u4FA7\u684C\u9762":"\u53F3\u4FA7\u684C\u9762 \u2192"}</button>
 ${l?`<button class="desktake" data-do="atdesk" data-p="${o}">${P.offers[o].name}\u3000\xB7\u30001 \u70B9</button>`:`<span>${s.pos!==1?"\u8D70\u5230\u4E2D\u6392\u540E\u53EF\u64CD\u4F5C":s.ap?s.book&&s.watch.returned&&i?"\u7EB8\u9875\u5728\u8F7B\u8F7B\u6296\u52A8":!i&&s.clip?"\u80CC\u5305\u91CC\u5DF2\u6709\u4E00\u628A":"\u684C\u9762\u4E0A\u7559\u7740\u4E00\u9053\u75D5\u8FF9":"\u672C\u8F6E\u6CA1\u6709\u884C\u52A8\u70B9\u4E86"}</span>`}`}
 <button data-do="backView">\u56DE\u5230\u539F\u4F4D\u3000Esc</button></div>`}function rc(){if(!Ve||!Ve.loaded||!P.g||P.g.phase!=="Play"||!vt("poolspot"))return;let n=vt("noticeHit");if(n&&!_n){let[l,c,u]=Ve.project(-3.2,1.807,-5.326),h=Ve.project(-2.802,1.807,-5.326),d=jl(2*(h[0]-l),70,240),p=l-d*.5,g=l+d*.5,v=c-d*.625,m=c+d*.625,f=p<286&&v<296,y=f&&v<296&&g>204?Math.max(p,188):p,_=f?Math.max(v,g>204?256:294):v,x=m-_,E=u>0&&u<1&&l>14&&l<1175&&!ii&&x>14,S=Math.max(32,x),R=Math.max(35,g-y);n.style.cssText="left:"+Math.round(y+R*.5)+"px;top:"+Math.round(_+S*.5)+"px;width:"+Math.round(R)+"px;height:"+Math.round(S)+"px;display:"+(E?"block":"none"),n.classList.toggle("urgent",!!P.g.watch.echo),n.classList.toggle("offset",f)}for(let[l,c]of[["book","bookspot"],["clip","clipspot"]]){let u=vt(c),h=Ve.goods.props[l];if(!u)continue;let[d,p,g]=Ve.project(...h.a.p);u.style.cssText="left:"+(d+(l==="book"?53:38))+"px;top:"+(p-19)+"px;display:"+(g>0&&g<1&&d>50&&d<1160&&p>182&&p<559&&h.want&&!Ve.taking&&!ii&&P.g.pos===1?"grid":"none")}let e=[["poolspot",Ve.project(.83,1.37,-4.15)],["table",Ve.project(1.43,1.295,-1.62)]];for(let[l,[c,u,h]]of e){let d=vt(l);d.hidden=Ve.taking||!P.reduce&&Bt.querySelector(".held")&&performance.now()/1e3-Ve.event<1.27||h>1||h<0||c<100||c>1150||u<72||u>579,d.style.display=d.hidden?"none":"flex",d.style.left=Math.round(c+(l==="table"?22:59))+"px",d.style.top=Math.round(u-21)+"px"}let t=vt("actorZone"),i=Ve.actor.position,s=Ve.project(i.x,1.51,i.z),r=Ve.project(i.x,.75,i.z),a=jl(r[1]-s[1],50,365),o=a*.62;t.style.display=s[2]<1&&s[2]>0?"block":"none",t.style.left=s[0]-o/2+"px",t.style.width=o+"px",t.style.top=s[1]-a*.36+"px",t.style.height=a*1.41+"px"}function ac(n){kt("flag",n)}function eu(){return Da||(Da=(async()=>{try{Ve=new Wl(oc),await Ve.load(),Yi=!0,P?.screen==="lab"&&(iu(),Ve.change(P),Ve.draw(),rc()),P?.screen==="map"&&(iu(),Ve.mapChange(P),Ve.drawMap(P)),ac("Three.js WebGL2   \xB7   3D scene + 2 baked light maps ready")}catch(n){console.error(n),tc=!0,ac("WebGL error: "+n.message),xn("\u65E0\u6CD5\u542F\u52A8 3D \u6E32\u67D3\uFF0C\u8BF7\u5207\u6362\u81F3\u6D41\u7545\u753B\u8D28\u540E\u91CD\u542F\u6E38\u620F\u3002")}})(),Da)}function iu(){let n=Ve?.renderer?.domElement,e=P.screen==="map"?vt("propmap"):oc;n&&e&&n.parentNode!==e&&e.appendChild(n)}function tp(){bn=-1,Na=null,Ei.className=P.screen+(P.reduce?" reduce":""),yn=P.screen==="lab",oc.style.display=yn?"block":"none",Bt.innerHTML={title:C_,build:R_,map:P_,lab:B_,result:k_}[P.screen](),iu(),_n&&ep(),P.screen==="map"&&Yi&&(Ve.mapChange(P),Ve.drawMap(P)),yn||(Rr.innerHTML="",Ba++)}function q_(n){if(Us=!1,On=P,P=n,n.defs&&(ht=n.defs,Ht.init(ht,Qf)),!ht)return;On&&On.screen!==P.screen&&(clearTimeout(tu),vt("toast").className="",vt("toast").textContent="");let e=["volume","detail","reduce","preset","perk","cry"].includes(P.cmd);e||($e=null,Kt=0,Ds=!1,_n="",Ti()),P.looped=P.screen==="lab"&&P.cmd==="act"&&!!On?.g&&P.g.watch.loops>On.g.watch.loops,P.vol>0&&(zf=P.vol);let t=P.cmd==="node"&&On?.screen==="map";if(!e&&ii&&kt("facing",!1),ii=e?ii:!1,tp(),!tc&&(P.screen==="build"||P.screen==="map"||P.screen==="lab")&&eu(),P.screen==="lab"){if(e)Ve&&(Ve.size(P.detail),Ve.s=P);else{Ve&&(Ve.change(P),Ve.lookBehind=!1);let i=cc(P.act);Xi=P.g.phase==="Teacher"?{End:1.57,Tick:1.28,Light:1.78}[i]||1.06:0,P.reduce&&Xi&&(Xi=i==="End"?1.31:.8),X_()}if(!Yi){let i=document.createElement("div");i.id="labloading",i.innerHTML="<b>\u6B63\u5728\u6253\u5F00\u5B9E\u9A8C\u5BA4\u2026</b><p>\u88C5\u5165\u6559\u5BA4\u3001\u5149\u7167\u4E0E\u89D2\u8272</p>",Bt.appendChild(i),eu().then(()=>{tc?i.innerHTML='<b>\u65E0\u6CD5\u52A0\u8F7D 3D \u5B9E\u9A8C\u5BA4</b><p>\u8BF7\u786E\u8BA4 WebView2 \u548C\u663E\u5361\u652F\u6301 WebGL 2\u3002\u8FDB\u95E8\u8FDB\u5EA6\u5DF2\u7ECF\u4FDD\u5B58\u3002</p><div class="btnrow">'+Fe("\u56DE\u5230\u6807\u9898","title")+Fe("\u91CD\u65B0\u52A0\u8F7D","reload3d","primary")+"</div>":i.remove()})}}else if(t){let i=vt("mapplayer");i.style.left=Ql[On.node]+"%",i.offsetWidth,i.style.left=Ql[P.node]+"%"}e&&et&&Nt(et,Vn),P.msg&&xn(P.msg),P.restoredSave&&xn("\u4E0A\u6B21\u5B58\u6863\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u6587\u4EF6\u5DF2\u5355\u72EC\u4FDD\u7559\u3002"),P.writeErr&&xn("\u5F53\u524D\u8FDB\u5EA6\u672A\u80FD\u4FDD\u5B58\u5230\u672C\u673A\u3002"),P.cmd==="init"&&typeof window.hlgVerify=="function"&&queueMicrotask(()=>window.hlgVerify({state:()=>P,scene:()=>Ve,viewer:()=>zn,load:eu,send:kt,play:Ls,editor:Ht})),e||V_(P,On)}window.hlgReceive=q_;window.hlgFocus=n=>{kf=n};function Ls(n,e=!1){Hn||et==="inspect"||(Ti(),Us||(Us=!0,kt("act",0,{seq:P.seq,act:n,stealth:e})))}function ji(n){let e=dc(n);if(e){if(e.warn){Nt("risk",n);return}Ls(e.act,e.silent)}}function ft(n,e=0){if(!(Us||performance.now()<au)){if(Hn){Va();return}if(n==="zoomIn"||n==="zoomOut"){zn?.adjust(n==="zoomIn"?1.23:.813);return}if(n==="resetItem"){zn?.reset();return}if(n==="flipItem"){zn?.move(Math.PI,0);return}if(n==="readwall"){qi("rules");return}if(n==="lookprop"){qi(e===1?"clip":"book");return}if(n==="backView"){qi("");return}if(n==="atdesk"){qi(""),ji(e);return}if(n==="reload3d"){oc.replaceChildren(),tc=!1,Yi=!1,Da=null,Ve=null,wi("resume");return}if(n==="archive"){Ht.open(e||Gf());return}if(n==="stealth"){let t=P.g;if(!t||t.phase!=="Play")return;if(!t.ap||t.sp<2||t.daze||t.watch.wet){xn(t.ap?t.daze?"\u4ED6\u5DF2\u505C\u624B\uFF0C\u4E0D\u5FC5\u6F5C\u884C\u3002":t.watch.wet?"\u6E7F\u8863\u7559\u4E0B\u6C34\u8FF9\uFF0C\u6682\u65F6\u65E0\u6CD5\u6F5C\u884C\u3002":"\u81F3\u5C11\u7559 1 \u4F53\u529B\u3002":"\u6CA1\u6709\u884C\u52A8\u70B9\u3002");return}Ds=!Ds,Ki();return}if(n==="forcepush"){Ls({Push:Vn});return}if(n==="turn"){if(!Ve)return;Ve.turn(),ii=Ve.lookBehind,kt("facing",ii),vt("spin")&&(vt("spin").textContent=ii?"\u8F6C\u56DE\u6765":"\u56DE\u5934\u770B");return}if(n==="full"||n==="exit"){kt(n);return}if(n==="close"){kt("tap"),Ti();return}if(n==="mute"){wi("volume",P.vol===0?zf:0);return}if(n==="cryMute"){wi("cry",P.cryVol===0?78:0);return}if(n==="cryDown"||n==="cryUp"){wi("cry",jl(P.cryVol+(n==="cryUp"?10:-10),0,100));return}if(n==="up"||n==="down"){wi("volume",jl(P.vol+(n==="up"?10:-10),0,100));return}if(n==="more"||n==="less"){wi("edit",e,n==="less"?-1:1);return}if(n==="go"){if(P.points){xn("\u5269\u4E0B "+P.points+" \u70B9\u3002\u8BF7\u5206\u914D\u5B8C\u518D\u51FA\u53D1\u3002");return}if(P.resume){Nt("overwrite");return}}if(n==="new"){wi("go");return}if(n==="skip"){P.g.phase==="Teacher"&&(Xi=.001);return}if(n==="prev"||n==="next"){Kt=(Kt+(n==="prev"?-1:1)+Math.ceil(Ji().length/5))%Math.ceil(Ji().length/5),Ki();return}if(n==="clear"){$e=null,Kt=0,Ki();return}if((n==="card"||n==="skill")&&P.g?.phase!=="Play"){let t=P.offers.map((i,s)=>({...i,i:s})).filter(i=>n==="skill"?P.g.t[e]===3&&i.act==="Retry"&&i.desc.includes("\u518D\u8BD5\u4E00\u6B21"):i.cost===e);if(t.length===1){ji(t[0].i);return}if(t.length>1){xn("\u8BF7\u9009\u62E9\u5411\u54EA\u4E00\u4FA7\u8EB2\u95EA\u3002");return}if(n==="skill"){Nt("skill",e);return}P.g.phase!=="Teacher"&&xn("\u8FD9\u5F20\u724C\u4E0D\u80FD\u5E94\u5BF9\u773C\u4E0B\u7684\u60C5\u51B5\u3002");return}if(n==="card"||n==="obj"){if(P.g.phase!=="Play")return;if(n==="card"&&!P.g.ap){xn(P.canPush?"\u884C\u52A8\u70B9\u7528\u5B8C\u3002\u53EF\u7528\u6280\u5DE7\u5F3A\u6491\u4E00\u6B21\u3002":"\u6CA1\u6709\u884C\u52A8\u70B9\u4E86\u3002");return}if(n==="card"&&!P.g.cards[e]){xn("\u672C\u8F6E\u6CA1\u6709\u53EF\u7528\u7684"+ht.cards[e]+"\u724C\u3002");return}kt("tap"),W_(n==="card"?"cost":"target",e);return}if(n==="offer"){ji(e);return}if(n==="confirm"){let t=dc(Vn);Ls(t.act,t.silent);return}if(n==="end"){P.g.phase==="Play"&&Ls("End");return}if(["trick","discard","swap"].includes(n)){Ls({[n[0].toUpperCase()+n.slice(1)]:Vn});return}if(["menu","perks","help","bag","objects","history","restart","skill","forecast","shelf","levels","clutch","pushask"].includes(n)){kt("tap"),Nt(n,e);return}wi(n,e)}}function np(n){let e=Ei.getBoundingClientRect();return[(n.clientX-e.left)/Cr,(n.clientY-e.top)/Cr]}var kn=null,Bn=null;var hu=null;document.addEventListener("pointerdown",n=>{let e=n.target.closest("button[data-do]");n.button!==0||Hn||(hu=e,!Hn&&e?.dataset.do==="card"&&!et&&P.g.phase==="Play"&&P.g.cards[+e.dataset.p]&&(kn={i:+e.dataset.p,point:np(n)}))});function Ar(n,e){vt("tiptext")&&(vt("tiptext").textContent=n||Kf(),vt("tipname").textContent=e||(P.g.phase==="Play"?"\u884C\u52A8\u63D0\u793A":P.g.phase==="Teacher"?"\u56DE\u5408\u7ED3\u7B97":"\u53CD\u5E94\u63D0\u793A"),vt("tiptext").classList.toggle("tight",!!n&&Array.from(n).length>33))}var Na=null,bn=-1;document.addEventListener("pointermove",n=>{if(!P||Ht.active())return;let[e,t]=np(n),i=n.target.closest("[data-key],button[data-do]");if(Ei.style.setProperty("--vx",(e-800)*-.006+"px"),Ei.style.setProperty("--vy",(t-450)*-.006+"px"),!(!yn||et||Hn)){if(Ve&&(i?.dataset.do==="readwall"||i?.classList.contains("smallFocus")?Ve.aim.copy(Ve.pointer):!_n&&(e>1200||t>533||t<90)?Ve.look(0,0):Ve.look((e-690)/700,(t-390)/480)),Na!==i){let s=i?.dataset.do==="offer";if(bn>=0&&!s&&!kn){Na=i;return}if(bn>=0&&s&&(Bt.querySelector(".opt.keyfocus")?.classList.remove("keyfocus"),bn=-1),Na=i,Bt.querySelectorAll(".card.aiming").forEach(r=>r.classList.remove("aiming")),i?.dataset.do==="offer"&&P.offers[+i.dataset.p]){let r=dc(+i.dataset.p);Ar(ic(r),cu(r)?"\u51FA\u724C\u9884\u89C8\u3000\xB7\u3000F2 \u6539\u7269\u54C1\u63CF\u8FF0":"\u51FA\u724C\u9884\u89C8"),r.cost<5&&Bt.querySelector('[data-do="card"][data-p="'+r.cost+'"]')?.classList.add("aiming")}else i?.dataset.do==="stealth"?Ar("\u4E0B\u4E2A\u53EF\u6F5C\u884C\u7684\u52A8\u4F5C\u6D88\u8017 1 \u4F53\u529B\u3002\u6210\u529F\u540E\u85CF\u5230\u8F6E\u672B\uFF0C\u5931\u624B\u5F15\u6765\u8FFD\u8E2A\u3002","\u6F5C\u884C\u3000S"):i?.dataset.key&&Ht.get(i.dataset.key)?Ar(Hf(i.dataset.key),Ht.get(i.dataset.key).name+"\u3000\xB7\u3000F2 \u4FEE\u6539"):i?.dataset.do==="end"?Ar(P.g.ap?"\u53CD\u5E94\u4E5F\u8981\u82B1\u884C\u52A8\u70B9\u3002\u8F6E\u672B\u82E5\u4ECD\u7559\u6709\u70B9\u6570\uFF0C\u538B\u529B\u81EA\u52A8\u964D\u4F4E 1\u3002":"\u6CA1\u6709\u5269\u4F59\u70B9\u6570\uFF0C\u53EA\u80FD\u4F7F\u7528\u514D\u8D39\u7684\u53CD\u5E94\u3002","\u672C\u8F6E\u7559 "+P.g.ap+" \u70B9"):Ar()}kn&&(!Bn&&Math.hypot(e-kn.point[0],t-kn.point[1])>12&&(Bn=document.createElement("div"),Bn.className="ghost",Bn.textContent=ht.cards[kn.i],Ei.appendChild(Bn)),Bn&&(Bn.style.left=e+"px",Bn.style.top=t+"px",document.querySelectorAll("button[data-do=obj],button[data-do=offer]").forEach(s=>{let r=+s.dataset.p;s.classList.toggle("hover",s.dataset.do==="obj"?P.offers.some(a=>a.target===r&&a.cost===kn.i):P.offers[r]?.cost===kn.i)})))}});function Y_(n){let e=Ji();if(!e.length)return;let t=e.findIndex(s=>s.i===bn);t<0?t=n>0?Kt*5:Math.min(Kt*5+4,e.length-1):t=(t+n+e.length)%e.length,Kt!==Math.floor(t/5)&&(Kt=Math.floor(t/5),Ki()),Bt.querySelector(".opt.keyfocus")?.classList.remove("keyfocus");let i=e[t];bn=i.i,Bt.querySelector('.opt[data-p="'+i.i+'"]')?.classList.add("keyfocus"),Bt.querySelectorAll(".card.aiming").forEach(s=>s.classList.remove("aiming")),i.cost<5&&Bt.querySelector('[data-do="card"][data-p="'+i.cost+'"]')?.classList.add("aiming"),Ar(ic(i),"\u51FA\u724C\u9884\u89C8\u3000\xB7\u3000Enter \u786E\u8BA4")}function za(){kn=null,Bn?.remove(),Bn=null,hu=null,document.querySelectorAll(".hover").forEach(n=>n.classList.remove("hover"))}document.addEventListener("pointercancel",za);window.addEventListener("blur",za);document.addEventListener("contextmenu",n=>{if(n.preventDefault(),_n){qi("");return}et?Ti():$e&&ft("clear")});document.addEventListener("pointerup",n=>{if(n.button!==0)return;let e=n.target.closest("button[data-do]");if(Bn&&kn){let i=kn.i,s=e?.dataset.do,r=+e?.dataset.p,a=P.offers.map((o,l)=>({...o,j:l})).filter(o=>o.cost===i&&(s==="obj"&&o.target===r||s==="offer"&&r===o.j));if(za(),s==="obj"){nu(i,r);return}a.length===1?ji(a[0].j):($e={k:"cost",v:i},Kt=0,Ki(),xn(a.length?"\u8BF7\u9009\u62E9\u4E00\u79CD\u5177\u4F53\u7684\u884C\u52A8\u3002":"\u8BF7\u628A\u724C\u62D6\u5230\u53D1\u5149\u7684\u6807\u8BB0\u6216\u53F3\u4FA7\u52A8\u4F5C\u4E0A\u3002"));return}let t=e===hu;za(),e&&t&&!e.disabled&&ip(e,n)});function ip(n,e){let t=e.target.closest("[data-key]")?.dataset.key||n.dataset.key;if(n.dataset.do==="viewItem"&&!e.shiftKey&&t){Bf=rn.querySelector(".bagitems")?.scrollTop||0,Oa=!0,Nt("inspect",t);return}if(n.dataset.do==="archive"||e.shiftKey&&t){ft("archive",t);return}ft(n.dataset.do,+(n.dataset.p||0))}document.addEventListener("click",n=>{if(n.detail===0){let e=n.target.closest("button[data-do]");e&&!e.disabled&&ip(e,n)}});function Z_(){if(_n&&!et){qi("");return}et?Ti():bn>=0?(bn=-1,Ki()):$e?ft("clear"):["result","build"].includes(P.screen)?wi("title"):Nt("menu")}document.addEventListener("keydown",n=>{if(performance.now()<au||!P||n.isComposing||n.repeat||n.altKey||n.metaKey||n.ctrlKey||Ht.active())return;if(Hn){n.preventDefault(),["Enter"," ","Escape"].includes(n.key)&&Va();return}if(n.key==="F2"){n.preventDefault(),ft("archive",Gf()||lc);return}let e=n.key.toLowerCase(),t=Number(e)-1;if(e!=="tab"){if(n.preventDefault(),e==="escape")return Z_();if(et==="inspect"){if(e==="enter"||e===" ")return ft("close");if(e==="f")return ft("flipItem");if(e==="r")return ft("resetItem");if(e==="="||e==="+")return ft("zoomIn");if(e==="-")return ft("zoomOut");(e==="arrowleft"||e==="arrowright")&&zn?.move(e==="arrowleft"?-.46:.46,0),(e==="arrowup"||e==="arrowdown")&&zn?.move(0,e==="arrowup"?-.41:.41);return}if(_n){e==="v"&&qi("");return}if(e==="f11")return ft("full");if(e==="m")return ft("mute");if(e==="f1")return et==="help"?Ti():Nt("help");if(et)return e==="h"&&et==="levels"||e==="b"&&(et==="bag"||et==="objects")||e==="j"&&et==="history"?Ti():et==="shelf"&&(e==="arrowdown"||e==="arrowup")?Nt("shelf",(Vn+(e==="arrowdown"?1:5))%6):et==="forecast"&&e==="t"?Ti():(et==="help"&&(e==="arrowleft"||e==="arrowright")&&Nt("help",(Vn+(e==="arrowleft"?3:1))%4),e==="enter"&&et==="risk"?ft("confirm"):e==="enter"&&et==="overwrite"?ft("new"):e==="enter"&&et==="skill"&&P.valid[Vn]?ft("trick"):void 0);if(P.screen==="title"&&e==="enter")return ft(P.resume?"resume":"start");if(P.screen==="build"){if(t>=0&&t<7)return ft("style",t);if(e==="p")return Nt("perks",P.b.style%7);if(e==="enter")return ft("go")}if(P.screen==="map"){if(t>=0&&t<5)return ft("node",t);if(e==="b")return Nt("bag");if(e==="l"&&P.node===4)return ft("listen");if(e==="s"&&P.node===4)return ft("enter",1);if(["enter"," "].includes(e))return ft(P.node===4?"enter":P.node&&P.node!==P.gear?"pick":"node",4)}if(P.screen==="result"){if(e==="j")return Nt("history");if(e==="enter")return ft("again")}if(yn){if(e==="b")return Nt("bag");if(e==="j")return Nt("history");if(e==="t")return Nt("forecast");if(e==="h")return Nt("levels");if(Yi){if(P.g.phase==="Teacher"){e===" "&&ft("skip");return}if(e==="arrowdown"||e==="arrowup")return Y_(e==="arrowdown"?1:-1);if(e==="enter"&&bn>=0)return ji(bn);if(P.g.phase!=="Play")return t>=0&&t<P.offers.length?ji(t):void 0;if(e==="v")return qi("book");if(e==="s")return ft("stealth");if(e==="r")return ft("turn");if(t>=0&&t<5)return ft("card",t);if(e===" ")return ft("end");if(e==="enter"&&Ji().length===1)return ji(Ji()[0].i);if((e==="arrowleft"||e==="arrowright")&&Ji().length>5)return ft(e==="arrowleft"?"prev":"next");if(["q","w","e"].includes(e)&&"qwe".indexOf(e)<P.g.t.length)return ft("skill","qwe".indexOf(e))}}}});function J_(n){let e=vt("rain");if(!e||P.reduce||P.screen==="build")return;let t=e.getContext("2d");if(t.clearRect(0,0,1600,900),t.lineWidth=.9,t.strokeStyle="#d0ebe545",t.beginPath(),P.screen!=="map")for(let i=0;i<203;i++){let s=i*121%713,r=(i*213112%1051+n*(413+s))%965-36,a=i*17219%1750-r*.133,o=5+i%13;t.moveTo(a,r),t.lineTo(a-o*.128,r+o)}t.stroke();for(let i=0;i<26;i++){let s=(n*.9+i*.4783)%1,r=362+i*863%1400,a=694+i*147%215;P.screen==="map"&&(r=80+i*337%1370,a=591+i*197%51),t.beginPath(),t.strokeStyle="rgba(128,201,207,"+(.22-s*.219)+")",t.ellipse(r,a,4+s*26,1+s*3.3,0,0,Math.PI*2),t.stroke()}}var Jl=0;function sp(n){requestAnimationFrame(sp);let e=Math.min(.125,(n-Nf)/1e3);if(Nf=n,!(!P||!kf||ec||Ht.active()||window.hlgVerify)){if(et==="inspect"){n-Jl>19&&(Jl=n,zn?.draw());return}if(Hn&&n>=Of){Va();return}yn&&Yi&&!et&&!Hn&&!_n&&Xi>0&&!Us&&(Xi-=e,Xi<=0&&P.g.phase==="Teacher"&&(Xi=0,Ls("Tick"))),!(n-Jl<(yn?P.detail===0?32:16:37))&&(Jl=n,et||(yn&&Yi?(Ve.draw(),rc()):yn||(J_(n/1e3),P.screen==="map"&&Yi&&Ve.drawMap(P))))}}document.addEventListener("visibilitychange",()=>{ec=document.hidden,kt("pause",ec||Ht.active())});window.addEventListener("error",n=>ac("JS "+n.message));requestAnimationFrame(sp);kt("init");})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
