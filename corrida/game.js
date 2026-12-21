var fu="170";var e0=0,qd=1,t0=2;var mp=1,pu=2,Ii=3,fi=0,tn=1,ct=2,Gn=0,gr=1,Xn=2,$d=3,Yd=4,n0=5,Is=100,i0=101,s0=102,r0=103,o0=104,a0=200,l0=201,c0=202,h0=203,Zc=204,Kc=205,u0=206,d0=207,f0=208,p0=209,m0=210,g0=211,x0=212,v0=213,y0=214,jc=0,Jc=1,Qc=2,_r=3,eh=4,th=5,nh=6,ih=7,gp=0,_0=1,M0=2,os=0,mu=1,gu=2,xu=3,Vo=4,b0=5,vu=6,yu=7,Zd="attached",w0="detached",xp=300,Mr=301,br=302,sh=303,rh=304,Al=306,Ni=1e3,Li=1001,Eo=1002,nn=1003,_u=1004;var ur=1005;var Cn=1006,vo=1007;var di=1008;var Fi=1009,vp=1010,yp=1011,To=1012,Mu=1013,Ls=1014,si=1015,Sn=1016,bu=1017,wu=1018,wr=1020,_p=35902,Mp=1021,bp=1022,Vn=1023,wp=1024,Sp=1025,xr=1026,Sr=1027,Su=1028,Eu=1029,Ep=1030,Tu=1031;var Au=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,dh=37496,fh=37808,ph=37809,mh=37810,gh=37811,xh=37812,vh=37813,yh=37814,_h=37815,Mh=37816,bh=37817,wh=37818,Sh=37819,Eh=37820,Th=37821,qa=36492,Ah=36494,Rh=36495,Tp=36283,Ch=36284,Ih=36285,Ph=36286,Ru=2200,S0=2201,E0=2202,Er=2300,Tr=2301,fc=2302,dr=2400,fr=2401,$a=2402,Cu=2500,T0=2501,Ap=0,Rl=1,Go=2,A0=3200,Iu=3201;var Rp=0,R0=1,ui="",Pt="srgb",xn="srgb-linear",Cl="linear",bt="srgb";var qs=7680;var Kd=519,C0=512,I0=513,P0=514,Cp=515,L0=516,D0=517,U0=518,N0=519,Lh=35044,Wi=35048;var jd="300 es",Di=2e3,Ya=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,yo=Math.PI/180,Ar=180/Math.PI;function Wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Qt(s,e,t){return Math.max(e,Math.min(t,s))}function Pu(s,e){return(s%e+e)%e}function F0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function O0(s,e,t){return s!==e?(t-s)/(e-s):0}function _o(s,e,t){return(1-t)*s+t*e}function B0(s,e,t,n){return _o(s,e,1-Math.exp(-t*n))}function z0(s,e=1){return e-Math.abs(Pu(s,e*2)-e)}function k0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function H0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function V0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function G0(s,e){return s+Math.random()*(e-s)}function W0(s){return s*(.5-Math.random())}function X0(s){s!==void 0&&(Jd=s);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(s){return s*yo}function $0(s){return s*Ar}function Y0(s){return(s&s-1)===0&&s!==0}function Z0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function K0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function j0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ii(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:yo,RAD2DEG:Ar,generateUUID:Wn,clamp:Qt,euclideanModulo:Pu,mapLinear:F0,inverseLerp:O0,lerp:_o,damp:B0,pingpong:z0,smoothstep:k0,smootherstep:H0,randInt:V0,randFloat:G0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:$0,isPowerOfTwo:Y0,ceilPowerOfTwo:Z0,floorPowerOfTwo:K0,setQuaternionFromProperEuler:j0,normalize:Et,denormalize:ii},de=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],x=i[3],p=i[6],M=i[1],b=i[4],y=i[7],T=i[2],_=i[5],m=i[8];return r[0]=o*v+a*M+l*T,r[3]=o*x+a*b+l*_,r[6]=o*p+a*y+l*m,r[1]=c*v+h*M+u*T,r[4]=c*x+h*b+u*_,r[7]=c*p+h*y+u*m,r[2]=d*v+f*M+g*T,r[5]=d*x+f*b+g*_,r[8]=d*p+f*y+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new ot;function Ip(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function J0(){let s=Ao("canvas");return s.style.display="block",s}var Qd={};function go(s){s in Qd||(Qd[s]=!0,console.warn(s))}function Q0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function eg(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tg(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lt={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ef=[.64,.33,.3,.6,.15,.06],tf=[.2126,.7152,.0722],nf=[.3127,.329],sf=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[xn]:{primaries:ef,whitePoint:nf,transfer:Cl,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:tf,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:ef,whitePoint:nf,transfer:bt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:tf,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var $s,Dh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=Ao("canvas")),$s.width=e.width,$s.height=e.height;let n=$s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ng=0,Za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(mc(i[o].image)):r.push(mc(i[o]))}else r=mc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,hn=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Li,i=Li,r=Cn,o=di,a=Vn,l=Fi,c=s.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Wn(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=xp;hn.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(p+1)/2,_=(h+d)/4,m=(u+v)/4,P=(g+x)/4;return b>y&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=_/n,r=m/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=_/i,r=P/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=m/r,i=P/r),this.set(n,i,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uh=class extends Oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Uh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ka=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nh=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let x=1-a,p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),_=Math.atan2(T,p*M);x=Math.sin(x*_)/T,a=Math.sin(a*_)/T}let y=a*M;if(l=l*x+d*y,c=c*x+f*y,h=h*x+g*y,u=u*x+v*y,x===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new L,of=new Je,fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),ha.subVectors(this.max,so),Ys.subVectors(e.a,so),Zs.subVectors(e.b,so),Ks.subVectors(e.c,so),Ji.subVectors(Zs,Ys),Qi.subVectors(Ks,Zs),ws.subVectors(Ys,Ks);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-ws.z,ws.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,ws.z,0,-ws.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-ws.y,ws.x,0];return!xc(t,Ys,Zs,Ks,ha)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Ys,Zs,Ks,ha))?!1:(ua.crossVectors(Ji,Qi),t=[ua.x,ua.y,ua.z],xc(t,Ys,Zs,Ks,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,ca=new fn,Ys=new L,Zs=new L,Ks=new L,Ji=new L,Qi=new L,ws=new L,so=new L,ha=new L,ua=new L,Ss=new L;function xc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ss.fromArray(s,r);let a=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sg=new fn,ro=new L,vc=new L,Bn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(vc)),this.expandByPoint(ro.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new L,yc=new L,da=new L,es=new L,_c=new L,fa=new L,Mc=new L,Rr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yc.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),es.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=es.dot(this.direction),l=-es.dot(da),c=es.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yc).addScaledVector(da,d),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){_c.subVectors(t,e),fa.subVectors(n,e),Mc.crossVectors(_c,fa);let o=this.direction.dot(Mc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let l=a*this.direction.dot(fa.crossVectors(es,fa));if(l<0)return null;let c=a*this.direction.dot(_c.cross(es));if(c<0||l+c>o)return null;let h=-a*es.dot(Mc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,x)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,og)}lookAt(e,t,n){let i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ts.crossVectors(n,Fn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ts.crossVectors(n,Fn)),ts.normalize(),pa.crossVectors(Fn,ts),i[0]=ts.x,i[4]=pa.x,i[8]=Fn.x,i[1]=ts.y,i[5]=pa.y,i[9]=Fn.y,i[2]=ts.z,i[6]=pa.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],x=n[10],p=n[14],M=n[3],b=n[7],y=n[11],T=n[15],_=i[0],m=i[4],P=i[8],E=i[12],S=i[1],O=i[5],I=i[9],A=i[13],z=i[2],k=i[6],G=i[10],J=i[14],q=i[3],oe=i[7],D=i[11],Z=i[15];return r[0]=o*_+a*S+l*z+c*q,r[4]=o*m+a*O+l*k+c*oe,r[8]=o*P+a*I+l*G+c*D,r[12]=o*E+a*A+l*J+c*Z,r[1]=h*_+u*S+d*z+f*q,r[5]=h*m+u*O+d*k+f*oe,r[9]=h*P+u*I+d*G+f*D,r[13]=h*E+u*A+d*J+f*Z,r[2]=g*_+v*S+x*z+p*q,r[6]=g*m+v*O+x*k+p*oe,r[10]=g*P+v*I+x*G+p*D,r[14]=g*E+v*A+x*J+p*Z,r[3]=M*_+b*S+y*z+T*q,r[7]=M*m+b*O+y*k+T*oe,r[11]=M*P+b*I+y*G+T*D,r[15]=M*E+b*A+y*J+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],x=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+x*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],x=e[14],p=e[15],M=u*x*c-v*d*c+v*l*f-a*x*f-u*l*p+a*d*p,b=g*d*c-h*x*c-g*l*f+o*x*f+h*l*p-o*d*p,y=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,T=g*u*l-h*v*l-g*a*d+o*v*d+h*a*x-o*u*x,_=t*M+n*b+i*y+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let m=1/_;return e[0]=M*m,e[1]=(v*d*r-u*x*r-v*i*f+n*x*f+u*i*p-n*d*p)*m,e[2]=(a*x*r-v*l*r+v*i*c-n*x*c-a*i*p+n*l*p)*m,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*m,e[4]=b*m,e[5]=(h*x*r-g*d*r+g*i*f-t*x*f-h*i*p+t*d*p)*m,e[6]=(g*l*r-o*x*r-g*i*c+t*x*c+o*i*p-t*l*p)*m,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*m,e[8]=y*m,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*m,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*m,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*m,e[12]=T*m,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*x+t*u*x)*m,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*x-t*a*x)*m,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*m,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,x=o*u,p=a*u,M=l*c,b=l*h,y=l*u,T=n.x,_=n.y,m=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+y)*T,i[2]=(g-b)*T,i[3]=0,i[4]=(f-y)*_,i[5]=(1-(d+p))*_,i[6]=(x+M)*_,i[7]=0,i[8]=(g+b)*m,i[9]=(x-M)*m,i[10]=(1-(d+v))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=js.set(i[0],i[1],i[2]).length(),o=js.set(i[4],i[5],i[6]).length(),a=js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ti.copy(this);let c=1/r,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Di){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ya)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Di){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h,g,v;if(a===Di)g=(o+r)*u,v=-2*u;else if(a===Ya)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new L,ti=new Xe,rg=new L(0,0,0),og=new L(1,1,1),ts=new L,pa=new L,Fn=new L,af=new Xe,lf=new Je,qn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ag=0,cf=new L,Js=new Je,Ti=new Xe,ma=new L,oo=new L,lg=new L,cg=new Je,hf=new L(1,0,0),uf=new L(0,1,0),df=new L(0,0,1),ff={type:"added"},hg={type:"removed"},Qs={type:"childadded",child:null},bc={type:"childremoved",child:null},Bt=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new qn,n=new Je,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ot}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(oo,ma,this.up):Ti.lookAt(ma,oo,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Ti),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hg),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Bt.DEFAULT_UP=new L(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new L,Ai=new L,wc=new L,Ri=new L,er=new L,tr=new L,pf=new L,Sc=new L,Ec=new L,Tc=new L,Ac=new gt,Rc=new gt,Cc=new gt,ss=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ni.subVectors(e,t),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ni.subVectors(i,t),Ai.subVectors(n,t),wc.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Ai),l=ni.dot(wc),c=Ai.dot(Ai),h=Ai.dot(wc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(e,t,n,i){return ni.subVectors(n,t),Ai.subVectors(e,t),ni.cross(Ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ni.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;er.subVectors(i,n),tr.subVectors(r,n),Sc.subVectors(e,n);let l=er.dot(Sc),c=tr.dot(Sc);if(l<=0&&c<=0)return t.copy(n);Ec.subVectors(e,i);let h=er.dot(Ec),u=tr.dot(Ec);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(er,o);Tc.subVectors(e,r);let f=er.dot(Tc),g=tr.dot(Tc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(tr,a);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return pf.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(pf,a);let p=1/(x+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Ic(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Pu(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return lt.fromWorkingColorSpace(gn.copy(this),e),Math.round(Qt(gn.r*255,0,255))*65536+Math.round(Qt(gn.g*255,0,255))*256+Math.round(Qt(gn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Pt){lt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ga);let n=_o(ns.h,ga.h,t),i=_o(ns.s,ga.s,t),r=_o(ns.l,ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Te;Te.NAMES=Pp;var ug=0,In=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Wn(),this.name="",this.blending=gr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Kc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Kc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pn=class extends In{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new L,xa=new de,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lh&&(e.usage=this.usage),e}};var Ja=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=0,Hn=new Xe,Pc=new Bt,nr=new L,On=new fn,ao=new fn,cn=new L,wt=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Qa:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(On.min,ao.min),On.expandByPoint(cn),cn.addVectors(On.max,ao.max),On.expandByPoint(cn)):(On.expandByPoint(ao.min),On.expandByPoint(ao.max))}On.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),cn.add(nr)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new de,f=new de,g=new de,v=new L,x=new L;function p(P,E,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let O=1/(f.x*g.y-g.x*f.y);isFinite(O)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(O),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(O),a[P].add(v),a[E].add(v),a[S].add(v),l[P].add(x),l[E].add(x),l[S].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,E=M.length;P<E;++P){let S=M[P],O=S.start,I=S.count;for(let A=O,z=O+I;A<z;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new L,y=new L,T=new L,_=new L;function m(P){T.fromBufferAttribute(i,P),_.copy(T);let E=a[P];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),y.crossVectors(_,E);let O=y.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,O)}for(let P=0,E=M.length;P<E;++P){let S=M[P],O=S.start,I=S.count;for(let A=O,z=O+I;A<z;A+=3)m(e.getX(A+0)),m(e.getX(A+1)),m(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new Xe,Es=new Rr,va=new Bn,gf=new L,ya=new L,_a=new L,Ma=new L,Lc=new L,ba=new L,xf=new L,wa=new L,_e=class extends Bt{constructor(e=new wt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lc.fromBufferAttribute(u,e),o?ba.addScaledVector(Lc,h):ba.addScaledVector(Lc.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(va.containsPoint(Es.origin)===!1&&(Es.intersectSphere(va,gf)===null||Es.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),Es.copy(e.ray).applyMatrix4(mf),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let x=d[g],p=o[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=M,T=b;y<T;y+=3){let _=a.getX(y),m=a.getX(y+1),P=a.getX(y+2);i=Sa(this,p,e,n,c,h,u,_,m,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let M=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);i=Sa(this,o,e,n,c,h,u,M,b,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let x=d[g],p=o[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=M,T=b;y<T;y+=3){let _=y,m=y+1,P=y+2;i=Sa(this,p,e,n,c,h,u,_,m,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let M=x,b=x+1,y=x+2;i=Sa(this,o,e,n,c,h,u,M,b,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function fg(s,e,t,n,i,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===fi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:s}}function Sa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ya),s.getVertexPosition(l,_a),s.getVertexPosition(c,Ma);let h=fg(s,e,t,n,ya,_a,Ma,xf);if(h){let u=new L;ss.getBarycoord(xf,ya,_a,Ma,u),i&&(h.uv=ss.getInterpolatedAttribute(i,a,l,c,u,new de)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ss.getNormal(ya,_a,Ma,d.normal),h.face=d,h.barycoord=u}return h}var Vt=class s extends wt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(v,x,p,M,b,y,T,_,m,P,E){let S=y/m,O=T/P,I=y/2,A=T/2,z=_/2,k=m+1,G=P+1,J=0,q=0,oe=new L;for(let D=0;D<G;D++){let Z=D*O-A;for(let he=0;he<k;he++){let Me=he*S-I;oe[v]=Me*M,oe[x]=Z*b,oe[p]=z,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[x]=0,oe[p]=_>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(he/m),u.push(1-D/P),J+=1}}for(let D=0;D<P;D++)for(let Z=0;Z<m;Z++){let he=d+Z+k*D,Me=d+Z+k*(D+1),H=d+(Z+1)+k*(D+1),ee=d+(Z+1)+k*D;l.push(he,Me,ee),l.push(Me,H,ee),q+=6}a.addGroup(f,q,E),f+=q,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bn(s){let e={};for(let t=0;t<s.length;t++){let n=Cr(s[t]);for(let i in n)e[i]=n[i]}return e}function pg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Zn={clone:Cr,merge:bn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends In{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},el=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new L,vf=new de,yf=new de,en=class extends el{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Fh=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(ir,sr,e,t);i.layers=this.layers,this.add(i);let r=new en(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new en(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new en(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new en(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new en(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends hn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oh=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vt(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Gn});r.uniforms.tEquirect.value=t;let o=new _e(i,r),a=t.minFilter;return t.minFilter===di&&(t.minFilter=Cn),new Fh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Dc=new L,xg=new L,vg=new ot,Pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dc.subVectors(n,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vg.getNormalMatrix(e),i=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Bn,Ea=new L,Ro=class{constructor(e=new Pi,t=new Pi,n=new Pi,i=new Pi,r=new Pi,o=new Pi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],x=i[11],p=i[12],M=i[13],b=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,x-f,y-p).normalize(),n[1].setComponents(l+r,d+c,x+f,y+p).normalize(),n[2].setComponents(l+o,d+h,x+g,y+M).normalize(),n[3].setComponents(l-o,d-h,x-g,y-M).normalize(),n[4].setComponents(l-a,d-u,x-v,y-b).normalize(),t===Di)n[5].setComponents(l+a,d+u,x+v,y+b).normalize();else if(t===Ya)n[5].setComponents(a,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ea.x=i.normal.x>0?e.max.x:e.min.x,Ea.y=i.normal.y>0?e.max.y:e.min.y,Ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function yg(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Lt=class s extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],x=[];for(let p=0;p<h;p++){let M=p*d-o;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-M,0),v.push(0,0,1),x.push(b/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,y=M+c*(p+1),T=M+1+c*(p+1),_=M+1+c*p;f.push(b,y,_),f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},_g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,vx=`struct PhysicalMaterial {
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
}`,yx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Kv=`uniform vec3 color;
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
}`,jv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:_g,alphahash_pars_fragment:Mg,alphamap_fragment:bg,alphamap_pars_fragment:wg,alphatest_fragment:Sg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Ig,beginnormal_vertex:Pg,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Bg,color_fragment:zg,color_pars_fragment:kg,color_pars_vertex:Hg,color_vertex:Vg,common:Gg,cube_uv_reflection_fragment:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:$g,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:dx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:_x,lights_fragment_end:Mx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Ex,map_fragment:Tx,map_pars_fragment:Ax,map_particle_fragment:Rx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Px,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:Ox,normal_fragment_maps:Bx,normal_pars_fragment:zx,normal_pars_vertex:kx,normal_vertex:Hx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:$x,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Kx,dithering_fragment:jx,dithering_pars_fragment:Jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:vv,background_vert:yv,background_frag:_v,backgroundCube_vert:Mv,backgroundCube_frag:bv,cube_vert:wv,cube_frag:Sv,depth_vert:Ev,depth_frag:Tv,distanceRGBA_vert:Av,distanceRGBA_frag:Rv,equirect_vert:Cv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Uv,meshlambert_vert:Nv,meshlambert_frag:Fv,meshmatcap_vert:Ov,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:$v,points_frag:Yv,shadow_vert:Zv,shadow_frag:Kv,sprite_vert:jv,sprite_frag:Jv},Ue={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},hi={basic:{uniforms:bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:bn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:bn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:bn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:bn([Ue.points,Ue.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:bn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:bn([Ue.common,Ue.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:bn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:bn([Ue.sprite,Ue.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:bn([Ue.common,Ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:bn([Ue.lights,Ue.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};hi.physical={uniforms:bn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ta={r:0,b:0,g:0},As=new qn,Qv=new Xe;function ey(s,e,t,n,i,r,o){let a=new Te(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function v(M){let b=!1,y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===Al)?(h===void 0&&(h=new _e(new Vt(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Cr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,_,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),As.copy(b.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(As)),h.material.toneMapped=lt.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new _e(new Lt(2,2),new Ut({name:"BackgroundMaterial",uniforms:Cr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=lt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Ta,Lp(s)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:x}}function ty(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,O,I,A,z){let k=!1,G=u(A,I,O);r!==G&&(r=G,c(r.object)),k=f(S,A,I,z),k&&g(S,A,I,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(S,O,I,A),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,O,I){let A=I.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let k=z[O.id];k===void 0&&(k={},z[O.id]=k);let G=k[A];return G===void 0&&(G=d(l()),k[A]=G),G}function d(S){let O=[],I=[],A=[];for(let z=0;z<t;z++)O[z]=0,I[z]=0,A[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:A,object:S,attributes:{},index:null}}function f(S,O,I,A){let z=r.attributes,k=O.attributes,G=0,J=I.getAttributes();for(let q in J)if(J[q].location>=0){let D=z[q],Z=k[q];if(Z===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),D===void 0||D.attribute!==Z||Z&&D.data!==Z.data)return!0;G++}return r.attributesNum!==G||r.index!==A}function g(S,O,I,A){let z={},k=O.attributes,G=0,J=I.getAttributes();for(let q in J)if(J[q].location>=0){let D=k[q];D===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let Z={};Z.attribute=D,D&&D.data&&(Z.data=D.data),z[q]=Z,G++}r.attributes=z,r.attributesNum=G,r.index=A}function v(){let S=r.newAttributes;for(let O=0,I=S.length;O<I;O++)S[O]=0}function x(S){p(S,0)}function p(S,O){let I=r.newAttributes,A=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,A[S]===0&&(s.enableVertexAttribArray(S),A[S]=1),z[S]!==O&&(s.vertexAttribDivisor(S,O),z[S]=O)}function M(){let S=r.newAttributes,O=r.enabledAttributes;for(let I=0,A=O.length;I<A;I++)O[I]!==S[I]&&(s.disableVertexAttribArray(I),O[I]=0)}function b(S,O,I,A,z,k,G){G===!0?s.vertexAttribIPointer(S,O,I,z,k):s.vertexAttribPointer(S,O,I,A,z,k)}function y(S,O,I,A){v();let z=A.attributes,k=I.getAttributes(),G=O.defaultAttributeValues;for(let J in k){let q=k[J];if(q.location>=0){let oe=z[J];if(oe===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){let D=oe.normalized,Z=oe.itemSize,he=e.get(oe);if(he===void 0)continue;let Me=he.buffer,H=he.type,ee=he.bytesPerElement,Q=H===s.INT||H===s.UNSIGNED_INT||oe.gpuType===Mu;if(oe.isInterleavedBufferAttribute){let K=oe.data,fe=K.stride,be=oe.offset;if(K.isInstancedInterleavedBuffer){for(let De=0;De<q.locationSize;De++)p(q.location+De,K.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let De=0;De<q.locationSize;De++)x(q.location+De);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let De=0;De<q.locationSize;De++)b(q.location+De,Z/q.locationSize,H,D,fe*ee,(be+Z/q.locationSize*De)*ee,Q)}else{if(oe.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)p(q.location+K,oe.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<q.locationSize;K++)x(q.location+K);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let K=0;K<q.locationSize;K++)b(q.location+K,Z/q.locationSize,H,D,Z*ee,Z/q.locationSize*K*ee,Q)}}else if(G!==void 0){let D=G[J];if(D!==void 0)switch(D.length){case 2:s.vertexAttrib2fv(q.location,D);break;case 3:s.vertexAttrib3fv(q.location,D);break;case 4:s.vertexAttrib4fv(q.location,D);break;default:s.vertexAttrib1fv(q.location,D)}}}}M()}function T(){P();for(let S in n){let O=n[S];for(let I in O){let A=O[I];for(let z in A)h(A[z].object),delete A[z];delete O[I]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let O=n[S.id];for(let I in O){let A=O[I];for(let z in A)h(A[z].object),delete A[z];delete O[I]}delete n[S.id]}function m(S){for(let O in n){let I=n[O];if(I[S.id]===void 0)continue;let A=I[S.id];for(let z in A)h(A[z].object),delete A[z];delete I[S.id]}}function P(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function ny(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(m){return!(m!==Vn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let P=m===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Fi&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&m!==si&&!P)}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:_}}function sy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Pi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,b=M*4,y=p.clippingState||null;l.value=y,y=h(g,d,b,f);for(let T=0;T!==b;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function ry(s){let e=new WeakMap;function t(o,a){return a===sh?o.mapping=Mr:a===rh&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sh||a===rh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oh(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var as=class extends el{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pr=4,_f=[.125,.215,.35,.446,.526,.582],Ps=20,Uc=new as,Mf=new Te,Nc=null,Fc=0,Oc=0,Bc=!1,Cs=(1+Math.sqrt(5))/2,rr=1/Cs,bf=[new L(-Cs,rr,0),new L(Cs,rr,0),new L(-rr,0,Cs),new L(rr,0,Cs),new L(0,Cs,-rr),new L(0,Cs,rr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Sn,format:Vn,colorSpace:xn,depthBuffer:!1},i=wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oy(r)),this._blurMaterial=ay(r,e,t)}return i}_compileMaterial(e){let t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,i){let a=new en(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mf),h.toneMapping=os,h.autoClear=!1;let f=new pn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new _e(new Vt,f),v=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,v=!0):(f.color.copy(Mf),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;Aa(i,M*b,p>2?b:0,b,b),h.setRenderTarget(i),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Mr||e.mapping===br;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bf[(i-r-1)%bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),v=r/g,x=isFinite(r)?1+Math.floor(h*v):Ps;x>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ps}`);let p=[],M=0;for(let m=0;m<Ps;++m){let P=m/v,E=Math.exp(-P*P/2);p.push(E),m===0?M+=E:m<x&&(M+=2*E)}for(let m=0;m<p.length;m++)p[m]=p[m]/M;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let y=this._sizeLods[i],T=3*y*(i>b-pr?i-b+pr:0),_=4*(this._cubeSize-y);Aa(t,T,_,3*y,2*y),l.setRenderTarget(t),l.render(u,Uc)}};function oy(s){let e=[],t=[],n=[],i=s,r=s-pr+1+_f.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-pr?l=_f[o-s+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,x=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(x*g*f),y=new Float32Array(p*g*f);for(let _=0;_<f;_++){let m=_%3*2/3-1,P=_>2?0:-1,E=[m,P,0,m+2/3,P,0,m+2/3,P+1,0,m,P,0,m+2/3,P+1,0,m,P+1,0];M.set(E,v*g*_),b.set(d,x*g*_);let S=[_,_,_,_,_,_];y.set(S,p*g*_)}let T=new wt;T.setAttribute("position",new Tt(M,v)),T.setAttribute("uv",new Tt(b,x)),T.setAttribute("faceIndex",new Tt(y,p)),e.push(T),i>pr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wf(s,e,t){let n=new sn(s,e,t);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ay(s,e,t){let n=new Float32Array(Ps),i=new L(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Sf(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ef(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function ly(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sh||l===rh,h=l===Mr||l===br;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ir(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ir(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&go("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hy(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let x=0,p=v.length;x<p;x++)e.remove(v[x])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let x=0,p=v.length;x<p;x++)e.update(v[x],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let b=0,y=M.length;b<y;b+=3){let T=M[b+0],_=M[b+1],m=M[b+2];d.push(T,_,_,m,m,T)}}else if(g!==void 0){let M=g.array;v=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let T=b+0,_=b+1,m=b+2;d.push(T,_,_,m,m,T)}}else return;let x=new(Ip(d)?Qa:Ja)(d,1);x.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function uy(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=f[p];t.update(x,n,1)}function u(d,f,g,v){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fy(s,e,t){let n=new WeakMap,i=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let _=new Float32Array(y*T*4*u),m=new Ka(_,y,T,u);m.type=si,m.needsUpdate=!0;let P=b*4;for(let S=0;S<u;S++){let O=x[S],I=p[S],A=M[S],z=y*T*4*S;for(let k=0;k<O.count;k++){let G=k*P;f===!0&&(i.fromBufferAttribute(O,k),_[z+G+0]=i.x,_[z+G+1]=i.y,_[z+G+2]=i.z,_[z+G+3]=0),g===!0&&(i.fromBufferAttribute(I,k),_[z+G+4]=i.x,_[z+G+5]=i.y,_[z+G+6]=i.z,_[z+G+7]=0),v===!0&&(i.fromBufferAttribute(A,k),_[z+G+8]=i.x,_[z+G+9]=i.y,_[z+G+10]=i.z,_[z+G+11]=A.itemSize===4?i.w:1)}}d={count:u,texture:m,size:new de(y,T)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function py(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var nl=class extends hn{constructor(e,t,n,i,r,o,a,l,c,h=xr){if(h!==xr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xr&&(n=Ls),n===void 0&&h===Sr&&(n=wr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Up=new hn,Tf=new nl(1,1),Np=new Ka,Fp=new Nh,Op=new tl,Af=[],Rf=[],Cf=new Float32Array(16),If=new Float32Array(9),Pf=new Float32Array(4);function kr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Af[i];if(r===void 0&&(r=new Float32Array(i),Af[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function on(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Il(s,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function my(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),on(t,e)}}function xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),on(t,e)}}function vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),on(t,e)}}function yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Pf.set(n),s.uniformMatrix2fv(this.addr,!1,Pf),on(t,n)}}function _y(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),on(t,n)}}function My(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Cf.set(n),s.uniformMatrix4fv(this.addr,!1,Cf),on(t,n)}}function by(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),on(t,e)}}function Sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),on(t,e)}}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),on(t,e)}}function Ty(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ay(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),on(t,e)}}function Ry(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),on(t,e)}}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),on(t,e)}}function Iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tf.compareFunction=Cp,r=Tf):r=Up,t.setTexture2D(e||r,i)}function Py(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fp,i)}function Ly(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Op,i)}function Dy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Np,i)}function Uy(s){switch(s){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return vy;case 35674:return yy;case 35675:return _y;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return Sy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}function Ny(s,e){s.uniform1fv(this.addr,e)}function Fy(s,e){let t=kr(e,this.size,2);s.uniform2fv(this.addr,t)}function Oy(s,e){let t=kr(e,this.size,3);s.uniform3fv(this.addr,t)}function By(s,e){let t=kr(e,this.size,4);s.uniform4fv(this.addr,t)}function zy(s,e){let t=kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ky(s,e){let t=kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hy(s,e){let t=kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vy(s,e){s.uniform1iv(this.addr,e)}function Gy(s,e){s.uniform2iv(this.addr,e)}function Wy(s,e){s.uniform3iv(this.addr,e)}function Xy(s,e){s.uniform4iv(this.addr,e)}function qy(s,e){s.uniform1uiv(this.addr,e)}function $y(s,e){s.uniform2uiv(this.addr,e)}function Yy(s,e){s.uniform3uiv(this.addr,e)}function Zy(s,e){s.uniform4uiv(this.addr,e)}function Ky(s,e,t){let n=this.cache,i=e.length,r=Il(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Up,r[o])}function jy(s,e,t){let n=this.cache,i=e.length,r=Il(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Fp,r[o])}function Jy(s,e,t){let n=this.cache,i=e.length,r=Il(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Op,r[o])}function Qy(s,e,t){let n=this.cache,i=e.length,r=Il(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Np,r[o])}function e_(s){switch(s){case 5126:return Ny;case 35664:return Fy;case 35665:return Oy;case 35666:return By;case 35674:return zy;case 35675:return ky;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return $y;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Qy}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}},zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e_(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Lf(s,e){s.seq.push(e),s.map[e.id]=e}function t_(s,e,t){let n=s.name,i=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lf(t,c===void 0?new Bh(a,s,e):new zh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new kh(a),Lf(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);t_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Df(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var n_=37297,i_=0;function s_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Uf=new ot;function r_(s){lt._getMatrix(Uf,lt.workingColorSpace,s);let e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Cl:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+s_(s.getShaderSource(e),o)}else return i}function o_(s,e){let t=r_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(s,e){let t;switch(e){case mu:t="Linear";break;case gu:t="Reinhard";break;case xu:t="Cineon";break;case Vo:t="ACESFilmic";break;case vu:t="AgX";break;case yu:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new L;function l_(){lt.getLuminanceCoefficients(Ra);let s=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function h_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function xo(s){return s!==""}function Ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Of(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(s){return s.replace(d_,p_)}var f_=new Map;function p_(s,e){let t=at[e];if(t===void 0){let n=f_.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(m_,g_)}function g_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function x_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mp?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function v_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Mr:case br:e="ENVMAP_TYPE_CUBE";break;case Al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case br:e="ENVMAP_MODE_REFRACTION";break}return e}function __(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gp:e="ENVMAP_BLENDING_MULTIPLY";break;case _0:e="ENVMAP_BLENDING_MIX";break;case M0:e="ENVMAP_BLENDING_ADD";break}return e}function M_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function b_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=x_(t),c=v_(t),h=y_(t),u=__(t),d=M_(t),f=c_(t),g=h_(r),v=i.createProgram(),x,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(x=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?at.tonemapping_pars_fragment:"",t.toneMapping!==os?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Hh(o),o=Ff(o,t),o=Of(o,t),a=Hh(a),a=Ff(a,t),a=Of(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+x+o,y=M+p+a,T=Df(i,i.VERTEX_SHADER,b),_=Df(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,_),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function m(O){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(v).trim(),A=i.getShaderInfoLog(T).trim(),z=i.getShaderInfoLog(_).trim(),k=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,_);else{let J=Nf(i,T,"vertex"),q=Nf(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+I+`
`+J+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(A===""||z==="")&&(G=!1);G&&(O.diagnostics={runnable:k,programLog:I,vertexShader:{log:A,prefix:x},fragmentShader:{log:z,prefix:p}})}i.deleteShader(T),i.deleteShader(_),P=new yr(i,v),E=u_(i,v)}let P;this.getUniforms=function(){return P===void 0&&m(this),P};let E;this.getAttributes=function(){return E===void 0&&m(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,n_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=_,this}var w_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function S_(s,e,t,n,i,r,o){let a=new ja,l=new Vh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,S,O,I,A){let z=I.fog,k=A.geometry,G=E.isMeshStandardMaterial?I.environment:null,J=(E.isMeshStandardMaterial?t:e).get(E.envMap||G),q=J&&J.mapping===Al?J.image.height:null,oe=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let D=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=D!==void 0?D.length:0,he=0;k.morphAttributes.position!==void 0&&(he=1),k.morphAttributes.normal!==void 0&&(he=2),k.morphAttributes.color!==void 0&&(he=3);let Me,H,ee,Q;if(oe){let tt=hi[oe];Me=tt.vertexShader,H=tt.fragmentShader}else Me=E.vertexShader,H=E.fragmentShader,l.update(E),ee=l.getVertexShaderID(E),Q=l.getFragmentShaderID(E);let K=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),be=A.isInstancedMesh===!0,De=A.isBatchedMesh===!0,Ee=!!E.map,ie=!!E.matcap,pe=!!J,N=!!E.aoMap,me=!!E.lightMap,ve=!!E.bumpMap,Ae=!!E.normalMap,ye=!!E.displacementMap,$e=!!E.emissiveMap,Ne=!!E.metalnessMap,F=!!E.roughnessMap,R=E.anisotropy>0,j=E.clearcoat>0,ce=E.dispersion>0,xe=E.iridescence>0,ue=E.sheen>0,He=E.transmission>0,Pe=R&&!!E.anisotropyMap,Fe=j&&!!E.clearcoatMap,Ie=j&&!!E.clearcoatNormalMap,le=j&&!!E.clearcoatRoughnessMap,Re=xe&&!!E.iridescenceMap,Ye=xe&&!!E.iridescenceThicknessMap,et=ue&&!!E.sheenColorMap,ke=ue&&!!E.sheenRoughnessMap,ft=!!E.specularMap,st=!!E.specularColorMap,At=!!E.specularIntensityMap,W=He&&!!E.transmissionMap,Le=He&&!!E.thicknessMap,re=!!E.gradientMap,ge=!!E.alphaMap,Se=E.alphaTest>0,Oe=!!E.alphaHash,it=!!E.extensions,Nt=os;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Nt=s.toneMapping);let Ft={shaderID:oe,shaderType:E.type,shaderName:E.name,vertexShader:Me,fragmentShader:H,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:De,batchingColor:De&&A._colorsTexture!==null,instancing:be,instancingColor:be&&A.instanceColor!==null,instancingMorph:be&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:xn,alphaToCoverage:!!E.alphaToCoverage,map:Ee,matcap:ie,envMap:pe,envMapMode:pe&&J.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:me,bumpMap:ve,normalMap:Ae,displacementMap:d&&ye,emissiveMap:$e,normalMapObjectSpace:Ae&&E.normalMapType===R0,normalMapTangentSpace:Ae&&E.normalMapType===Rp,metalnessMap:Ne,roughnessMap:F,anisotropy:R,anisotropyMap:Pe,clearcoat:j,clearcoatMap:Fe,clearcoatNormalMap:Ie,clearcoatRoughnessMap:le,dispersion:ce,iridescence:xe,iridescenceMap:Re,iridescenceThicknessMap:Ye,sheen:ue,sheenColorMap:et,sheenRoughnessMap:ke,specularMap:ft,specularColorMap:st,specularIntensityMap:At,transmission:He,transmissionMap:W,thicknessMap:Le,gradientMap:re,opaque:E.transparent===!1&&E.blending===gr&&E.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Oe,combine:E.combine,mapUv:Ee&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:me&&v(E.lightMap.channel),bumpMapUv:ve&&v(E.bumpMap.channel),normalMapUv:Ae&&v(E.normalMap.channel),displacementMapUv:ye&&v(E.displacementMap.channel),emissiveMapUv:$e&&v(E.emissiveMap.channel),metalnessMapUv:Ne&&v(E.metalnessMap.channel),roughnessMapUv:F&&v(E.roughnessMap.channel),anisotropyMapUv:Pe&&v(E.anisotropyMap.channel),clearcoatMapUv:Fe&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:et&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(E.sheenRoughnessMap.channel),specularMapUv:ft&&v(E.specularMap.channel),specularColorMapUv:st&&v(E.specularColorMap.channel),specularIntensityMapUv:At&&v(E.specularIntensityMap.channel),transmissionMapUv:W&&v(E.transmissionMap.channel),thicknessMapUv:Le&&v(E.thicknessMap.channel),alphaMapUv:ge&&v(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ae||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!k.attributes.uv&&(Ee||ge),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:A.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:he,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ee&&E.map.isVideoTexture===!0&&lt.getTransfer(E.map.colorSpace)===bt,decodeVideoTextureEmissive:$e&&E.emissiveMap.isVideoTexture===!0&&lt.getTransfer(E.emissiveMap.colorSpace)===bt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ct,flipSided:E.side===tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:it&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let O in E.defines)S.push(O),S.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(M(S,E),b(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let S=g[E.type],O;if(S){let I=hi[S];O=Zn.clone(I.uniforms)}else O=E.uniforms;return O}function T(E,S){let O;for(let I=0,A=h.length;I<A;I++){let z=h[I];if(z.cacheKey===S){O=z,++O.usedTimes;break}}return O===void 0&&(O=new b_(s,S,E,r),h.push(O)),O}function _(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function m(E){l.remove(E)}function P(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:m,programs:h,dispose:P}}function E_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function T_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,x){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:x},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=x),e++,p}function a(u,d,f,g,v,x){let p=o(u,d,f,g,v,x);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,v,x){let p=o(u,d,f,g,v,x);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||T_),n.length>1&&n.sort(d||kf),i.length>1&&i.sort(d||kf)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function A_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Hf,s.set(n,[o])):i>=r.length?(o=new Hf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function R_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Te};break;case"SpotLight":t={position:new L,direction:new L,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function C_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var I_=0;function P_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function L_(s){let e=new R_,t=C_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,x=0,p=0,M=0,b=0,y=0,T=0,_=0,m=0;c.sort(P_);for(let E=0,S=c.length;E<S;E++){let O=c[E],I=O.color,A=O.intensity,z=O.distance,k=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=I.r*A,u+=I.g*A,d+=I.b*A;else if(O.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(O.sh.coefficients[G],A);m++}else if(O.isDirectionalLight){let G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,q=t.get(O);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=O.shadow.matrix,M++}n.directional[f]=G,f++}else if(O.isSpotLight){let G=e.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(I).multiplyScalar(A),G.distance=z,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,n.spot[v]=G;let J=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,J.updateMatrices(O),O.castShadow&&_++),n.spotLightMatrix[v]=J.matrix,O.castShadow){let q=t.get(O);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=k,y++}v++}else if(O.isRectAreaLight){let G=e.get(O);G.color.copy(I).multiplyScalar(A),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),n.rectArea[x]=G,x++}else if(O.isPointLight){let G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){let J=O.shadow,q=t.get(O);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=O.shadow.matrix,b++}n.point[g]=G,g++}else if(O.isHemisphereLight){let G=e.get(O);G.skyColor.copy(O.color).multiplyScalar(A),G.groundColor.copy(O.groundColor).multiplyScalar(A),n.hemi[p]=G,p++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==T||P.numLightProbes!==m)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=m,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=T,P.numLightProbes=m,n.version=I_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,x=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),u++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function Vf(s){let e=new L_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function D_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Vf(s),e.set(i,[a])):r>=o.length?(a=new Vf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Co=class extends In{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wh=class extends In{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(s,e,t){let n=new Ro,i=new de,r=new de,o=new gt,a=new Co({depthPacking:Iu}),l=new Wh,c={},h=t.maxTextureSize,u={[fi]:tn,[tn]:fi,[ct]:ct},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _e(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mp;let p=this.type;this.render=function(_,m,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let E=s.getRenderTarget(),S=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Gn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=p!==Ii&&this.type===Ii,z=p===Ii&&this.type!==Ii;for(let k=0,G=_.length;k<G;k++){let J=_[k],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let oe=q.getFrameExtents();if(i.multiply(oe),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,q.mapSize.y=r.y)),q.map===null||A===!0||z===!0){let Z=this.type!==Ii?{minFilter:nn,magFilter:nn}:{};q.map!==null&&q.map.dispose(),q.map=new sn(i.x,i.y,Z),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let D=q.getViewportCount();for(let Z=0;Z<D;Z++){let he=q.getViewport(Z);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),I.viewport(o),q.updateMatrices(J,Z),n=q.getFrustum(),y(m,P,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Ii&&M(q,P),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(E,S,O)};function M(_,m){let P=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new sn(i.x,i.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(m,null,P,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(m,null,P,f,v,null)}function b(_,m,P,E){let S=null,O=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(O!==void 0)S=O;else if(S=P.isPointLight===!0?l:a,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0){let I=S.uuid,A=m.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let k=z[A];k===void 0&&(k=S.clone(),z[A]=k,m.addEventListener("dispose",T)),S=k}if(S.visible=m.visible,S.wireframe=m.wireframe,E===Ii?S.side=m.shadowSide!==null?m.shadowSide:m.side:S.side=m.shadowSide!==null?m.shadowSide:u[m.side],S.alphaMap=m.alphaMap,S.alphaTest=m.alphaTest,S.map=m.map,S.clipShadows=m.clipShadows,S.clippingPlanes=m.clippingPlanes,S.clipIntersection=m.clipIntersection,S.displacementMap=m.displacementMap,S.displacementScale=m.displacementScale,S.displacementBias=m.displacementBias,S.wireframeLinewidth=m.wireframeLinewidth,S.linewidth=m.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=P}return S}function y(_,m,P,E,S){if(_.visible===!1)return;if(_.layers.test(m.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Ii)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);let A=e.update(_),z=_.material;if(Array.isArray(z)){let k=A.groups;for(let G=0,J=k.length;G<J;G++){let q=k[G],oe=z[q.materialIndex];if(oe&&oe.visible){let D=b(_,oe,E,S);_.onBeforeShadow(s,_,m,P,A,D,q),s.renderBufferDirect(P,null,A,D,_,q),_.onAfterShadow(s,_,m,P,A,D,q)}}}else if(z.visible){let k=b(_,z,E,S);_.onBeforeShadow(s,_,m,P,A,k,null),s.renderBufferDirect(P,null,A,k,_,null),_.onAfterShadow(s,_,m,P,A,k,null)}}let I=_.children;for(let A=0,z=I.length;A<z;A++)y(I[A],m,P,E,S)}function T(_){_.target.removeEventListener("dispose",T);for(let P in c){let E=c[P],S=_.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var O_={[jc]:Jc,[Qc]:nh,[eh]:ih,[_r]:th,[Jc]:jc,[nh]:Qc,[ih]:eh,[th]:_r};function B_(s,e){function t(){let W=!1,Le=new gt,re=null,ge=new gt(0,0,0,0);return{setMask:function(Se){re!==Se&&!W&&(s.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){W=Se},setClear:function(Se,Oe,it,Nt,Ft){Ft===!0&&(Se*=Nt,Oe*=Nt,it*=Nt),Le.set(Se,Oe,it,Nt),ge.equals(Le)===!1&&(s.clearColor(Se,Oe,it,Nt),ge.copy(Le))},reset:function(){W=!1,re=null,ge.set(-1,0,0,0)}}}function n(){let W=!1,Le=!1,re=null,ge=null,Se=null;return{setReversed:function(Oe){if(Le!==Oe){let it=e.get("EXT_clip_control");Le?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Se;Se=null,this.setClear(Nt)}Le=Oe},getReversed:function(){return Le},setTest:function(Oe){Oe?K(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(Oe){re!==Oe&&!W&&(s.depthMask(Oe),re=Oe)},setFunc:function(Oe){if(Le&&(Oe=O_[Oe]),ge!==Oe){switch(Oe){case jc:s.depthFunc(s.NEVER);break;case Jc:s.depthFunc(s.ALWAYS);break;case Qc:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case eh:s.depthFunc(s.EQUAL);break;case th:s.depthFunc(s.GEQUAL);break;case nh:s.depthFunc(s.GREATER);break;case ih:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Oe}},setLocked:function(Oe){W=Oe},setClear:function(Oe){Se!==Oe&&(Le&&(Oe=1-Oe),s.clearDepth(Oe),Se=Oe)},reset:function(){W=!1,re=null,ge=null,Se=null,Le=!1}}}function i(){let W=!1,Le=null,re=null,ge=null,Se=null,Oe=null,it=null,Nt=null,Ft=null;return{setTest:function(tt){W||(tt?K(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(tt){Le!==tt&&!W&&(s.stencilMask(tt),Le=tt)},setFunc:function(tt,Xt,An){(re!==tt||ge!==Xt||Se!==An)&&(s.stencilFunc(tt,Xt,An),re=tt,ge=Xt,Se=An)},setOp:function(tt,Xt,An){(Oe!==tt||it!==Xt||Nt!==An)&&(s.stencilOp(tt,Xt,An),Oe=tt,it=Xt,Nt=An)},setLocked:function(tt){W=tt},setClear:function(tt){Ft!==tt&&(s.clearStencil(tt),Ft=tt)},reset:function(){W=!1,Le=null,re=null,ge=null,Se=null,Oe=null,it=null,Nt=null,Ft=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,x=null,p=null,M=null,b=null,y=null,T=null,_=null,m=new Te(0,0,0),P=0,E=!1,S=null,O=null,I=null,A=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let oe=null,D={},Z=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),Me=new gt().fromArray(Z),H=new gt().fromArray(he);function ee(W,Le,re,ge){let Se=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(W,Oe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<re;it++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(Le+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return Oe}let Q={};Q[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(_r),ve(!1),Ae(qd),K(s.CULL_FACE),N(Gn);function K(W){h[W]!==!0&&(s.enable(W),h[W]=!0)}function fe(W){h[W]!==!1&&(s.disable(W),h[W]=!1)}function be(W,Le){return u[W]!==Le?(s.bindFramebuffer(W,Le),u[W]=Le,W===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Le),W===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function De(W,Le){let re=f,ge=!1;if(W){re=d.get(Le),re===void 0&&(re=[],d.set(Le,re));let Se=W.textures;if(re.length!==Se.length||re[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,it=Se.length;Oe<it;Oe++)re[Oe]=s.COLOR_ATTACHMENT0+Oe;re.length=Se.length,ge=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,ge=!0);ge&&s.drawBuffers(re)}function Ee(W){return g!==W?(s.useProgram(W),g=W,!0):!1}let ie={[Is]:s.FUNC_ADD,[i0]:s.FUNC_SUBTRACT,[s0]:s.FUNC_REVERSE_SUBTRACT};ie[r0]=s.MIN,ie[o0]=s.MAX;let pe={[a0]:s.ZERO,[l0]:s.ONE,[c0]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[m0]:s.SRC_ALPHA_SATURATE,[f0]:s.DST_COLOR,[u0]:s.DST_ALPHA,[h0]:s.ONE_MINUS_SRC_COLOR,[Kc]:s.ONE_MINUS_SRC_ALPHA,[p0]:s.ONE_MINUS_DST_COLOR,[d0]:s.ONE_MINUS_DST_ALPHA,[g0]:s.CONSTANT_COLOR,[x0]:s.ONE_MINUS_CONSTANT_COLOR,[v0]:s.CONSTANT_ALPHA,[y0]:s.ONE_MINUS_CONSTANT_ALPHA};function N(W,Le,re,ge,Se,Oe,it,Nt,Ft,tt){if(W===Gn){v===!0&&(fe(s.BLEND),v=!1);return}if(v===!1&&(K(s.BLEND),v=!0),W!==n0){if(W!==x||tt!==E){if((p!==Is||y!==Is)&&(s.blendEquation(s.FUNC_ADD),p=Is,y=Is),tt)switch(W){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xn:s.blendFunc(s.ONE,s.ONE);break;case $d:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $d:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,b=null,T=null,_=null,m.set(0,0,0),P=0,x=W,E=tt}return}Se=Se||Le,Oe=Oe||re,it=it||ge,(Le!==p||Se!==y)&&(s.blendEquationSeparate(ie[Le],ie[Se]),p=Le,y=Se),(re!==M||ge!==b||Oe!==T||it!==_)&&(s.blendFuncSeparate(pe[re],pe[ge],pe[Oe],pe[it]),M=re,b=ge,T=Oe,_=it),(Nt.equals(m)===!1||Ft!==P)&&(s.blendColor(Nt.r,Nt.g,Nt.b,Ft),m.copy(Nt),P=Ft),x=W,E=!1}function me(W,Le){W.side===ct?fe(s.CULL_FACE):K(s.CULL_FACE);let re=W.side===tn;Le&&(re=!re),ve(re),W.blending===gr&&W.transparent===!1?N(Gn):N(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let ge=W.stencilWrite;a.setTest(ge),ge&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),$e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(W){S!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),S=W)}function Ae(W){W!==e0?(K(s.CULL_FACE),W!==O&&(W===qd?s.cullFace(s.BACK):W===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),O=W}function ye(W){W!==I&&(G&&s.lineWidth(W),I=W)}function $e(W,Le,re){W?(K(s.POLYGON_OFFSET_FILL),(A!==Le||z!==re)&&(s.polygonOffset(Le,re),A=Le,z=re)):fe(s.POLYGON_OFFSET_FILL)}function Ne(W){W?K(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function F(W){W===void 0&&(W=s.TEXTURE0+k-1),oe!==W&&(s.activeTexture(W),oe=W)}function R(W,Le,re){re===void 0&&(oe===null?re=s.TEXTURE0+k-1:re=oe);let ge=D[re];ge===void 0&&(ge={type:void 0,texture:void 0},D[re]=ge),(ge.type!==W||ge.texture!==Le)&&(oe!==re&&(s.activeTexture(re),oe=re),s.bindTexture(W,Le||Q[W]),ge.type=W,ge.texture=Le)}function j(){let W=D[oe];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ce(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(W){Me.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Me.copy(W))}function ke(W){H.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),H.copy(W))}function ft(W,Le){let re=c.get(Le);re===void 0&&(re=new WeakMap,c.set(Le,re));let ge=re.get(W);ge===void 0&&(ge=s.getUniformBlockIndex(Le,W.name),re.set(W,ge))}function st(W,Le){let ge=c.get(Le).get(W);l.get(Le)!==ge&&(s.uniformBlockBinding(Le,ge,W.__bindingPointIndex),l.set(Le,ge))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,D={},u={},d=new WeakMap,f=[],g=null,v=!1,x=null,p=null,M=null,b=null,y=null,T=null,_=null,m=new Te(0,0,0),P=0,E=!1,S=null,O=null,I=null,A=null,z=null,Me.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:fe,bindFramebuffer:be,drawBuffers:De,useProgram:Ee,setBlending:N,setMaterial:me,setFlipSided:ve,setCullFace:Ae,setLineWidth:ye,setPolygonOffset:$e,setScissorTest:Ne,activeTexture:F,bindTexture:R,unbindTexture:j,compressedTexImage2D:ce,compressedTexImage3D:xe,texImage2D:Re,texImage3D:Ye,updateUBOMapping:ft,uniformBlockBinding:st,texStorage2D:Ie,texStorage3D:le,texSubImage2D:ue,texSubImage3D:He,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:et,viewport:ke,reset:At}}function Gf(s,e,t,n){let i=z_(n);switch(t){case Mp:return s*e;case wp:return s*e;case Sp:return s*e*2;case Su:return s*e/i.components*i.byteLength;case Eu:return s*e/i.components*i.byteLength;case Ep:return s*e*2/i.components*i.byteLength;case Tu:return s*e*2/i.components*i.byteLength;case bp:return s*e*3/i.components*i.byteLength;case Vn:return s*e*4/i.components*i.byteLength;case Au:return s*e*4/i.components*i.byteLength;case Va:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ah:case ch:return Math.max(s,16)*Math.max(e,8)/4;case oh:case lh:return Math.max(s,8)*Math.max(e,8)/2;case hh:case uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qa:case Ah:case Rh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tp:case Ch:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z_(s){switch(s){case Fi:case vp:return{byteLength:1,components:1};case To:case yp:case Sn:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Ls:case Mu:case si:return{byteLength:4,components:1};case _p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function k_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,R){return f?new OffscreenCanvas(F,R):Ao("canvas")}function v(F,R,j){let ce=1,xe=Ne(F);if((xe.width>j||xe.height>j)&&(ce=j/Math.max(xe.width,xe.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ue=Math.floor(ce*xe.width),He=Math.floor(ce*xe.height);u===void 0&&(u=g(ue,He));let Pe=R?g(ue,He):u;return Pe.width=ue,Pe.height=He,Pe.getContext("2d").drawImage(F,0,0,ue,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ue+"x"+He+")."),Pe}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){s.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(F,R,j,ce,xe=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ue=R;if(R===s.RED&&(j===s.FLOAT&&(ue=s.R32F),j===s.HALF_FLOAT&&(ue=s.R16F),j===s.UNSIGNED_BYTE&&(ue=s.R8)),R===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ue=s.R8UI),j===s.UNSIGNED_SHORT&&(ue=s.R16UI),j===s.UNSIGNED_INT&&(ue=s.R32UI),j===s.BYTE&&(ue=s.R8I),j===s.SHORT&&(ue=s.R16I),j===s.INT&&(ue=s.R32I)),R===s.RG&&(j===s.FLOAT&&(ue=s.RG32F),j===s.HALF_FLOAT&&(ue=s.RG16F),j===s.UNSIGNED_BYTE&&(ue=s.RG8)),R===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ue=s.RG8UI),j===s.UNSIGNED_SHORT&&(ue=s.RG16UI),j===s.UNSIGNED_INT&&(ue=s.RG32UI),j===s.BYTE&&(ue=s.RG8I),j===s.SHORT&&(ue=s.RG16I),j===s.INT&&(ue=s.RG32I)),R===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),j===s.UNSIGNED_INT&&(ue=s.RGB32UI),j===s.BYTE&&(ue=s.RGB8I),j===s.SHORT&&(ue=s.RGB16I),j===s.INT&&(ue=s.RGB32I)),R===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),j===s.UNSIGNED_INT&&(ue=s.RGBA32UI),j===s.BYTE&&(ue=s.RGBA8I),j===s.SHORT&&(ue=s.RGBA16I),j===s.INT&&(ue=s.RGBA32I)),R===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),R===s.RGBA){let He=xe?Cl:lt.getTransfer(ce);j===s.FLOAT&&(ue=s.RGBA32F),j===s.HALF_FLOAT&&(ue=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ue=He===bt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(F,R){let j;return F?R===null||R===Ls||R===wr?j=s.DEPTH24_STENCIL8:R===si?j=s.DEPTH32F_STENCIL8:R===To&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ls||R===wr?j=s.DEPTH_COMPONENT24:R===si?j=s.DEPTH_COMPONENT32F:R===To&&(j=s.DEPTH_COMPONENT16),j}function T(F,R){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==nn&&F.minFilter!==Cn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function _(F){let R=F.target;R.removeEventListener("dispose",_),P(R),R.isVideoTexture&&h.delete(R)}function m(F){let R=F.target;R.removeEventListener("dispose",m),S(R)}function P(F){let R=n.get(F);if(R.__webglInit===void 0)return;let j=F.source,ce=d.get(j);if(ce){let xe=ce[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&E(F),Object.keys(ce).length===0&&d.delete(j)}n.remove(F)}function E(F){let R=n.get(F);s.deleteTexture(R.__webglTexture);let j=F.source,ce=d.get(j);delete ce[R.__cacheKey],o.memory.textures--}function S(F){let R=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(R.__webglFramebuffer[ce]))for(let xe=0;xe<R.__webglFramebuffer[ce].length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[ce][xe]);else s.deleteFramebuffer(R.__webglFramebuffer[ce]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ce])}else{if(Array.isArray(R.__webglFramebuffer))for(let ce=0;ce<R.__webglFramebuffer.length;ce++)s.deleteFramebuffer(R.__webglFramebuffer[ce]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ce=0;ce<R.__webglColorRenderbuffer.length;ce++)R.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ce]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=F.textures;for(let ce=0,xe=j.length;ce<xe;ce++){let ue=n.get(j[ce]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(j[ce])}n.remove(F)}let O=0;function I(){O=0}function A(){let F=O;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),O+=1,F}function z(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function k(F,R){let j=n.get(F);if(F.isVideoTexture&&ye(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){let ce=F.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(j,F,R);return}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+R)}function G(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){H(j,F,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+R)}function J(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){H(j,F,R);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+R)}function q(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){ee(j,F,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+R)}let oe={[Ni]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[Eo]:s.MIRRORED_REPEAT},D={[nn]:s.NEAREST,[_u]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[Cn]:s.LINEAR,[vo]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},Z={[C0]:s.NEVER,[N0]:s.ALWAYS,[I0]:s.LESS,[Cp]:s.LEQUAL,[P0]:s.EQUAL,[U0]:s.GEQUAL,[L0]:s.GREATER,[D0]:s.NOTEQUAL};function he(F,R){if(R.type===si&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Cn||R.magFilter===vo||R.magFilter===ur||R.magFilter===di||R.minFilter===Cn||R.minFilter===vo||R.minFilter===ur||R.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,oe[R.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,oe[R.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,oe[R.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,D[R.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,D[R.minFilter]),R.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==ur&&R.minFilter!==di||R.type===si&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Me(F,R){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",_));let ce=R.source,xe=d.get(ce);xe===void 0&&(xe={},d.set(ce,xe));let ue=z(R);if(ue!==F.__cacheKey){xe[ue]===void 0&&(xe[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),xe[ue].usedTimes++;let He=xe[F.__cacheKey];He!==void 0&&(xe[F.__cacheKey].usedTimes--,He.usedTimes===0&&E(R)),F.__cacheKey=ue,F.__webglTexture=xe[ue].texture}return j}function H(F,R,j){let ce=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ce=s.TEXTURE_3D);let xe=Me(F,R),ue=R.source;t.bindTexture(ce,F.__webglTexture,s.TEXTURE0+j);let He=n.get(ue);if(ue.version!==He.__version||xe===!0){t.activeTexture(s.TEXTURE0+j);let Pe=lt.getPrimaries(lt.workingColorSpace),Fe=R.colorSpace===ui?null:lt.getPrimaries(R.colorSpace),Ie=R.colorSpace===ui||Pe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let le=v(R.image,!1,i.maxTextureSize);le=$e(R,le);let Re=r.convert(R.format,R.colorSpace),Ye=r.convert(R.type),et=b(R.internalFormat,Re,Ye,R.colorSpace,R.isVideoTexture);he(ce,R);let ke,ft=R.mipmaps,st=R.isVideoTexture!==!0,At=He.__version===void 0||xe===!0,W=ue.dataReady,Le=T(R,le);if(R.isDepthTexture)et=y(R.format===Sr,R.type),At&&(st?t.texStorage2D(s.TEXTURE_2D,1,et,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,et,le.width,le.height,0,Re,Ye,null));else if(R.isDataTexture)if(ft.length>0){st&&At&&t.texStorage2D(s.TEXTURE_2D,Le,et,ft[0].width,ft[0].height);for(let re=0,ge=ft.length;re<ge;re++)ke=ft[re],st?W&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ke.width,ke.height,Re,Ye,ke.data):t.texImage2D(s.TEXTURE_2D,re,et,ke.width,ke.height,0,Re,Ye,ke.data);R.generateMipmaps=!1}else st?(At&&t.texStorage2D(s.TEXTURE_2D,Le,et,le.width,le.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Re,Ye,le.data)):t.texImage2D(s.TEXTURE_2D,0,et,le.width,le.height,0,Re,Ye,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){st&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,et,ft[0].width,ft[0].height,le.depth);for(let re=0,ge=ft.length;re<ge;re++)if(ke=ft[re],R.format!==Vn)if(Re!==null)if(st){if(W)if(R.layerUpdates.size>0){let Se=Gf(ke.width,ke.height,R.format,R.type);for(let Oe of R.layerUpdates){let it=ke.data.subarray(Oe*Se/ke.data.BYTES_PER_ELEMENT,(Oe+1)*Se/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Oe,ke.width,ke.height,1,Re,it)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,ke.width,ke.height,le.depth,Re,ke.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,et,ke.width,ke.height,le.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,ke.width,ke.height,le.depth,Re,Ye,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,et,ke.width,ke.height,le.depth,0,Re,Ye,ke.data)}else{st&&At&&t.texStorage2D(s.TEXTURE_2D,Le,et,ft[0].width,ft[0].height);for(let re=0,ge=ft.length;re<ge;re++)ke=ft[re],R.format!==Vn?Re!==null?st?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,ke.width,ke.height,Re,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,re,et,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?W&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ke.width,ke.height,Re,Ye,ke.data):t.texImage2D(s.TEXTURE_2D,re,et,ke.width,ke.height,0,Re,Ye,ke.data)}else if(R.isDataArrayTexture)if(st){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,et,le.width,le.height,le.depth),W)if(R.layerUpdates.size>0){let re=Gf(le.width,le.height,R.format,R.type);for(let ge of R.layerUpdates){let Se=le.data.subarray(ge*re/le.data.BYTES_PER_ELEMENT,(ge+1)*re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,le.width,le.height,1,Re,Ye,Se)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,Ye,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,et,le.width,le.height,le.depth,0,Re,Ye,le.data);else if(R.isData3DTexture)st?(At&&t.texStorage3D(s.TEXTURE_3D,Le,et,le.width,le.height,le.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,Ye,le.data)):t.texImage3D(s.TEXTURE_3D,0,et,le.width,le.height,le.depth,0,Re,Ye,le.data);else if(R.isFramebufferTexture){if(At)if(st)t.texStorage2D(s.TEXTURE_2D,Le,et,le.width,le.height);else{let re=le.width,ge=le.height;for(let Se=0;Se<Le;Se++)t.texImage2D(s.TEXTURE_2D,Se,et,re,ge,0,Re,Ye,null),re>>=1,ge>>=1}}else if(ft.length>0){if(st&&At){let re=Ne(ft[0]);t.texStorage2D(s.TEXTURE_2D,Le,et,re.width,re.height)}for(let re=0,ge=ft.length;re<ge;re++)ke=ft[re],st?W&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Re,Ye,ke):t.texImage2D(s.TEXTURE_2D,re,et,Re,Ye,ke);R.generateMipmaps=!1}else if(st){if(At){let re=Ne(le);t.texStorage2D(s.TEXTURE_2D,Le,et,re.width,re.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Ye,le)}else t.texImage2D(s.TEXTURE_2D,0,et,Re,Ye,le);x(R)&&p(ce),He.__version=ue.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function ee(F,R,j){if(R.image.length!==6)return;let ce=Me(F,R),xe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+j);let ue=n.get(xe);if(xe.version!==ue.__version||ce===!0){t.activeTexture(s.TEXTURE0+j);let He=lt.getPrimaries(lt.workingColorSpace),Pe=R.colorSpace===ui?null:lt.getPrimaries(R.colorSpace),Fe=R.colorSpace===ui||He===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,le=R.image[0]&&R.image[0].isDataTexture,Re=[];for(let ge=0;ge<6;ge++)!Ie&&!le?Re[ge]=v(R.image[ge],!0,i.maxCubemapSize):Re[ge]=le?R.image[ge].image:R.image[ge],Re[ge]=$e(R,Re[ge]);let Ye=Re[0],et=r.convert(R.format,R.colorSpace),ke=r.convert(R.type),ft=b(R.internalFormat,et,ke,R.colorSpace),st=R.isVideoTexture!==!0,At=ue.__version===void 0||ce===!0,W=xe.dataReady,Le=T(R,Ye);he(s.TEXTURE_CUBE_MAP,R);let re;if(Ie){st&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,ft,Ye.width,Ye.height);for(let ge=0;ge<6;ge++){re=Re[ge].mipmaps;for(let Se=0;Se<re.length;Se++){let Oe=re[Se];R.format!==Vn?et!==null?st?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se,0,0,Oe.width,Oe.height,et,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se,ft,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se,0,0,Oe.width,Oe.height,et,ke,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se,ft,Oe.width,Oe.height,0,et,ke,Oe.data)}}}else{if(re=R.mipmaps,st&&At){re.length>0&&Le++;let ge=Ne(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,ft,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(le){st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Re[ge].width,Re[ge].height,et,ke,Re[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ft,Re[ge].width,Re[ge].height,0,et,ke,Re[ge].data);for(let Se=0;Se<re.length;Se++){let it=re[Se].image[ge].image;st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se+1,0,0,it.width,it.height,et,ke,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se+1,ft,it.width,it.height,0,et,ke,it.data)}}else{st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,et,ke,Re[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ft,et,ke,Re[ge]);for(let Se=0;Se<re.length;Se++){let Oe=re[Se];st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se+1,0,0,et,ke,Oe.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se+1,ft,et,ke,Oe.image[ge])}}}x(R)&&p(s.TEXTURE_CUBE_MAP),ue.__version=xe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Q(F,R,j,ce,xe,ue){let He=r.convert(j.format,j.colorSpace),Pe=r.convert(j.type),Fe=b(j.internalFormat,He,Pe,j.colorSpace),Ie=n.get(R),le=n.get(j);if(le.__renderTarget=R,!Ie.__hasExternalTextures){let Re=Math.max(1,R.width>>ue),Ye=Math.max(1,R.height>>ue);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,ue,Fe,Re,Ye,R.depth,0,He,Pe,null):t.texImage2D(xe,ue,Fe,Re,Ye,0,He,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Ae(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,xe,le.__webglTexture,0,ve(R)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,xe,le.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function K(F,R,j){if(s.bindRenderbuffer(s.RENDERBUFFER,F),R.depthBuffer){let ce=R.depthTexture,xe=ce&&ce.isDepthTexture?ce.type:null,ue=y(R.stencilBuffer,xe),He=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=ve(R);Ae(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,ue,R.width,R.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ue,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,F)}else{let ce=R.textures;for(let xe=0;xe<ce.length;xe++){let ue=ce[xe],He=r.convert(ue.format,ue.colorSpace),Pe=r.convert(ue.type),Fe=b(ue.internalFormat,He,Pe,ue.colorSpace),Ie=ve(R);j&&Ae(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Fe,R.width,R.height):Ae(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,Fe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fe(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(R.depthTexture);ce.__renderTarget=R,(!ce.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let xe=ce.__webglTexture,ue=ve(R);if(R.depthTexture.format===xr)Ae(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(R.depthTexture.format===Sr)Ae(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function be(F){let R=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let ce=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ce){let xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ce.removeEventListener("dispose",xe)};ce.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=ce}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");fe(R.__webglFramebuffer,F)}else if(j){R.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ce]),R.__webglDepthbuffer[ce]===void 0)R.__webglDepthbuffer[ce]=s.createRenderbuffer(),K(R.__webglDepthbuffer[ce],F,!1);else{let xe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),K(R.__webglDepthbuffer,F,!1);else{let ce=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(F,R,j){let ce=n.get(F);R!==void 0&&Q(ce.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&be(F)}function Ee(F){let R=F.texture,j=n.get(F),ce=n.get(R);F.addEventListener("dispose",m);let xe=F.textures,ue=F.isWebGLCubeRenderTarget===!0,He=xe.length>1;if(He||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=R.version,o.memory.textures++),ue){j.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)j.__webglFramebuffer[Pe][Fe]=s.createFramebuffer()}else j.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let Pe=0;Pe<R.mipmaps.length;Pe++)j.__webglFramebuffer[Pe]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(He)for(let Pe=0,Fe=xe.length;Pe<Fe;Pe++){let Ie=n.get(xe[Pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Ae(F)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Pe=0;Pe<xe.length;Pe++){let Fe=xe[Pe];j.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Pe]);let Ie=r.convert(Fe.format,Fe.colorSpace),le=r.convert(Fe.type),Re=b(Fe.internalFormat,Ie,le,Fe.colorSpace,F.isXRRenderTarget===!0),Ye=ve(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Re,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,j.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),K(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),he(s.TEXTURE_CUBE_MAP,R);for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Q(j.__webglFramebuffer[Pe][Fe],F,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else Q(j.__webglFramebuffer[Pe],F,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);x(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Pe=0,Fe=xe.length;Pe<Fe;Pe++){let Ie=xe[Pe],le=n.get(Ie);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),he(s.TEXTURE_2D,Ie),Q(j.__webglFramebuffer,F,Ie,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),x(Ie)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Pe=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ce.__webglTexture),he(Pe,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Q(j.__webglFramebuffer[Fe],F,R,s.COLOR_ATTACHMENT0,Pe,Fe);else Q(j.__webglFramebuffer,F,R,s.COLOR_ATTACHMENT0,Pe,0);x(R)&&p(Pe),t.unbindTexture()}F.depthBuffer&&be(F)}function ie(F){let R=F.textures;for(let j=0,ce=R.length;j<ce;j++){let xe=R[j];if(x(xe)){let ue=M(F),He=n.get(xe).__webglTexture;t.bindTexture(ue,He),p(ue),t.unbindTexture()}}}let pe=[],N=[];function me(F){if(F.samples>0){if(Ae(F)===!1){let R=F.textures,j=F.width,ce=F.height,xe=s.COLOR_BUFFER_BIT,ue=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=n.get(F),Pe=R.length>1;if(Pe)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);let Ie=n.get(R[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ie,0)}s.blitFramebuffer(0,0,j,ce,0,0,j,ce,xe,s.NEAREST),l===!0&&(pe.length=0,N.length=0,pe.push(s.COLOR_ATTACHMENT0+Fe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(pe.push(ue),N.push(ue),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);let Ie=n.get(R[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,Ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let R=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ve(F){return Math.min(i.maxSamples,F.samples)}function Ae(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ye(F){let R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function $e(F,R){let j=F.colorSpace,ce=F.format,xe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==xn&&j!==ui&&(lt.getTransfer(j)===bt?(ce!==Vn||xe!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function Ne(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=De,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ae}function H_(s,e){function t(n,i=ui){let r,o=lt.getTransfer(i);if(n===Fi)return s.UNSIGNED_BYTE;if(n===bu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_p)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vp)return s.BYTE;if(n===yp)return s.SHORT;if(n===To)return s.UNSIGNED_SHORT;if(n===Mu)return s.INT;if(n===Ls)return s.UNSIGNED_INT;if(n===si)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===Mp)return s.ALPHA;if(n===bp)return s.RGB;if(n===Vn)return s.RGBA;if(n===wp)return s.LUMINANCE;if(n===Sp)return s.LUMINANCE_ALPHA;if(n===xr)return s.DEPTH_COMPONENT;if(n===Sr)return s.DEPTH_STENCIL;if(n===Su)return s.RED;if(n===Eu)return s.RED_INTEGER;if(n===Ep)return s.RG;if(n===Tu)return s.RG_INTEGER;if(n===Au)return s.RGBA_INTEGER;if(n===Va||n===Ga||n===Wa||n===Xa)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===ph||n===mh||n===gh||n===xh||n===vh||n===yh||n===_h||n===Mh||n===bh||n===wh||n===Sh||n===Eh||n===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Ah||n===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tp||n===Ch||n===Ih||n===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Xh=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new hn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new qh,x=t.getContextAttributes(),p=null,M=null,b=[],y=[],T=new de,_=null,m=new en;m.viewport=new gt;let P=new en;P.viewport=new gt;let E=[m,P],S=new Xh,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ee=b[H];return ee===void 0&&(ee=new Mo,b[H]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(H){let ee=b[H];return ee===void 0&&(ee=new Mo,b[H]=ee),ee.getGripSpace()},this.getHand=function(H){let ee=b[H];return ee===void 0&&(ee=new Mo,b[H]=ee),ee.getHandSpace()};function A(H){let ee=y.indexOf(H.inputSource);if(ee===-1)return;let Q=b[ee];Q!==void 0&&(Q.update(H.inputSource,H.frame,c||o),Q.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",k);for(let H=0;H<b.length;H++){let ee=y[H];ee!==null&&(y[H]=null,b[H].disconnect(ee))}O=null,I=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",z),i.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ee=null,Q=null,K=null;x.depth&&(K=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Sr:xr,Q=x.stencil?wr:Ls);let fe={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:Vn,type:Fi,depthTexture:new nl(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(H){for(let ee=0;ee<H.removed.length;ee++){let Q=H.removed[ee],K=y.indexOf(Q);K>=0&&(y[K]=null,b[K].disconnect(Q))}for(let ee=0;ee<H.added.length;ee++){let Q=H.added[ee],K=y.indexOf(Q);if(K===-1){for(let be=0;be<b.length;be++)if(be>=y.length){y.push(Q),K=be;break}else if(y[be]===null){y[be]=Q,K=be;break}if(K===-1)break}let fe=b[K];fe&&fe.connect(Q)}}let G=new L,J=new L;function q(H,ee,Q){G.setFromMatrixPosition(ee.matrixWorld),J.setFromMatrixPosition(Q.matrixWorld);let K=G.distanceTo(J),fe=ee.projectionMatrix.elements,be=Q.projectionMatrix.elements,De=fe[14]/(fe[10]-1),Ee=fe[14]/(fe[10]+1),ie=(fe[9]+1)/fe[5],pe=(fe[9]-1)/fe[5],N=(fe[8]-1)/fe[0],me=(be[8]+1)/be[0],ve=De*N,Ae=De*me,ye=K/(-N+me),$e=ye*-N;if(ee.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX($e),H.translateZ(ye),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),fe[10]===-1)H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ne=De+ye,F=Ee+ye,R=ve-$e,j=Ae+(K-$e),ce=ie*Ee/F*Ne,xe=pe*Ee/F*Ne;H.projectionMatrix.makePerspective(R,j,ce,xe,Ne,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function oe(H,ee){ee===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ee.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let ee=H.near,Q=H.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),S.near=P.near=m.near=ee,S.far=P.far=m.far=Q,(O!==S.near||I!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,I=S.far),m.layers.mask=H.layers.mask|2,P.layers.mask=H.layers.mask|4,S.layers.mask=m.layers.mask|P.layers.mask;let K=H.parent,fe=S.cameras;oe(S,K);for(let be=0;be<fe.length;be++)oe(fe[be],K);fe.length===2?q(S,m,P):S.projectionMatrix.copy(m.projectionMatrix),D(H,S,K)};function D(H,ee,Q){Q===null?H.matrix.copy(ee.matrixWorld):(H.matrix.copy(Q.matrixWorld),H.matrix.invert(),H.matrix.multiply(ee.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Z=null;function he(H,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let K=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,K=!0);for(let be=0;be<Q.length;be++){let De=Q[be],Ee=null;if(f!==null)Ee=f.getViewport(De);else{let pe=u.getViewSubImage(d,De);Ee=pe.viewport,be===0&&(e.setRenderTargetTextures(M,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(M))}let ie=E[be];ie===void 0&&(ie=new en,ie.layers.enable(be),ie.viewport=new gt,E[be]=ie),ie.matrix.fromArray(De.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(De.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),be===0&&(S.matrix.copy(ie.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),K===!0&&S.cameras.push(ie)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let be=u.getDepthInformation(Q[0]);be&&be.isValid&&be.texture&&v.init(e,be,i.renderState)}}for(let Q=0;Q<b.length;Q++){let K=y[Q],fe=b[Q];K!==null&&fe!==void 0&&fe.update(K,ee,c||o)}Z&&Z(H,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Me=new Dp;Me.setAnimationLoop(he),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},Rs=new qn,X_=new Xe;function q_(s,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Lp(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,M,b):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===tn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===tn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,y=M.envMapRotation;b&&(x.envMap.value=b,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),x.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Rs)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function c(M,b){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(M,T);let _=e.render.frame;r[M.id]!==_&&(d(M),r[M.id]=_)}function h(M){let b=u();M.__bindingPointIndex=b;let y=s.createBuffer(),T=M.__size,_=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=i[M.id],y=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let _=0,m=y.length;_<m;_++){let P=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,S=P.length;E<S;E++){let O=P[E];if(f(O,_,E,T)===!0){let I=O.__offset,A=Array.isArray(O.value)?O.value:[O.value],z=0;for(let k=0;k<A.length;k++){let G=A[k],J=v(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,I+z,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,b,y,T){let _=M.value,m=b+"_"+y;if(T[m]===void 0)return typeof _=="number"||typeof _=="boolean"?T[m]=_:T[m]=_.clone(),!0;{let P=T[m];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return T[m]=_,!0}else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function g(M){let b=M.uniforms,y=0,T=16;for(let m=0,P=b.length;m<P;m++){let E=Array.isArray(b[m])?b[m]:[b[m]];for(let S=0,O=E.length;S<O;S++){let I=E[S],A=Array.isArray(I.value)?I.value:[I.value];for(let z=0,k=A.length;z<k;z++){let G=A[z],J=v(G),q=y%T,oe=q%J.boundary,D=q+oe;y+=oe,D!==0&&T-D<J.storage&&(y+=T-D),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=J.storage}}}let _=y%T;return _>0&&(y+=T-_),M.__size=y,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function x(M){let b=M.target;b.removeEventListener("dispose",x);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var il=class{constructor(e={}){let{canvas:t=J0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=os,this.toneMappingExposure=1;let y=this,T=!1,_=0,m=0,P=null,E=-1,S=null,O=new gt,I=new gt,A=null,z=new Te(0),k=0,G=t.width,J=t.height,q=1,oe=null,D=null,Z=new gt(0,0,G,J),he=new gt(0,0,G,J),Me=!1,H=new Ro,ee=!1,Q=!1,K=new Xe,fe=new Xe,be=new L,De=new gt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function pe(){return P===null?q:1}let N=n;function me(C,$){return t.getContext(C,$)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fu}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),N===null){let $="webgl2";if(N=me($,C),N===null)throw me($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ve,Ae,ye,$e,Ne,F,R,j,ce,xe,ue,He,Pe,Fe,Ie,le,Re,Ye,et,ke,ft,st,At,W;function Le(){ve=new cy(N),ve.init(),st=new H_(N,ve),Ae=new iy(N,ve,e,st),ye=new B_(N,ve),Ae.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),$e=new dy(N),Ne=new E_,F=new k_(N,ve,ye,Ne,Ae,st,$e),R=new ry(y),j=new ly(y),ce=new yg(N),At=new ty(N,ce),xe=new hy(N,ce,$e,At),ue=new py(N,xe,ce,$e),et=new fy(N,Ae,F),le=new sy(Ne),He=new S_(y,R,j,ve,Ae,At,le),Pe=new q_(y,Ne),Fe=new A_,Ie=new D_(ve),Ye=new ey(y,R,j,ye,ue,f,l),Re=new F_(y,ue,Ae),W=new $_(N,$e,Ae,ye),ke=new ny(N,ve,$e),ft=new uy(N,ve,$e),$e.programs=He.programs,y.capabilities=Ae,y.extensions=ve,y.properties=Ne,y.renderLists=Fe,y.shadowMap=Re,y.state=ye,y.info=$e}Le();let re=new $h(y,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(G,J,!1))},this.getSize=function(C){return C.set(G,J)},this.setSize=function(C,$,te=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,J=$,t.width=Math.floor(C*q),t.height=Math.floor($*q),te===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(G*q,J*q).floor()},this.setDrawingBufferSize=function(C,$,te){G=C,J=$,q=te,t.width=Math.floor(C*te),t.height=Math.floor($*te),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,$,te,ne){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,$,te,ne),ye.viewport(O.copy(Z).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,$,te,ne){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,$,te,ne),ye.scissor(I.copy(he).multiplyScalar(q).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){ye.setScissorTest(Me=C)},this.setOpaqueSort=function(C){oe=C},this.setTransparentSort=function(C){D=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(C=!0,$=!0,te=!0){let ne=0;if(C){let X=!1;if(P!==null){let we=P.texture.format;X=we===Au||we===Tu||we===Eu}if(X){let we=P.texture.type,Ce=we===Fi||we===Ls||we===To||we===wr||we===bu||we===wu,Ve=Ye.getClearColor(),Be=Ye.getClearAlpha(),Ze=Ve.r,rt=Ve.g,Ge=Ve.b;Ce?(g[0]=Ze,g[1]=rt,g[2]=Ge,g[3]=Be,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ze,v[1]=rt,v[2]=Ge,v[3]=Be,N.clearBufferiv(N.COLOR,0,v))}else ne|=N.COLOR_BUFFER_BIT}$&&(ne|=N.DEPTH_BUFFER_BIT),te&&(ne|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Fe.dispose(),Ie.dispose(),Ne.dispose(),R.dispose(),j.dispose(),ue.dispose(),At.dispose(),W.dispose(),He.dispose(),re.dispose(),re.removeEventListener("sessionstart",ia),re.removeEventListener("sessionend",sa),ai.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=$e.autoReset,$=Re.enabled,te=Re.autoUpdate,ne=Re.needsUpdate,X=Re.type;Le(),$e.autoReset=C,Re.enabled=$,Re.autoUpdate=te,Re.needsUpdate=ne,Re.type=X}function Oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let $=C.target;$.removeEventListener("dispose",it),Nt($)}function Nt(C){Ft(C),Ne.remove(C)}function Ft(C){let $=Ne.get(C).programs;$!==void 0&&($.forEach(function(te){He.releaseProgram(te)}),C.isShaderMaterial&&He.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,te,ne,X,we){$===null&&($=Ee);let Ce=X.isMesh&&X.matrixWorld.determinant()<0,Ve=eo(C,$,te,ne,X);ye.setMaterial(ne,Ce);let Be=te.index,Ze=1;if(ne.wireframe===!0){if(Be=xe.getWireframeAttribute(te),Be===void 0)return;Ze=2}let rt=te.drawRange,Ge=te.attributes.position,mt=rt.start*Ze,yt=(rt.start+rt.count)*Ze;we!==null&&(mt=Math.max(mt,we.start*Ze),yt=Math.min(yt,(we.start+we.count)*Ze)),Be!==null?(mt=Math.max(mt,0),yt=Math.min(yt,Be.count)):Ge!=null&&(mt=Math.max(mt,0),yt=Math.min(yt,Ge.count));let Rt=yt-mt;if(Rt<0||Rt===1/0)return;At.setup(X,ne,Ve,te,Be);let qt,xt=ke;if(Be!==null&&(qt=ce.get(Be),xt=ft,xt.setIndex(qt)),X.isMesh)ne.wireframe===!0?(ye.setLineWidth(ne.wireframeLinewidth*pe()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(X.isLine){let We=ne.linewidth;We===void 0&&(We=1),ye.setLineWidth(We*pe()),X.isLineSegments?xt.setMode(N.LINES):X.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else X.isPoints?xt.setMode(N.POINTS):X.isSprite&&xt.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Rn=X._multiDrawCounts,_t=X._multiDrawCount,kt=Be?ce.get(Be).bytesPerElement:1,bi=Ne.get(ne).currentProgram.getUniforms();for(let Ot=0;Ot<_t;Ot++)bi.setValue(N,"_gl_DrawID",Ot),xt.render(We[Ot]/kt,Rn[Ot])}else if(X.isInstancedMesh)xt.renderInstances(mt,Rt,X.count);else if(te.isInstancedBufferGeometry){let We=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Rn=Math.min(te.instanceCount,We);xt.renderInstances(mt,Rt,Rn)}else xt.render(mt,Rt)};function tt(C,$,te){C.transparent===!0&&C.side===ct&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,St(C,$,te),C.side=fi,C.needsUpdate=!0,St(C,$,te),C.side=ct):St(C,$,te)}this.compile=function(C,$,te=null){te===null&&(te=C),p=Ie.get(te),p.init($),b.push(p),te.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==te&&C.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let ne=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Ce=0;Ce<we.length;Ce++){let Ve=we[Ce];tt(Ve,te,X),ne.add(Ve)}else tt(we,te,X),ne.add(we)}),b.pop(),p=null,ne},this.compileAsync=function(C,$,te=null){let ne=this.compile(C,$,te);return new Promise(X=>{function we(){if(ne.forEach(function(Ce){Ne.get(Ce).currentProgram.isReady()&&ne.delete(Ce)}),ne.size===0){X(C);return}setTimeout(we,10)}ve.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Xt=null;function An(C){Xt&&Xt(C)}function ia(){ai.stop()}function sa(){ai.start()}let ai=new Dp;ai.setAnimationLoop(An),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(C){Xt=C,re.setAnimationLoop(C),C===null?ai.stop():ai.start()},re.addEventListener("sessionstart",ia),re.addEventListener("sessionend",sa),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera($),$=re.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,$,P),p=Ie.get(C,b.length),p.init($),b.push(p),fe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H.setFromProjectionMatrix(fe),Q=this.localClippingEnabled,ee=le.init(this.clippingPlanes,Q),x=Fe.get(C,M.length),x.init(),M.push(x),re.enabled===!0&&re.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&yi(we,$,-1/0,y.sortObjects)}yi(C,$,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(oe,D),ie=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ie&&Ye.addToRenderList(x,C),this.info.render.frame++,ee===!0&&le.beginShadows();let te=p.state.shadowsArray;Re.render(te,C,$),ee===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=x.opaque,X=x.transmissive;if(p.setupLights(),$.isArrayCamera){let we=$.cameras;if(X.length>0)for(let Ce=0,Ve=we.length;Ce<Ve;Ce++){let Be=we[Ce];Gs(ne,X,C,Be)}ie&&Ye.render(C);for(let Ce=0,Ve=we.length;Ce<Ve;Ce++){let Be=we[Ce];Vs(x,C,Be,Be.viewport)}}else X.length>0&&Gs(ne,X,C,$),ie&&Ye.render(C),Vs(x,C,$);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,$),At.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ee===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function yi(C,$,te,ne){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){ne&&De.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let Ce=ue.update(C),Ve=C.material;Ve.visible&&x.push(C,Ce,Ve,te,De.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){let Ce=ue.update(C),Ve=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),De.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),De.copy(Ce.boundingSphere.center)),De.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(Ve)){let Be=Ce.groups;for(let Ze=0,rt=Be.length;Ze<rt;Ze++){let Ge=Be[Ze],mt=Ve[Ge.materialIndex];mt&&mt.visible&&x.push(C,Ce,mt,te,De.z,Ge)}}else Ve.visible&&x.push(C,Ce,Ve,te,De.z,null)}}let we=C.children;for(let Ce=0,Ve=we.length;Ce<Ve;Ce++)yi(we[Ce],$,te,ne)}function Vs(C,$,te,ne){let X=C.opaque,we=C.transmissive,Ce=C.transparent;p.setupLightsView(te),ee===!0&&le.setGlobalState(y.clippingPlanes,te),ne&&ye.viewport(O.copy(ne)),X.length>0&&_i(X,$,te),we.length>0&&_i(we,$,te),Ce.length>0&&_i(Ce,$,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Gs(C,$,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new sn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Sn:Fi,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let we=p.state.transmissionRenderTarget[ne.id],Ce=ne.viewport||O;we.setSize(Ce.z,Ce.w);let Ve=y.getRenderTarget();y.setRenderTarget(we),y.getClearColor(z),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ie&&Ye.render(te);let Be=y.toneMapping;y.toneMapping=os;let Ze=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),ee===!0&&le.setGlobalState(y.clippingPlanes,ne),_i(C,te,ne),F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we),ve.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Ge=0,mt=$.length;Ge<mt;Ge++){let yt=$[Ge],Rt=yt.object,qt=yt.geometry,xt=yt.material,We=yt.group;if(xt.side===ct&&Rt.layers.test(ne.layers)){let Rn=xt.side;xt.side=tn,xt.needsUpdate=!0,Jr(Rt,te,ne,qt,xt,We),xt.side=Rn,xt.needsUpdate=!0,rt=!0}}rt===!0&&(F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we))}y.setRenderTarget(Ve),y.setClearColor(z,k),Ze!==void 0&&(ne.viewport=Ze),y.toneMapping=Be}function _i(C,$,te){let ne=$.isScene===!0?$.overrideMaterial:null;for(let X=0,we=C.length;X<we;X++){let Ce=C[X],Ve=Ce.object,Be=Ce.geometry,Ze=ne===null?Ce.material:ne,rt=Ce.group;Ve.layers.test(te.layers)&&Jr(Ve,$,te,Be,Ze,rt)}}function Jr(C,$,te,ne,X,we){C.onBeforeRender(y,$,te,ne,X,we),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(y,$,te,ne,C,we),X.transparent===!0&&X.side===ct&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,y.renderBufferDirect(te,$,ne,X,C,we),X.side=fi,X.needsUpdate=!0,y.renderBufferDirect(te,$,ne,X,C,we),X.side=ct):y.renderBufferDirect(te,$,ne,X,C,we),C.onAfterRender(y,$,te,ne,X,we)}function St(C,$,te){$.isScene!==!0&&($=Ee);let ne=Ne.get(C),X=p.state.lights,we=p.state.shadowsArray,Ce=X.state.version,Ve=He.getParameters(C,X.state,we,$,te),Be=He.getProgramCacheKey(Ve),Ze=ne.programs;ne.environment=C.isMeshStandardMaterial?$.environment:null,ne.fog=$.fog,ne.envMap=(C.isMeshStandardMaterial?j:R).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",it),Ze=new Map,ne.programs=Ze);let rt=Ze.get(Be);if(rt!==void 0){if(ne.currentProgram===rt&&ne.lightsStateVersion===Ce)return Ws(C,Ve),rt}else Ve.uniforms=He.getUniforms(C),C.onBeforeCompile(Ve,y),rt=He.acquireProgram(Ve,Be),Ze.set(Be,rt),ne.uniforms=Ve.uniforms;let Ge=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=le.uniform),Ws(C,Ve),ne.needsLights=Mi(C),ne.lightsStateVersion=Ce,ne.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=rt,ne.uniformsList=null,rt}function Qr(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=yr.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Ws(C,$){let te=Ne.get(C);te.outputColorSpace=$.outputColorSpace,te.batching=$.batching,te.batchingColor=$.batchingColor,te.instancing=$.instancing,te.instancingColor=$.instancingColor,te.instancingMorph=$.instancingMorph,te.skinning=$.skinning,te.morphTargets=$.morphTargets,te.morphNormals=$.morphNormals,te.morphColors=$.morphColors,te.morphTargetsCount=$.morphTargetsCount,te.numClippingPlanes=$.numClippingPlanes,te.numIntersection=$.numClipIntersection,te.vertexAlphas=$.vertexAlphas,te.vertexTangents=$.vertexTangents,te.toneMapping=$.toneMapping}function eo(C,$,te,ne,X){$.isScene!==!0&&($=Ee),F.resetTextureUnits();let we=$.fog,Ce=ne.isMeshStandardMaterial?$.environment:null,Ve=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xn,Be=(ne.isMeshStandardMaterial?j:R).get(ne.envMap||Ce),Ze=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,rt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,yt=!!te.morphAttributes.color,Rt=os;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let qt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,xt=qt!==void 0?qt.length:0,We=Ne.get(ne),Rn=p.state.lights;if(ee===!0&&(Q===!0||C!==S)){let ln=C===S&&ne.id===E;le.setState(ne,C,ln)}let _t=!1;ne.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Rn.state.version||We.outputColorSpace!==Ve||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Be||ne.fog===!0&&We.fog!==we||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==le.numPlanes||We.numIntersection!==le.numIntersection)||We.vertexAlphas!==Ze||We.vertexTangents!==rt||We.morphTargets!==Ge||We.morphNormals!==mt||We.morphColors!==yt||We.toneMapping!==Rt||We.morphTargetsCount!==xt)&&(_t=!0):(_t=!0,We.__version=ne.version);let kt=We.currentProgram;_t===!0&&(kt=St(ne,$,X));let bi=!1,Ot=!1,Un=!1,Ct=kt.getUniforms(),Nn=We.uniforms;if(ye.useProgram(kt.program)&&(bi=!0,Ot=!0,Un=!0),ne.id!==E&&(E=ne.id,Ot=!0),bi||S!==C){ye.buffers.depth.getReversed()?(K.copy(C.projectionMatrix),eg(K),tg(K),Ct.setValue(N,"projectionMatrix",K)):Ct.setValue(N,"projectionMatrix",C.projectionMatrix),Ct.setValue(N,"viewMatrix",C.matrixWorldInverse);let li=Ct.map.cameraPosition;li!==void 0&&li.setValue(N,be.setFromMatrixPosition(C.matrixWorld)),Ae.logarithmicDepthBuffer&&Ct.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ct.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ot=!0,Un=!0)}if(X.isSkinnedMesh){Ct.setOptional(N,X,"bindMatrix"),Ct.setOptional(N,X,"bindMatrixInverse");let ln=X.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ct.setValue(N,"boneTexture",ln.boneTexture,F))}X.isBatchedMesh&&(Ct.setOptional(N,X,"batchingTexture"),Ct.setValue(N,"batchingTexture",X._matricesTexture,F),Ct.setOptional(N,X,"batchingIdTexture"),Ct.setValue(N,"batchingIdTexture",X._indirectTexture,F),Ct.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Ct.setValue(N,"batchingColorTexture",X._colorsTexture,F));let Ki=te.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&et.update(X,te,kt),(Ot||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,Ct.setValue(N,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Nn.envMap.value=Be,Nn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&$.environment!==null&&(Nn.envMapIntensity.value=$.environmentIntensity),Ot&&(Ct.setValue(N,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&ra(Nn,Un),we&&ne.fog===!0&&Pe.refreshFogUniforms(Nn,we),Pe.refreshMaterialUniforms(Nn,ne,q,J,p.state.transmissionRenderTarget[C.id]),yr.upload(N,Qr(We),Nn,F)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(yr.upload(N,Qr(We),Nn,F),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ct.setValue(N,"center",X.center),Ct.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ct.setValue(N,"normalMatrix",X.normalMatrix),Ct.setValue(N,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let ln=ne.uniformsGroups;for(let li=0,Jn=ln.length;li<Jn;li++){let to=ln[li];W.update(to,kt),W.bind(to,kt)}}return kt}function ra(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Mi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,$,te){Ne.get(C.texture).__webglTexture=$,Ne.get(C.depthTexture).__webglTexture=te;let ne=Ne.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){let te=Ne.get(C);te.__webglFramebuffer=$,te.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,te=0){P=C,_=$,m=te;let ne=!0,X=null,we=!1,Ce=!1;if(C){let Be=Ne.get(C);if(Be.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),ne=!1;else if(Be.__webglFramebuffer===void 0)F.setupRenderTarget(C);else if(Be.__hasExternalTextures)F.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ge=C.depthTexture;if(Be.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ce=!0);let rt=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(rt[$])?X=rt[$][te]:X=rt[$],we=!0):C.samples>0&&F.useMultisampledRTT(C)===!1?X=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(rt)?X=rt[te]:X=rt,O.copy(C.viewport),I.copy(C.scissor),A=C.scissorTest}else O.copy(Z).multiplyScalar(q).floor(),I.copy(he).multiplyScalar(q).floor(),A=Me;if(ye.bindFramebuffer(N.FRAMEBUFFER,X)&&ne&&ye.drawBuffers(C,X),ye.viewport(O),ye.scissor(I),ye.setScissorTest(A),we){let Be=Ne.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,te)}else if(Ce){let Be=Ne.get(C.texture),Ze=$||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.__webglTexture,te||0,Ze)}E=-1},this.readRenderTargetPixels=function(C,$,te,ne,X,we,Ce){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ve=Ve[Ce]),Ve){ye.bindFramebuffer(N.FRAMEBUFFER,Ve);try{let Be=C.texture,Ze=Be.format,rt=Be.type;if(!Ae.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ne&&te>=0&&te<=C.height-X&&N.readPixels($,te,ne,X,st.convert(Ze),st.convert(rt),we)}finally{let Be=P!==null?Ne.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,$,te,ne,X,we,Ce){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ve=Ve[Ce]),Ve){let Be=C.texture,Ze=Be.format,rt=Be.type;if(!Ae.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-ne&&te>=0&&te<=C.height-X){ye.bindFramebuffer(N.FRAMEBUFFER,Ve);let Ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),N.readPixels($,te,ne,X,st.convert(Ze),st.convert(rt),0);let mt=P!==null?Ne.get(P).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,mt);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Q0(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.deleteBuffer(Ge),N.deleteSync(yt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,te=0){C.isTexture!==!0&&(go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);let ne=Math.pow(2,-te),X=Math.floor(C.image.width*ne),we=Math.floor(C.image.height*ne),Ce=$!==null?$.x:0,Ve=$!==null?$.y:0;F.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,te,0,0,Ce,Ve,X,we),ye.unbindTexture()},this.copyTextureToTexture=function(C,$,te=null,ne=null,X=0){C.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],$=arguments[2],X=arguments[3]||0,te=null);let we,Ce,Ve,Be,Ze,rt,Ge,mt,yt,Rt=C.isCompressedTexture?C.mipmaps[X]:C.image;te!==null?(we=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,Be=te.min.x,Ze=te.min.y,rt=te.isBox3?te.min.z:0):(we=Rt.width,Ce=Rt.height,Ve=Rt.depth||1,Be=0,Ze=0,rt=0),ne!==null?(Ge=ne.x,mt=ne.y,yt=ne.z):(Ge=0,mt=0,yt=0);let qt=st.convert($.format),xt=st.convert($.type),We;$.isData3DTexture?(F.setTexture3D($,0),We=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(F.setTexture2DArray($,0),We=N.TEXTURE_2D_ARRAY):(F.setTexture2D($,0),We=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let Rn=N.getParameter(N.UNPACK_ROW_LENGTH),_t=N.getParameter(N.UNPACK_IMAGE_HEIGHT),kt=N.getParameter(N.UNPACK_SKIP_PIXELS),bi=N.getParameter(N.UNPACK_SKIP_ROWS),Ot=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Be),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,rt);let Un=C.isDataArrayTexture||C.isData3DTexture,Ct=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Nn=Ne.get(C),Ki=Ne.get($),ln=Ne.get(Nn.__renderTarget),li=Ne.get(Ki.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let Jn=0;Jn<Ve;Jn++)Un&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,X,rt+Jn),C.isDepthTexture?(Ct&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get($).__webglTexture,X,yt+Jn),N.blitFramebuffer(Be,Ze,we,Ce,Ge,mt,we,Ce,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ct?N.copyTexSubImage3D(We,X,Ge,mt,yt+Jn,Be,Ze,we,Ce):N.copyTexSubImage2D(We,X,Ge,mt,yt+Jn,Be,Ze,we,Ce);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ct?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(We,X,Ge,mt,yt,we,Ce,Ve,qt,xt,Rt.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(We,X,Ge,mt,yt,we,Ce,Ve,qt,Rt.data):N.texSubImage3D(We,X,Ge,mt,yt,we,Ce,Ve,qt,xt,Rt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,X,Ge,mt,we,Ce,qt,xt,Rt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,X,Ge,mt,Rt.width,Rt.height,qt,Rt.data):N.texSubImage2D(N.TEXTURE_2D,X,Ge,mt,we,Ce,qt,xt,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,bi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ot),X===0&&$.generateMipmaps&&N.generateMipmap(We),ye.unbindTexture()},this.copyTextureToTexture3D=function(C,$,te=null,ne=null,X=0){return C.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],$=arguments[3],X=arguments[4]||0),go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,te,ne,X)},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&F.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?F.setTextureCube(C,0):C.isData3DTexture?F.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?F.setTexture2DArray(C,0):F.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){_=0,m=0,P=null,ye.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var sl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new L,Ds=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends In{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},or,lo=new L,ar=new L,lr=new L,cr=new de,co=new de,Bp=new Xe,Ca=new L,ho=new L,Ia=new L,Wf=new de,kc=new de,Xf=new de,ls=class extends Bt{constructor(e=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Ds(n,3,0,!1)),or.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Pa(Ca.set(-.5,-.5,0),lr,o,ar,i,r),Pa(ho.set(.5,-.5,0),lr,o,ar,i,r),Pa(Ia.set(.5,.5,0),lr,o,ar,i,r),Wf.set(0,0),kc.set(1,0),Xf.set(1,1);let a=e.ray.intersectTriangle(Ca,ho,Ia,!1,lo);if(a===null&&(Pa(ho.set(-.5,.5,0),lr,o,ar,i,r),kc.set(0,1),a=e.ray.intersectTriangle(Ca,Ia,ho,!1,lo),a===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:ss.getInterpolation(lo,Ca,ho,Ia,Wf,kc,Xf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Pa(s,e,t,n,i,r){cr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(co.x=r*cr.x-i*cr.y,co.y=i*cr.x+r*cr.y):co.copy(cr),s.copy(e),s.x+=co.x,s.y+=co.y,s.applyMatrix4(Bp)}var qf=new L,$f=new gt,Yf=new gt,Y_=new L,Zf=new Xe,La=new L,Hc=new Bn,Kf=new Xe,Vc=new Rr,rl=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zd,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(i),e.ray.intersectsSphere(Hc)!==!1&&(Kf.copy(i).invert(),Vc.copy(e.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$f.fromBufferAttribute(i.attributes.skinIndex,e),Yf.fromBufferAttribute(i.attributes.skinWeight,e),qf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Yf.getComponent(r);if(o!==0){let a=$f.getComponent(r);Zf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Y_.copy(qf).applyMatrix4(Zf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Io=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ol=class extends hn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new Xe,Z_=new Xe,al=class s{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Z_;jf.multiplyMatrices(a,t[r]),jf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ol(t,e,e,Vn,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Io),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},zi=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Xe,Jf=new Xe,Da=[],Qf=new fn,K_=new Xe,uo=new _e,fo=new Bn,Wt=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Qf.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),fo.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),Jf.multiplyMatrices(n,hr),uo.matrixWorld=Jf,uo.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(i*this.count),i,this.count,Su,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Po=class extends In{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new L,cl=new L,ep=new Xe,po=new Rr,Ua=new Bn,Gc=new L,tp=new L,Dr=class extends Bt{constructor(e=new wt,t=new Po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ll.fromBufferAttribute(t,i-1),cl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;ep.copy(i).invert(),po.copy(e.ray).applyMatrix4(ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,x=g-1;v<x;v+=c){let p=h.getX(v),M=h.getX(v+1),b=Na(this,e,po,l,p,M);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),x=h.getX(f),p=Na(this,e,po,l,v,x);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,x=g-1;v<x;v+=c){let p=Na(this,e,po,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Na(this,e,po,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(ll.fromBufferAttribute(o,i),cl.fromBufferAttribute(o,r),t.distanceSqToSegment(ll,cl,Gc,tp)>n)return;Gc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Gc);if(!(l<e.near||l>e.far))return{distance:l,point:tp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var np=new L,ip=new L,hl=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)np.fromBufferAttribute(t,i),ip.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+np.distanceTo(ip);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends Dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends In{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sp=new Xe,Yh=new Rr,Fa=new Bn,Oa=new L,Ns=class extends Bt{constructor(e=new wt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;sp.copy(i).invert(),Yh.copy(e.ray).applyMatrix4(sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let x=c.getX(g);Oa.fromBufferAttribute(u,x),rp(Oa,x,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Oa.fromBufferAttribute(u,g),rp(Oa,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rp(s,e,t,n,i,r,o){let a=Yh.distanceSqToPoint(s);if(a<t){let l=new L;Yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $n=class extends hn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new de:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,l=new Xe;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Qt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends Pn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zh=class extends Lo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ba=new L,Wc=new Du,Xc=new Du,qc=new Du,Do=class extends Pn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ba.subVectors(i[0],i[1]).add(i[0]),c=Ba);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ba.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Wc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,x),Xc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,x),qc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function op(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function j_(s,e){let t=1-s;return t*t*e}function J_(s,e){return 2*(1-s)*s*e}function Q_(s,e){return s*s*e}function bo(s,e,t,n){return j_(s,e)+J_(s,t)+Q_(s,n)}function eM(s,e){let t=1-s;return t*t*t*e}function tM(s,e){let t=1-s;return 3*t*t*s*e}function nM(s,e){return 3*(1-s)*s*s*e}function iM(s,e){return s*s*s*e}function wo(s,e,t,n,i){return eM(s,e)+tM(s,t)+nM(s,n)+iM(s,i)}var dl=class extends Pn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,i.x,r.x,o.x,a.x),wo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kh=class extends Pn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,i.x,r.x,o.x,a.x),wo(e,i.y,r.y,o.y,a.y),wo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Pn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jh=class extends Pn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Pn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,i.x,r.x,o.x),bo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Pn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,i.x,r.x,o.x),bo(e,i.y,r.y,o.y),bo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(op(a,l.x,c.x,h.x,u.x),op(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:Do,CubicBezierCurve:dl,CubicBezierCurve3:Kh,EllipseCurve:Lo,LineCurve:fl,LineCurve3:jh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:gl}),Jh=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xl[i.type]().fromJSON(i))}return this}},Ur=class extends Jh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fl(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new pl(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new dl(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Lo(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Uo=class s extends wt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new de,f=new L,g=new L,v=new L,x=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-x,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){let b=n+M*h*i,y=Math.sin(b),T=Math.cos(b);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*y,u.y=e[_].y,u.z=e[_].x*T,o.push(u.x,u.y,u.z),d.x=M/t,d.y=_/(e.length-1),a.push(d.x,d.y);let m=l[3*_+0]*y,P=l[3*_+1],E=l[3*_+0]*T;c.push(m,P,E)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let y=b+M*e.length,T=y,_=y+e.length,m=y+e.length+1,P=y+1;r.push(T,_,P),r.push(m,P,_)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ln=class s extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class s extends wt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],x=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function M(){let y=new L,T=new L,_=0,m=(t-e)/n;for(let P=0;P<=r;P++){let E=[],S=P/r,O=S*(t-e)+e;for(let I=0;I<=i;I++){let A=I/i,z=A*l+a,k=Math.sin(z),G=Math.cos(z);T.x=O*k,T.y=-S*n+x,T.z=O*G,u.push(T.x,T.y,T.z),y.set(k,m,G).normalize(),d.push(y.x,y.y,y.z),f.push(A,1-S),E.push(g++)}v.push(E)}for(let P=0;P<i;P++)for(let E=0;E<r;E++){let S=v[E][P],O=v[E+1][P],I=v[E+1][P+1],A=v[E][P+1];(e>0||E!==0)&&(h.push(S,O,A),_+=3),(t>0||E!==r-1)&&(h.push(O,I,A),_+=3)}c.addGroup(p,_,0),p+=_}function b(y){let T=g,_=new de,m=new L,P=0,E=y===!0?e:t,S=y===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),g++;let O=g;for(let I=0;I<=i;I++){let z=I/i*l+a,k=Math.cos(z),G=Math.sin(z);m.x=E*G,m.y=x*S,m.z=E*k,u.push(m.x,m.y,m.z),d.push(0,S,0),_.x=k*.5+.5,_.y=G*.5*S+.5,f.push(_.x,_.y),g++}for(let I=0;I<i;I++){let A=T+I,z=O+I;y===!0?h.push(z,z+1,A):h.push(z+1,z,A),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cs=class s extends ut{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qh=class s extends wt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new L,y=new L,T=new L;for(let _=0;_<t.length;_+=3)f(t[_+0],b),f(t[_+1],y),f(t[_+2],T),l(b,y,T,M)}function l(M,b,y,T){let _=T+1,m=[];for(let P=0;P<=_;P++){m[P]=[];let E=M.clone().lerp(y,P/_),S=b.clone().lerp(y,P/_),O=_-P;for(let I=0;I<=O;I++)I===0&&P===_?m[P][I]=E:m[P][I]=E.clone().lerp(S,I/O)}for(let P=0;P<_;P++)for(let E=0;E<2*(_-P)-1;E++){let S=Math.floor(E/2);E%2===0?(d(m[P][S+1]),d(m[P+1][S]),d(m[P][S])):(d(m[P][S+1]),d(m[P+1][S+1]),d(m[P+1][S]))}}function c(M){let b=new L;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new L;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=x(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],T=o[M+4],_=Math.max(b,y,T),m=Math.min(b,y,T);_>.9&&m<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let M=new L,b=new L,y=new L,T=new L,_=new de,m=new de,P=new de;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),_.set(o[S+0],o[S+1]),m.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),T.copy(M).add(b).add(y).divideScalar(3);let O=x(T);v(_,S+0,M,O),v(m,S+2,b,O),v(P,S+4,y,O)}}function v(M,b,y,T){T<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=T/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var No=class extends Ur{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ur().fromJSON(i))}return this}},sM={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=cM(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Fo(r,o,t,a,l,f,0),o}};function zp(s,e,t,n,i){let r,o;if(i===_M(s,e,t,n)>0)for(r=e;r<t;r+=n)o=ap(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=ap(r,s[r],s[r+1],o);return o&&Pl(o,o.next)&&(Bo(o),o=o.next),o}function Fs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Pl(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&pM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?oM(s,n,i,r):rM(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Bo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=aM(Fs(s),e,t),Fo(s,e,t,n,i,r,2)):o===2&&lM(s,e,t,n,i,r):Fo(Fs(s),e,t,n,i,r,1);break}}}function rM(s){let e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&mr(i,a,r,l,o,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function oM(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ht(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,x=h>u?h>d?h:d:u>d?u:d,p=eu(f,g,e,t,n),M=eu(v,x,e,t,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=x&&b!==i&&b!==o&&mr(a,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=x&&y!==i&&y!==o&&mr(a,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=x&&b!==i&&b!==o&&mr(a,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=x&&y!==i&&y!==o&&mr(a,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function aM(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Pl(i,r)&&kp(i,n,n.next,r)&&Oo(i,r)&&Oo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Bo(n),Bo(n.next),n=s=r),n=n.next}while(n!==s);return Fs(n)}function lM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xM(o,a)){let l=Hp(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Fo(o,e,t,n,i,r,0),Fo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function cM(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=zp(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(gM(c));for(i.sort(hM),r=0;r<i.length;r++)t=uM(i[r],t);return t}function hM(s,e){return s.x-e.x}function uM(s,e){let t=dM(s,e);if(!t)return e;let n=Hp(t,s);return Fs(n,n.next),Fs(t,t.next)}function dM(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&mr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Oo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&fM(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function fM(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function pM(s,e,t,n){let i=s;do i.z===0&&(i.z=eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,mM(i)}function mM(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function eu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function gM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function mr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function xM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vM(s,e)&&(Oo(s,e)&&Oo(e,s)&&yM(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||Pl(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Pl(s,e){return s.x===e.x&&s.y===e.y}function kp(s,e,t,n){let i=ka(Ht(s,e,t)),r=ka(Ht(s,e,n)),o=ka(Ht(t,n,s)),a=ka(Ht(t,n,e));return!!(i!==r&&o!==a||i===0&&za(s,t,e)||r===0&&za(s,n,e)||o===0&&za(t,s,n)||a===0&&za(t,e,n))}function za(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ka(s){return s>0?1:s<0?-1:0}function vM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&kp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Oo(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function yM(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Hp(s,e){let t=new tu(s.i,s.x,s.y),n=new tu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ap(s,e,t,n){let i=new tu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _M(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var So=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];lp(e),cp(n,e);let o=e.length;t.forEach(lp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,cp(n,t[l]);let a=sM.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function cp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var vl=class s extends wt{constructor(e=new No([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:MM,b,y=!1,T,_,m,P;p&&(b=p.getSpacedPoints(h),y=!0,d=!1,T=p.computeFrenetFrames(h,!1),_=new L,m=new L,P=new L),d||(x=0,f=0,g=0,v=0);let E=a.extractPoints(c),S=E.shape,O=E.holes;if(!So.isClockWise(S)){S=S.reverse();for(let ie=0,pe=O.length;ie<pe;ie++){let N=O[ie];So.isClockWise(N)&&(O[ie]=N.reverse())}}let A=So.triangulateShape(S,O),z=S;for(let ie=0,pe=O.length;ie<pe;ie++){let N=O[ie];S=S.concat(N)}function k(ie,pe,N){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(pe,N)}let G=S.length,J=A.length;function q(ie,pe,N){let me,ve,Ae,ye=ie.x-pe.x,$e=ie.y-pe.y,Ne=N.x-ie.x,F=N.y-ie.y,R=ye*ye+$e*$e,j=ye*F-$e*Ne;if(Math.abs(j)>Number.EPSILON){let ce=Math.sqrt(R),xe=Math.sqrt(Ne*Ne+F*F),ue=pe.x-$e/ce,He=pe.y+ye/ce,Pe=N.x-F/xe,Fe=N.y+Ne/xe,Ie=((Pe-ue)*F-(Fe-He)*Ne)/(ye*F-$e*Ne);me=ue+ye*Ie-ie.x,ve=He+$e*Ie-ie.y;let le=me*me+ve*ve;if(le<=2)return new de(me,ve);Ae=Math.sqrt(le/2)}else{let ce=!1;ye>Number.EPSILON?Ne>Number.EPSILON&&(ce=!0):ye<-Number.EPSILON?Ne<-Number.EPSILON&&(ce=!0):Math.sign($e)===Math.sign(F)&&(ce=!0),ce?(me=-$e,ve=ye,Ae=Math.sqrt(R)):(me=ye,ve=$e,Ae=Math.sqrt(R/2))}return new de(me/Ae,ve/Ae)}let oe=[];for(let ie=0,pe=z.length,N=pe-1,me=ie+1;ie<pe;ie++,N++,me++)N===pe&&(N=0),me===pe&&(me=0),oe[ie]=q(z[ie],z[N],z[me]);let D=[],Z,he=oe.concat();for(let ie=0,pe=O.length;ie<pe;ie++){let N=O[ie];Z=[];for(let me=0,ve=N.length,Ae=ve-1,ye=me+1;me<ve;me++,Ae++,ye++)Ae===ve&&(Ae=0),ye===ve&&(ye=0),Z[me]=q(N[me],N[Ae],N[ye]);D.push(Z),he=he.concat(Z)}for(let ie=0;ie<x;ie++){let pe=ie/x,N=f*Math.cos(pe*Math.PI/2),me=g*Math.sin(pe*Math.PI/2)+v;for(let ve=0,Ae=z.length;ve<Ae;ve++){let ye=k(z[ve],oe[ve],me);K(ye.x,ye.y,-N)}for(let ve=0,Ae=O.length;ve<Ae;ve++){let ye=O[ve];Z=D[ve];for(let $e=0,Ne=ye.length;$e<Ne;$e++){let F=k(ye[$e],Z[$e],me);K(F.x,F.y,-N)}}}let Me=g+v;for(let ie=0;ie<G;ie++){let pe=d?k(S[ie],he[ie],Me):S[ie];y?(m.copy(T.normals[0]).multiplyScalar(pe.x),_.copy(T.binormals[0]).multiplyScalar(pe.y),P.copy(b[0]).add(m).add(_),K(P.x,P.y,P.z)):K(pe.x,pe.y,0)}for(let ie=1;ie<=h;ie++)for(let pe=0;pe<G;pe++){let N=d?k(S[pe],he[pe],Me):S[pe];y?(m.copy(T.normals[ie]).multiplyScalar(N.x),_.copy(T.binormals[ie]).multiplyScalar(N.y),P.copy(b[ie]).add(m).add(_),K(P.x,P.y,P.z)):K(N.x,N.y,u/h*ie)}for(let ie=x-1;ie>=0;ie--){let pe=ie/x,N=f*Math.cos(pe*Math.PI/2),me=g*Math.sin(pe*Math.PI/2)+v;for(let ve=0,Ae=z.length;ve<Ae;ve++){let ye=k(z[ve],oe[ve],me);K(ye.x,ye.y,u+N)}for(let ve=0,Ae=O.length;ve<Ae;ve++){let ye=O[ve];Z=D[ve];for(let $e=0,Ne=ye.length;$e<Ne;$e++){let F=k(ye[$e],Z[$e],me);y?K(F.x,F.y+b[h-1].y,b[h-1].x+N):K(F.x,F.y,u+N)}}}H(),ee();function H(){let ie=i.length/3;if(d){let pe=0,N=G*pe;for(let me=0;me<J;me++){let ve=A[me];fe(ve[2]+N,ve[1]+N,ve[0]+N)}pe=h+x*2,N=G*pe;for(let me=0;me<J;me++){let ve=A[me];fe(ve[0]+N,ve[1]+N,ve[2]+N)}}else{for(let pe=0;pe<J;pe++){let N=A[pe];fe(N[2],N[1],N[0])}for(let pe=0;pe<J;pe++){let N=A[pe];fe(N[0]+G*h,N[1]+G*h,N[2]+G*h)}}n.addGroup(ie,i.length/3-ie,0)}function ee(){let ie=i.length/3,pe=0;Q(z,pe),pe+=z.length;for(let N=0,me=O.length;N<me;N++){let ve=O[N];Q(ve,pe),pe+=ve.length}n.addGroup(ie,i.length/3-ie,1)}function Q(ie,pe){let N=ie.length;for(;--N>=0;){let me=N,ve=N-1;ve<0&&(ve=ie.length-1);for(let Ae=0,ye=h+x*2;Ae<ye;Ae++){let $e=G*Ae,Ne=G*(Ae+1),F=pe+me+$e,R=pe+ve+$e,j=pe+ve+Ne,ce=pe+me+Ne;be(F,R,j,ce)}}}function K(ie,pe,N){l.push(ie),l.push(pe),l.push(N)}function fe(ie,pe,N){De(ie),De(pe),De(N);let me=i.length/3,ve=M.generateTopUV(n,i,me-3,me-2,me-1);Ee(ve[0]),Ee(ve[1]),Ee(ve[2])}function be(ie,pe,N,me){De(ie),De(pe),De(me),De(pe),De(N),De(me);let ve=i.length/3,Ae=M.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);Ee(Ae[0]),Ee(Ae[1]),Ee(Ae[3]),Ee(Ae[1]),Ee(Ae[2]),Ee(Ae[3])}function De(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function Ee(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new xl[i.type]().fromJSON(i)),new s(n,e.options)}},MM={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-g),new de(v,1-p)]:[new de(a,1-l),new de(h,1-u),new de(f,1-g),new de(x,1-p)]}};function bM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ri=class s extends Qh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var oi=class s extends wt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new L,g=new de;for(let v=0;v<=i;v++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){let x=v*(n+1);for(let p=0;p<n;p++){let M=p+x,b=M,y=M+n+1,T=M+n+2,_=M+1;a.push(b,y,_),a.push(y,T,_)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zt=class s extends wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],v=[],x=[];for(let p=0;p<=n;p++){let M=[],b=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let _=T/t;u.x=-e*Math.cos(i+_*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+_*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),x.push(_+y,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],y=h[p][M],T=h[p+1][M],_=h[p+1][M+1];(p!==0||o>0)&&f.push(b,y,_),(p!==n-1||l<Math.PI)&&f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class s extends wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let v=g/i*r,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let v=(i+1)*f+g-1,x=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;o.push(v,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yl=class s extends wt{constructor(e=new ml(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new de,h=new L,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function v(){for(let b=0;b<t;b++)x(b);x(r===!1?t:0),M(),p()}function x(b){h=e.getPointAt(b/t,h);let y=o.normals[b],T=o.binormals[b];for(let _=0;_<=i;_++){let m=_/i*Math.PI*2,P=Math.sin(m),E=-Math.cos(m);l.x=E*y.x+P*T.x,l.y=E*y.y+P*T.y,l.z=E*y.z+P*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=i;y++){let T=(i+1)*(b-1)+(y-1),_=(i+1)*b+(y-1),m=(i+1)*b+y,P=(i+1)*(b-1)+y;g.push(T,_,P),g.push(_,m,P)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=i;y++)c.x=b/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new xl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _l=class extends Ut{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Qe=class extends In{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Qe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ha(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function SM(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function hp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Vp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var hs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fr:r=e,a=2*t-n;break;case $a:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fr:o=e,l=2*n-t;break;case $a:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,x=v*g,p=-d*x+2*d*v-d*g,M=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*x+(1.5+f)*v+.5*g,y=f*x-f*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[c+T]+b*o[l+T]+y*o[u+T];return r}},Ml=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},iu=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&wM(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Tr;var us=class extends Yn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Er;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Yn{};bl.prototype.ValueTypeName="color";var ki=class extends Yn{};ki.prototype.ValueTypeName="number";var su=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hi=class extends Yn{InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Yn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Er;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Yn{};Vi.prototype.ValueTypeName="vector";var Nr=class{constructor(e="",t=-1,n=[],i=Cu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(TM(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=SM(l);l=hp(l,1,h),c=hp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,v){if(f.length!==0){let x=[],p=[];Vp(f,x,p,g),x.length!==0&&v.push(new u(d,x,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let x=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let b=d[g];x.push(b.time),p.push(b.morphTarget===v?1:0)}i.push(new ki(".morphTargetInfluence["+v+"]",x,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Vi,f+".position",d,"pos",i),n(Hi,f+".quaternion",d,"rot",i),n(Vi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function EM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return bl;case"quaternion":return Hi;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function TM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=EM(s.type);if(s.times===void 0){let t=[],n=[];Vp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var rs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},zo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},AM=new zo,Gi=class{constructor(e){this.manager=e!==void 0?e:AM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},ru=class extends Error{constructor(e,t){super(e),this.response=t}},ko=class extends Gi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,x=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let _=0,m=h.length;_<m;_++){let P=h[_];P.onProgress&&P.onProgress(T)}p.enqueue(y),M()}},b=>{p.error(b)})}}});return new Response(x)}else throw new ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{rs.add(e,c);let h=Ci[e];delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ou=class extends Gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ao("img");function l(){h(),rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Fr=class extends Gi{constructor(e){super(e)}load(e,t,n,i){let r=new hn,o=new ou(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Or=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wl=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$c=new Xe,up=new L,dp=new L,Ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;up.setFromMatrixPosition(e.matrixWorld),t.position.copy(up),dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dp),t.updateMatrixWorld(),$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},au=class extends Ho{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sl=class extends Or{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fp=new Xe,mo=new L,Yc=new L,lu=class extends Ho{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),Yc.copy(n.position),Yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yc),n.updateMatrixWorld(),i.makeTranslation(-mo.x,-mo.y,-mo.z),fp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fp)}},El=class extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cu=class extends Ho{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Tl=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(e,l),r.manager.itemStart(e)}};var zr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pp(){return performance.now()}var hu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Je.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Je.multiplyQuaternionsFlat(e,o,e,t,e,n),Je.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Uu="\\[\\]\\.:\\/",RM=new RegExp("["+Uu+"]","g"),Nu="[^"+Uu+"]",CM="[^"+Uu.replace("\\.","")+"]",IM=/((?:WC+[\/:])*)/.source.replace("WC",Nu),PM=/(WCOD+)?/.source.replace("WCOD",CM),LM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),DM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),UM=new RegExp("^"+IM+PM+LM+DM+"$"),NM=["material","materials","bones","map"],uu=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(RM,"")}static parseTrackName(e){let t=UM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);NM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=uu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var du=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:dr,endingEnd:dr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=S0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case T0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Cu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===E0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ru){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=fr,i.endingEnd=fr):(e?i.endingStart=this.zeroSlopeAtStart?fr:dr:i.endingStart=$a,t?i.endingEnd=this.zeroSlopeAtEnd?fr:dr:i.endingEnd=$a)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},FM=new Float32Array(1),ps=class extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;g=new hu(Dt.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ml(new Float32Array(2),new Float32Array(2),1,FM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Nr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Cu),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new du(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Nr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fu);function Xi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new wt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=Gp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Fu(s,e){if(e===Ap)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Go||e===Rl){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Go)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Xo=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);o=fs.resolveURL(c,this.path)}else o=fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ko(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yp){try{o[dt.KHR_BINARY_GLTF]=new sd(e)}catch(u){i&&i(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new Hu;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new rd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new od;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new ad;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function OM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Br(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new El(h),c.distance=u;break;case"spot":c=new Sl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Hu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ed=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},td=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nd=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},id=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new Xe,x=new L,p=new Je,M=new L(1,1,1),b=new Wt(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,v.compose(x,p,M));for(let y in l)if(y==="_COLOR_0"){let T=l[y];b.instanceColor=new zi(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Bt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Yp="glTF",Wo=12,Wp={JSON:1313821514,BIN:5130562},sd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wo,r=new DataView(e,Wo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Wp.JSON){let c=new Uint8Array(e,Wo+o,a);this.content=n.decode(c)}else if(l===Wp.BIN){let c=Wo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=cd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=cd[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Hr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],x=l[g];x!==void 0&&(v.normalized=x)}u(f)},a,c,xn,d)})})}},od=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ad=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Ll=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,x=-2*f+3*d,p=f-d,M=1-x,b=p-d+u;for(let y=0;y!==a;y++){let T=o[v+y+a],_=o[v+y+l]*h,m=o[g+y+a],P=o[g+y]*h;r[y]=M*T+b*_+x*m+p*P}return r}},BM=new Je,ld=class extends Ll{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return BM.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xp={9728:nn,9729:Cn,9984:_u,9985:vo,9986:ur,9987:di},qp={33071:Li,33648:Eo,10497:Ni},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zM={CUBICSPLINE:void 0,LINEAR:Tr,STEP:Er},Bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function Bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function VM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GM(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zu(t.attributes):e=s.indices+":"+zu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+zu(s.targets[n]);return e}function zu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var XM=new Xe,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new OM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Fr(this.options.manager):this.textureLoader=new Tl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ko(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bs(r,a,i),qi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(fs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ou[i.type],a=Hr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ou[i.type],c=Hr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,x;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(M);b||(v=new c(a,p*f,i.count*f/h),b=new Lr(v,f/h),t.cache.add(M,b)),x=new Ds(b,l,d%f/h,g)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),x=new Tt(v,l,g);if(i.sparse!==void 0){let p=Ou.SCALAR,M=Hr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new M(o[1],b,i.sparse.count*p),_=new c(o[2],y,i.sparse.count*l);a!==null&&(x=new Tt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let m=0,P=T.length;m<P;m++){let E=T[m];if(x.setX(E,_[m*l]),l>=2&&x.setY(E,_[m*l+1]),l>=3&&x.setZ(E,_[m*l+2]),l>=4&&x.setW(E,_[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Xp[d.magFilter]||Cn,h.minFilter=Xp[d.minFilter]||di,h.wrapS=qp[d.wrapS]||Ni,h.wrapT=qp[d.wrapT]||Ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==Cn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let x=new hn(v);x.needsUpdate=!0,d(x)}),t.load(fs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),qi(u,o),u.userData.mimeType=o.mimeType||WM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Us,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Po,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=i[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ct);let h=r.alphaMode||Bu.OPAQUE;if(h===Bu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Bu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pn){let u=r.emissiveFactor;a.emissive=new Te().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),qi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bs(i,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return $p(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=GM(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$p(new wt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?kM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],x=o[f],p,M=c[f];if(x.mode===Kn.TRIANGLES||x.mode===Kn.TRIANGLE_STRIP||x.mode===Kn.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new rl(v,M):new _e(v,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===Kn.TRIANGLE_STRIP?p.geometry=Fu(p.geometry,Rl):x.mode===Kn.TRIANGLE_FAN&&(p.geometry=Fu(p.geometry,Go));else if(x.mode===Kn.LINES)p=new hl(v,M);else if(x.mode===Kn.LINE_STRIP)p=new Dr(v,M);else if(x.mode===Kn.LINE_LOOP)p=new ul(v,M);else if(x.mode===Kn.POINTS)p=new Ns(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&VM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),x.extensions&&Bs(i,p,x),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Bs(i,u[0],r),u[0];let d=new ht;r.extensions&&Bs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new as(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new al(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],v=f.target,x=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],x=u[4],p=[];for(let M=0,b=d.length;M<b;M++){let y=d[M],T=f[M],_=g[M],m=v[M],P=x[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let E=n._createAnimationTracks(y,T,_,m,P);if(E)for(let S=0;S<E.length;S++)p.push(E[S])}return new Nr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,XM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Io:c.length>1?h=new ht:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),qi(h,r),r.extensions&&Bs(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),qi(r,n),n.extensions&&Bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof In||d instanceof hn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ms[r.path]===ms.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ms[r.path]){case ms.weights:c=ki;break;case ms.rotation:c=Hi;break;case ms.position:case ms.scale:c=Vi;break;default:switch(n.itemSize){case 1:c=ki;break;case 2:case 3:default:c=Vi;break}break}let h=i.interpolation!==void 0?zM[i.interpolation]:Tr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ms[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Hi?ld:Ll;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qM(s,e,t){let n=e.attributes,i=new fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=hd(Hr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=hd(Hr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function $p(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=cd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),qi(s,e),qM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?HM(s,e.targets,t):s})}var qo=class s extends _e{constructor(){let e=s.SkyShader,t=new Ut({name:e.name,uniforms:Zn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:tn,depthWrite:!1});super(new Vt(1,1,1),t),this.isSky=!0}};qo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},up:{value:new L(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var je=20,$i=1.6,dd=15,Gr=.85,Ul=.45,$o=2.2,fd=s=>({r:je+$i+s*Gr+Gr*.5,y:$o+s*Ul}),Dl=0;function Zp(s,e,t,n){let i=s.load(e);return i.wrapS=i.wrapT=Ni,i.repeat.set(t[0],t[1]),i.anisotropy=8,n&&(i.colorSpace=Pt),i}function Vr(s,e,t,n={}){return new Qe({map:Zp(s,`textures/${e}_diff.jpg`,t,!0),normalMap:Zp(s,`textures/${e}_nor_gl.jpg`,t,!1),roughness:.9,metalness:0,...n})}function Kp(s,e,t,n){let i=new ht;s.add(i);let r=new qo;r.scale.setScalar(1500);let o=r.material.uniforms;o.turbidity.value=7,o.rayleigh.value=2.4,o.mieCoefficient.value=.006,o.mieDirectionalG.value=.86;let a=new L().setFromSphericalCoords(1,pt.degToRad(83),pt.degToRad(215));o.sunPosition.value.copy(a),s.add(r);let l=new Ir(e),c=new Pr,h=r.clone();c.add(h);let u=new _e(new Zt(500,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new pn({color:7031344,side:tn}));c.add(u),s.environment=l.fromScene(c,.02).texture,s.environmentIntensity=.55,s.fog=new sl(15317386,90,420);let d=new Br(16763286,3.4),f=new L().setFromSphericalCoords(1,pt.degToRad(57),pt.degToRad(215));d.position.copy(f).multiplyScalar(80),d.castShadow=!0;let g=n.high?4096:2048;d.shadow.mapSize.set(g,g);let v=d.shadow.camera;v.left=-42,v.right=42,v.top=42,v.bottom=-42,v.near=20,v.far=170,d.shadow.bias=-4e-4,d.shadow.normalBias=.04,s.add(d,d.target),s.add(new wl(12375295,11892810,.75));let x=Vr(t,"red_sand",[14,14],{color:new Te().setRGB(1.2,1.18,.82),roughness:1,normalScale:new de(.8,.8)}),p=new _e(new Ln(je+$i+.2,128),x);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,i.add(p);for(let Ie of[je-7,je-9.5]){let le=new _e(new oi(Ie-.07,Ie+.07,160),new Qe({color:16052198,roughness:1,transparent:!0,opacity:.55,polygonOffset:!0,polygonOffsetFactor:-2}));le.rotation.x=-Math.PI/2,le.position.y=.004,le.receiveShadow=!0,i.add(le)}let M=Vr(t,"weathered_planks",[40,1],{color:10492956,roughness:.75,side:ct}),b=1.65/je,y=Math.PI/2+b,T=Math.PI*2-2*b,_=new _e(new ut(je,je,1.5,160,1,!0,y,T),M);_.position.y=.75,_.castShadow=_.receiveShadow=!0,i.add(_);let m=new _e(new ut(je+.12,je+.12,.12,160,1,!0,y,T),new Qe({color:15852224,roughness:.6,side:ct}));m.position.y=1.5,i.add(m);let P=new _e(new oi(je-.02,je+.14,160,1,b,T),m.material);P.rotation.x=-Math.PI/2,P.position.y=1.56,i.add(P);let E=new _e(new ut(je-.16,je-.16,.09,160,1,!0,y,T),new Qe({color:15852224,roughness:.7,side:ct}));E.position.y=.4,i.add(E);let S=[];for(let Ie of[Math.PI*.5,Math.PI,Math.PI*1.5,Math.PI*.25,Math.PI*1.25]){let le=new _e(new Vt(1.9,1.55,.14),Vr(t,"weathered_planks",[1.5,1],{color:10492956,roughness:.75}));le.position.set(Math.cos(Ie)*(je-.8),.78,Math.sin(Ie)*(je-.8)),le.lookAt(0,.78,0),le.castShadow=le.receiveShadow=!0,i.add(le),S.push({x:le.position.x,z:le.position.z,tx:-Math.sin(Ie),tz:Math.cos(Ie)});let Re=new _e(new Vt(1.95,.1,.18),m.material);Re.position.copy(le.position),Re.position.y=1.58,Re.quaternion.copy(le.quaternion),i.add(Re)}let O=new ht;O.position.set(Math.cos(Dl)*je,0,Math.sin(Dl)*je),O.lookAt(0,0,0);let I=Vr(t,"weathered_planks",[1.2,1],{color:8197140,roughness:.8}),A=[];for(let Ie of[-1,1]){let le=new ht;le.position.x=Ie*1.6,O.add(le);let Re=new _e(new Vt(1.6,1.6,.12),I);Re.position.set(-Ie*.8,.8,.02),Re.castShadow=!0,le.add(Re),A.push({pivot:le,s:Ie})}let z=new _e(new Lt(3.2,1.6),new pn({color:1181702}));z.position.set(0,.8,-.3),O.add(z),i.add(O);let k=Vr(t,"white_plaster_rough_01",[60,6],{color:15984335,roughness:.95,side:ct}),G=[new de(je+$i,0),new de(je+$i,$o)];for(let Ie=0;Ie<dd;Ie++){let le=je+$i+Ie*Gr,Re=$o+Ie*Ul;G.push(new de(le+Gr,Re),new de(le+Gr,Re+Ul))}let J=je+$i+dd*Gr,q=$o+dd*Ul;G.push(new de(J+.6,q));let oe=new _e(new Uo(G,160),k);oe.castShadow=oe.receiveShadow=!0,i.add(oe);let D=new _e(new ut(je+$i-.01,je+$i-.01,.5,160,1,!0),new Qe({color:9313051,roughness:.8,side:ct}));D.position.y=$o-.25,i.add(D);let Z=new _e(new oi(je,je+$i,160),new Qe({color:10250821,roughness:1}));Z.rotation.x=-Math.PI/2,Z.position.y=.01,Z.receiveShadow=!0,i.add(Z);let he=56,Me=J+.3,H=4.2,ee=2*Math.PI*Me/he+.05,Q=new No;Q.moveTo(-ee/2,0),Q.lineTo(ee/2,0),Q.lineTo(ee/2,H),Q.lineTo(-ee/2,H),Q.closePath();let K=ee*.34,fe=H*.55,be=new Ur;be.moveTo(-K,.35),be.lineTo(-K,fe),be.absarc(0,fe,K,Math.PI,0,!0),be.lineTo(K,.35),be.closePath(),Q.holes.push(be);let De=new vl(Q,{depth:.5,bevelEnabled:!1,curveSegments:10}),Ee=Vr(t,"red_brick_03",[.5,.5],{color:16762792,roughness:.9}),ie=new Wt(De,Ee,he),pe=new Xe,N=new Je,me=new L,ve=new L(1,1,1);for(let Ie=0;Ie<he;Ie++){let le=Ie/he*Math.PI*2;me.set(Math.cos(le)*Me,q,Math.sin(le)*Me),N.setFromAxisAngle(new L(0,1,0),-le-Math.PI/2),ie.setMatrixAt(Ie,pe.compose(me,N,ve))}ie.castShadow=ie.receiveShadow=!0,i.add(ie);let Ae=new _e(new Uo([new de(Me-.6,q+H),new de(Me+3.4,q+H+1.1),new de(Me+3.6,q+H+.9)],160),new Qe({color:10177068,roughness:.85,side:ct}));Ae.castShadow=Ae.receiveShadow=!0,i.add(Ae);let ye=new _e(new ut(Me+3,Me+3,H+1,120,1,!0),Ee.clone());ye.material.map=ye.material.map.clone(),ye.material.map.repeat.set(70,3),ye.material.normalMap=ye.material.normalMap.clone(),ye.material.normalMap.repeat.set(70,3),ye.material.side=tn,ye.material.color.set(14262400),ye.position.y=q+(H+1)/2,i.add(ye);let $e=new _e(new oi(J,Me+3,120),k);$e.rotation.x=-Math.PI/2,$e.position.y=q+.01,$e.receiveShadow=!0,i.add($e);let Ne=28,F=new Lt(1.6,1,12,6);F.translate(.8,0,0);let R=new Qe({roughness:.8,side:ct}),j={uTime:{value:0}};R.onBeforeCompile=Ie=>{Ie.uniforms.uTime=j.uTime,Ie.vertexShader=`uniform float uTime;
`+Ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.17;
      float k = uv.x;
      transformed.z += (sin(uTime * 5.0 - uv.x * 6.0 + ph) * 0.22 + sin(uTime * 8.3 - uv.x * 9.0 + ph) * 0.06) * k;
      transformed.y += sin(uTime * 3.0 - uv.x * 4.0 + ph) * 0.05 * k;`)};let ce=new Wt(F,R,Ne),xe=new ut(.04,.05,3.2,6);xe.translate(0,1.6,0);let ue=new Wt(xe,new Qe({color:14272416,metalness:.6,roughness:.4}),Ne),He=[11735583,15906565,16183783,11735583,937106,15906565],Pe=new Je().setFromAxisAngle(new L(0,1,0),.6);for(let Ie=0;Ie<Ne;Ie++){let le=Ie/Ne*Math.PI*2+.05,Re=Me+1.4,Ye=q+H+.8;me.set(Math.cos(le)*Re,Ye,Math.sin(le)*Re),ue.setMatrixAt(Ie,pe.compose(me,new Je,ve)),me.y+=2.6,ce.setMatrixAt(Ie,pe.compose(me,Pe,ve)),ce.setColorAt(Ie,new Te(He[Ie%He.length]))}ce.castShadow=!0,i.add(ce,ue);let Fe=new _e(new Ln(600,32),new Qe({color:9398853,roughness:1}));return Fe.rotation.x=-Math.PI/2,Fe.position.y=-.05,i.add(Fe),{group:i,sun:d,sunDir:f,doors:A,burladeros:S,update(Ie){j.uTime.value=Ie},setToril(Ie){for(let le of A)le.target=Ie?le.s*1.9:0},animateToril(Ie){for(let le of A){let Re=le.target||0;le.pivot.rotation.y+=(Re-le.pivot.rotation.y)*Math.min(1,Ie*4)}},torilPos:new L(Math.cos(Dl)*(je+1.5),0,Math.sin(Dl)*(je+1.5))}}function pd(s,e,t,n){let i=s.scene,r=s.animations.find(g=>e.test(g.name));if(r){let g=new ps(i);g.clipAction(r).play(),g.setTime(t)}i.updateMatrixWorld(!0);let o=[],a=[],l=[],c=new L;i.traverse(g=>{if(!g.isMesh)return;g.isSkinnedMesh&&g.skeleton.update();let v=g.geometry,x=v.index,p=v.attributes.color,M=x?x.count:v.attributes.position.count,b=Array.isArray(g.material)?g.material:[g.material],y=v.groups.length?v.groups:[{start:0,count:M,materialIndex:0}];for(let T of y){let _=b[T.materialIndex]||b[0],m=/skin|eye|hair/i.test(_.name)?0:1;for(let P=T.start;P<T.start+T.count;P++){let E=x?x.getX(P):P;g.getVertexPosition(E,c),c.applyMatrix4(g.matrixWorld),o.push(c.x,c.y,c.z);let S=_.color.r,O=_.color.g,I=_.color.b;p&&(S*=p.getX(E),O*=p.getY(E),I*=p.getZ(E)),a.push(S,O,I),l.push(m)}}});let h=new wt;h.setAttribute("position",new Ke(o,3)),h.setAttribute("color",new Ke(a,3)),h.setAttribute("cloth",new Ke(l,1)),h.computeBoundingBox();let u=h.boundingBox,d=new L;u.getCenter(d);let f=n/(u.max.y-u.min.y);return h.translate(-d.x,-u.min.y,-d.z),h.scale(f,f,f),h.computeVertexNormals(),h}function $M(){let s=[],e=new ut(.2,.24,.75,7,1);e.translate(0,.62,0);let t=new ut(.2,.17,.3,7,1);t.translate(0,.15,0);let n=new ri(.13,1);n.translate(0,1.13,.02);let i=new Vt(.62,.12,.12);i.translate(0,.86,.06);let r=(a,l,c)=>{a=a.toNonIndexed();let h=a.attributes.position.count;a.setAttribute("color",new Ke(new Array(h).fill(0).flatMap(()=>l),3)),a.setAttribute("cloth",new Ke(new Array(h).fill(c),1)),a.deleteAttribute("uv"),s.push(a)};r(e,[.8,.8,.8],1),r(i,[.8,.8,.8],1),r(t,[.06,.05,.05],0),r(n,[.42,.25,.15],0);let o=Xi(s);return o.computeVertexNormals(),o}var Nl=[16118506,1908002,11739679,2379919,14205850,14262811,5204794,14904650,8011406,8893910,16777215,3092271,13193069],jp=new L().setFromSphericalCoords(1,pt.degToRad(57),pt.degToRad(215)),Fl=[.32,.5],Jp=`uniform float uTime; uniform float uExcite; uniform float uStand; uniform float uOla; uniform float uOlaOn;
vec3 crowdMove(vec3 ip) {
  float h = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
  float ph = ip.x * 0.73 + ip.z * 1.31;
  float st = clamp(uStand * 1.8 - h * 0.8, 0.0, 1.0);
  float d = mod(atan(ip.z, ip.x) - uOla + 3.14159, 6.28318) - 3.14159;
  float ola = uOlaOn * exp(-d * d * 7.0);
  st = max(max(st, ola), step(0.975, h));
  float jump = uExcite * max(0.0, sin(uTime * 8.0 + ph * 3.0)) * 0.26 * st + ola * 0.3;
  float sway = sin(uTime * 1.4 + ph) * 0.02 + uExcite * sin(uTime * 4.0 + ph) * 0.06;
  return vec3(-(1.0 - st) * 0.36 + jump, sway, 1.0 - st);
}
`,Qp=`#include <begin_vertex>
  vec3 mv = crowdMove(instanceMatrix[3].xyz);
  transformed.y += mv.x;
  transformed.x += mv.y * position.y;`;function em(s,e,t){let n={uTime:{value:0},uExcite:{value:0},uWave:{value:0},uStand:{value:0},uOla:{value:0},uOlaOn:{value:0}},i=(Z,he="")=>(Z.onBeforeCompile=Me=>{Object.assign(Me.uniforms,n),Me.vertexShader=Jp+Me.vertexShader.replace("#include <begin_vertex>",Qp+he)},Z),r=new Qe({vertexColors:!0,roughness:.85});r.onBeforeCompile=Z=>{Object.assign(Z.uniforms,n),Z.vertexShader=Jp+`attribute float cloth; attribute vec3 aTint;
`+Z.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vColor.rgb = mix(color.rgb, aTint, cloth * 0.85);`).replace("#include <begin_vertex>",Qp+`
        // assis : les jambes se plient vers l'avant
        float th = clamp(0.86 - position.y, 0.0, 0.4); // cuisse : devient horizontale, le tibia reste vertical
        transformed.y += th * mv.z;
        transformed.z += th * 0.95 * mv.z;`)};let o=[],a=[];e.man&&(o.push(pd(e.man,/Man_Idle/,.4,1.72)),a.push({k:"man",top:1.72})),e.human&&(o.push(pd(e.human,/Idle/,.3,1.7)),a.push({k:"human",top:1.7})),e.woman&&(o.push(pd(e.woman,/\|Idle$/,.2,1.66)),a.push({k:"woman",top:1.66}));let l=$M(),c=t.high?.95:1.2,h=t.high?4:2,u=o.map(()=>[]),d=[],f=[],g={cordobes:[],straw:[],peineta:[],fan:[],umbrella:[],instr:[]},v=YM(7);for(let Z=0;Z<15;Z++){let{r:he,y:Me}=fd(Z),H=Math.floor(2*Math.PI*he/c);for(let ee=0;ee<H;ee++){if(v()<.14)continue;let Q=ee/H*Math.PI*2+Z%2*.5*(Math.PI*2/H),K=Math.atan2(Math.sin(Q),Math.cos(Q));if(Math.abs(K)<.09&&Z<2||Math.PI-Math.abs(K)<.11&&Z>=7)continue;let fe=Math.cos(Q)*(he+(v()-.5)*.15),be=Math.sin(Q)*(he+(v()-.5)*.15),De=K>Fl[0]&&K<Fl[1]&&Z>=8&&Z<=10,Ee=Math.atan2(-fe,-be)+(De?0:(v()-.5)*.5),ie=.92+v()*.16,pe=Math.cos(Q)*jp.x+Math.sin(Q)*jp.z<-.25,N={x:fe,y:Me,z:be,yaw:Ee,s:ie,tint:De?1911370:Nl[Math.floor(v()*Nl.length)]},me=Z<h&&o.length,ve;if(me){let ye=Math.floor(v()*o.length);u[ye].push(N),ve=a[ye]}else d.push(N),ve={k:"far",top:1.26};N.top=ve.top;let Ae=v();De?g.instr.push(N):ve.k==="woman"&&Ae<.3?g.peineta.push(N):pe&&Ae<.07?g.umbrella.push({...N,tint:[15906565,11735583,16183783,3112283,14904650][Math.floor(v()*5)]}):Ae<(pe?.42:.22)&&g[pe&&v()<.7?"straw":"cordobes"].push(N),!De&&v()<(ve.k==="woman"?.45:pe?.18:.06)&&g.fan.push({...N,tint:Nl[Math.floor(v()*Nl.length)]}),!De&&v()<.45&&f.push({...N,h:me?1.95:1.4,side:v()<.5?-1:1})}}let x=[],p=new Xe,M=new Je,b=new L,y=new L,T=new Te,_=new L(0,1,0),m=(Z,he,Me)=>{he.forEach((H,ee)=>{Z.setMatrixAt(ee,p.compose(b.set(H.x,H.y,H.z),M.setFromAxisAngle(_,H.yaw),y.setScalar(H.s))),Me&&Z.setColorAt(ee,T.set(Me(H)))}),Z.frustumCulled=!1,s.add(Z),x.push(Z)},P=(Z,he)=>{if(!he.length)return;let Me=Z.clone(),H=new Float32Array(he.length*3),ee=new Wt(Me,r,he.length);he.forEach((Q,K)=>{T.set(Q.tint),H[K*3]=T.r,H[K*3+1]=T.g,H[K*3+2]=T.b}),Me.setAttribute("aTint",new zi(H,3)),ee.receiveShadow=!0,m(ee,he)};o.forEach((Z,he)=>P(Z,u[he])),P(l,d);let E=(Z,he,Me,H)=>{if(!he.length)return;let ee={};for(let Q of he)(ee[Q.top]=ee[Q.top]||[]).push(Q);for(let Q in ee){let K=Z(Number(Q)),fe=new Wt(K,Me,ee[Q].length);fe.castShadow=!1,fe.receiveShadow=!0,m(fe,ee[Q],H)}},S=i(new Qe({color:16777215,roughness:.8}));E(Z=>{let he=new ut(.2,.2,.018,16);he.translate(0,Z-.09,0);let Me=new ut(.105,.115,.1,16);return Me.translate(0,Z-.035,0),Xi([he,Me])},g.cordobes,S,()=>[1446930,3811872,1843763][Math.floor(Math.random()*3)]),E(Z=>{let he=new ut(.19,.19,.014,16);he.translate(0,Z-.085,0);let Me=new ut(.11,.11,.075,16);Me.translate(0,Z-.045,0);let H=new ut(.112,.112,.02,16);return H.translate(0,Z-.07,0),Xi([he,Me,H])},g.straw,S,()=>15126415),E(Z=>{let he=new Ln(.15,12,0,Math.PI);he.translate(0,Z-.02,-.07);let Me=new Lt(.34,.42);return Me.translate(0,Z-.25,-.1),Xi([he,Me])},g.peineta,i(new Qe({color:16777215,roughness:.6,side:ct})),()=>1183760),E(Z=>{let he=new cs(.55,.22,10,1,!0);he.translate(0,Z+.42,0);let Me=new ut(.012,.012,.7,5);return Me.translate(.08,Z+.05,.05),Xi([he.toNonIndexed(),Me.toNonIndexed()])},g.umbrella,i(new Qe({color:16777215,roughness:.8,side:ct})),Z=>Z.tint),E(Z=>{let he=new Ln(.14,10,0,Math.PI);return he.translate(0,.02,0),he.rotateX(-.3),he.translate(.12,Z-.28,.18),he},g.fan,i(new Qe({color:16777215,roughness:.7,side:ct}),`
      float fp = fract(sin(dot(instanceMatrix[3].xz, vec2(3.1, 7.7))) * 917.0) * 6.28;
      transformed.x += sin(uTime * (7.0 + uExcite * 6.0) + fp) * 0.05 * (position.y - 1.0);`),Z=>Z.tint),E(Z=>{let he=new ut(.02,.02,.3,6);he.rotateX(Math.PI/2),he.translate(0,Z-.2,.25);let Me=new ut(.08,.025,.12,10,1,!0);return Me.rotateX(Math.PI/2),Me.translate(0,Z-.2,.44),Xi([he,Me])},g.instr,i(new Qe({color:14132529,metalness:.8,roughness:.3,side:ct})));let O=new Qe({color:16777215,roughness:.7,side:ct,emissive:3354410});O.onBeforeCompile=Z=>{Object.assign(Z.uniforms,n),Z.vertexShader=`uniform float uTime; uniform float uWave;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * 0.9 + instanceMatrix[3].z * 1.7;
      transformed *= uWave;
      float sw = sin(uTime * 11.0 + ph) * 0.9;
      transformed.x += sw * (0.5 - uv.y) * 0.35 * uWave;
      transformed.z += cos(uTime * 13.0 + ph) * (0.5 - uv.y) * 0.15 * uWave;`)};let I=new Lt(.42,.42,3,3),A=new Wt(I,O,f.length),z=new L(1,1,1);f.forEach((Z,he)=>{let Me=Math.cos(Z.yaw)*.32*Z.side,H=-Math.sin(Z.yaw)*.32*Z.side;A.setMatrixAt(he,p.compose(b.set(Z.x+Me,Z.y+Z.h,Z.z+H),M.setFromAxisAngle(_,Z.yaw),z))}),A.frustumCulled=!1,s.add(A);let k=0,G=0,J=0,q=0,oe=0,D=0;return{uniforms:n,bandPos:(()=>{let Z=(Fl[0]+Fl[1])/2,{r:he,y:Me}=fd(9);return new L(Math.cos(Z)*he,Me+1,Math.sin(Z)*he)})(),cheer(Z=1,he=2.5){k=Math.max(k,Z),G=Math.max(G,he)},wave(Z){q=Z?1:0},ola(Z=6){oe=Math.max(oe,Z)},update(Z,he){n.uTime.value=Z,G-=he;let Me=G>0?k:.08;n.uExcite.value+=(Me-n.uExcite.value)*Math.min(1,he*3),G<=0&&(k=0),J+=(q-J)*Math.min(1,he*2.5),n.uWave.value=J,A.visible=J>.01;let H=Math.max(G>0?Math.min(1,(k-.35)*1.6):0,J);D+=(H-D)*Math.min(1,he*(H>D?3:.7)),n.uStand.value=D,oe-=he,n.uOlaOn.value+=((oe>0?1:0)-n.uOlaOn.value)*Math.min(1,he*1.5),n.uOla.value+=he*1.7}}}function YM(s){return()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var gs=1/120,Ol=class{constructor(e,{cols:t=36,rows:n=20,top:i=1.5,bottom:r=2.45,height:o=.98}={}){this.cols=t,this.rows=n;let a=t*n;this.n=a,this.pos=new Float32Array(a*3),this.prev=new Float32Array(a*3),this.pinned=new Uint8Array(a),this.acc=0,this.pinWeight=1,this.wind=new L(.6,0,.3),this.capsules=[],this.speed=0;let l=(r-i)/o,c=i/l;this.lay=new Float32Array(a*2),this.col=new Uint8Array(a),this.row=new Uint8Array(a);let h=(v,x)=>x*t+v;for(let v=0;v<n;v++)for(let x=0;x<t;x++){let p=h(x,v),M=c+o*v/(n-1),b=(x/(t-1)-.5)*l;this.lay[p*2]=M*Math.sin(b),this.lay[p*2+1]=-(M*Math.cos(b)-c*Math.cos(l/2)),this.col[p]=x,this.row[p]=v}this.dxTop=i/(t-1),this.thick=.87*r/(t-1);let u=(v,x)=>Math.hypot(this.lay[v*2]-this.lay[x*2],this.lay[v*2+1]-this.lay[x*2+1]),d=[],f=(v,x,p,M)=>d.push(v,x,u(v,x),p,M);for(let v=0;v<n;v++)for(let x=0;x<t;x++){let p=v<=1;x<t-1&&f(h(x,v),h(x+1,v),1,0),v<n-1&&f(h(x,v),h(x,v+1),1,0),x<t-1&&v<n-1&&(f(h(x,v),h(x+1,v+1),.6,0),f(h(x+1,v),h(x,v+1),.6,0)),x<t-2&&f(h(x,v),h(x+2,v),p?.5:.2,p?.3:.6),v<n-2&&f(h(x,v),h(x,v+2),p?.5:.2,p?.3:.6)}this.cons=new Float32Array(d),this.grav=new Float32Array(a);for(let v=0;v<a;v++)this.grav[v]=1+.9*Math.pow(this.row[v]/(n-1),3);this.hold=.18,this.gripA=-1,this.gripB=-1,this.hSize=4096,this.head=new Int32Array(this.hSize),this.next=new Int32Array(a),this.geo=new Lt(1,1,t-1,n-1),this.geo.attributes.position.setUsage(Wi);let g=new wn({color:16777215,roughness:.72,sheen:1,sheenRoughness:.45,sheenColor:new Te(16761048),side:ct,shadowSide:ct});this.uFront={value:new Te().setRGB(.62,.035,.16)},this.uBack={value:new Te().setRGB(.92,.62,.05)},g.onBeforeCompile=v=>{v.uniforms.uFront=this.uFront,v.uniforms.uBack=this.uBack,v.fragmentShader=`uniform vec3 uFront; uniform vec3 uBack;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 front = uFront;
        vec3 back = uBack;
        vec3 base = gl_FrontFacing ? front : back;
        vec2 e = min(vUv, 1.0 - vUv);
        float hem = 1.0 - smoothstep(0.0, 0.022, min(e.x * 1.6, vUv.y));
        float collar = smoothstep(0.92, 0.93, vUv.y);
        float seam = 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.005, abs(vUv.y - 0.925)));
        float weave = 0.94 + 0.06 * sin(vUv.x * 1100.0) * sin(vUv.y * 560.0);
        diffuseColor.rgb = base * weave * seam * (1.0 - hem * 0.35) * (1.0 - collar * 0.1);`)},g.defines=Object.assign(g.defines||{},{USE_UV:""}),this.mesh=new _e(this.geo,g),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.normals=this.geo.attributes.normal.array,this._d=new L,this._t=new L}setGrips(e,t){let n=e.distanceTo(t),i=this.cols,r=this.dxTop*(i-1),o=pt.clamp(.5-n*1.06/(2*r),.04,.22);this.hold+=(o-this.hold)*.2;let a=Math.max(1,Math.round(this.hold*(i-1))),l=i-1-a;if(a!==this.gripA){this.pinned.fill(0);for(let c of[a,l])for(let h=-1;h<=1;h++)this.pinned[c+h]=1;this.gripA=a,this.gripB=l}}pinTarget(e,t,n,i){let r=this._d.subVectors(t,n),o=r.length()||1;r.multiplyScalar(1/o);let a=(this.gripB-this.gripA)*this.dxTop,l=Math.min(o,a*.98)/2,c=e<this.cols/2,h=c?this.gripA:this.gripB,u=(c?-l:l)+(e-h)*this.dxTop*.8,d=e===h?0:this.dxTop*.55,f=-r.z,g=r.x;return i.set((t.x+n.x)/2+r.x*u+f*d,(t.y+n.y)/2+r.y*u-(e===h?0:.012),(t.z+n.z)/2+r.z*u+g*d)}setColors(e,t){this.uFront.value.setRGB(...e),this.uBack.value.setRGB(...t)}reset(e,t){this.hold=.18,this.gripA=-1,this.setGrips(e,t);let n=this._d.subVectors(e,t).normalize(),i=(e.x+t.x)/2,r=(e.y+t.y)/2,o=(e.z+t.z)/2;for(let a=0;a<this.n;a++){let l=a*3,c=this.lay[a*2]*.75,h=this.lay[a*2+1];this.pos[l]=i+n.x*c,this.pos[l+1]=Math.max(.03,r+h),this.pos[l+2]=o+n.z*c}this.prev.set(this.pos)}update(e,t,n,i){this.hL=t,this.hR=n,this.setGrips(t,n),this.acc+=Math.min(e,.05);let r=0;for(;this.acc>=gs&&r<8;)this.step(i),this.acc-=gs,r++;r===8&&(this.acc=0),this.geo.attributes.position.array.set(this.pos),this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals()}step(e){let{pos:t,prev:n,pinned:i,cols:r,cons:o,n:a}=this,l=gs*gs,c=this.hL,h=this.hR,u=this.pinWeight,d=this.normals,f=.6+.4*Math.sin(e*1.7)*Math.sin(e*.63+1),g=this.wind.x*f,v=this.wind.z*f,x=u>.999,p=0;for(let y=0;y<a;y++){let T=y*3;if(i[y]&&x)continue;let _=(t[T]-n[T])*.99,m=(t[T+1]-n[T+1])*.99,P=(t[T+2]-n[T+2])*.99,E=d[T],S=d[T+1],O=d[T+2],I=g-_/gs,A=-m/gs,z=v-P/gs,k=(E*I+S*A+O*z)*1.15;n[T]=t[T],n[T+1]=t[T+1],n[T+2]=t[T+2],t[T]+=_+E*k*l,t[T+1]+=m+(S*k-9.8*this.grav[y])*l,t[T+2]+=P+O*k*l,p+=_*_+m*m+P*P}this.speed=Math.sqrt(p/a)/gs;let M=this._t;for(let y=0;y<r;y++){if(!i[y])continue;let T=y*3;this.pinTarget(y,c,h,M),x?(n[T]=t[T],n[T+1]=t[T+1],n[T+2]=t[T+2],t[T]=M.x,t[T+1]=M.y,t[T+2]=M.z):u>0&&(t[T]+=(M.x-t[T])*u,t[T+1]+=(M.y-t[T+1])*u,t[T+2]+=(M.z-t[T+2])*u)}for(let y=0;y<8;y++){for(let T=0;T<o.length;T+=5){let _=o[T],m=o[T+1],P=o[T+2],E=o[T+3],S=o[T+4],O=_*3,I=m*3,A=t[I]-t[O],z=t[I+1]-t[O+1],k=t[I+2]-t[O+2],G=Math.sqrt(A*A+z*z+k*k)||1e-6;if(G<P*S)continue;let J=(G-P)/G*E,q=x&&i[_],oe=x&&i[m];if(q&&oe)continue;let D=q?0:oe?1:.5,Z=oe?0:q?1:.5;t[O]+=A*J*D,t[O+1]+=z*J*D,t[O+2]+=k*J*D,t[I]-=A*J*Z,t[I+1]-=z*J*Z,t[I+2]-=k*J*Z}y&1&&this.selfCollide(x)}let b=this.capsules;for(let y=0;y<a;y++){let T=y*3;if(!(x&&i[y])){t[T+1]<.025&&(t[T+1]=.025,n[T]+=(t[T]-n[T])*.3,n[T+2]+=(t[T+2]-n[T+2])*.3);for(let _=0;_<b.length;_++){let m=b[_],P=m.a.x,E=m.a.y,S=m.a.z,O=m.b.x-P,I=m.b.y-E,A=m.b.z-S,z=t[T]-P,k=t[T+1]-E,G=t[T+2]-S,J=(z*O+k*I+G*A)/(O*O+I*I+A*A);J=J<0?0:J>1?1:J;let q=z-O*J,oe=k-I*J,D=G-A*J,Z=q*q+oe*oe+D*D,he=m.r+.02;if(Z<he*he){let Me=Math.sqrt(Z)||1e-6,H=(he-Me)/Me;t[T]+=q*H,t[T+1]+=oe*H,t[T+2]+=D*H,n[T]+=(t[T]-n[T])*.25,n[T+1]+=(t[T+1]-n[T+1])*.25,n[T+2]+=(t[T+2]-n[T+2])*.25}}}}}selfCollide(e){let{pos:t,prev:n,pinned:i,n:r,head:o,next:a,col:l,row:c}=this,h=this.thick,u=1/h,d=this.hSize-1,f=(p,M,b)=>(Math.imul(p,73856093)^Math.imul(M,19349663)^Math.imul(b,83492791))&d;o.fill(-1);for(let p=0;p<r;p++){let M=p*3,b=f(Math.floor(t[M]*u),Math.floor(t[M+1]*u),Math.floor(t[M+2]*u));a[p]=o[b],o[b]=p}let g=h*h,v=(h*1.45)**2,x=this.lay;for(let p=0;p<r;p++){let M=p*3,b=Math.floor(t[M]*u),y=Math.floor(t[M+1]*u),T=Math.floor(t[M+2]*u),_=l[p],m=c[p];for(let P=-1;P<=1;P++)for(let E=-1;E<=1;E++)for(let S=-1;S<=1;S++)for(let O=o[f(b+P,y+E,T+S)];O!==-1;O=a[O]){if(O<=p)continue;if(Math.abs(l[O]-_)<=1&&Math.abs(c[O]-m)<=1){let ee=x[O*2]-x[p*2],Q=x[O*2+1]-x[p*2+1];if(ee*ee+Q*Q<v)continue}let I=O*3,A=t[I]-t[M],z=t[I+1]-t[M+1],k=t[I+2]-t[M+2],G=A*A+z*z+k*k;if(G>=g||G<1e-12)continue;let J=e&&i[p],q=e&&i[O];if(J&&q)continue;let oe=Math.sqrt(G);if(t[M+1]<.05&&t[I+1]<.05){let ee=t[I+1]>=t[M+1]?q?M:I:J?I:M;t[ee+1]+=(h-oe)*.5;continue}let D=(h-oe)/oe,Z=J?0:q?1:.5,he=q?0:J?1:.5;t[M]-=A*D*Z,t[M+1]-=z*D*Z,t[M+2]-=k*D*Z,t[I]+=A*D*he,t[I+1]+=z*D*he,t[I+2]+=k*D*he;let Me=.15*Z,H=.15*he;n[M]+=(t[M]-n[M])*Me,n[M+1]+=(t[M+1]-n[M+1])*Me,n[M+2]+=(t[M+2]-n[M+2])*Me,n[I]+=(t[I]-n[I])*H,n[I+1]+=(t[I+1]-n[I+1])*H,n[I+2]+=(t[I+2]-n[I+2])*H}}}center(e){let{pos:t,cols:n,rows:i}=this,r=(Math.floor(i*.6)*n+Math.floor(n/2))*3;return e.set(t[r],t[r+1],t[r+2])}};var un=(s=0,e=0,t=0)=>new L(s,e,t),md=un(),tm=un(),ZM=un(),Yo=new Je,KM=new Je,jM=new Xe,Wr=[["pelvis","Hips",.13],["chest","Torso",.14],["neck","Neck",.07],["head",null,.11],["shL","UpperArmL",.07],["elL","LowerArmL",.05],["haL","MiddleHandL",.05],["shR","UpperArmR",.07],["elR","LowerArmR",.05],["haR","MiddleHandR",.05],["hpL","UpperLegL",.09],["knL","LowerLegL",.07],["ftL","FootL",.06],["hpR","UpperLegR",.09],["knR","LowerLegR",.07],["ftR","FootR",.06]],zt=Object.fromEntries(Wr.map((s,e)=>[s[0],e]));function JM(){let s=[],e=t=>{for(let n=0;n<t.length;n++)for(let i=n+1;i<t.length;i++)s.push([t[n],t[i],1,0])};e(["pelvis","hpL","hpR","chest"]),e(["chest","neck","shL","shR"]),s.push(["pelvis","neck",.3,0],["hpL","shL",.15,0],["hpR","shR",.15,0]),s.push(["pelvis","neck",1,1,.9]),s.push(["neck","head",1,0],["chest","head",.5,0],["chest","head",1,1,.85]);for(let t of["L","R"])s.push(["sh"+t,"el"+t,1,0],["el"+t,"ha"+t,1,0],["sh"+t,"ha"+t,1,1,.3]),s.push(["hp"+t,"kn"+t,1,0],["kn"+t,"ft"+t,1,0],["hp"+t,"ft"+t,1,1,.45]),s.push(["chest","kn"+t,1,1,.6],["neck","kn"+t,1,2,1.1]);return s}var Bl=class{constructor(e,t){this.model=e;let n=r=>{let o=null;return e.traverse(a=>{!o&&a.isBone&&a.name===r&&(o=a)}),o};this.bone={};for(let r of["Body","Hips","Torso","Neck","Head","UpperArmL","LowerArmL","MiddleHandL","UpperArmR","LowerArmR","MiddleHandR","UpperLegL","LowerLegL","FootL","UpperLegR","LowerLegR","FootR"])this.bone[r]=n(r);this.flip=t.flipLR;let i=Wr.length;this.n=i,this.p=new Float32Array(i*3),this.o=new Float32Array(i*3),this.r=new Float32Array(Wr.map(r=>r[2])),this.links=JM().map(([r,o,a,l,c])=>({a:zt[r],b:zt[o],k:a,type:l,f:c||1,d:0})),this.all=[],e.traverse(r=>{r.isBone&&this.all.push(r)}),this.capQ=new Map,this.capP=new Map,this.cap={},this.active=!1,this.slowT=0,this.age=0,this.onImpact=null,this.ground=new Uint8Array(i)}get(e,t){let n=zt[e]*3;return t.set(this.p[n],this.p[n+1],this.p[n+2])}capture(e){e.updateMatrixWorld(!0);for(let l of this.all)this.capQ.set(l,l.quaternion.clone()),this.capP.set(l,l.position.clone());let t=this.bone,n=this.p;Wr.forEach(([l,c],h)=>{if(l==="head"){let u=t.Head.getWorldPosition(un()),d=t.Neck.getWorldPosition(un());md.subVectors(u,d).normalize(),u.addScaledVector(md,.11),n.set([u.x,u.y,u.z],h*3)}else{let u=t[c].getWorldPosition(un());n.set([u.x,u.y,u.z],h*3)}}),this.o.set(n);for(let l of this.links){let c=l.a*3,h=l.b*3;l.d=Math.hypot(n[c]-n[h],n[c+1]-n[h+1],n[c+2]-n[h+2])*l.f}let i=this.cap;i.low=this.frame("hpL","hpR","pelvis","chest",new Je),i.up=this.frame("shL","shR","chest","neck",new Je),i.bodyQ=t.Body.getWorldQuaternion(new Je),i.bodyOff=t.Body.getWorldPosition(un()).sub(this.get("pelvis",un())).applyQuaternion(i.low.clone().invert()),i.torsoQ=t.Torso.getWorldQuaternion(new Je),i.limbs=[];let r=(l,c,h)=>i.limbs.push({bone:t[l],a:zt[c],b:zt[h],q:t[l].getWorldQuaternion(new Je),d:this.dir(zt[c],zt[h],un())});r("Neck","neck","head");for(let l of["L","R"])r("UpperArm"+l,"sh"+l,"el"+l),r("LowerArm"+l,"el"+l,"ha"+l),r("UpperLeg"+l,"hp"+l,"kn"+l),r("LowerLeg"+l,"kn"+l,"ft"+l);i.feet=["L","R"].map(l=>({bone:t["Foot"+l],i:zt["ft"+l],q:t["Foot"+l].getWorldQuaternion(new Je),leg:i.limbs.find(c=>c.bone===t["LowerLeg"+l])}));let o=this.fwdRaw(un()),a=un(0,0,1).applyQuaternion(e.getWorldQuaternion(Yo));i.fs=Math.sign(o.dot(a))||1,this.active=!0,this.slowT=0,this.age=0,this.ground.fill(0),this.landed=!1}dir(e,t,n){let i=this.p;return n.set(i[t*3]-i[e*3],i[t*3+1]-i[e*3+1],i[t*3+2]-i[e*3+2]).normalize()}frame(e,t,n,i,r){let o=this.dir(zt[t],zt[e],un()),a=this.dir(zt[n],zt[i],un()),l=un().crossVectors(o,a).normalize();return a.crossVectors(l,o),r.setFromRotationMatrix(jM.makeBasis(o,a,l))}fwdRaw(e){return e.crossVectors(this.dir(zt.hpR,zt.hpL,md),this.dir(zt.pelvis,zt.chest,tm)).normalize()}kick(e,t,n=1/60){this.hPrev=n;let i=zt[e]*3;this.o[i]=this.p[i]-t.x*n,this.o[i+1]=this.p[i+1]-t.y*n,this.o[i+2]=this.p[i+2]-t.z*n}kickAll(e,t=1/60){Wr.forEach(([n],i)=>{let r=e(n,i);this.kick(n,r,t)})}step(e,t={}){if(!this.active)return;this.age+=e;let n=e>1/50?2:1,i=Math.min(e,1/25)/n,{p:r,o,r:a,n:l}=this,c=-13*i*i;for(let d=0;d<n;d++){let f=i/(this.hPrev||i)*.996;this.hPrev=i;for(let g=0;g<l*3;g+=3){let v=(r[g]-o[g])*f,x=(r[g+1]-o[g+1])*f,p=(r[g+2]-o[g+2])*f;o[g]=r[g],o[g+1]=r[g+1],o[g+2]=r[g+2],r[g]+=v,r[g+1]+=x+c,r[g+2]+=p}for(let g=0;g<8;g++){for(let v of this.links){let x=v.a*3,p=v.b*3,M=r[p]-r[x],b=r[p+1]-r[x+1],y=r[p+2]-r[x+2],T=Math.sqrt(M*M+b*b+y*y)||1e-6;if(v.type===1&&T>=v.d||v.type===2&&T<=v.d)continue;let _=(T-v.d)/T*.5*v.k;r[x]+=M*_,r[x+1]+=b*_,r[x+2]+=y*_,r[p]-=M*_,r[p+1]-=b*_,r[p+2]-=y*_}this.hinges(),this.collide(t,g===7)}}let h=0;for(let d=0;d<l*3;d+=3)h+=Math.hypot(r[d]-o[d],r[d+1]-o[d+1],r[d+2]-o[d+2]);let u=h/l/i;this.slowT=u<.25?this.slowT+e:0,this.speed=u}get settled(){return this.slowT>.35}hinges(){let e=this.p,t=this.fwdRaw(ZM).multiplyScalar(this.cap.fs);for(let n of["L","R"]){let i=zt["hp"+n]*3,r=zt["kn"+n]*3,o=zt["ft"+n]*3,a=(e[i]+e[o])/2,l=(e[i+1]+e[o+1])/2,c=(e[i+2]+e[o+2])/2,h=(e[r]-a)*t.x+(e[r+1]-l)*t.y+(e[r+2]-c)*t.z;if(h<.025){let u=.025-h;e[r]+=t.x*u*.67,e[r+1]+=t.y*u*.67,e[r+2]+=t.z*u*.67;for(let d of[i,o])e[d]-=t.x*u*.17,e[d+1]-=t.y*u*.17,e[d+2]-=t.z*u*.17}}}collide(e,t){let{p:n,o:i,r,n:o}=this,a=e.ringR||1e9,l=t&&this.age>.06?e.obstacles||[]:[];for(let c=0;c<o;c++){let h=c*3,u=r[c];if(n[h+1]<u){let f=n[h+1]-i[h+1];if(n[h+1]=u,t&&(i[h+1]=u+f*.18,i[h]+=(n[h]-i[h])*.45,i[h+2]+=(n[h+2]-i[h+2])*.45,!this.ground[c])){this.ground[c]=1;let g=-f/(this.hPrev||1/60);(c===zt.pelvis||c===zt.chest||c===zt.head)&&g>1.5&&this.onImpact?.(g,un(n[h],0,n[h+2]),Wr[c][0]),c===zt.pelvis&&(this.landed=!0)}}else n[h+1]>u+.05&&(this.ground[c]=0);let d=Math.hypot(n[h],n[h+2]);if(d>a-u){let f=(a-u)/d;n[h]*=f,n[h+2]*=f}for(let f of l){let g=f.a.x,v=f.a.y,x=f.a.z,p=f.b.x-g,M=f.b.y-v,b=f.b.z-x,y=n[h]-g,T=n[h+1]-v,_=n[h+2]-x,m=(y*p+T*M+_*b)/(p*p+M*M+b*b||1);m=m<0?0:m>1?1:m;let P=y-p*m,E=T-M*m,S=_-b*m,O=Math.sqrt(P*P+E*E+S*S)||1e-6,I=f.r+u;if(O<I){let A=Math.min(I-O,.02)/O;n[h]+=P*A,n[h+1]+=Math.max(0,E*A),n[h+2]+=S*A}}}}apply(e){if(!this.active)return;for(let a of this.all)a.quaternion.copy(this.capQ.get(a)),a.position.copy(this.capP.get(a));e.updateMatrixWorld(!0);let t=this.cap,n=this.bone,r=this.frame("hpL","hpR","pelvis","chest",KM).multiply(Yo.copy(t.low).invert()).clone();this.setWorld(n.Body,r.clone().multiply(t.bodyQ),this.get("pelvis",un()).add(t.bodyOff.clone().applyQuaternion(this.frame("hpL","hpR","pelvis","chest",new Je))));let o=this.frame("shL","shR","chest","neck",new Je).multiply(Yo.copy(t.up).invert());this.setWorld(n.Torso,o.multiply(t.torsoQ));for(let a of t.limbs){let l=this.dir(a.a,a.b,tm);a.cur=new Je().setFromUnitVectors(a.d,l),this.setWorld(a.bone,a.cur.clone().multiply(a.q))}for(let a of t.feet){let l=a.i*3;this.setWorld(a.bone,a.leg.cur.clone().multiply(a.q),un(this.p[l],this.p[l+1],this.p[l+2]))}}setWorld(e,t,n){let i=e.parent;i.updateMatrixWorld(!0),n&&e.position.copy(i.worldToLocal(n.clone())),i.getWorldQuaternion(Yo).invert(),e.quaternion.copy(Yo.multiply(t)),e.updateMatrixWorld(!0)}capsules(){let e=n=>this.get(n,un()),t=[{a:e("pelvis"),b:e("neck"),r:.15},{a:e("neck"),b:e("head"),r:.1}];for(let n of["L","R"])t.push({a:e("hp"+n),b:e("kn"+n),r:.08},{a:e("kn"+n),b:e("ft"+n),r:.06}),t.push({a:e("sh"+n),b:e("el"+n),r:.05},{a:e("el"+n),b:e("ha"+n),r:.045});return t}};var Kt=(s=0,e=0,t=0)=>new L(s,e,t),Zo=()=>new Je,vn=Zo(),nm=Zo(),zl=Kt(),kl=Kt(),Ko=null,gd=null;function im(s="./physics.js"){return gd||(gd=import(s).then(async e=>{let t=e.default||e;return await t.init(),Ko=t,t}).catch(e=>(console.warn("physique : moteur indisponible, poup\xE9e simple utilis\xE9e",e),null))),gd}var sm=()=>!!Ko,Xr=[{n:"pelvis",seg:["pelvis","neck"],caps:[["pelvis","chest",.13],["hpL","hpR",.11],["chest","neck",.15],["shL","shR",.07]],pts:["pelvis","hpL","hpR","chest","neck","shL","shR"]},{n:"head",seg:["neck","head"],ball:["head",.11],pts:["head"]}];for(let s of["L","R"])Xr.push({n:"ua"+s,seg:["sh"+s,"el"+s],caps:[["sh"+s,"el"+s,.05]],pts:["el"+s]},{n:"la"+s,seg:["el"+s,"ha"+s],caps:[["el"+s,"ha"+s,.045]],pts:["ha"+s]},{n:"th"+s,seg:["hp"+s,"kn"+s],caps:[["hp"+s,"kn"+s,.075]],pts:["kn"+s]},{n:"sh"+s,seg:["kn"+s,"ft"+s],caps:[["kn"+s,"ft"+s,.06]],pts:["ft"+s]});var rm=[["pelvis","head","neck","sph",{k:90,lim:.6,L:600,tw:.8}]];for(let s of["L","R"])rm.push(["pelvis","ua"+s,"sh"+s,"sph",{k:10,lim:2,L:60,tw:.9}],["ua"+s,"la"+s,"el"+s,"elbow"],["pelvis","th"+s,"hp"+s,"sph",{k:28,lim:1.3,L:260,tw:.45}],["th"+s,"sh"+s,"kn"+s,"knee"]);var xd={Body:"pelvis",Hips:"pelvis",Torso:"pelvis",Neck:"head",Head:"head"};for(let s of["L","R"])Object.assign(xd,{["UpperArm"+s]:"ua"+s,["LowerArm"+s]:"la"+s,["MiddleHand"+s]:"la"+s,["UpperLeg"+s]:"th"+s,["LowerLeg"+s]:"sh"+s,["Foot"+s]:"sh"+s});var Hl=class{constructor(e){this.v=e,this.bone=e.bone,this.all=e.all,this.setWorld=e.setWorld.bind(e),this.world=null,this.phys=!1,this._active=!1,this.slowT=0,this.age=0,this.landed=!1,this.speed=0,this._onImpact=null}set onImpact(e){this._onImpact=e,this.v.onImpact=e}get onImpact(){return this._onImpact}get active(){return this._active}set active(e){this._active=e,this.v.active=e,!e&&this.world&&(this.world.free(),this.world=null)}get settled(){return this.phys?this.slowT>.35:this.v.settled}capture(e){if(this.v.capture(e),this.phys=!!Ko,this._active=!0,this.age=0,this.slowT=0,this.landed=!1,this.phys)try{this.build(e)}catch(t){console.warn("physique : retour \xE0 la poup\xE9e simple",t),this.phys=!1,this.world&&(this.world.free(),this.world=null)}this.phys||(this.landed=!1)}build(e){let t=Ko,n=this.v;this.world&&this.world.free();let i=this.world=new t.World({x:0,y:-9.81,z:0});i.numSolverIterations=8;let r=131073,o=65538;i.createCollider(t.ColliderDesc.cuboid(40,.5,40).setTranslation(0,-.5,0).setFriction(.95).setRestitution(.08).setCollisionGroups(r));let a=this.ringR||19.7,l=48;for(let d=0;d<l;d++){let f=d/l*Math.PI*2,g=Math.PI*a/l+.05;vn.setFromAxisAngle(Kt(0,1,0),-f),i.createCollider(t.ColliderDesc.cuboid(g,1.2,.3).setTranslation(Math.cos(f)*(a+.3),1.2,Math.sin(f)*(a+.3)).setRotation({x:vn.x,y:vn.y,z:vn.z,w:vn.w}).setFriction(.5).setRestitution(.2).setCollisionGroups(r))}let c=d=>n.get(d,Kt());this.p0={};for(let d of Xr)for(let f of[...d.seg,...d.pts])this.p0[f]=c(f);this.B={};for(let d of Xr){let f=d.caps?d.caps.flatMap(([p,M])=>[c(p),c(M)]):[c(d.ball[0])],g=f.reduce((p,M)=>p.add(M),Kt()).divideScalar(f.length),v=i.createRigidBody(t.RigidBodyDesc.dynamic().setTranslation(g.x,g.y,g.z).setLinearDamping(.05).setAngularDamping(.4).setCcdEnabled(!0)),x=.1;if(d.caps)for(let[p,M,b]of d.caps){let y=c(p),T=c(M),_=Kt().subVectors(T,y),m=_.length(),P=y.clone().add(T).multiplyScalar(.5).sub(g);vn.setFromUnitVectors(Kt(0,1,0),_.normalize()),x=Math.max(x,m/2+b),i.createCollider(t.ColliderDesc.capsule(Math.max(.01,m/2-b*.3),b).setTranslation(P.x,P.y,P.z).setRotation({x:vn.x,y:vn.y,z:vn.z,w:vn.w}).setDensity(950).setFriction(.9).setRestitution(.05).setCollisionGroups(o),v)}else i.createCollider(t.ColliderDesc.ball(d.ball[1]).setDensity(1050).setFriction(.8).setRestitution(.1).setCollisionGroups(o),v),x=.12;this.B[d.n]={body:v,c0:g,d,halfL:x,r:d.caps?Math.max(...d.caps.map(p=>p[2])):d.ball[1],prevVy:0,hit:!1}}let h=n.fwdRaw(Kt()).multiplyScalar(n.cap.fs);this.J=[];for(let[d,f,g,v,x]of rm){let p=this.B[d],M=this.B[f],b=c(g),y=b.clone().sub(p.c0),T=b.clone().sub(M.c0);if(v==="sph"){let _=i.createImpulseJoint(t.JointData.spherical(y,T),p.body,M.body,!0);_.setContactsEnabled(!1);let m=M.body.mass(),P=m*(M.halfL*M.halfL*1.3+.004),E=Kt().subVectors(c(M.d.seg[1]),c(M.d.seg[0])).normalize(),S={A:p,C:M,j:_,k:x.k,lim:x.lim,L:x.L,tw:x.tw,ax:E,c:2*.8*Math.sqrt(x.L*P),tone:-1};this.J.push(S),this.setTone(S,1)}else{let[_,m,P]=v==="knee"?["hp","kn","ft"]:["sh","el","ha"],E=g.slice(-1),S=c(m+E).sub(c(_+E)).normalize(),O=c(P+E).sub(c(m+E)).normalize(),I=Math.acos(pt.clamp(S.dot(O),-1,1)),A=Kt().crossVectors(S,O);(I<.2||A.lengthSq()<1e-4)&&(A=Kt().crossVectors(S,v==="knee"?h.clone().negate():h)),A.lengthSq()<1e-6&&A.set(1,0,0),A.normalize();let z=i.createImpulseJoint(t.JointData.revolute(y,T,A),p.body,M.body,!0);z.setContactsEnabled(!1);let k=v==="knee"?2.35:2.45;z.setLimits(-Math.max(0,I-.03),Math.max(.2,k-I)),z.configureMotorVelocity(0,.6),this.J.push({A:p,C:M,rev:!0})}}e.updateMatrixWorld(!0),this.bq=new Map;for(let d of this.all)xd[d.name]&&this.bq.set(d,{body:this.B[xd[d.name]],q:d.getWorldQuaternion(Zo())});let u=this.bone.Body;this.bodyOff=u.getWorldPosition(Kt()).sub(this.B.pelvis.c0),this.owner={};for(let d of Xr)for(let f of d.pts)this.owner[f]=d.n}kickAll(e,t){if(!this.phys)return this.v.kickAll(e,t);let n=.87,i=Kt(),r=Kt();for(let o of Xr){let a=this.B[o.n].body,[l,c]=o.seg;i.copy(e(l)),r.copy(e(c));let h=i.clone().add(r).multiplyScalar(.5*n),u=Kt().subVectors(this.p0[c],this.p0[l]),d=Math.max(u.lengthSq(),.001),f=Kt().crossVectors(u,r.clone().sub(i)).divideScalar(d).multiplyScalar(n);f.clampLength(0,9),a.setLinvel(h,!0),a.setAngvel(f,!0)}}setTone(e,t){if(Math.abs(e.tone-t)<.05)return;e.tone=t;let n=Ko.JointAxis,i=e.j;for(let r of[n.AngX,n.AngY,n.AngZ])i.configureMotorPosition?i.configureMotorPosition(r,0,e.k*t,Math.sqrt(e.k*t)*1.2):i.rawSet.jointConfigureMotorPosition(i.handle,r,0,e.k*t,Math.sqrt(e.k*t)*1.2)}muscles(e){let t=this.age<.35?1:Math.max(.3,1-(this.age-.35)*.9);for(let n of this.J){if(n.rev)continue;this.setTone(n,t);let i=n.A.body,r=n.C.body,o=i.rotation(),a=r.rotation();vn.set(o.x,o.y,o.z,o.w),nm.set(a.x,a.y,a.z,a.w);let l=vn.clone().invert().multiply(nm);l.w<0&&(l.x=-l.x,l.y=-l.y,l.z=-l.z,l.w=-l.w);let c=2*Math.acos(Math.min(1,l.w)),h=Math.sqrt(Math.max(1e-9,1-l.w*l.w));zl.set(l.x/h,l.y/h,l.z/h).applyQuaternion(vn);let u=i.angvel(),d=r.angvel();if(kl.set(d.x-u.x,d.y-u.y,d.z-u.z),n.tw){let x=l.x*n.ax.x+l.y*n.ax.y+l.z*n.ax.z,p=2*Math.atan2(x,l.w);if(Math.abs(p)>n.tw){let M=n.ax.clone().applyQuaternion(vn),b=Math.sign(p),y=Math.max(0,kl.dot(M)*b),T=M.multiplyScalar(-b*(n.L*.6*(Math.abs(p)-n.tw)+n.c*y)*e);r.applyTorqueImpulse(T,!0),i.applyTorqueImpulse({x:-T.x,y:-T.y,z:-T.z},!0)}}if(c<=n.lim)continue;let f=n.L*(c-n.lim),g=Math.max(0,kl.dot(zl)),v=zl.clone().multiplyScalar(-f-n.c*g).multiplyScalar(e);r.applyTorqueImpulse(v,!0),i.applyTorqueImpulse({x:-v.x,y:-v.y,z:-v.z},!0)}}step(e,t={}){if(!this._active)return;if(!this.phys){this.v.step(e,t),this.landed=this.v.landed;return}this.age+=e;let n=Math.min(e,1/25),i=Math.max(1,Math.ceil(n/(1/180))),r=n/i,o=this.world;o.timestep=r;for(let l=0;l<i;l++)this.muscles(r),this.age>.12&&this.pushByBull(t.obstacles,r),o.step();let a=0;for(let[l,c]of Object.entries(this.B)){let h=c.body,u=h.translation(),d=h.linvel();a+=Math.hypot(d.x,d.y,d.z),(l==="pelvis"||l==="head")&&(!c.hit&&c.prevVy<-1.5&&d.y>c.prevVy*.4&&u.y<c.r+.18&&(c.hit=!0,this._onImpact?.(-c.prevVy,Kt(u.x,0,u.z),l)),u.y>c.r+.4&&(c.hit=!1),c.prevVy=d.y),l==="pelvis"&&this.age>.1&&Math.min(u.y,this.get("pelvis",kl).y)<.34&&(this.landed=!0)}this.speed=a/Xr.length,this.slowT=this.speed<.25?this.slowT+e:0}pushByBull(e,t){if(e)for(let n of Object.values(this.B)){let i=n.body,r=i.translation();for(let o of e){let a=o.a.x,l=o.a.y,c=o.a.z,h=o.b.x-a,u=o.b.y-l,d=o.b.z-c,f=r.x-a,g=r.y-l,v=r.z-c,x=(f*h+g*u+v*d)/(h*h+u*u+d*d||1);x=x<0?0:x>1?1:x;let p=f-h*x,M=g-u*x,b=v-d*x,y=Math.hypot(p,M,b)||1e-6,T=o.r+n.r;if(y<T){let _=i.linvel(),m=p/y,P=Math.max(0,M/y),E=b/y,S=_.x*m+_.y*P+_.z*E;if(S<1.2){let O=Math.min(1.2-S,(T-y)*30*t+.05);i.setLinvel({x:_.x+m*O,y:_.y+P*O,z:_.z+E*O},!0)}}}}}get(e,t){if(!this.phys)return this.v.get(e,t);let n=this.B[this.owner[e]||"pelvis"],i=n.body,r=i.translation(),o=i.rotation();return vn.set(o.x,o.y,o.z,o.w),t.copy(this.p0[e]).sub(n.c0).applyQuaternion(vn).add(zl.set(r.x,r.y,r.z))}bodyQ(e,t){let n=e.body.rotation();return t.set(n.x,n.y,n.z,n.w)}apply(e){if(!this.phys)return this.v.apply(e);let t=this.v;for(let o of this.all)o.quaternion.copy(t.capQ.get(o)),o.position.copy(t.capP.get(o));e.updateMatrixWorld(!0);let n=this.B.pelvis,i=this.bodyQ(n,Zo()),r=n.body.translation();for(let o of this.all){let a=this.bq.get(o);if(!a)continue;let l=this.bodyQ(a.body,Zo()).multiply(a.q);o===this.bone.Body?this.setWorld(o,l,Kt(r.x,r.y,r.z).add(this.bodyOff.clone().applyQuaternion(i))):o===this.bone.FootL||o===this.bone.FootR?this.setWorld(o,l,this.get(o===this.bone.FootL?"ftL":"ftR",Kt())):this.setWorld(o,l)}}capsules(){if(!this.phys)return this.v.capsules();let e=n=>this.get(n,Kt()),t=[{a:e("pelvis"),b:e("neck"),r:.15},{a:e("neck"),b:e("head"),r:.1}];for(let n of["L","R"])t.push({a:e("hp"+n),b:e("kn"+n),r:.08},{a:e("kn"+n),b:e("ft"+n),r:.06}),t.push({a:e("sh"+n),b:e("el"+n),r:.05},{a:e("el"+n),b:e("ha"+n),r:.045});return t}};var qe=(s=0,e=0,t=0)=>new L(s,e,t),zs=new L(0,1,0),xs=s=>s*s*(3-2*s);function vd(s,e,t,n){let i=s.clone();return i.onBeforeCompile=r=>{r.uniforms.uBindM=t,Object.assign(r.uniforms,n),r.vertexShader=`uniform mat4 uBindM; varying vec3 vPB; varying vec3 vNB;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPB = (uBindM * vec4(position, 1.0)).xyz; vNB = normalize(mat3(uBindM) * normal);`),r.fragmentShader=`varying vec3 vPB; varying vec3 vNB;
      uniform vec3 uGold; uniform float uGoldMetal; uniform float uGoldRough; uniform float uMotif; uniform vec4 uWound[3];
      // sang : taches autour des blessures, qui coulent vers le bas
      float bloodAt(vec3 p) {
        float b = 0.0;
        for (int i = 0; i < 3; i++) {
          vec4 w = uWound[i];
          if (w.w < 0.001) continue;
          vec3 d = p - w.xyz;
          d.y *= d.y < 0.0 ? 0.45 + 0.25 * sin(p.x * 160.0) : 1.3;
          float wob = 0.012 * sin(p.x * 90.0 + p.y * 70.0) + 0.009 * sin(p.y * 130.0 - p.z * 80.0);
          b = max(b, 1.0 - smoothstep(w.w * 0.7, w.w, length(d) + wob));
        }
        return b;
      }
      // motifs de broderie (coordonn\xE9es en m\xE8tres sur le corps)
      float motifPat(vec3 p) {
        if (uMotif < 0.5) { // arabesques
          float ar = sin(p.x * 55.0 + 2.0 * sin(p.y * 40.0)) * sin(p.y * 48.0 + 2.0 * sin(p.z * 45.0 + p.x * 20.0));
          return smoothstep(0.55, 0.75, ar);
        }
        if (uMotif < 1.5) { // fleurs
          vec2 q = vec2(p.x + p.z * 0.6, p.y) * 11.0; vec2 id = floor(q); vec2 c = fract(q) - 0.5;
          c += 0.1 * vec2(sin(id.y * 3.1 + id.x), cos(id.x * 2.7 - id.y));
          float r = length(c), a = atan(c.y, c.x), pe = 0.24 + 0.1 * cos(a * 5.0 + id.x);
          return max((1.0 - smoothstep(pe - 0.035, pe, r)) * smoothstep(0.06, 0.09, r), 1.0 - smoothstep(0.035, 0.05, r));
        }
        if (uMotif < 2.5) { // flammes
          float x = (p.x + p.z * 0.7) * 14.0, id = floor(x), f = fract(x) - 0.5;
          float h = fract(p.y * 4.5 + 0.37 * id);
          float w = pow(1.0 - h, 1.4) * 0.42;
          return 1.0 - smoothstep(w - 0.05, w, abs(f + 0.09 * sin(h * 10.0 + id * 2.0)));
        }
        // losanges
        vec2 q = vec2(p.x + p.z * 0.6, p.y) * 13.0;
        float d = abs(fract(q.x + q.y) - 0.5) + abs(fract(q.x - q.y) - 0.5);
        return 1.0 - smoothstep(0.07, 0.13, abs(d - 0.5));
      }
      float goldMask(vec3 p, vec3 n) {
        float arab = motifPat(p);
        float seq = smoothstep(0.8, 0.95, sin(p.x * 140.0) * sin(p.y * 140.0) * sin(p.z * 140.0 + 1.0));
        float g;
        ${e==="jacket"?`
          float shoulder = smoothstep(1.36, 1.42, p.y) * (1.0 - smoothstep(0.32, 0.4, abs(p.x)));
          float hem = 1.0 - smoothstep(1.0, 1.05, p.y);
          float front = (1.0 - smoothstep(0.012, 0.03, abs(abs(p.x) - 0.085))) * step(0.2, n.z);
          g = max(max(arab * 0.85, shoulder * (0.7 + 0.3 * arab)), max(hem, front));`:e==="pants"?`
          float side = smoothstep(0.62, 0.9, abs(n.x));
          float waist = smoothstep(0.98, 1.02, p.y);
          g = max(side * (0.6 + 0.4 * arab), waist * 0.9) + arab * 0.18;`:`
          g = 0.0;`}
        return clamp(g + seq * 0.35, 0.0, 1.0);
      }
      `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 pm = vPB;
        float gold = goldMask(pm, normalize(vNB));
        ${e==="socks"?"float shoe = 1.0 - smoothstep(0.07, 0.09, pm.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), shoe);":""}
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold, gold);
        float bloodK = bloodAt(pm);
        gold *= 1.0 - bloodK;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.004, 0.01), bloodK * 0.93);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(roughnessFactor, uGoldRough, gold), 0.22, bloodK);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, uGoldMetal, gold);`)},i.customProgramCacheKey=()=>"traje-"+e,i}function QM(){let s=new ht,e=new Qe({color:789259,roughness:.55}),t=new _e(new Zt(1,28,14,0,Math.PI*2,0,Math.PI*.6),e);t.scale.set(1,.62,.92),s.add(t);for(let a of[-.78,.78]){let l=new _e(new Zt(.55,20,14),e);l.position.set(a,.12,-.05),l.scale.set(1,.82,.95),s.add(l)}let n=new _e(new Os(.55,.12,8,24),e);n.rotation.x=Math.PI/2,n.position.y=.48,n.scale.set(1.2,1,1),s.add(n);let i=new Qe({color:14263866,metalness:1,roughness:.35}),r=new _e(new Os(1,.06,6,40),i);r.rotation.x=Math.PI/2,r.position.y=.03,r.scale.set(1.01,.93,1),s.add(r);let o=new ht;for(let a of[-1.28,1.28]){let l=new _e(new ri(.24,1),i);l.position.set(a,-.05,-.05),o.add(l)}return s.add(o),r.visible=o.visible=!1,s.userData={band:r,pomp:o,black:e,gold:i},s.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),s}function eb(s){let e=s.attributes.position,t=s.index,n=e.count,i=f=>`${Math.round(e.getX(f)*1e4)},${Math.round(e.getY(f)*1e4)},${Math.round(e.getZ(f)*1e4)}`,r=new Array(n),o=new Map;for(let f=0;f<n;f++)r[f]=i(f),o.has(r[f])||o.set(r[f],qe());let a=qe(),l=qe(),c=qe(),h=qe(),u=t?t.count/3:n/3;for(let f=0;f<u;f++){let g=t?t.getX(f*3):f*3,v=t?t.getX(f*3+1):f*3+1,x=t?t.getX(f*3+2):f*3+2;a.fromBufferAttribute(e,g),l.fromBufferAttribute(e,v),c.fromBufferAttribute(e,x),h.subVectors(c,l).cross(a.sub(l));for(let p of[g,v,x])o.get(r[p]).add(h)}let d=new Float32Array(n*3);for(let f=0;f<n;f++){let g=o.get(r[f]).clone().normalize();d.set([g.x,g.y,g.z],f*3)}s.setAttribute("normal",new Tt(d,3))}var yd={Head:[.87,.87,.87],PalmL:[.82,.82,.82],PalmR:[.82,.82,.82],Abdomen:[.9,1,.9],Torso:[1.17,1,1.08]};function tb(s=14263866){return new Qe({color:s,metalness:1,roughness:.32})}function nb(s){let e=new ht,t=new _e(new Zt(1,18,10,0,Math.PI*2,0,Math.PI*.55),s);t.scale.set(.075,.03,.068),e.add(t);let n=new ut(.0035,.0045,.045,5);for(let i=0;i<14;i++){let r=i/14*Math.PI*2,o=new _e(n,s);o.position.set(Math.cos(r)*.07,-.012,Math.sin(r)*.062),e.add(o)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),e}var _d=qe(),Md=qe(),bd=qe(),ib=qe(),sb=qe(),wd=new Je,Vl=new Je;function om(s,e,t){s.getWorldPosition(_d),Md.subVectors(e,_d).normalize(),bd.subVectors(t,_d).normalize(),!(Md.lengthSq()<1e-8||bd.lengthSq()<1e-8)&&(wd.setFromUnitVectors(Md,bd),s.getWorldQuaternion(Vl),wd.multiply(Vl),s.parent.getWorldQuaternion(Vl).invert(),s.quaternion.copy(Vl.multiply(wd)),s.updateMatrixWorld(!0))}function am(s,e,t,n,i){let r=s.getWorldPosition(qe()),o=e.getWorldPosition(qe()),a=t.getWorldPosition(qe()),l=r.distanceTo(o),c=o.distanceTo(a),h=ib.subVectors(n,r),u=pt.clamp(h.length(),Math.abs(l-c)+.001,(l+c)*.998);h.normalize();let d=sb.subVectors(i,r);d.addScaledVector(h,-d.dot(h)).normalize();let f=pt.clamp((l*l+u*u-c*c)/(2*l*u),-1,1),g=r.clone().addScaledVector(h,l*f).addScaledVector(d,l*Math.sqrt(1-f*f));om(s,o,g),e.getWorldPosition(o),t.getWorldPosition(a),om(e,a,r.clone().addScaledVector(h,u))}var Sd=new Je,lm=new Je,cm=new Je;function pi(s,e,t){!s||Math.abs(t)<1e-5||(Sd.setFromAxisAngle(e,t),s.getWorldQuaternion(lm),Sd.multiply(lm),s.parent.getWorldQuaternion(cm).invert(),s.quaternion.copy(cm.multiply(Sd)),s.updateMatrixWorld(!0))}var ks=s=>Math.atan2(Math.sin(s),Math.cos(s)),jn=pt.clamp,Hs=pt.lerp,Ed=1.45,Gl=.6,Wl={spread:.6,y:1.04,fwd:.42,rot:0,twist:0,lean:0,lead:0},Xl=class{constructor(e,t){this.root=new ht,t.add(this.root),this.pivot=new ht,this.pivot.position.y=1,this.root.add(this.pivot);let n=e.scene;this.model=n;let i=new fn().setFromObject(n),r=i.max.y-i.min.y;this.scale=1.78/r,n.scale.setScalar(this.scale),n.position.y=-i.min.y*this.scale-1,this.pivot.add(n),this.root.updateMatrixWorld(!0),this.L={uGold:{value:new Te(.72,.48,.12)},uGoldMetal:{value:1},uGoldRough:{value:.38},uMotif:{value:0},uWound:{value:[new gt,new gt,new gt]}},this.wounds=[],this.suit=[],this.skin=null,this.hair=null,n.traverse(u=>{if(!u.isMesh)return;let d={value:new Xe().makeTranslation(0,0,0).multiply(u.matrixWorld)};u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,eb(u.geometry);let f=(Array.isArray(u.material)?u.material:[u.material]).map(g=>{if(g.name==="Shirt"){let v=vd(g,"jacket",d,this.L);return v.color.set(8194583),v.roughness=.5,this.suit.push(v),v}if(g.name==="Pants"){let v=vd(g,"pants",d,this.L);return v.color.set(8194583),v.roughness=.5,this.suit.push(v),v}if(g.name==="Socks"){let v=vd(g,"socks",d,this.L);return v.color.set(15901624),v.roughness=.7,v}if(g.name==="Hair"){let v=g.clone();return v.color.set(854279),this.hair=v,v}if(g.name==="Skin"){let v=g.clone();return this.skin=v,v}return g});u.material=Array.isArray(u.material)?f:f[0]});let o=u=>{let d=null;return n.traverse(f=>{!d&&f.isBone&&f.name===u&&(d=f)}),d};this.b={head:o("Head"),torso:o("Torso"),abd:o("Abdomen"),hips:o("Hips"),uaL:o("UpperArmL"),laL:o("LowerArmL"),hL:o("PalmL"),uaR:o("UpperArmR"),laR:o("LowerArmR"),hR:o("PalmR")};let a=this.b.head;for(;a&&a.parent&&a.parent!==this.b.hips;)a=a.parent;this.b.spine=a&&a.parent===this.b.hips?a:null,this.flipLR=this.b.hL.getWorldPosition(qe()).x<0,this.flipLR&&([this.b.uaL,this.b.uaR]=[this.b.uaR,this.b.uaL],[this.b.laL,this.b.laR]=[this.b.laR,this.b.laL],[this.b.hL,this.b.hR]=[this.b.hR,this.b.hL]),this.bodyScale=[];for(let[u,d]of Object.entries(yd)){let f=o(u);f&&this.bodyScale.push([f,new L(...d)])}this.applyScale(),this.root.updateMatrixWorld(!0),this.addDetails(o);let l=QM(),c=this.b.head.getWorldPosition(qe());l.scale.setScalar(.105*yd.Head[0]),l.position.set(c.x,c.y+(1.78-.035-c.y)*yd.Head[1],c.z-.01),this.root.add(l),this.b.head.attach(l),this.montera=l,this.mixer=new ps(n),this.rest=[],n.traverse(u=>{u.isBone&&this.rest.push([u,u.quaternion.clone(),u.position.clone()])});let h=u=>e.animations.find(d=>u.test(d.name));this.act={};for(let[u,d]of[["idle",/Man_Idle/],["walk",/Man_Walk/],["run",/Man_Run$/]]){let f=h(d);if(!f)continue;let g=this.mixer.clipAction(f);g.play(),g.setEffectiveWeight(0),this.act[u]=g}this.act.idle.setEffectiveWeight(1),this.w={idle:1,walk:0,run:0},this.pos=this.root.position,this.yaw=0,this.turnRate=0,this.vel=qe(),this.mode="stance",this.t=0,this.side=1,this.legYaw=0,this.twist=0,this.headYaw=0,this.pose={...Wl},this.handL=qe(),this.handR=qe(),this.invuln=0,this.toss={v:qe(),ang:0},this.passU=0,this.passDrive=null,this.phase="sweep",this.remateFrom=null,this.arms=1,this.sprint=!1,this.rag=new Hl(new Bl(n,{flipLR:this.flipLR})),this.footInLeg={};for(let u of["L","R"])this.footInLeg[u]=this.rag.bone["LowerLeg"+u].worldToLocal(this.rag.bone["Foot"+u].getWorldPosition(qe()));this.boneByName=u=>this.rag.bone[u]||o(u)}applyScale(){for(let[e,t]of this.bodyScale)e.scale.copy(t)}addDetails(e){let t=this.trim=tb(),n=(d,f,g)=>(d.position.copy(g),this.root.add(d),this.root.updateMatrixWorld(!0),f.attach(d),d);for(let d of["L","R"]){let f=e("UpperArm"+d),g=e("Shoulder"+d);if(!f||!g)continue;let v=f.getWorldPosition(qe()),x=Math.sign(v.x)||1,p=nb(t);p.rotation.z=-x*.35,n(p,g,v.add(qe(x*.015,.045,0)));let M=e("LowerLeg"+d);if(M){let b=M.getWorldPosition(qe()),y=new ht;for(let T=0;T<3;T++){let _=new _e(new Zt(.014,8,6),t);_.position.set(0,-T*.022,T*.004),y.add(_)}n(y,M,b.add(qe(Math.sign(b.x)*.07,-.02,.01)))}}let i=e("Head"),r=i.getWorldPosition(qe()),o=new fn,a=qe();if(this.model.traverse(d=>{if(!(!d.isSkinnedMesh||!(Array.isArray(d.material)?d.material:[d.material]).some(g=>g===this.skin)))for(let g=0;g<d.geometry.attributes.position.count;g++)d.getVertexPosition(g,a),a.applyMatrix4(d.matrixWorld),a.y>r.y-.02&&o.expandByPoint(a)}),o.isEmpty())return;let l=new Qe({color:854279,roughness:.7});this.hairBits=[];let c=o.getCenter(qe()),h=o.getSize(qe()),u=new _e(new Zt(.03,12,8),l);u.scale.set(1,.8,.9),n(u,i,qe(c.x,c.y-h.y*.12,o.min.z-.008)),this.hairBits.push(u);for(let d of[-1,1]){let f=new _e(new Vt(.008,h.y*.28,h.z*.2),l);n(f,i,qe(c.x+d*(h.x/2+.001),c.y-h.y*.06,c.z+h.z*.12)),this.hairBits.push(f);let g=new _e(new Vt(h.x*.22,.007,.006),l);g.rotation.z=d*.12,n(g,i,qe(c.x+d*h.x*.17,c.y+h.y*.1,o.max.z+.001)),this.hairBits.push(g)}for(let d of this.hairBits)d.castShadow=!1}addWound(){let e=[{p:[.1,.62,.075],a:"UpperLegL",b:"LowerLegL",t:.45},{p:[-.1,.62,.075],a:"UpperLegR",b:"LowerLegR",t:.45},{p:[.13,.98,.05],a:"Hips",b:"Torso",t:.7},{p:[-.13,1,.05],a:"Hips",b:"Torso",t:.75}],t=e.filter(o=>!this.wounds.some(a=>a.spot===o)),n=(t.length?t:e)[Math.floor(Math.random()*(t.length||e.length))],i=this.wounds.length<3?this.wounds.length:Math.floor(Math.random()*3),r={spot:n,slot:i,r:.012,target:.075+Math.random()*.03,side:n.p[0]};return this.wounds[i]=r,this.L.uWound.value[i].set(...n.p,r.r),r}clearWounds(){this.wounds=[];for(let e of this.L.uWound.value)e.set(0,0,0,0)}woundPos(e,t){let n=this.boneByName(e.spot.a).getWorldPosition(qe()),i=this.boneByName(e.spot.b).getWorldPosition(qe());t.copy(n).lerp(i,e.spot.t);let r=qe(Math.sin(this.yaw),0,Math.cos(this.yaw)),o=qe(Math.cos(this.yaw),0,-Math.sin(this.yaw));return this.rag.active||t.addScaledVector(r,.07).addScaledVector(o,Math.sign(e.side)*.04),t}get lastWound(){return this.wounds.reduce((e,t)=>t&&(!e||t.born>e.born)?t:e,null)}setLook(e){for(let n of this.suit)n.color.set(e.suit);this.L.uGold.value.setRGB(...e.gold),this.L.uGoldMetal.value=e.metal,this.L.uGoldRough.value=e.rough,this.L.uMotif.value=e.motif,this.skin&&e.skin&&this.skin.color.set(e.skin),this.hair&&e.hair&&this.hair.color.set(e.hair),this.hairBits?.length&&e.hair&&this.hairBits[0].material.color.set(e.hair);let t=this.montera.userData;t.band.visible=e.trim>=1,t.pomp.visible=e.trim>=2}get vulnerable(){return this.invuln<=0&&!["tossed","down","getup"].includes(this.mode)}get canMove(){return this.mode==="stance"||this.mode==="cite"}pass(e,t=null,n="veronica"){return this.mode!=="stance"&&this.mode!=="cite"?!1:(this.mode="pass",this.t=0,this.side=e,this.passU=0,this.phase="sweep",this.kind=n,this.yaw0=this.yaw,this.baseYaw=t??this.yaw,this.passDrive=null,this.vel.set(0,0,0),!0)}cite(){this.mode==="stance"&&(this.mode="cite",this.t=0)}desplante(){return this.canMove?(this.mode="desplante",this.t=0,this.vel.set(0,0,0),!0):!1}dodge(e){return!this.vulnerable||this.mode==="dodge"?!1:(this.mode="dodge",this.t=0,this.invuln=.6,this.vel.copy(e).setY(0).normalize().multiplyScalar(7),!0)}gore(e,t=1){this.mode="tossed",this.t=0;let n=e.clone().setY(0).normalize(),i=qe(-n.z,0,n.x),r=Math.random()<.5?1:-1,o=n.clone().multiplyScalar(.55).addScaledVector(i,r*.85).normalize();this.tossDir=o.clone();let a=qe(-o.z,0,o.x),l=(Math.random()-.5)*2.4;this.vel.set(0,0,0),this.pivot.rotation.set(0,0,0),this.pivot.position.y=1,this.rag.capture(this.root);let c=t*(.9+Math.random()*.25),h={pelvis:5.2,chest:4.2,neck:3.4,head:3,hpL:5.6,hpR:5.6,knL:6.4,knR:6.4,ftL:6.8,ftR:6.8,shL:3.7,shR:3.7,elL:3.7,elR:3.7,haL:3.9,haR:3.9},u={pelvis:3,chest:3.8,neck:4.4,head:4.8,hpL:2.6,hpR:2.6,knL:1.6,knR:1.6,ftL:.6,ftR:.6,shL:4,shR:4,elL:3.6,elR:3.6,haL:3.2,haR:3.2};this.rag.kickAll(f=>{let g=f.endsWith("L")?1:f.endsWith("R")?-1:0,v=qe().addScaledVector(o,u[f]*c).setY(h[f]*c).addScaledVector(a,g*l);return(f.startsWith("ha")||f.startsWith("el"))&&v.add(qe((Math.random()-.5)*3,Math.random()*1.5,(Math.random()-.5)*3)),v});let d=this.addWound();return d.born=performance.now(),d}triumph(){this.mode="triumph",this.t=0,this.vel.set(0,0,0)}reset(e,t){this.pos.copy(e),this.yaw=t,this.mode="stance",this.t=0,this.vel.set(0,0,0),this.invuln=0,this.legYaw=0,this.twist=0,this.pose={...Wl},this.pivot.rotation.set(0,0,0),this.pivot.position.y=1,this.rag.active=!1,this.getupFrom=null}push(e,t){this.pos.x+=e,this.pos.z+=t}targetPose(){let e=this.t,t={...Wl};switch(this.mode){case"cite":{let n=Math.sin(Math.min(1,e/.45)*Math.PI);t.rot=Math.sin(e*20)*.1*n,t.fwd+=.14*n,t.lean=.08*n;break}case"pass":{let n=this.side;if(this.phase==="sweep"){let i=this.passU,r=xs(i),o=Math.sin(Math.PI*i);if(t.twist=n*.45*r,t.rot=n*(-.3+1.05*r),t.y=1.04-.2*o,t.fwd=.42+.22*o,t.spread=.6+.04*o,t.lead=n*.1*r,t.lean=.32*o,this.kind==="chic"){let a=Math.sin(Math.PI*jn((i-.25)/.75,0,1));t.spread=Hs(t.spread,.28,a),t.fwd=Hs(t.fwd,.16,a),t.y=Hs(t.y,1,a),t.lean*=1-a,t.twist*=1-a}}else{let i=xs(Math.min(1,e/.6)),r=this.remateFrom;for(let o in t)t[o]=Hs(r[o],Wl[o],i);t.y+=.12*Math.sin(Math.PI*i)}break}case"desplante":case"triumph":{let n=xs(Math.min(1,e/.45)),i=this.mode==="triumph"?Math.sin(e*3)*.05:0;t.spread=Hs(.6,.82,n),t.y=Hs(1.04,1.66,n)+i,t.fwd=Hs(.42,.16,n),t.lean=-.14*n;break}case"dodge":t.spread=.42,t.y=1.12,t.fwd=.3,t.lean=-.1;break}return t}update(e,t,n,i={}){this.t+=e,this.invuln=Math.max(0,this.invuln-e);for(let T of this.wounds)T&&T.r<T.target&&(T.r=Math.min(T.target,T.r+e*.035),this.L.uWound.value[T.slot].w=T.r);let r=this.mode;if(r==="tossed"||r==="down"){this.rag.step(e,i);let T=this.rag.get("pelvis",qe());if(this.pos.set(T.x,0,T.z),r==="tossed"&&this.rag.landed&&(this.mode="down",this.t=0),r==="down"&&this.t>1.3&&(this.rag.settled||this.t>3.4))this.startGetup();else{this.root.rotation.set(0,this.yaw,0),this.rag.apply(this.root),this.arms=0,this.b.hL.getWorldPosition(this.handL),this.b.hR.getWorldPosition(this.handR);return}}if(r==="pass")if(this.phase==="sweep"){let T=this.passDrive!=null?this.passDrive:this.t/.8;this.passU=jn(Math.max(this.passU,T,this.t/1.7),0,1);let _=Math.min(1,this.t/.14),m=this.kind==="chic"?this.side*Math.PI*2*xs(jn((this.passU-.3)/.7,0,1)):0;this.yaw=ks(this.yaw0+ks(this.baseYaw-this.yaw0)*xs(_)+this.side*.5*xs(this.passU)+m),this.passU>=1&&(this.phase="remate",this.t=0,this.remateFrom={...this.pose})}else this.t>.6&&(this.mode="stance",this.t=0);if(r==="cite"&&this.t>.45&&(this.mode="stance"),r==="desplante"&&this.t>1.6&&(this.mode="stance"),this.canMove){let _=this.localDir(t).f>.5,m=this.sprint&&_?4.3:2.1;this.vel.lerp(qe().copy(t).multiplyScalar(m),Math.min(1,e*7))}else r==="dodge"?(this.vel.multiplyScalar(Math.pow(.02,e)),this.t>.5&&(this.mode="stance",this.t=0)):this.vel.multiplyScalar(Math.pow(.001,e));if(r!=="tossed"&&this.pos.addScaledVector(this.vel,e),this.turnRate=0,n&&!i.lockFacing&&(this.canMove||r==="desplante"||r==="dodge")){let T=Math.atan2(n.x-this.pos.x,n.z-this.pos.z),_=ks(T-this.yaw),m=i.faceRate||2.6,P=jn(_*Math.min(1,e*(m>3?10:4)),-m*e,m*e);this.yaw=ks(this.yaw+P),this.turnRate=P/Math.max(e,1e-4)}let o=!1;this.mode==="getup"&&(this.t>Ed&&(this.mode="stance",this.t=0,this.invuln=1.2,this.getupFrom=null),o=this.t<Ed*.5);let a=Math.hypot(this.vel.x,this.vel.z),l=this.localDir(this.vel),c=0,h=1,u=0;if(a>.15){let T=Math.atan2(l.l,l.f);Math.abs(T)>1.95?(h=-1,c=jn(ks(T-Math.PI),-.9,.9)):c=jn(T,-1.25,1.25)}else Math.abs(this.turnRate)>.6&&(u=Math.min(1,Math.abs(this.turnRate)/2));(o||r==="pass")&&(c=0),this.legYaw+=(c-this.legYaw)*Math.min(1,e*9);let d=Math.max(a,u*1),f=jn(d/1.2,0,1),g=jn((a-2.8)/1.2,0,1),v=o?{idle:1,walk:0,run:0}:{idle:1-f,walk:f*(1-g),run:f*g};for(let T of["idle","walk","run"])this.w[T]+=(v[T]-this.w[T])*Math.min(1,e*9),this.act[T]?.setEffectiveWeight(this.w[T]);this.act.walk&&(this.act.walk.timeScale=h*jn(d/1.35,.55,1.7)),this.act.run&&(this.act.run.timeScale=jn(a/4,.8,1.4));for(let[T,_,m]of this.rest)T.quaternion.copy(_),T.position.copy(m);this.mixer.update(e),this.applyScale(),this.root.rotation.set(0,this.yaw,0),this.root.updateMatrixWorld(!0);let x=this.targetPose(),p=r==="pass"&&this.phase==="sweep"?1:Math.min(1,e*12);for(let T in x)this.pose[T]+=(x[T]-this.pose[T])*p;let M=this.pose,b=qe(Math.cos(this.yaw),0,-Math.sin(this.yaw)),y=!o&&r!=="getup"&&!this.noCape;if(!o){pi(this.b.hips,zs,this.legYaw),pi(this.b.spine,zs,-this.legYaw);let T=0,_=i.lookAt||n;n&&this.canMove&&(T=jn(ks(Math.atan2(n.x-this.pos.x,n.z-this.pos.z)-this.yaw),-.5,.5)*.7),this.twist+=(T-this.twist)*Math.min(1,e*8),pi(this.b.torso||this.b.spine,zs,M.twist+this.twist);let m=r==="pass"?-.01:-.04;pi(this.b.spine||this.b.torso,b,M.lean+m);let P=0;_&&r!=="desplante"&&r!=="triumph"&&(P=jn(ks(Math.atan2(_.x-this.pos.x,_.z-this.pos.z)-this.yaw-M.twist-this.twist),-.8,.8)*.8),this.headYaw+=(P-this.headYaw)*Math.min(1,e*6),pi(this.b.head,zs,this.headYaw),(r==="desplante"||r==="triumph")&&pi(this.b.head,b,-.25*xs(Math.min(1,this.t/.5)))}if(this.arms+=((y?1:0)-this.arms)*Math.min(1,e*6),this.arms>.5){let T=M.rot+M.twist+this.twist,_=qe(M.spread,M.y+M.lead,M.fwd).applyAxisAngle(zs,T),m=qe(-M.spread,M.y-M.lead,M.fwd).applyAxisAngle(zs,T);r==="show"&&(_=qe(.4,.98,.12),m=qe(.12,1.08,.3));let P=this.root.localToWorld(_),E=this.root.localToWorld(m),S=qe(0,0,-1).applyAxisAngle(zs,this.yaw),O=this.b.uaL.getWorldPosition(qe());am(this.b.uaL,this.b.laL,this.b.hL,P,O.clone().add(qe(0,-1,0)).addScaledVector(S,.7).addScaledVector(b,.5));let I=this.b.uaR.getWorldPosition(qe());am(this.b.uaR,this.b.laR,this.b.hR,E,I.clone().add(qe(0,-1,0)).addScaledVector(S,.7).addScaledVector(b,-.5))}if(this.mode==="getup"&&this.getupFrom){let T=this.getupFrom.map(([S])=>[S.quaternion.clone(),S.position.clone()]);this.kneelPose(b);let _=this.getupFrom.map(([S])=>[S.quaternion.clone(),S.position.clone()]),m=this.t,P=m<Gl,E=xs(P?m/Gl:Math.min(1,(m-Gl)/(Ed-Gl)));this.getupFrom.forEach(([S,O,I],A)=>{let[z,k]=P?[O,I]:_[A],[G,J]=P?_[A]:T[A];S.quaternion.slerpQuaternions(z,G,E),S.position.lerpVectors(k,J,E)}),this.root.updateMatrixWorld(!0)}this.b.hL.getWorldPosition(this.handL),this.b.hR.getWorldPosition(this.handR)}kneelPose(e){let t=this.rag.bone,n=t.Body.getWorldPosition(qe());n.y-=.37,this.rag.setWorld(t.Body,t.Body.getWorldQuaternion(new Je),n.addScaledVector(qe(Math.sin(this.yaw),0,Math.cos(this.yaw)),-.08));for(let i of["L","R"]){pi(t["UpperLeg"+i],e,i==="L"?-.2:-.35),pi(t["LowerLeg"+i],e,1.5);let r=t["LowerLeg"+i].localToWorld(this.footInLeg[i].clone());this.rag.setWorld(t["Foot"+i],t["Foot"+i].getWorldQuaternion(new Je),r)}pi(this.b.torso,e,.35),pi(this.b.head,e,-.2)}startGetup(){let e=this.rag,t=e.bone,n=e.get("pelvis",qe()),i=e.get("ftL",qe()).add(e.get("ftR",qe())).multiplyScalar(.5),r=[t.Body,t.FootL,t.FootR].map(o=>[o,o.getWorldQuaternion(new Je),o.getWorldPosition(qe())]);Math.hypot(i.x-n.x,i.z-n.z)>.1&&(this.yaw=Math.atan2(i.x-n.x,i.z-n.z)),this.pos.set(n.x,0,n.z),this.root.rotation.set(0,this.yaw,0),this.root.updateMatrixWorld(!0);for(let[o,a,l]of r)e.setWorld(o,a,l);this.getupFrom=e.all.map(o=>[o,o.quaternion.clone(),o.position.clone()]),e.active=!1,this.mode="getup",this.t=0,this.arms=0,this.legYaw=0,this.twist=0,this.headYaw=0}localDir(e){let t=Math.sin(this.yaw),n=Math.cos(this.yaw),i=Math.hypot(e.x,e.z)||1;return{f:(e.x*t+e.z*n)/i,l:(e.x*n-e.z*t)/i}}capsules(){let e=this.pos;return this.rag.active?this.rag.capsules():this.mode==="getup"?[]:[{a:qe(e.x,e.y+.12,e.z),b:qe(e.x,e.y+1.45,e.z),r:.2}]}};var En=(s=0,e=0,t=0)=>new L(s,e,t),rb={classique:{pts:[[0,0,0],[.45,.05,.08],[.8,.3,.22],[.9,.62,.38]],len:1,r:1},cornalon:{pts:[[0,0,0],[.45,.05,.08],[.8,.3,.22],[.9,.62,.38]],len:1.5,r:1.4},veleto:{pts:[[0,0,0],[.32,.22,.04],[.46,.68,.1],[.42,1.12,.16]],len:1.2,r:1.05},lyre:{pts:[[0,0,0],[.6,0,.04],[1.05,.32,.12],[1.12,.82,.2],[.9,1.2,.24]],len:1.3,r:1.1},gacho:{pts:[[0,0,0],[.45,-.06,.12],[.72,-.08,.42],[.78,.12,.68]],len:1.05,r:1},astifino:{pts:[[0,0,0],[.42,.08,.08],[.72,.38,.22],[.8,.76,.4]],len:1.15,r:.68}},ob={naturel:[14141857,11048298,1511692],claires:[5917240,12167298,15853516],ebene:[1840916,986122,328708]};function ab(s,e,t,n,i,r=40,o=12){let a=Math.max(4,Math.round(r*(n-t))),l=p=>Math.min(1,Math.max(0,p)),c=new Pn;c.getPoint=(p,M=new L)=>M.copy(s.getPointAt(l(t+(n-t)*l(p))));let h=new yl(c,a,1,o,!1),u=h.attributes.position,d=new Te,f=new Float32Array(u.count*3),g=new Te(i[0]),v=new Te(i[1]),x=new Te(i[2]);for(let p=0;p<=a;p++){let M=p/a,b=t+(n-t)*M,y=En();for(let _=0;_<o;_++)y.add(En().fromBufferAttribute(u,p*(o+1)+_));y.divideScalar(o);let T=e*(Math.pow(1-b,.8)*.97+.03);b<.55?d.copy(g).lerp(v,b/.55):d.copy(v).lerp(x,Math.pow((b-.55)/.45,1.6));for(let _=0;_<=o;_++){let m=p*(o+1)+_,P=En().fromBufferAttribute(u,m).sub(y).multiplyScalar(T).add(y);u.setXYZ(m,P.x,P.y,P.z),f.set([d.r,d.g,d.b],m*3)}}return h.setAttribute("color",new Tt(f,3)),h.computeVertexNormals(),h}var lb=`
  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ return vn(p) * 0.55 + vn(p * 2.1) * 0.3 + vn(p * 4.3) * 0.15; }`,an={cornalon:{label:"Cornal\xF3n",desc:"Cornes immenses : passe plus loin, passes serr\xE9es mieux pay\xE9es",group:"horn",shape:"cornalon",reach:.15,close:1.3,w:2},veleto:{label:"Veleto",desc:"Cornes dress\xE9es : il projette plus fort",group:"horn",shape:"veleto",power:1.15,w:3},lyre:{label:"Cornes en lyre",desc:"Tr\xE8s larges : garde tes distances",group:"horn",shape:"lyre",reach:.25,w:2},bizco:{label:"Bizco",desc:"Une corne basse : son c\xF4t\xE9 droit est plus dangereux",group:"horn",shape:"classique",sides:{1:"classique","-1":"gacho"},reachSide:.25,w:3},astifino:{label:"Astifino",desc:"Cornes fines : d\xE9marre vite mais se fatigue",group:"horn",shape:"astifino",colors:"claires",accel:1.3,tire:.04,w:3},ebene:{label:"Cornes d\u2019\xE9b\xE8ne",desc:"Noires et brillantes",group:"hcolor",colors:"ebene",w:2},colosse:{label:"Colosse",desc:"\xC9norme : tourne lentement, mais quel choc",group:"size",scale:1.25,steer:.8,power:1.2,kg:120,w:2},sec:{label:"Sec et nerveux",desc:"Fin et rapide, il tourne serr\xE9",group:"size",slim:1,vmax:1.1,steer:1.25,kg:-40,w:3},morrillo:{label:"Morrillo",desc:"Cou \xE9norme : charge t\xEAte basse, plus droit",group:"neck",morrillo:1,straight:.75,kg:40,w:3},cicatrices:{label:"Cicatrices",desc:"Vieux combattant : il feinte plus souvent",group:"scars",scars:!0,feint:.25,w:3},vapeur:{label:"Souffle de vapeur",desc:"Il souffle fort avant de charger",group:"steam",steam:!0,w:2},braise:{label:"Yeux de braise",desc:"Il charge presque sans pr\xE9venir",group:"eyes",ember:!0,prep:.6,w:1},jabonero:{label:"Robe jabonera",desc:"Couleur cr\xE8me, tr\xE8s rare",group:"coat",coat:"jabonero",w:2},berrendo:{label:"Robe berrenda",desc:"Noir \xE0 grandes taches blanches",group:"coat",coat:"berrendo",w:2},salpicado:{label:"Robe salpicada",desc:"Mouchet\xE9 de clair",group:"coat",coat:"salpicado",w:2},legende:{label:"Taureau l\xE9gendaire",desc:"Immense, lyre \xE0 pointes dor\xE9es. Une seule fois par carri\xE8re.",group:"legend",shape:"lyre",hornScale:1.25,goldTip:!0,scale:1.3,morrillo:.6,steam:!0,vmax:1.1,reach:.4,power:1.25,steer:.9,w:0}};function hm(s=[]){let e=s.map(i=>an[i]).filter(Boolean),t={reach:0,reachSide:0,power:1,steer:1,straight:1,vmax:1,accel:1,tire:0,feint:0,prep:1,close:1},n={shape:"classique",sides:null,hornScale:1,goldTip:!1,colors:null,scale:1,slim:0,morrillo:0,scars:!1,steam:!1,ember:!1};for(let i of e){for(let r of["reach","reachSide","tire","feint"])i[r]&&(t[r]+=i[r]);for(let r of["power","steer","straight","vmax","accel","prep","close"])i[r]&&(t[r]*=i[r]);i.shape&&Object.assign(n,{shape:i.shape,sides:i.sides||null,hornScale:i.hornScale||1,goldTip:!!i.goldTip,colors:n.colors||null,hornColors:i.colors||null}),i.group==="hcolor"&&(n.colors=i.colors),i.scale&&(n.scale*=i.scale),i.slim&&(n.slim=Math.max(n.slim,i.slim)),i.morrillo&&(n.morrillo=Math.max(n.morrillo,i.morrillo)),i.scars&&(n.scars=!0),i.steam&&(n.steam=!0),i.ember&&(n.ember=!0)}return n.colors=n.colors||n.hornColors||"naturel",{mod:t,look:n}}var Ad={jabonero:{main:12163690,light:14206108},berrendo:{main:1446932,light:2762532,pattern:1},salpicado:{main:2759186,light:4863014,pattern:2}},ql=class{constructor(e){this.bull=e,this.horn=null,this.head=null,e.root.traverse(t=>{t.isMesh&&/Horn/.test(t.material.name)&&(this.horn=t),t.isBone&&t.name==="Head"&&(this.head=t),t.isBone&&/^Neck[123]$|^Torso3$/.test(t.name)&&((this.bones||(this.bones={}))[t.name]=t),t.isMesh&&/Eye_Black/.test(t.material.name)&&(this.eye=t),t.isMesh&&/Muzzle/.test(t.material.name)&&(this.muzzle=t),t.isMesh&&/^Main$/.test(t.material.name)&&(this.body=t)}),this.extra=[],this.uPat={value:0},this.uScar={value:0},this.eyeColor0=this.eye?.material.color.clone(),this.patchSkin(),this.puffs=[],this.steamOn=!1,this.breathT=0}reset(){for(let e of this.extra)e.parent?.remove(e),e.userData.horn?(e.geometry.dispose(),e.material.dispose()):e.material?.dispose?.();this.extra=[],this.setBody({});for(let e of Object.values(this.bones||{}))e.scale.set(1,1,1);this.setScars(!1),this.setEmberEyes(!1),this.setSteam(!1)}analyseHorns(){let e=this.bull,t=this.horn,n=En(),i={1:[],"-1":[]};e.root.updateMatrixWorld(!0),t.skeleton.update();for(let r=0;r<t.geometry.attributes.position.count;r++){if(t.getVertexPosition(r,n),n.applyMatrix4(t.matrixWorld),e.root.worldToLocal(n),!isFinite(n.x+n.y+n.z)){this.bad=(this.bad||0)+1;continue}i[n.x>=0?1:-1].push(n.clone())}this.frame={};for(let r of[1,-1]){let o=i[r].sort((u,d)=>Math.abs(u.x)-Math.abs(d.x)),a=o.slice(0,Math.max(3,o.length*.15|0)),l=a.reduce((u,d)=>u.add(d),En()).divideScalar(a.length),c=o.reduce((u,d)=>d.distanceTo(l)>u.distanceTo(l)?d:u,l),h=Math.sqrt(a.reduce((u,d)=>u+d.distanceToSquared(l),0)/a.length);this.frame[r]={base:l,tip:c,len:l.distanceTo(c),r:Math.max(h,.025)}}if(this.headInv=new Xe().copy(e.root.matrixWorld).invert().multiply(this.head.matrixWorld).invert(),this.muzzle){let r=this.muzzle,o={1:null,"-1":null};for(let a=0;a<r.geometry.attributes.position.count;a++){r.getVertexPosition(a,n),n.applyMatrix4(r.matrixWorld);let l=e.root.worldToLocal(n.clone());if(!isFinite(l.x+l.y+l.z))continue;let c=l.x>=0?1:-1;(!o[c]||l.z>o[c].loc.z)&&(o[c]={loc:l,w:n.clone()})}this.nostrils=[1,-1].filter(a=>o[a]).map(a=>this.head.worldToLocal(o[a].w.clone()))}}setHorns(e="classique",{colors:t="naturel",goldTip:n=!1,scale:i=1,sides:r=null}={}){for(let a of this.extra.filter(l=>l.userData.horn))a.parent?.remove(a),a.geometry.dispose();this.extra=this.extra.filter(a=>!a.userData.horn),this.frame||this.analyseHorns(),this.horn.visible=!1;let o=this.bull;for(let a of[1,-1]){let l=this.frame[a],c=rb[r&&r[a]||e],h=l.len*c.len*i*1.05,u=l.r*1.1*c.r*Math.sqrt(i),d=c.pts.map(([x,p,M])=>En(x*a,p,M).multiplyScalar(h).add(l.base));if(d.some(x=>!isFinite(x.x+x.y+x.z)))throw new Error("horn NaN "+JSON.stringify(l));let f=new Do(d,!1,"centripetal"),g=new Qe({vertexColors:!0,roughness:t==="ebene"?.22:.42,metalness:t==="ebene"?.15:0}),v=n?[[0,.72,g],[.72,1,new Qe({color:15251530,metalness:1,roughness:.25})]]:[[0,1,g]];for(let[x,p,M]of v){let b=new _e(ab(f,u,x,p,ob[t]),M);b.castShadow=!0,b.userData.horn=!0,this.head.add(b),this.headInv.decompose(b.position,b.quaternion,b.scale),this.extra.push(b)}}}patchSkin(){let e=this.body?.material;if(!e)return;let t=this.body.geometry;t.computeBoundingBox();let n=t.boundingBox,i=n.getCenter(En()),r=n.getSize(En()),o={value:i},a={value:1/Math.max(r.x,r.y,r.z)},l=this.uPat,c=this.uScar;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uC:o,uS:a,uPat:l,uScar:c}),h.vertexShader=`uniform vec3 uC; uniform float uS; varying vec3 vObj;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vObj = (position - uC) * uS;`),h.fragmentShader=`uniform float uPat; uniform float uScar; varying vec3 vObj;
`+lb+`
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q = vObj;
        if (uPat > 0.5 && uPat < 1.5) { // berrendo : grandes taches blanches
          float n = fbm(q * 5.0 + 3.1);
          float m = smoothstep(0.56, 0.6, n);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.74, 0.66), max(m, smoothstep(-0.2, -0.27, q.y) * 0.9));
        } else if (uPat > 1.5) { // salpicado : mouchetures claires
          float n = vn(q * 46.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.55, 0.47), smoothstep(0.78, 0.84, n));
        }
        if (uScar > 0.5) { // cicatrices : traits clairs en diagonale sur les flancs
          float sc = 0.0;
          for (int i = 0; i < 6; i++) {
            float fi = float(i);
            vec2 a = vec2(-0.3 + fi * 0.1, 0.02 + 0.07 * sin(fi * 2.3));
            vec2 dir = normalize(vec2(1.0, 0.6 - fi * 0.22));
            vec2 pz = vec2(q.z, q.y) - a;
            float along = dot(pz, dir), across = abs(dot(pz, vec2(-dir.y, dir.x)));
            sc = max(sc, (1.0 - smoothstep(0.004, 0.011, across)) * step(0.0, along) * step(along, 0.1 + 0.025 * fi));
          }
          sc *= smoothstep(0.08, 0.14, abs(q.x));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.5, 0.42), sc);
        }`)},e.customProgramCacheKey=()=>"bull-skin"}setCoat(e){let t=this.bull.mats;t.Main?.color.set(e.main),t.Main_Light?.color.set(e.light),this.uPat.value=e.pattern||0}setScars(e){this.uScar.value=e?1:0}setBody({scale:e=1,slim:t=0,morrillo:n=0}={}){this.body_={scale:e,slim:t,morrillo:n},this.bull.root.scale.set(e*(1-.13*t),e*(1+.05*t),e*(1+.04*t)),this.applyBones()}applyBones(){let e=this.body_?.morrillo||0,t=this.bones;if(!t||!e)return;let n=1+.32*e;t.Torso3?.scale.set(n,n,1+.1*e),t.Neck1?.scale.set(1/n*1.12,1/n*1.12,1),t.Neck2?.scale.set(1/1.12,1/1.12,1)}setEmberEyes(e){let t=this.eye?.material;if(t&&(t.emissive=new Te(e?16726544:0),t.emissiveIntensity=e?3:0,e?t.color.set(4196352):this.eyeColor0&&t.color.copy(this.eyeColor0),e)){let n=Td(),i=this.eyeCenters();for(let r of i){let o=new ls(new Bi({map:n,color:16732192,transparent:!0,depthWrite:!1,blending:Xn}));o.scale.setScalar(.22),o.position.copy(r),this.bull.root.add(o),this.bull.root.updateMatrixWorld(!0),this.head.attach(o),this.extra.push(o)}}}eyeCenters(){let e=this.eye,t=En(),n=[],i=[];this.bull.root.updateMatrixWorld(!0);for(let r=0;r<e.geometry.attributes.position.count;r++)e.getVertexPosition(r,t),t.applyMatrix4(e.matrixWorld),this.bull.root.worldToLocal(t),(t.x>=0?n:i).push(t.clone());return[n,i].filter(r=>r.length).map(r=>r.reduce((o,a)=>o.add(a),En()).divideScalar(r.length))}setSteam(e){if(this.steamOn=e,!e)for(let t of this.puffs)t.life=0,t.sp.visible=!1}puff(e){let t=this.bull.root.parent;if(!t||!this.nostrils?.length)return;let n=this.puffs.find(a=>a.life<=0);if(!n){if(this.puffs.length>=36)return;let a=new ls(new Bi({map:Td(),color:15920872,transparent:!0,opacity:0,depthWrite:!1}));a.renderOrder=2,t.add(a),n={sp:a,v:En(),life:0,max:1},this.puffs.push(n)}let i=this.bull,r=this.nostrils[e%this.nostrils.length];this.head.localToWorld(n.sp.position.copy(r));let o=En(Math.cos(i.yaw),0,-Math.sin(i.yaw)).multiplyScalar(r.x>=0?1:-1);n.v.copy(i.fwd).multiplyScalar(.55+i.speed*.6).addScaledVector(o,.25).add(En((Math.random()-.5)*.2,-.32,(Math.random()-.5)*.2)),n.max=n.life=.9+Math.random()*.5,n.s=i.size||1,n.sp.visible=!0}update(e){if(this.steamOn&&this.bull.root.visible){let t=this.bull.state;if(this.breathT-=e,this.breathT<=0){let n=t==="prepare"||t==="feint";this.breathT=n?.75+Math.random()*.25:1.5+Math.random()*.6;let i=n?4:2;for(let r=0;r<i;r++)this.puff(r)}}for(let t of this.puffs){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.sp.visible=!1;continue}let n=1-t.life/t.max;t.v.multiplyScalar(1-Math.min(1,e*2.2)),t.v.y+=.35*e,t.sp.position.addScaledVector(t.v,e),t.sp.scale.setScalar((.08+n*.5)*t.s),t.sp.material.opacity=.34*Math.min(1,n*6)*Math.pow(1-n,1.4)}}steamPreview(){if(!this.muzzle)return;let e=this.muzzle,t=En(),n=[];this.bull.root.updateMatrixWorld(!0);for(let o=0;o<e.geometry.attributes.position.count;o++)e.getVertexPosition(o,t),t.applyMatrix4(e.matrixWorld),this.bull.root.worldToLocal(t),n.push(t.clone());let i=n.reduce((o,a)=>a.z>o.z?a:o,n[0]),r=Td();for(let o of[1,-1])for(let a=0;a<7;a++){let l=new ls(new Bi({map:r,color:16052198,transparent:!0,opacity:.32-a*.035,depthWrite:!1}));l.position.copy(i).add(En(o*(.04+a*.035),-.05-a*.025,.05+a*.07)),l.scale.setScalar(.08+a*.05),this.bull.root.add(l),this.extra.push(l)}}},jo;function Td(){if(jo)return jo;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),jo=new $n(s),jo.colorSpace=Pt,jo}var yn=()=>new L,cb=s=>Math.atan2(Math.sin(s),Math.cos(s)),um=[{name:"negro",main:1446932,light:2762532},{name:"casta\xF1o",main:3809042,light:6044196},{name:"c\xE1rdeno",main:3947839,light:7039851},{name:"colorado",main:5905422,light:8206880}],qr=class{constructor(e,t){this.root=new ht,t.add(this.root);let n=e.scene,i=new fn().setFromObject(n),r=1.65/(i.max.y-i.min.y);n.scale.setScalar(r),n.position.set(-((i.max.x+i.min.x)/2)*r,-i.min.y*r,-((i.max.z+i.min.z)/2)*r),this.len=(i.max.z-i.min.z)*r,this.root.add(n),this.mats={},n.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let l=(Array.isArray(a.material)?a.material:[a.material]).map(c=>{let h=c.clone();return h.roughness=/Horn/.test(c.name)?.45:.62,/Main/.test(c.name)&&(h.roughness=.5),this.mats[c.name]=h,h});a.material=Array.isArray(a.material)?l:l[0]}),this.mixer=new ps(n);let o=a=>e.animations.find(l=>l.name===a)||e.animations.find(l=>l.name.endsWith("|"+a));this.act={};for(let[a,l]of[["idle","Idle"],["low","Idle_Headlow"],["walk","Walk"],["gallop","Gallop"],["attack","Attack_Headbutt"],["hitL","Idle_HitReact_Left"],["hitR","Idle_HitReact_Right"]]){let c=o(l);if(!c)continue;let h=this.mixer.clipAction(c);h.play(),h.setEffectiveWeight(0),this.act[a]=h}this.act.attack?.setLoop(Ru),this.weights={idle:1,low:0,walk:0,gallop:0},this.pos=this.root.position,this.yaw=0,this.speed=0,this.state="hidden",this.t=0,this.vmax=9,this.prep=2.2,this.root.visible=!1,this.lured=!1,this.lureSide=yn(),this.nearFired=!1,this.attackT=0,this.pawT=0,this.stepT=0,this.on={},this.fwd=yn(),this.temper={prep:[2,2.3],hook:1,feint:0,stubborn:!1,rebound:1},this.feinted=!1,this.baseLen=this.len,this.size=1,this.act.idle?.setEffectiveWeight(1),this.mixer.update(0),this.mut=new ql(this),this.setMutations([])}setMutations(e=[]){let{mod:t,look:n}=hm(e);this.muts=e.slice(),this.mod=t,this.chargeN=0;let i=this.mut;i.reset(),i.setBody({scale:n.scale,slim:n.slim,morrillo:n.morrillo}),i.setHorns(n.shape,{colors:n.colors,goldTip:n.goldTip,scale:n.hornScale,sides:n.sides}),i.setScars(n.scars),i.setEmberEyes(n.ember),i.setSteam(n.steam),this.size=n.scale,this.len=this.baseLen*n.scale*(1+.04*n.slim),this.prep=this.temper.prep[0]*t.prep}goreR(e){let t=.85+this.mod.reach;if(this.mod.reachSide&&e){let n=Math.cos(this.yaw),i=-Math.sin(this.yaw);(e.x-this.pos.x)*n+(e.z-this.pos.z)*i<0&&(t+=this.mod.reachSide)}return t}vmaxNow(){return this.vmax*Math.max(.8,1-this.mod.tire*this.chargeN)}startCharge(e){this.state="charge",this.t=0,this.lured=!1,this.nearFired=!1,this.chargeN++,this.sense=Math.min(.7,(this.sense||0)+(this.learn||0)),e.onCharge?.()}setTemper(e){this.temper=e,this.prep=e.prep[0]*(this.mod?.prep||1)}rollPrep(){let[e,t]=this.temper.prep;this.prep=(e+Math.random()*(t-e))*(this.mod?.prep||1),this.feinted=!1}setCoat(e){let t=typeof e=="string"&&Ad[e]?{name:e,...Ad[e]}:um[(typeof e=="number"?e:0)%um.length];this.mut?this.mut.setCoat(t):(this.mats.Main?.color.set(t.main),this.mats.Main_Light?.color.set(t.light)),this.coat=t}enter(e,t){this.root.visible=!0,this.pos.copy(e),this.yaw=Math.atan2(t.x-e.x,t.z-e.z),this.speed=7,this.state="enter",this.t=0,this.lured=!1}exit(e){this.state="exit",this.exitTo=e.clone(),this.t=0}lure(e){this.state==="charge"&&!this.lured&&(this.lured=!0,this.lureSide.copy(e),this.nearFired=!1)}head(e){return e.copy(this.pos).addScaledVector(this.fwd,this.len*.46).setY(1*this.size)}capsules(){let e=this.size,t=Math.pow(e,.85),n=yn().copy(this.pos).addScaledVector(this.fwd,-this.len*.35).setY(1*e),i=yn().copy(this.pos).addScaledVector(this.fwd,this.len*.42).setY(.95*e),r=yn().copy(this.pos).addScaledVector(this.fwd,this.len*.5).setY(1.35*e),o=yn().copy(this.pos).addScaledVector(this.fwd,-this.len*.3).setY(.32*e),a=yn().copy(this.pos).addScaledVector(this.fwd,this.len*.36).setY(.32*e);return[{a:n,b:i,r:.42*t},{a:i,b:r,r:.26*t},{a:o,b:a,r:.2*t}]}steer(e,t,n){let i=Math.atan2(e.x-this.pos.x,e.z-this.pos.z),r=cb(i-this.yaw);return this.yaw+=pt.clamp(r,-t*n,t*n),Math.abs(r)}update(e,t){if(this.state==="hidden"){this.mut.update(e);return}this.t+=e;let n=t.torero.pos;this.fwd.set(Math.sin(this.yaw),0,Math.cos(this.yaw));let i=this.head(yn()),r=Math.hypot(n.x-i.x,n.z-i.z),o="idle";switch(this.state){case"enter":{o="gallop",this.speed=Math.min(this.speed+6*e,8.5),this.pos.length()<je-7&&(this.state="runout",this.t=0);break}case"runout":{this.speed=Math.max(1,this.speed-7.5*e),o=this.speed>3?"gallop":"walk",this.speed=Math.max(1,this.speed-7.5*(this.temper.rebound-1)*e),this.speed<=1.05&&this.t>.6/this.temper.rebound&&(this.state="recover",this.t=0);break}case"recover":{if(o="walk",this.pos.distanceTo(n)<7.5/Math.sqrt(this.temper.rebound)&&this.t<4){let c=yn().subVectors(this.pos,n).add(this.pos).setY(0);this.steer(c,1.8,e),this.speed=1.4}else{let c=this.steer(n,1.7*this.temper.rebound,e);this.speed=c>.3?1.1:.5,c<.2&&(this.state="prepare",this.t=0,this.rollPrep(),t.onPrepare?.())}break}case"prepare":{o="low",this.speed=Math.max(0,this.speed-4*e),this.steer(n,1.2,e),this.pawT-=e,this.pawT<=0&&(this.pawT=.55,t.onPaw?.(yn().copy(this.pos).addScaledVector(this.fwd,this.len*.3))),this.t>this.prep&&(!this.feinted&&Math.random()<Math.min(.85,this.temper.feint+this.mod.feint)?(this.feinted=!0,this.state="feint",this.t=0,t.onFeint?.()):this.startCharge(t));break}case"feint":{if(o=this.t<.55?"gallop":"low",this.speed=this.t<.55?Math.min(6,this.speed+12*e):Math.max(0,this.speed-16*e),this.steer(n,1.2,e),r<3.2){this.startCharge(t);break}this.t>1&&this.speed<.2&&(this.state="prepare",this.t=this.prep*.45);break}case"charge":{if(o="gallop",this.speed=Math.min(this.vmaxNow(),this.speed+10*this.mod.accel*e),this.lured){let c=yn().copy(n).addScaledVector(this.lureSide,1.75+this.mod.reach*.8+(this.size-1)*.8).addScaledVector(this.fwd,4);this.steer(c,3.6*this.mod.steer,e),!this.nearFired&&r<2&&(this.nearFired=!0,t.onNear?.())}else if(this.steer(yn().copy(n).addScaledVector(yn().subVectors(n,this.pos).normalize(),.4),1.15*this.temper.hook*this.mod.steer*this.mod.straight,e),r<this.goreR(n)&&t.torero.vulnerable){this.act.attack?.reset().setEffectiveWeight(1).play(),this.attackT=.6,t.onGore?.(this.fwd.clone()),this.state="runout",this.t=0;break}if(yn().subVectors(n,i).dot(this.fwd)<-.2){let c=Math.abs(this.fwd.x*(n.z-this.pos.z)-this.fwd.z*(n.x-this.pos.x));t.onPassed?.(c,this.lured),this.state="runout",this.t=0}this.t>5&&(this.state="runout",this.t=0);break}case"exit":{o="gallop",this.speed=Math.min(this.speed+6*e,8),this.steer(this.exitTo,2.5,e),this.pos.distanceTo(this.exitTo)<1.2&&(this.state="hidden",this.root.visible=!1,t.onExited?.());break}}if(this.state!=="enter"&&this.state!=="exit"){let l=Math.hypot(this.pos.x,this.pos.z);l>je-3.5&&this.fwd.x*this.pos.x+this.fwd.z*this.pos.z>0&&this.steer(yn(0,0,0),2.4+(l-(je-3.5)),e)}if(this.pos.addScaledVector(this.fwd,this.speed*e),this.state!=="enter"&&this.state!=="exit"){let l=Math.hypot(this.pos.x,this.pos.z);l>je-1.4&&this.pos.multiplyScalar((je-1.4)/l)}this.root.rotation.y=this.yaw,o==="gallop"&&this.speed>4&&(this.stepT-=e,this.stepT<=0&&(this.stepT=.07,t.onHoof?.(yn().copy(this.pos).addScaledVector(this.fwd,(Math.random()-.5)*this.len*.6),this.speed))),this.attackT-=e;let a={idle:0,low:0,walk:0,gallop:0};a[o]=1;for(let l in a)this.weights[l]+=(a[l]-this.weights[l])*Math.min(1,e*6),this.act[l]?.setEffectiveWeight(this.weights[l]*(this.attackT>0?.3:1));this.attackT<=0&&this.act.attack?.isRunning()&&this.act.attack.fadeOut(.2),this.act.gallop&&(this.act.gallop.timeScale=pt.clamp(this.speed/8,.7,1.5)),this.act.walk&&(this.act.walk.timeScale=pt.clamp(this.speed/1.2,.6,1.4)),this.mixer.update(e),this.mut.applyBones(),this.mut.update(e)}};var $l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hb=new as(-1,1,1,-1,0,1),Rd=class extends wt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},ub=new Rd,mi=class{constructor(e){this._mesh=new _e(ub,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $r=class extends Tn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zn.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new mi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jo=class extends Tn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Yl=class extends Tn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Zl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r($l),this.copyPass.material.blending=Gn,this.clock=new zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(o instanceof Jo?n=!0:o instanceof Yl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kl=class extends Tn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var dm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Yr=class s extends Tn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new sn(r,o,{type:Sn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new sn(r,o,{type:Sn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=dm;this.highPassUniforms=Zn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=$l;this.copyUniforms=Zn.clone(h.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Te,this.oldClearAlpha=1,this.basic=new pn,this.fsQuad=new mi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Yr.BlurDirectionX=new de(1,0);Yr.BlurDirectionY=new de(0,1);var fm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var jl=class extends Tn{constructor(){super();let e=fm;this.uniforms=Zn.clone(e.uniforms),this.material=new _l({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pm={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Jl=class extends Tn{constructor(e,t,n){super(),this.scene=e,this.camera=t;let i=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,o=n.maxblur!==void 0?n.maxblur:1;this.renderTargetDepth=new sn(1,1,{minFilter:nn,magFilter:nn,type:Sn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Co,this.materialDepth.depthPacking=Iu,this.materialDepth.blending=Gn;let a=pm,l=Zn.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=i,l.aspect.value=t.aspect,l.aperture.value=r,l.maxblur.value=o,l.nearClip.value=t.near,l.farClip.value=t.far,this.materialBokeh=new Ut({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new mi(this.materialBokeh),this._oldClearColor=new Te}render(e,t,n){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);let i=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}};function mm(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new $n(s);return n.colorSpace=Pt,n}var Ql=class{constructor(e,t=900){this.max=t,this.n=0,this.i=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.age=new Float32Array(t),this.size=new Float32Array(t);let n=new wt;n.setAttribute("position",new Tt(this.p,3).setUsage(Wi)),n.setAttribute("aAlpha",new Tt(new Float32Array(t),1).setUsage(Wi)),n.setAttribute("aSize",new Tt(new Float32Array(t),1).setUsage(Wi)),this.geo=n,this.mat=new Ut({uniforms:{map:{value:mm()},uColor:{value:new Te(14264440)},uScale:{value:400}},vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = aAlpha * smoothstep(1.2, 4.0, -mv.z); gl_PointSize = min(aSize * uScale / -mv.z, uScale * 0.25); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(uColor, t.a * vA); }`,transparent:!0,depthWrite:!1}),this.points=new Ns(n,this.mat),this.points.frustumCulled=!1,e.add(this.points)}emit(e,t,n=.4,i=1.2,r=.9,o=1.8){for(let a=0;a<t;a++){let l=this.i;this.i=(this.i+1)%this.max,this.p[l*3]=e.x+(Math.random()-.5)*n,this.p[l*3+1]=e.y+.05+Math.random()*.15,this.p[l*3+2]=e.z+(Math.random()-.5)*n;let c=Math.random()*Math.PI*2,h=Math.random()*n*2;this.v[l*3]=Math.cos(c)*h,this.v[l*3+1]=i*(.4+Math.random()*.8),this.v[l*3+2]=Math.sin(c)*h,this.life[l]=o*(.7+Math.random()*.6),this.age[l]=0,this.size[l]=r*(.6+Math.random()*.8)}}update(e){let t=this.geo.attributes.aAlpha.array,n=this.geo.attributes.aSize.array;for(let i=0;i<this.max;i++){if(this.age[i]>=this.life[i]){t[i]=0;continue}this.age[i]+=e;let r=this.age[i]/this.life[i];this.v[i*3]*=.97,this.v[i*3+1]=this.v[i*3+1]*.95-.15*e,this.v[i*3+2]*=.97,this.p[i*3]+=this.v[i*3]*e,this.p[i*3+1]+=this.v[i*3+1]*e,this.p[i*3+2]+=this.v[i*3+2]*e,t[i]=Math.sin(Math.min(1,r)*Math.PI)*.26,n[i]=this.size[i]*(.6+r*1.8)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}};function gm(s){let t=new Float32Array(1140);for(let o=0;o<380;o++){let a=Math.random()*Math.PI*2,l=Math.sqrt(Math.random())*18;t[o*3]=Math.cos(a)*l,t[o*3+1]=.3+Math.random()*6,t[o*3+2]=Math.sin(a)*l}let n=new wt;n.setAttribute("position",new Tt(t,3));let i=new Us({size:.05,map:mm(),color:16767392,transparent:!0,opacity:.55,depthWrite:!1,blending:Xn}),r=new Ns(n,i);return r.frustumCulled=!1,s.add(r),{update(o){r.rotation.y=o*.01,r.position.y=Math.sin(o*.3)*.15}}}var ec=class{constructor(e,t=260){this.n=t;let n=new Lt(.09,.07),i=new Qe({color:12849711,roughness:.6,side:ct});this.mesh=new Wt(n,i,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.s=Array.from({length:t},()=>({p:new L,v:new L,r:new qn,w:new L,on:!1})),this.m4=new Xe,this.q=new Je,this.one=new L(1,1,1),this.zero=new L;let r=new Te;for(let o=0;o<t;o++)this.mesh.setColorAt(o,r.setHSL(Math.random()<.8?.98:.1,.85,Math.random()<.8?.4:.85))}burst(e,t=200){this.mesh.visible=!0;for(let n=0;n<Math.min(t,this.n);n++){let i=this.s[n],r=Math.random()*Math.PI*2,o=16+Math.random()*4;i.p.set(Math.cos(r)*o,4+Math.random()*4,Math.sin(r)*o);let a=new L(e.x+(Math.random()-.5)*8,0,e.z+(Math.random()-.5)*8);i.v.subVectors(a,i.p).multiplyScalar(.25).setY(4+Math.random()*3),i.r.set(Math.random()*6,Math.random()*6,0),i.w.set(Math.random()*8,Math.random()*8,Math.random()*4),i.on=!0}}update(e){if(!this.mesh.visible)return;let t=!1;for(let n=0;n<this.n;n++){let i=this.s[n];i.on&&(t=!0,i.p.y>.02?(i.v.y-=9.8*e*.35,i.v.multiplyScalar(.985),i.p.addScaledVector(i.v,e),i.r.x+=i.w.x*e,i.r.y+=i.w.y*e,i.r.z+=i.w.z*e):(i.p.y=.02,i.r.x=-Math.PI/2)),this.m4.compose(i.p,this.q.setFromEuler(i.r),i.on?this.one:this.zero),this.mesh.setMatrixAt(n,this.m4)}this.mesh.instanceMatrix.needsUpdate=!0,t||(this.mesh.visible=!1)}clear(){for(let e of this.s)e.on=!1}},db={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRed:{value:0},uSat:{value:1.08},uVig:{value:1},uWarm:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uRed, uSat, uVig, uWarm; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat);
      c *= mix(vec3(1.0), vec3(1.06, 1.0, 0.9), uWarm);
      c = mix(c, c * vec3(0.92, 0.97, 1.08), smoothstep(0.35, 0.0, l) * 0.6); // ombres l\xE9g\xE8rement froides
      vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 1.25 * uVig;
      c *= v;
      c = mix(c, c * vec3(1.5, 0.35, 0.3), uRed * smoothstep(0.1, 0.6, length(d) * 1.4));
      c *= 1.0 + (h(vUv * 911.0 + fract(uTime) * 37.0) - 0.5) * 0.05;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`};function xm(s,e,t,n){let i=s.getSize(new de),r=new sn(i.x,i.y,{type:Sn,samples:n.high?4:2}),o=new Zl(s,r);o.addPass(new Kl(e,t));let a=new Jl(e,t,{focus:5,aperture:35e-5,maxblur:.009});a.enabled=!1,o.addPass(a);let l=new Yr(new de(i.x/2,i.y/2),.22,.5,1.05);o.addPass(l);let c=new $r(db);return o.addPass(c),o.addPass(new jl),{composer:o,bloom:l,grade:c,bokeh:a}}var tc=class{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.9;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n).connect(t.destination);let i=t.sampleRate*3,r=t.createBuffer(1,i,t.sampleRate),o=r.getChannelData(0),a=0,l=0,c=0;for(let v=0;v<i;v++){let x=Math.random()*2-1;a=.99765*a+x*.099,l=.963*l+x*.2965,c=.57*c+x*1.0526,o[v]=(a+l+c+x*.1848)*.2}this.noise=r;let h=t.createBufferSource();h.buffer=r,h.loop=!0;let u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=700,u.Q.value=.6,this.crowdGain=t.createGain(),this.crowdGain.gain.value=.14,h.connect(u).connect(this.crowdGain).connect(this.master),h.start();let d=t.createBufferSource();d.buffer=r,d.loop=!0,d.playbackRate.value=.5;let f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=400;let g=t.createGain();g.gain.value=.05,d.connect(f).connect(g).connect(this.master),d.start()}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.05)}_noise(e,t,{f:n=800,q:i=1,type:r="bandpass",gain:o=.3,attack:a=.02,f2:l,rate:c=1}={}){let h=this.ctx;if(!h)return;let u=h.createBufferSource();u.buffer=this.noise,u.playbackRate.value=c;let d=h.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(n,e),d.Q.value=i,l&&d.frequency.exponentialRampToValueAtTime(l,e+t);let f=h.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(o,e+a),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.connect(d).connect(f).connect(this.master),u.start(e,Math.random()*2),u.stop(e+t+.05)}ole(e=1){let t=this.ctx;if(!t)return;let n=t.currentTime+.02,i=t.createGain();i.gain.value=.11*e,i.connect(this.master);let r=t.createBiquadFilter();r.type="bandpass",r.Q.value=5;let o=t.createBiquadFilter();o.type="bandpass",o.Q.value=6,r.frequency.setValueAtTime(480,n),r.frequency.linearRampToValueAtTime(420,n+.35),r.frequency.linearRampToValueAtTime(430,n+.5),o.frequency.setValueAtTime(850,n),o.frequency.linearRampToValueAtTime(1900,n+.38),o.frequency.linearRampToValueAtTime(2100,n+.6);let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(1,n+.08),a.gain.setValueAtTime(.75,n+.3),a.gain.exponentialRampToValueAtTime(1.2,n+.42),a.gain.exponentialRampToValueAtTime(1e-4,n+1.5),r.connect(a),o.connect(a),a.connect(i);for(let l=0;l<18;l++){let c=t.createOscillator();c.type="sawtooth";let h=120+Math.random()*160;c.frequency.setValueAtTime(h,n),c.frequency.linearRampToValueAtTime(h*1.18,n+.4),c.frequency.linearRampToValueAtTime(h*1.1,n+1.2),c.detune.value=(Math.random()-.5)*40;let u=t.createGain();u.gain.value=.25,c.connect(u),u.connect(r),u.connect(o);let d=n+Math.random()*.07;c.start(d),c.stop(n+1.6)}this._noise(n,2.2,{f:1e3,q:.5,gain:.32*e,attack:.15})}cheer(e=1,t=2.5){this.ctx&&this._noise(this.ctx.currentTime,t,{f:900,q:.4,gain:.35*e,attack:.25})}gasp(){if(this.ctx){let e=this.ctx.currentTime;this._noise(e,1.6,{f:600,f2:260,q:1.2,gain:.45,attack:.05})}}whoosh(e=1){this.ctx&&this._noise(this.ctx.currentTime,.55,{f:300,f2:1600,q:1.4,gain:.35*e,attack:.12})}snort(){this.ctx&&this._noise(this.ctx.currentTime,.5,{f:500,f2:180,q:2,gain:.25,attack:.03,rate:.6})}hoof(e=1){let t=this.ctx;if(!t)return;let n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.frequency.setValueAtTime(95,n),i.frequency.exponentialRampToValueAtTime(40,n+.12),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.35*e,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.15),i.connect(r).connect(this.master),i.start(n),i.stop(n+.2),this._noise(n,.12,{f:1800,q:.8,gain:.08*e,attack:.003})}thud(){let e=this.ctx;if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(70,t),n.frequency.exponentialRampToValueAtTime(30,t+.3),i.gain.setValueAtTime(.8,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.4),n.connect(i).connect(this.master),n.start(t),n.stop(t+.45)}clarin(e="call"){let t=this.ctx;if(!t)return;let n=329.63,i=c=>n*Math.pow(2,c/12),r={call:[[7,.18],[7,.18],[12,.5],[8,.18],[7,.18],[5,.18],[4,.6]],triumph:[[0,.16],[4,.16],[7,.16],[12,.45],[11,.16],[12,.16],[13,.3],[12,.16],[8,.16],[7,.7],[4,.2],[5,.2],[7,.9]],fail:[[7,.3],[5,.3],[4,.3],[1,.9]]},o=t.currentTime+.05,a=t.createGain();a.gain.value=.16,a.connect(this.master);let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=2600,l.Q.value=2,l.connect(a);for(let[c,h]of r[e]){for(let u of[-6,5]){let d=t.createOscillator();d.type="sawtooth",d.frequency.value=i(c),d.detune.value=u;let f=t.createOscillator(),g=t.createGain();f.frequency.value=5.5,g.gain.value=h>.3?4:0,f.connect(g).connect(d.detune);let v=t.createGain();v.gain.setValueAtTime(1e-4,o),v.gain.exponentialRampToValueAtTime(.5,o+.03),v.gain.setValueAtTime(.42,o+h*.7),v.gain.exponentialRampToValueAtTime(1e-4,o+h*.98),d.connect(v).connect(l),d.start(o),d.stop(o+h),f.start(o),f.stop(o+h)}o+=h}}pick(e=!1){let t=this.ctx;if(!t)return;let n=t.currentTime;(e?[880,1108.7,1318.5,1760]:[987.8,1318.5]).forEach((i,r)=>{let o=t.createOscillator(),a=t.createGain(),l=n+r*.07;o.type="triangle",o.frequency.value=i,a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(e?.3:.22,l+.01),a.gain.exponentialRampToValueAtTime(1e-4,l+.4),o.connect(a).connect(this.master),o.start(l),o.stop(l+.45)})}band(e){let t=this.ctx;if(!t||e===!!this.bandOn)return;if(this.bandOn=e,!e){this.bandOut&&this.bandOut.gain.setTargetAtTime(1e-4,t.currentTime,.4),clearInterval(this.bandTimer),this.bandTimer=null;return}let n=this.bandOut=t.createGain();n.gain.value=1e-4,n.gain.setTargetAtTime(.13,t.currentTime,.3);let i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=3200,n.connect(i).connect(this.master);let r=440,o=x=>r*Math.pow(2,x/12),a=[[7,1.5],[7,.5],[7,1],[8,.5],[7,.5],[5,1],[3,1],[2,1.5],[3,.5],[5,1],[7,1],[8,1],[7,1],[5,3],[null,1],[12,1.5],[10,.5],[8,1],[7,.5],[8,.5],[7,1],[5,1],[3,1],[2,1],[0,1],[-1,1],[2,1],[-1,1],[0,3],[null,1],[3,1.5],[7,.5],[10,2],[15,2],[14,1],[12,1],[10,1.5],[8,.5],[7,1],[5,1],[7,3],[null,1],[8,1.5],[12,.5],[15,2],[14,1],[12,1],[10,1],[8,1],[7,1],[5,1],[2,1],[5,1],[3,3],[null,1]],l=[[0,1],[5,1],[7,0],[0,1],[5,1],[0,1],[7,0],[0,1],[3,0],[0,1],[10,0],[3,0],[8,0],[10,0],[10,0],[3,0]],c=32,h=60/116/2,u=a.reduce((x,p)=>x+p[1],0),d=t.currentTime+.1,f=0,g=(x,p,M,b,y,T)=>{let _=t.createOscillator(),m=t.createGain();if(_.type=b,_.frequency.value=x,T){let P=t.createOscillator(),E=t.createGain();P.frequency.value=5.5,E.gain.value=5,P.connect(E).connect(_.detune),P.start(p),P.stop(p+M)}m.gain.setValueAtTime(1e-4,p),m.gain.exponentialRampToValueAtTime(y,p+.025),m.gain.setValueAtTime(y*.8,p+M*.75),m.gain.exponentialRampToValueAtTime(1e-4,p+M*.97),_.connect(m).connect(n),_.start(p),_.stop(p+M)},v=()=>{let x=t.currentTime;for(;d+f*h<x+.6;){let p=f%u,M=0;for(let[_,m]of a){if(Math.abs(M-p)<1e-6&&_!==null){let P=d+f*h,E=m*h;g(o(_),P,E,"sawtooth",.22,m>1),g(o(_)*1.004,P,E,"sawtooth",.16,m>1),p>=c&&g(o(_-4),P,E,"square",.06,!1)}M+=m}let b=Math.floor(p/4)%l.length,y=Math.floor(p)%4;if(p-Math.floor(p)<1e-6){let[_,m]=l[b],P=d+f*h;if(y===0&&g(110*Math.pow(2,_/12)/2,P,h*.9,"triangle",.5,!1),y===2&&g(110*Math.pow(2,(_+7)/12)/2,P,h*.9,"triangle",.45,!1),y%2===1)for(let E of[0,m?3:4,7])g(220*Math.pow(2,(_+E)/12),P,h*.5,"square",.035,!1);y%2===1&&this._noise(P,.09,{f:5200,q:.7,type:"highpass",gain:.07,attack:.002}),y===0&&b%4===0&&this._noise(P,.9,{f:6500,q:.4,type:"highpass",gain:.05,attack:.004})}f+=.5}};v(),this.bandTimer=setInterval(v,120)}_chorus(e,t,n,i,r,o){let a=this.ctx,l=a.createGain();l.gain.value=.09*o,l.connect(this.master);let c=a.createBiquadFilter();c.type="bandpass",c.Q.value=5,c.frequency.value=n;let h=a.createBiquadFilter();h.type="bandpass",h.Q.value=6,h.frequency.value=i;let u=a.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(1,e+.04),u.gain.setValueAtTime(.8,e+t*.6),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(u),h.connect(u),u.connect(l);for(let d=0;d<14;d++){let f=a.createOscillator();f.type="sawtooth",f.frequency.value=r*(.75+Math.random()*.6),f.detune.value=(Math.random()-.5)*50;let g=a.createGain();g.gain.value=.25,f.connect(g),g.connect(c),g.connect(h);let v=e+Math.random()*.05;f.start(v),f.stop(e+t+.05)}}chant(e=2,t=1){let n=this.ctx;if(!n)return;let i=n.currentTime+.05;for(let r=0;r<e*2;r++)this._noise(i,.05,{f:3500,q:1,gain:.08*t,attack:.003}),this._chorus(i,.22,450,800,170,t*.8),this._chorus(i+.24,.3,420,1950,215,t*1.15),this._chorus(i+.56,.38,460,820,190,t*.9),i+=r%2?1.35:1}whistles(e=1,t=2){let n=this.ctx;if(!n)return;let i=Math.round(6+e*14);for(let r=0;r<i;r++){let o=n.currentTime+Math.random()*t*.7,a=.25+Math.random()*.6,l=n.createOscillator(),c=n.createGain();l.type="sine";let h=2100+Math.random()*1400;l.frequency.setValueAtTime(h,o),l.frequency.linearRampToValueAtTime(h*(Math.random()<.5?1.25:.8),o+a);let u=n.createOscillator(),d=n.createGain();u.frequency.value=25+Math.random()*20,d.gain.value=40,u.connect(d).connect(l.frequency),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(.035*e,o+.03),c.gain.exponentialRampToValueAtTime(1e-4,o+a),l.connect(c).connect(this.master),l.start(o),l.stop(o+a+.02),u.start(o),u.stop(o+a+.02)}this._noise(n.currentTime,t,{f:350,q:.7,gain:.18*e,attack:.2})}bell(e=1){let t=this.ctx;if(!t)return;let n=t.currentTime+.02,i=480+Math.random()*160;for(let[r,o]of[[1,.12],[1.48,.07],[2.3,.04]]){let a=t.createOscillator(),l=t.createGain(),c=t.createBiquadFilter();a.type="square",a.frequency.value=i*r,c.type="bandpass",c.frequency.value=i*r,c.Q.value=8,l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(o*e,n+.005),l.gain.exponentialRampToValueAtTime(1e-4,n+.45),a.connect(c).connect(l).connect(this.master),a.start(n),a.stop(n+.5)}}crowdLevel(e){this.crowdGain&&this.crowdGain.gain.setTargetAtTime(.1+e*.18,this.ctx.currentTime,.4)}};var zn={noble:{label:"Noble",desc:"Charge droit et franchement",vmax:0,prep:[1.9,2.3],hook:1,feint:0,stubborn:!1,rebound:1},vif:{label:"Vif",desc:"Tr\xE8s rapide, revient vite",vmax:2.2,prep:[1,1.5],hook:1.05,feint:0,stubborn:!1,rebound:1.5},mefiant:{label:"M\xE9fiant",desc:"Feinte avant de charger",vmax:.8,prep:[1.2,2.8],hook:1.15,feint:.55,stubborn:!1,rebound:1},tetu:{label:"T\xEAtu",desc:"Ne charge que si tu le provoques",vmax:.4,prep:[6.5,8],hook:1,feint:0,stubborn:!0,rebound:.8},brave:{label:"Brave",desc:"Rapide, rus\xE9, encha\xEEne les charges",vmax:3.2,prep:[.9,1.4],hook:1.4,feint:.25,stubborn:!1,rebound:1.8}},vs=["Bailador","Lucero","Granadino","Caramelo","Jaranero","Mirlo","Tej\xF3n","Lagartijo","Barbero","Azulejo","Rumboso","Cantinero","Fara\xF3n","Gitanillo","Ventarr\xF3n","So\xF1ador","Rel\xE1mpago","Platero","Cascabel","Trianero","Lunares","Pajarito","Moreno","Tormenta"],nc=["Los Olivares","El Encinar","La Dehesa Alta","Hermanos Ortega","Monte Rojo","Valdeflores","Las Marismas","El Pinarejo"];function ys(s){let e=s>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822507)+1831565813>>>0)/4294967296}var dn=[{id:"pueblo",sev:0,name:"F\xEAte du village",place:"San Lorenzo del Monte",month:"Avril",tier:1,fee:120,bulls:["noble","noble","noble"],speed:0,intro:"Ta premi\xE8re corrida. Des taureaux nobles, une foule bienveillante."},{id:"novillada",sev:.15,name:"Novillada de printemps",place:"Villaseca",month:"Mai",tier:1,fee:180,bulls:["noble","vif","noble"],speed:.4,intro:"Un taureau vif t\u2019attend : il revient tr\xE8s vite."},{id:"vendimia",sev:.35,name:"Feria des vendanges",place:"Tierra Alta",month:"Juin",tier:2,fee:260,bulls:["mefiant","noble","vif"],speed:.8,intro:"Attention au m\xE9fiant : il feinte avant de charger."},{id:"sanjuan",sev:.5,name:"Corrida de la Saint-Jean",place:"Puerto Viejo",month:"Juin",tier:2,fee:340,bulls:["tetu","vif","mefiant"],speed:1.2,intro:"Un taureau t\xEAtu ouvre la course : provoque-le avec ta cape."},{id:"feria",sev:.8,name:"Grande Feria",place:"Real de la Sierra",month:"Ao\xFBt",tier:3,fee:480,bulls:["vif","mefiant","brave"],speed:1.8,intro:"La grande ar\xE8ne. La foule est exigeante."},{id:"leyenda",sev:1,name:"Corrida des L\xE9gendes",place:"La Gran Plaza",month:"Septembre",tier:3,fee:700,bulls:["brave","brave","brave"],speed:2.4,intro:"Trois taureaux braves. Seuls les grands toreros en sortent en triomphe."}],vm={size:"size",horn:"horn",coat:"coat"};function Qo(s,e,{replace:t=!1}={}){let n=new Set(e.map(a=>an[a].group)),i=Object.keys(an).filter(a=>{let l=an[a];return!(!l.w||e.includes(a)||n.has(l.group)&&!(t&&vm[l.group]))});if(!i.length)return null;let r=a=>an[a].w*(n.has(an[a].group)?.25:1),o=s()*i.reduce((a,l)=>a+r(l),0);for(let a of i)if(o-=r(a),o<=0)return a;return i[i.length-1]}function ic(s,e){let t=an[e].group;return[...s.filter(n=>!(vm[t]&&an[n].group===t)),e]}function ym(s){s.kg+=s.muts.reduce((t,n)=>t+(an[n].kg||0),0);let e=s.muts.find(t=>an[t].coat);return e&&(s.coat=an[e].coat),s}var _s=s=>an[s]?.label||s,fb={pueblo:[0,0],novillada:[0,1],vendimia:[1,1],sanjuan:[1,2],feria:[2,2],leyenda:[2,3]};function Cd(s,e=!1){let t=dn[s],n=ys(s*7919+17),i=ys(s*31337+5);return t.bulls.map((r,o)=>{let a={temper:r,name:vs[Math.floor(n()*vs.length)],ranch:nc[Math.floor(n()*nc.length)],kg:460+Math.round(n()*120)+t.tier*15,coat:(s+o)%4,muts:[]},[l,c]=fb[t.id]||[0,0],h=l+Math.floor(i()*(c-l+1));for(let u=0;u<h;u++){let d=Qo(i,a.muts);d&&a.muts.push(d)}return e&&t.id==="leyenda"&&o===2?{temper:"brave",name:"Emperador",ranch:"Sangre Antigua",kg:720,coat:0,muts:["legende"],legend:!0}:ym(a)})}function _m(s){let e=ys(s*104729+3),t=["noble","vif","mefiant","tetu","brave"],n=s<=1?"noble":t[Math.min(t.length-1,Math.floor(e()*Math.min(t.length,1+s)))],i=[],r=null;for(let o=2;o<=s;o++){let a=Qo(ys(o*7177+11),i,{replace:!0});r=a,a&&(i=ic(i,a))}return ym({temper:n,name:vs[Math.floor(e()*vs.length)],ranch:nc[Math.floor(e()*nc.length)],kg:470+Math.round(e()*130),coat:(s-1)%4,muts:i,fresh:r})}var gi={rose:{label:"Rose",plural:"Roses",value:10},panuelo:{label:"Foulard",plural:"Foulards",value:15},abanico:{label:"\xC9ventail",plural:"\xC9ventails",value:30},sombrero:{label:"Chapeau",plural:"Chapeaux",value:50},clavel:{label:"\u0152illet d\u2019or",plural:"\u0152illets d\u2019or",value:200,rare:!0}},sc={triumph:{label:"Triomphe",sub:"Tour d\u2019honneur !",rank:3,throw:22,vuelta:14},ovation:{label:"Ovation",sub:"La foule te salue",rank:2,throw:9,vuelta:9},palmas:{label:"Applaudissements",sub:"Quelques roses",rank:1,throw:4,vuelta:6},silence:{label:"Silence",sub:"La foule reste muette",rank:0,throw:0,vuelta:0},cogida:{label:"Infirmerie",sub:"Trop de coups de corne",rank:0,throw:0,vuelta:0}};function Id(s){return s>=100?"triumph":s>=60?"ovation":s>=30?"palmas":"silence"}var Mm="ole.save.v1";function bm(){let s=null;try{s=JSON.parse(localStorage.getItem(Mm)||"null")}catch{}s=Object.assign({money:0,unlocked:1,best:{},items:{},bullsMet:[],corridas:0,triumphs:0,record:0},s||{});for(let t in gi)s.items[t]=s.items[t]||0;try{s.record=Math.max(s.record,Number(localStorage.getItem("ole.best"))||0)}catch{}return s}function jt(s){try{localStorage.setItem(Mm,JSON.stringify(s))}catch{}}var Zr=new L(0,0,-300),Zi=12,ea=80,Yi=[11735583,1923630,15906565,937106,16183783,1446415,8011406,14904650],Ld={cercle:"Cercle",losange:"Losange",croix:"Croix",couronne:"Couronne",fleche:"Fl\xE8che"},Pd=["Paloma","Golondrina","Bonita","Morena","Estrella","Lunera","Alegr\xEDa","Carmela","Rosario","Brava","Serrana","Gitana","Ventura","Perla"],rc=s=>"#"+s.toString(16).padStart(6,"0");function pb(s){if(s.ranch)return s.ranch;let e=ys(Date.now()&65535),t=(i,r,o)=>oc(s,{sex:i,temper:r,pot:o,adult:!0,origin:"fondation",r:e}),n=s.ranch={name:`Ganader\xEDa ${s.apodo||"del Monte"}`,letter:(s.apodo||"M").replace(/^El |^La /,"")[0].toUpperCase(),shape:"cercle",divisa:[0,4],herd:[],nextId:1,prestige:0,sold:[],bought:[],adopted:[],seed:Math.floor(e()*1e6)};return n.herd.push(t("m","noble",.5),t("f","noble",.45),t("f","vif",.5),t("f","mefiant",.4)),n.herd[0].stud=!0,n.herd[0].bravura=.5,n.herd[0].tested=!0,n}function oc(s,{sex:e,temper:t,pot:n,adult:i,origin:r,muts:o=[],coat:a,r:l=Math.random,sire:c=null,dam:h=null,name:u}){let d=s.ranch;return{id:d?d.nextId++:Math.floor(l()*1e9),sex:e,temper:t,muts:o,coat:a??Math.floor(l()*4),name:u||(e==="f"?Pd:vs)[Math.floor(l()*(e==="f"?Pd:vs).length)],pot:Math.max(.05,Math.min(.98,n)),bravura:null,tested:!1,stud:!1,adult:i,bornAt:s.corridas||0,origin:r,sire:c,dam:h,kg:e==="f"?380+Math.floor(l()*60):470+Math.floor(l()*90)}}function wm(s){let e=pb(s);for(let t of e.herd)!t.adult&&(s.corridas||0)>t.bornAt&&(t.adult=!0);for(let t of s.indultos||[]){let n=t.name+"|"+t.ranch;if(e.adopted.includes(n)||(e.adopted.push(n),e.herd.length>=Zi))continue;let i=oc(s,{sex:"m",temper:t.temper,pot:.9,adult:!0,origin:"graci\xE9 \xE0 l\u2019ar\xE8ne",muts:(t.muts||[]).filter(r=>an[r]?.w),coat:t.coat,name:t.name});i.bravura=.9,i.tested=!0,i.stud=!0,i.kg=t.kg,e.herd.push(i)}return e}var ta=s=>s==null?"?":"\u2605".repeat(Math.max(1,Math.round(s*5)))+"\u2606".repeat(5-Math.max(1,Math.round(s*5))),Sm=s=>s.adult?s.sex==="f"?"Vache":s.stud?"\xC9talon":"Toro":s.sex==="f"?"Velle":"Veau";function Em(s,e,t){let n=s.ranch,i=Math.random;if(n.herd.length>=Zi||s.money<ea||t.bredAt===s.corridas)return null;s.money-=ea,t.bredAt=s.corridas;let r=Object.keys(zn),o=i()<.5?e.temper:t.temper;i()<.12&&(o=r[Math.max(0,Math.min(r.length-1,r.indexOf(o)+(i()<.6?1:-1)))]);let a=[];for(let u of[...e.muts,...t.muts])an[u]?.w&&!a.includes(u)&&i()<.5&&(a=ic(a,u));let l=i()<.15?Qo(i,a):null;l&&(a=ic(a,l));let c=((e.bravura??e.pot)+(t.bravura??t.pot))/2+(i()-.45)*.25,h=oc(s,{sex:i()<.5?"m":"f",temper:o,pot:c,adult:!1,origin:`${e.name} \xD7 ${t.name}`,muts:a,coat:i()<.5?e.coat:t.coat,sire:e.id,dam:t.id});return h.fresh=l,n.herd.push(h),h}function Dd(s){let e=s.ranch,t=ys((s.corridas||0)*977+e.seed),n=[];for(let i=0;i<3;i++){let r=t()<.55?"f":"m",o=["noble","vif","mefiant","tetu","brave"][Math.floor(t()*(2+Math.min(3,s.unlocked||1)))],a=[];if(t()<.35){let u=Qo(t,a);u&&a.push(u)}let l=.3+t()*.55,c=`${s.corridas||0}-${i}`,h=Math.round((r==="f"?220:300)+l*500+a.length*150+(o==="brave"?200:0));n.push({key:c,price:h,sold:e.bought.includes(c),a:{sex:r,temper:o,muts:a,pot:l,name:(r==="f"?Pd:vs)[Math.floor(t()*14)],coat:Math.floor(t()*4)}})}return n}function Tm(s,e){let t=s.ranch;if(e.sold||s.money<e.price||t.herd.length>=Zi)return null;s.money-=e.price,t.bought.push(e.key);let n=oc(s,{...e.a,adult:!0,origin:"achet\xE9 au march\xE9"});return t.herd.push(n),n}function Ud(s,e,t=0){let n=dn[e];return Math.round((180+(s.bravura??s.pot)*520+s.muts.length*140)*(.8+n.tier*.3)*(1+Math.min(.5,t*.05)))}function Am(s,e,t){let n=s.ranch,i=Ud(e,t,n.prestige);return n.herd=n.herd.filter(r=>r!==e),n.sold.push({ci:t,cid:dn[t].id,info:{temper:e.temper,name:e.name,ranch:n.name,kg:e.kg,coat:e.coat,muts:e.muts.slice(),mine:!0,divisa:n.divisa.slice()}}),s.money+=i,i}function Nd(s,e,t){let n=s.ranch;if(!n)return t;let i=n.sold.find(r=>r.cid===dn[e].id);return i&&(t[0]={...i.info}),t}function Rm(s,e,t){let n=s.ranch;if(!n||!e.mine)return null;let i=n.sold.findIndex(a=>a.info.name===e.name&&a.info.ranch===e.ranch);i>=0&&n.sold.splice(i,1);let r=0,o="";return t.orange?(n.prestige+=3,r=800,o="Graci\xE9 : il revient \xE0 ton \xE9levage comme \xE9talon"):t.blue?(n.prestige+=1,r=300,o="Mouchoir bleu : prime de l\u2019\xE9leveur"):t.note>=7&&(r=100,o="Bon taureau"),s.money+=r,{prime:r,msg:o}}function Cm(s,e){return s.bravura=Math.max(.05,Math.min(.99,s.pot*.75+e*.25)),s.tested=!0,s.bravura}function ac(s,e=56,t="#f4e3c0"){let n=(s.letter||"M").slice(0,2).replace(/[<>&"]/g,""),i={cercle:'<circle cx="32" cy="32" r="26" fill="none" stroke-width="4"/>',losange:'<path d="M32 4 60 32 32 60 4 32z" fill="none" stroke-width="4"/>',croix:'<path d="M32 2v12M26 8h12" stroke-width="4"/>',couronne:'<path d="M18 16 22 4l6 8 4-9 4 9 6-8 4 12z" fill="none" stroke-width="3"/>',fleche:'<path d="M10 54h44M46 48l8 6-8 6" fill="none" stroke-width="4"/>'}[s.shape]||"";return`<svg viewBox="0 0 64 64" width="${e}" height="${e}" stroke="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}<text x="32" y="${s.shape==="croix"||s.shape==="couronne"?46:42}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n.length>1?24:30}" fill="${t}" stroke="none">${n}</text></svg>`}var Im=s=>`linear-gradient(90deg,${rc(Yi[s[0]])} 50%,${rc(Yi[s[1]])} 50%)`,Fd=s=>[Yi[s[0]],Yi[s[1]]];function Pm(s){let e=new ht;e.position.copy(Zr),e.visible=!1,s.add(e);let t=(Q,K={})=>new Qe({color:Q,roughness:.95,...K}),n=new Ln(160,64,0,Math.PI*2),i=n.attributes.position,r=[],o=new Te(9278024),a=new Te(10852949),l=new Te(7306554),c=new Te;for(let Q=0;Q<i.count;Q++){let K=i.getX(Q),fe=i.getY(Q),be=Math.sin(K*.11)*Math.cos(fe*.13)+Math.sin(K*.031+fe*.047);c.copy(o).lerp(be>0?a:l,Math.min(1,Math.abs(be)*.6)),r.push(c.r,c.g,c.b)}n.setAttribute("color",new Ke(r,3));let h=new _e(n,t(16777215,{vertexColors:!0}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,e.add(h);for(let Q=0;Q<9;Q++){let K=-Math.PI*.15-Q*.12*Math.PI,fe=110+Q%3*25,be=new _e(new Zt(40+Q%4*12,16,8),t(Q%2?8158016:9076554));be.scale.y=.22,be.position.set(Math.cos(K)*fe,-4,Math.sin(K)*fe),e.add(be)}let u=new ut(.28,.42,2.6,7);u.translate(0,1.3,0);let d=[];for(let[Q,K,fe,be]of[[0,3.3,0,2.4],[1.5,3,.4,1.7],[-1.4,3.1,-.5,1.8],[.3,3.8,-1.2,1.6],[-.4,3.6,1.3,1.5]]){let De=new ri(be,1);De.scale(1,.62,1),De.translate(Q,K,fe),d.push(De)}let f=Xi(d),g=34,v=new Wt(u,t(4863014),g),x=new Wt(f,t(3428394,{flatShading:!0}),g),p=new Xe,M=new Je,b=new L,y=new L,T=new L(0,1,0),_=ys(4242);for(let Q=0;Q<g;Q++){let K,fe;do K=(_()-.5)*220,fe=(_()-.5)*220-40;while(Math.hypot(K,fe+4)<36||Math.abs(K)<12&&fe>10);let be=.8+_()*.6;p.compose(b.set(K,0,fe),M.setFromAxisAngle(T,_()*6.28),y.set(be,be*(.9+_()*.2),be)),v.setMatrixAt(Q,p),x.setMatrixAt(Q,p)}v.castShadow=x.castShadow=!0,x.receiveShadow=!0,e.add(v,x);let m=31,P=64,E=new ut(.08,.1,1.4,5);E.translate(0,.7,0);let S=new Wt(E,t(7031346),P);for(let Q=0;Q<P;Q++){let K=Q/P*Math.PI*2;S.setMatrixAt(Q,p.compose(b.set(Math.cos(K)*m,0,Math.sin(K)*m),M.identity(),y.set(1,1,1)))}S.castShadow=!0,e.add(S);for(let Q of[.55,1.1]){let K=new _e(new Os(m,.045,4,128),t(8017464));K.rotation.x=Math.PI/2,K.position.y=Q,K.castShadow=!0,e.add(K)}let O=new ht;O.position.set(-26,0,-40),O.rotation.y=.5,e.add(O);let I=new _e(new Vt(14,4.2,7),t(15920092));I.position.y=2.1,I.castShadow=I.receiveShadow=!0,O.add(I);let A=new ut(.01,5,2,4,1);A.rotateY(Math.PI/4),A.scale(1.45,1,.78),A.translate(0,5.2,0);let z=new _e(A,t(10177068,{flatShading:!0}));z.castShadow=!0,O.add(z);for(let Q of[-4.5,-1.5,1.5,4.5]){let K=new _e(new Vt(1,1.2,.1),t(2759958));K.position.set(Q,2.6,3.52),O.add(K)}let k=new _e(new Vt(1.6,2.4,.1),t(5910300));k.position.set(0,1.2,3.53),O.add(k);let G=new _e(new Vt(4,.6,1),t(10263186));G.position.set(14,.3,-12),G.castShadow=!0,e.add(G);let J=new _e(new Lt(3.7,.75),t(5074557,{roughness:.2,metalness:.1}));J.rotation.x=-Math.PI/2,J.position.set(14,.55,-12),e.add(J);let q=new cs(.16,.45,4);q.translate(0,.22,0);let oe=500,D=new Wt(q,t(7109172),oe);for(let Q=0;Q<oe;Q++){let K=_()*6.28,fe=Math.sqrt(_())*60;D.setMatrixAt(Q,p.compose(b.set(Math.cos(K)*fe,0,Math.sin(K)*fe),M.identity(),y.setScalar(.6+_()*.9)))}e.add(D);let Z=document.createElement("canvas");Z.width=512,Z.height=256;let he=new $n(Z);he.colorSpace=Pt;let Me=new _e(new Lt(4,2),new Qe({map:he,roughness:.9})),H=new ht;H.position.set(0,0,30),e.add(H),Me.position.y=2.6,Me.castShadow=!0,H.add(Me);let ee=new _e(new Lt(4,2),t(5913126));ee.rotation.y=Math.PI,ee.position.y=2.6,H.add(ee);for(let Q of[-1.9,1.9]){let K=new _e(new ut(.1,.12,3.6,6),t(5913126));K.position.set(Q,1.8,-.05),K.castShadow=!0,H.add(K)}return H.rotation.y=Math.PI,{group:e,herd:[],center:Zr,paint(Q){let K=Z.getContext("2d");K.fillStyle="#6b4128",K.fillRect(0,0,512,256),K.strokeStyle="#3d2416",K.lineWidth=10,K.strokeRect(5,5,502,246);let[fe,be]=Fd(Q.divisa);K.fillStyle=rc(fe),K.fillRect(20,20,236,18),K.fillStyle=rc(be),K.fillRect(256,20,236,18),K.fillStyle="#f4e3c0",K.textAlign="center",K.font="700 40px Georgia, serif";let De=Q.name.split(" "),Ee=[],ie=[];for(let N of De)(K.measureText([...Ee,N].join(" ")).width<330?Ee:ie).push(N);K.fillText(Ee.join(" "),300,110),ie.length&&K.fillText(ie.join(" "),300,160),he.needsUpdate=!0;let pe=new Image;pe.onload=()=>{K.drawImage(pe,30,70,120,120),he.needsUpdate=!0},pe.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ac(Q,120).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))},async setHerd(Q,K){let fe=this.job=(this.job||0)+1;for(;this.herd.length<Math.min(Q.length,Zi);){let be=await K();if(fe!==this.job)return;let De=new qr(be,e.parent);e.add(De.root),De.root.visible=!0,De.state="graze",this.herd.push({b:De,t:_()*3,mode:"graze",tgt:new L,id:null})}this.herd.forEach((be,De)=>{let Ee=Q[De];if(be.b.root.visible=!!Ee,!Ee){be.id=null;return}if(be.id!==Ee.id){be.id=Ee.id,be.b.setMutations(Ee.muts||[]),be.b.setCoat(Ee.coat);let ie=Ee.adult?Ee.sex==="f"?.84:1:.62;be.b.root.scale.multiplyScalar(ie);let pe=De/Math.max(1,Q.length)*Math.PI*2+.4,N=8+De%3*6;be.b.pos.set(Math.cos(pe)*N,0,Math.sin(pe)*N),be.b.yaw=_()*6.28,be.mode="graze",be.t=1+_()*4}})},animal(Q){return this.herd.find(K=>K.id===Q&&K.b.root.visible)?.b},update(Q){if(e.visible)for(let K of this.herd){let fe=K.b;if(!fe.root.visible)continue;if(K.t-=Q,K.t<=0)if(K.mode==="walk"||Math.random()<.45)K.mode=Math.random()<.7?"graze":"idle",K.t=3+Math.random()*6;else{K.mode="walk",K.t=6;let Ee=Math.random()*6.28,ie=Math.random()*25;K.tgt.set(Math.cos(Ee)*ie,0,Math.sin(Ee)*ie)}let be=0;if(K.mode==="walk"){let Ee=K.tgt.x-fe.pos.x,ie=K.tgt.z-fe.pos.z;if(Math.hypot(Ee,ie)<.8)K.mode="graze",K.t=4;else{let N=Math.atan2(Ee,ie),me=Math.atan2(Math.sin(N-fe.yaw),Math.cos(N-fe.yaw));fe.yaw+=pt.clamp(me,-Q*.9,Q*.9),be=.9*Math.max(0,Math.cos(me))}}for(let Ee of this.herd){if(Ee===K||!Ee.b.root.visible)continue;let ie=fe.pos.x-Ee.b.pos.x,pe=fe.pos.z-Ee.b.pos.z,N=Math.hypot(ie,pe);N<2.6&&N>.001&&(fe.pos.x+=ie/N*(2.6-N)*Q*2,fe.pos.z+=pe/N*(2.6-N)*Q*2)}fe.speed=be,fe.pos.x+=Math.sin(fe.yaw)*be*Q,fe.pos.z+=Math.cos(fe.yaw)*be*Q,fe.root.rotation.y=fe.yaw;let De={idle:K.mode==="idle"?1:0,low:K.mode==="graze"?1:0,walk:K.mode==="walk"?1:0,gallop:0};for(let Ee in De)fe.weights[Ee]+=(De[Ee]-fe.weights[Ee])*Math.min(1,Q*3),fe.act[Ee]?.setEffectiveWeight(fe.weights[Ee]);fe.act.walk&&(fe.act.walk.timeScale=.75),fe.mixer.update(Q),fe.mut.applyBones(),fe.mut.update(Q)}}}}var Lm=Math.PI,Dm=je+1.6+9*.85,Jt=8.3,Um={white:16250351,blue:2056127,orange:16747038};function Nm(s){let e=new ht;e.position.set(Math.cos(Lm)*Dm,0,Math.sin(Lm)*Dm),e.lookAt(0,0,0),s.add(e);let t=(A,z={})=>new Qe({color:A,roughness:.8,...z}),n=t(16050902,{roughness:.95}),i=t(9245728,{roughness:.9}),r=t(14132529,{metalness:.7,roughness:.35}),o=t(5910300,{roughness:.6}),a=t(3804434),l=(A,z,k,G,J,q,oe,D=e)=>{let Z=new _e(new Vt(A,z,k),G);return Z.position.set(J,q,oe),Z.castShadow=Z.receiveShadow=!0,D.add(Z),Z},c=5.4,h=4.6;l(c,Jt-5.4,.45,n,0,5.4+(Jt-5.4)/2,-.22),l(c,.16,h,o,0,Jt,-h/2),l(c,3.6,.2,a,0,Jt+1.8,-h+.1);for(let A of[-1,1]){l(.22,3.6,h,n,A*(c/2-.11),Jt+1.8,-h/2);let z=new _e(new ut(.13,.15,3,12),n);z.position.set(A*(c/2-.3),Jt+1.6,-.25),z.castShadow=!0,e.add(z),l(.36,.14,.36,r,A*(c/2-.3),Jt+3.12,-.25)}l(c+.5,.22,h+.4,n,0,Jt+3.3,-h/2+.1),l(c+.6,.1,.1,r,0,Jt+3.18,.32),l(2.2,.75,.2,n,0,Jt+3.75,.1);let u=new _e(new Ln(.28,24),r);u.position.set(0,Jt+3.75,.21),e.add(u),l(c-.3,.1,.16,o,0,Jt+.98,-.12);for(let A=0;A<11;A++)l(.06,.9,.06,r,-c/2+.3+A*(c-.6)/10,Jt+.5,-.12);let d=new _e(new Lt(c-.4,1.9,16,4),t(10293023,{roughness:1,side:ct})),f=d.geometry.attributes.position;for(let A=0;A<f.count;A++)f.setZ(A,Math.sin(f.getX(A)*6)*.03*(.5-f.getY(A)/1.9));d.geometry.computeVertexNormals(),d.position.set(0,Jt+1-.95,.05),d.castShadow=!0,e.add(d),l(c-.4,.08,.03,r,0,Jt+.98,.08),l(c-.4,.12,.03,r,0,Jt-.88,.09);let g=new _e(new oi(.22,.32,24),r);g.position.set(0,Jt+.1,.1),e.add(g);let v=t(13145198),x=t(1908518),p=t(15921128),M=t(10130828),b=t(1446415),y=[],T=(A,z,k,G)=>{let J=new ht;J.position.set(A,Jt+.08,-.85),e.add(J),l(.5,.62,.3,z,0,.95,0,J),l(.14,.32,.02,p,0,1.12,.16,J);let q=new _e(new Zt(.13,16,12),v);q.position.set(0,1.42,0),q.scale.set(1,1.15,1),J.add(q);let oe=new _e(new Zt(.135,16,8,0,Math.PI*2,0,Math.PI/2),k);if(oe.position.set(0,1.45,-.01),J.add(oe),G){let he=new _e(new ut(.26,.26,.02,20),b);he.position.set(0,1.56,0),J.add(he);let Me=new _e(new ut(.14,.15,.12,20),b);Me.position.set(0,1.63,0),J.add(Me)}let D=new ht;D.position.set(.3,1.2,0),J.add(D),l(.13,.5,.13,z,0,-.22,.05,D);let Z=new _e(new Zt(.06,10,8),v);return Z.position.set(0,-.5,.06),D.add(Z),l(.13,.5,.13,z,-.6,.98,.05,J),y.push({p:J,arm:D,head:q}),{p:J,arm:D,hand:Z}},_=T(0,x,M,!1);T(-1.25,x,b,!1),T(1.25,t(3882826),M,!1);let m=T(2.1,t(8198682),b,!0);m.p.position.z=-1.6;let P=new _e(new cs(.07,.55,12,1,!0),r);P.rotation.x=Math.PI/2,P.position.set(-.3,1.38,.35),m.p.add(P);let E=[];for(let A=0;A<4;A++){let z=new Lt(.5,.5,4,4);z.translate(0,-.25,0);let k=new _e(z,new Qe({color:16777215,roughness:.7,side:ct,emissive:2236962}));k.visible=!1,k.castShadow=!0,e.add(k),E.push({m:k,t:0,dur:0,x:0})}let S=new L(0,Jt+1.1,0).applyMatrix4(e.matrixWorld.compose(e.position,e.quaternion,new L(1,1,1))),O=0,I=0;return{group:e,focus:S,show(A,z=4.5){A=A.slice(0,E.length);let k=A.length;A.forEach((G,J)=>{let q=E[J];q.m.material.color.set(Um[G]||Um.white),q.x=(J-(k-1)/2)*.62,q.t=-J*.45,q.dur=z,q.m.visible=!0}),O=1.2+k*.45},nod(){I=1},update(A,z){O=Math.max(0,O-z),_.arm.rotation.x=-pt.smoothstep(O,0,.3)*2.3,I=Math.max(0,I-z*1.5),y[0].head.rotation.x=Math.sin(I*Math.PI*2)*.25*I;for(let k of E){if(!k.m.visible)continue;if(k.t+=z,k.t<0){k.m.scale.setScalar(.001);continue}if(k.t>k.dur){k.m.visible=!1;continue}let G=Math.min(1,k.t/.35),J=Math.min(1,(k.dur-k.t)/.4);k.m.scale.set(1,G*J,1),k.m.position.set(k.x,Jt+1.04,.12),k.m.rotation.set(Math.sin(A*3+k.x*4)*.12,0,Math.sin(A*2.2+k.x)*.08)}}}}var Fm=s=>s<.2?"indulgente":s<.45?"juste":s<.75?"exigeante":"tr\xE8s s\xE9v\xE8re";function Om({st:s,ovation:e,res:t,sev:n,avisos:i,info:r}){let o=s.passes?s.q/(s.passes*3):0,a=(s.chic>0)+(s.desp>0)+(s.quiebros>0),l=Math.min(100,e)/100*4+o*3+Math.min(1,s.bestCombo/5)*1.6+a*.45-s.cogidas*.8-i*.55-Math.min(1.5,s.miss*.2);l=Math.round(Math.max(0,Math.min(10,l))*10)/10;let c=t==="triumph"||t==="ovation",h=5+n*1.8,u=7.3+n*1.5,d=0;c&&i<3&&l>=h&&(d=1),d&&t==="triumph"&&l>=u&&s.cogidas<=1&&(d=2);let f=d===2&&l>=9.2+n*.5&&s.cogidas===0&&i===0,v=(r.legend||r.temper==="brave"||r.temper==="vif"||(r.muts||[]).length>=2)&&s.charges>=10&&l>=6,x=(r.legend||r.temper==="brave")&&s.charges>=14&&l>=(r.legend?8.2:8.7)&&s.cogidas===0&&i<2,p=c&&d===0&&i<3,M=[];s.bestCombo>=5?M.push(`s\xE9rie de ${s.bestCombo} passes`):s.bestCombo>=3&&M.push(`s\xE9ries de ${s.bestCombo}`),s.ole&&M.push(`${s.ole} \xAB ol\xE9 \xBB`),s.chic&&M.push("chicuelinas"),s.quiebros&&M.push(`${s.quiebros} quiebro${s.quiebros>1?"s":""}`),s.desp&&M.push("desplante"),s.cogidas&&M.push(`${s.cogidas} coup${s.cogidas>1?"s":""} de corne`),i&&M.push(`${i} avis`),p&&M.push("oreille refus\xE9e");let b=[];for(let y=0;y<d;y++)b.push("white");return x?b.push("orange"):v&&b.push("blue"),{note:l,ears:d,rabo:f,blue:v&&!x,orange:x,refused:p,flags:b,notes:M,qa:o}}function Bm(s,e){return s.orange?"\xA1Indulto!":s.rabo?"Deux oreilles et la queue !":s.ears===2?"Deux oreilles !":s.ears===1?"Une oreille !":null}var zm=s=>s.rabo?"2 oreilles + queue":s.ears===2?"2 oreilles":s.ears===1?"1 oreille":"";var km=9.8;function mb(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,240,200,.55)"),t.addColorStop(1,"rgba(255,220,150,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new $n(s);return n.colorSpace=Pt,n}var lc=class{constructor(e){this.scene=e,this.items=[];let t=(r,o={})=>new Qe({color:r,roughness:.6,...o}),n=new ut(.008,.008,.34,5);n.rotateZ(Math.PI/2),n.translate(.17,0,0);let i=t(3107626);this.make={rose:()=>{let r=new ht,o=new _e(new ri(.055,1),t(11538475,{roughness:.5}));o.scale.set(1,.85,1),o.position.y=.04;let a=new _e(n,i);return a.position.y=.02,r.add(o,a),r},clavel:()=>{let r=new ht,o=new _e(new ri(.065,0),t(16764746,{metalness:1,roughness:.25,emissive:6963968}));o.position.y=.05;let a=new _e(n,t(13214010,{metalness:1,roughness:.35}));return a.position.y=.02,r.add(o,a),r},panuelo:()=>{let r=new Lt(.38,.38,4,4),o=r.attributes.position;for(let a=0;a<o.count;a++)o.setZ(a,(Math.random()-.3)*.035);return r.rotateX(-Math.PI/2),r.translate(0,.02,0),r.computeVertexNormals(),new _e(r,t(16183782,{side:ct,roughness:.85}))},abanico:()=>{let r=new Ln(.24,14,0,Math.PI).toNonIndexed(),o=[],a=new Te(10687519),l=new Te(1905168);for(let c=0;c<r.attributes.position.count/3;c++)for(let h=0;h<3;h++){let u=c%2?a:l;o.push(u.r,u.g,u.b)}return r.setAttribute("color",new Ke(o,3)),r.rotateX(-Math.PI/2),r.translate(0,.015,.08),r.computeVertexNormals(),new _e(r,new Qe({vertexColors:!0,roughness:.55,side:ct}))},sombrero:()=>{let r=new ht,o=t(1315088,{roughness:.75}),a=new _e(new ut(.2,.2,.012,28),o);a.position.y=.006;let l=new _e(new ut(.095,.1,.1,22),o);l.position.y=.062;let c=new _e(new ut(.101,.102,.018,22),t(5901588));return c.position.y=.022,r.add(a,l,c),r}},this.proto={};for(let r in this.make)this.proto[r]=this.make[r](),this.proto[r].traverse(o=>{o.isMesh&&(o.castShadow=!0)});this.glow=new Bi({map:mb(),color:16773320,blending:Xn,depthWrite:!1,transparent:!0,opacity:.85}),this.glowRare=this.glow.clone(),this.glowRare.color.set(16761402),this._v=new L}throw(e,t){let n=this.proto[e].clone(),i=new ht;i.add(n);let r=new ls(e==="clavel"?this.glowRare:this.glow);r.scale.setScalar(e==="clavel"?.75:.5),r.position.y=.12,r.visible=!1,i.add(r),this.scene.add(i);let o;if(t&&Math.random()<.35){let g=Math.random()*Math.PI*2,v=1.5+Math.random()*3.5;o=new L(t.x+Math.cos(g)*v,0,t.z+Math.sin(g)*v)}else{let g=Math.random()*Math.PI*2,v=je-1.6-Math.random()*5;o=new L(Math.cos(g)*v,0,Math.sin(g)*v)}let a=Math.hypot(o.x,o.z);a>je-1.5&&o.multiplyScalar((je-1.5)/a);let l=Math.atan2(o.z,o.x)+(Math.random()-.5)*.5,c=je+2.5+Math.random()*4,h=new L(Math.cos(l)*c,3.5+Math.random()*2.5,Math.sin(l)*c),u=1.1+Math.random()*.6,d=new L().subVectors(o,h).multiplyScalar(1/u);d.y=(o.y-h.y)/u+.5*km*u,i.position.copy(h);let f={type:e,holder:i,mesh:n,glow:r,v:d,state:"air",t:0,spin:new L(Math.random()*9,Math.random()*9,Math.random()*9),yaw:Math.random()*Math.PI*2};return this.items.push(f),f}update(e,t,n,i,r){for(let o=this.items.length-1;o>=0;o--){let a=this.items[o],l=a.holder;if(a.t+=e,a.state==="air")a.v.y-=km*e,l.position.addScaledVector(a.v,e),a.mesh.rotation.x+=a.spin.x*e,a.mesh.rotation.y+=a.spin.y*e,a.mesh.rotation.z+=a.spin.z*e,l.position.y<=0&&a.v.y<0&&(l.position.y=0,a.state="ground",a.t=0,a.mesh.rotation.set(0,a.yaw,0),a.glow.visible=!0,i?.(l.position));else if(a.state==="ground"){let c=.75+.25*Math.sin(t*5+o);a.glow.material.opacity=.85,a.glow.scale.setScalar((a.type==="clavel"?.75:.5)*c),n&&Math.hypot(n.x-l.position.x,n.z-l.position.z)<.95&&(a.state="pick",a.t=0,a.from=l.position.clone(),a.target=n,a.glow.visible=!1,r?.(a.type))}else if(a.state==="pick"){let c=Math.min(1,a.t/.3);this._v.copy(a.target).setY(1.2),l.position.lerpVectors(a.from,this._v,c),l.position.y+=Math.sin(c*Math.PI)*.5,l.scale.setScalar(1-c*.8),c>=1&&this.remove(o)}else if(a.state==="fade"){let c=Math.min(1,a.t/.5);l.scale.setScalar(1-c),c>=1&&this.remove(o)}}}get onGround(){return this.items.filter(e=>e.state==="ground").length}fadeAll(){for(let e of this.items)e.state!=="pick"&&(e.state="fade",e.t=0,e.glow.visible=!1)}remove(e){let t=this.items[e];this.scene.remove(t.holder),this.items.splice(e,1)}clear(){for(let e=this.items.length-1;e>=0;e--)this.remove(e)}};var xi=(s=0,e=0,t=0)=>new L(s,e,t);function gb(s,e){let t=s,n=()=>(t=t*16807%2147483647)/2147483647,i=document.createElement("canvas");i.width=i.height=128;let r=i.getContext("2d");r.fillStyle="#fff";let o=(l,c,h,u=14,d=.28)=>{r.beginPath();for(let f=0;f<=u;f++){let g=f/u*Math.PI*2,v=h*(1-d/2+n()*d),x=l+Math.cos(g)*v,p=c+Math.sin(g)*v;f?r.lineTo(x,p):r.moveTo(x,p)}r.closePath(),r.fill()};if(e==="pool"){o(64,64,50,22,.22);for(let l=0;l<6;l++){let c=n()*6.28;o(64+Math.cos(c)*44,64+Math.sin(c)*44,8+n()*10,10,.3)}}else{o(64,64,22+n()*10,16,.4);let l=8+Math.floor(n()*10);for(let h=0;h<l;h++){let u=n()*6.28,d=28+n()*30;o(64+Math.cos(u)*d,64+Math.sin(u)*d,1.5+n()*5,8,.3)}let c=n()*6.28;for(let h=0;h<5;h++)o(64+Math.cos(c)*(24+h*7),64+Math.sin(c)*(24+h*7),6-h,8,.2)}let a=new $n(i);return a.colorSpace=ui,a}var cc=class{constructor(e,{maxDrops:t=420,maxSplats:n=300}={}){this.scene=e,this.enabled=!0,this.maxDrops=t,this.drops=Array.from({length:t},()=>({p:xi(),v:xi(),s:0,alive:!1})),this.di=0;let i=new Qe({color:7208968,roughness:.18,metalness:.1});this.dropMesh=new Wt(new Zt(1,7,5),i,t),this.dropMesh.instanceMatrix.setUsage(Wi),this.dropMesh.frustumCulled=!1,this.dropMesh.count=0,e.add(this.dropMesh);let r=new Lt(1,1).rotateX(-Math.PI/2);this.kinds=[1,2,3,"pool"].map((o,a)=>{let l=gb(typeof o=="number"?o*7919:4242,o==="pool"?"pool":"splat"),c=new Qe({color:6949382,roughness:.26,metalness:.05,alphaMap:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-a,polygonOffsetUnits:-2-a}),h=o==="pool"?12:Math.ceil(n/3),u=new Wt(r,c,h);return u.instanceMatrix.setUsage(Wi),u.frustumCulled=!1,u.receiveShadow=!0,u.count=0,u.renderOrder=1,e.add(u),{mesh:u,max:h,i:0,items:[]}}),this._m=new Xe,this._q=new Je,this._s=xi(),this._up=xi(0,1,0),this.trailAcc=0}setEnabled(e){this.enabled=e,e||this.clear()}burst(e,t,n=40,i=4,r=.6){if(this.enabled)for(let o=0;o<n;o++){let a=this.drops[this.di];this.di=(this.di+1)%this.maxDrops,a.alive=!0,a.p.copy(e).add(xi((Math.random()-.5)*.06,(Math.random()-.5)*.06,(Math.random()-.5)*.06));let l=i*(.35+Math.random()*.8);a.v.copy(t).normalize().add(xi((Math.random()-.5)*2*r,(Math.random()-.3)*2*r,(Math.random()-.5)*2*r)).normalize().multiplyScalar(l),a.s=.006+Math.random()*Math.random()*.022}}trail(e,t,n,i){if(this.enabled)for(this.trailAcc+=n*i;this.trailAcc>=1;){this.trailAcc--;let r=this.drops[this.di];this.di=(this.di+1)%this.maxDrops,r.alive=!0,r.p.copy(e).add(xi((Math.random()-.5)*.05,(Math.random()-.5)*.05,(Math.random()-.5)*.05)),r.v.copy(t).add(xi((Math.random()-.5)*.6,Math.random()*.3,(Math.random()-.5)*.6)),r.s=.005+Math.random()*.01}}splat(e,t,n,i=Math.floor(Math.random()*3),r=0){if(!this.enabled)return;let o=this.kinds[i],a=o.i;o.i=(o.i+1)%o.max,o.mesh.count=Math.max(o.mesh.count,o.i===0?o.max:o.i);let l={idx:a,x:e,z:t,size:n,cur:r?n*.08:n,grow:r,rot:Math.random()*Math.PI*2,sx:.8+Math.random()*.4};o.items[a]=l,this.place(o,l)}pool(e,t,n,i){this.splat(e,t,n,3,i)}place(e,t){this._q.setFromAxisAngle(this._up,t.rot),this._s.set(t.cur*t.sx,1,t.cur),this._m.compose(xi(t.x,.004+(e===this.kinds[3]?.002:0),t.z),this._q,this._s),e.mesh.setMatrixAt(t.idx,this._m),e.mesh.instanceMatrix.needsUpdate=!0}update(e){for(let i of this.kinds)for(let r of i.items)!r||!r.grow||r.cur>=r.size||(r.cur=Math.min(r.size,r.cur+r.size/r.grow*e*(1.4-r.cur/r.size)),this.place(i,r));let t=0,n=this.dropMesh;for(let i of this.drops){if(!i.alive)continue;if(i.v.y-=9.8*e,i.v.multiplyScalar(1-.4*e),i.p.addScaledVector(i.v,e),i.p.y<=.005){i.alive=!1,this.splat(i.p.x,i.p.z,.035+i.s*(7+Math.hypot(i.v.x,i.v.z)*1.5));continue}let r=i.v.length();this._q.setFromUnitVectors(this._up,r>.001?xi().copy(i.v).divideScalar(r):this._up),this._s.set(i.s,i.s*(1+Math.min(4,r*.35)),i.s),this._m.compose(i.p,this._q,this._s),n.setMatrixAt(t++,this._m)}n.count=t,t&&(n.instanceMatrix.needsUpdate=!0)}clear(){for(let e of this.drops)e.alive=!1;this.dropMesh.count=0;for(let e of this.kinds)e.mesh.count=0,e.i=0,e.items=[]}};var Kr={traje:{label:"Habit",items:[{id:"grenat",name:"Grenat",hex:"#7d0a17",price:0},{id:"nuit",name:"Bleu nuit",hex:"#14214d",price:400},{id:"vert",name:"Vert bouteille",hex:"#0e4029",price:400},{id:"rose",name:"Rose",hex:"#c2185b",price:600},{id:"noir",name:"Noir",hex:"#121116",price:600},{id:"violet",name:"Violet",hex:"#41155e",price:700},{id:"turquoise",name:"Turquoise",hex:"#0d6e78",price:900},{id:"tabac",name:"Tabac",hex:"#5b3418",price:900},{id:"nacre",name:"Blanc nacr\xE9",hex:"#ebe5d6",price:1500,done:"feria"}]},bordado:{label:"Broderie",items:[{id:"or",name:"Or",rgb:[.72,.48,.12],metal:1,rough:.38,price:0},{id:"argent",name:"Argent",rgb:[.62,.63,.66],metal:1,rough:.3,price:500},{id:"cuivre",name:"Cuivre",rgb:[.72,.3,.14],metal:1,rough:.4,price:600},{id:"jais",name:"Jais",rgb:[.012,.012,.016],metal:.5,rough:.22,price:700}]},motif:{label:"Motif",items:[{id:"arabesques",name:"Arabesques",n:0,price:0},{id:"fleurs",name:"Fleurs",n:1,price:600},{id:"losanges",name:"Losanges",n:3,price:700},{id:"flammes",name:"Flammes",n:2,price:900}]},cape:{label:"Cape",items:[{id:"classique",name:"Classique",front:[.62,.035,.16],back:[.92,.62,.05],price:0},{id:"sang",name:"Sang et or",front:[.42,.008,.012],back:[.85,.52,.06],price:500},{id:"azur",name:"Azur",front:[.03,.12,.48],back:[.92,.78,.32],price:800},{id:"nuit",name:"Nuit",front:[.018,.016,.022],back:[.5,.015,.05],price:900},{id:"doree",name:"Dor\xE9e",front:[.88,.6,.14],back:[.95,.9,.78],price:1500,clavel:3}]},montera:{label:"Montera",items:[{id:"classique",name:"Classique",trim:0,price:0},{id:"liser\xE9",name:"Liser\xE9 d\u2019or",trim:1,price:500},{id:"pompons",name:"Pompons dor\xE9s",trim:2,price:900}]},peau:{label:"Visage",items:[{id:"p1",name:"Clair",hex:"#e8bf9c",price:0},{id:"p2",name:"Dor\xE9",hex:"#c9986c",price:0},{id:"p3",name:"Mat",hex:"#ab8a66",price:0},{id:"p4",name:"Brun",hex:"#8a5a37",price:0},{id:"p5",name:"Fonc\xE9",hex:"#5a3820",price:0}]}},Hm=Object.keys(Kr),Vm={traje:"grenat",bordado:"or",motif:"arabesques",cape:"classique",montera:"classique",peau:"p3"},vi=(s,e)=>Kr[s].items.find(t=>t.id===e)||Kr[s].items[0];function na(s,e,t){let n=vi(e,t);return n.price===0&&!n.clavel&&!n.done||(s.owned[e]||[]).includes(t)}function Od(s,e){return e.done&&!(s.best[e.done]&&s.best[e.done].done)?`Termine \xAB ${dn.find(t=>t.id===e.done).name} \xBB`:e.clavel&&(s.items.clavel||0)<e.clavel?`Il faut ${e.clavel} \u0153illets d\u2019or`:s.money<e.price?`Il te manque ${(e.price-s.money).toLocaleString("fr-FR")} pesetas`:""}function Gm(s,e,t){return Od(s,t)?!1:(s.money-=t.price,t.clavel&&(s.items.clavel-=t.clavel),(s.owned[e]=s.owned[e]||[]).push(t.id),!0)}function Wm(s){let e=vi("traje",s.traje),t=vi("bordado",s.bordado),n=vi("motif",s.motif),i=vi("cape",s.cape),r=vi("montera",s.montera),o=vi("peau",s.peau);return{torero:{suit:e.hex,gold:t.rgb,metal:t.metal,rough:t.rough,motif:n.n,skin:o.hex,trim:r.trim},cape:{front:i.front,back:i.back}}}var xb=s=>Math.round(255*Math.pow(Math.max(0,Math.min(1,s)),1/2.2)),jr=s=>`rgb(${s.map(xb).join(",")})`,vb=["El Ni\xF1o de","El Chico de","El Rubio de","El Moreno de","El Gitano de","El Maestro de"],yb=["Villaseca","Tierra Alta","Puerto Viejo","la Sierra","San Lorenzo","las Marismas","Triana","la Ribera"],_b=["El Novato","El Rayo","El Valiente","El Torbellino","El Pinturero","El Sereno","El Duende","Paquirr\xEDn","El Lucero"];function Xm(){let s=e=>e[Math.floor(Math.random()*e.length)];return Math.random()<.55?`${s(vb)} ${s(yb)}`:s(_b)}{let Z=function(w){if(!A.root.visible)return;let U=A.fwd,V=A.len,B=A.size,Y=A.pos.x-U.x*V*.5,se=A.pos.z-U.z*V*.5,ae=w.x-Y,ze=w.z-se,nt=pt.clamp((ae*U.x+ze*U.z)/V,0,1),Mt=ae-U.x*V*nt,kn=ze-U.z*V*nt,vt=Math.hypot(Mt,kn)||1e-4,$t=1.1*B+.35;vt<$t&&w.y<2.2*B&&(w.x+=Mt/vt*($t-vt),w.z+=kn/vt*($t-vt),w.y+=($t-vt)*.6)},Me=function(w,U,V){let B=I.pos,Y=m.state==="vuelta"||m.state==="between",se=Y?e(Math.sin(I.yaw),0,Math.cos(I.yaw)).multiplyScalar(6).add(B):A.root.visible?A.pos:e(0,0,0),ae=B.x-se.x,ze=B.z-se.z,nt=Math.hypot(ae,ze),Mt=he>.3,kn=!Y&&A.root.visible&&(A.state==="charge"&&nt<8||A.state==="runout"&&A.t<.9||nt<3&&!Mt);D.manualT+=V;let vt=Mt&&["prepare","feint","charge"].includes(A.state),$t=Y||!D.mouseUsed||vt,It=vt?.6:1.5;if(D.manualT<It||!$t)D.yawV*=Math.max(0,1-V*8);else if(nt>1.5&&!kn){let Gd=Math.atan2(ae,ze),dc=Math.atan2(Math.sin(Gd-D.yaw),Math.cos(Gd-D.yaw)),Wd=.42,Qm=Math.abs(dc)>Wd?dc-Math.sign(dc)*Wd:0,Xd=Mt?2.6:1.7;D.yawV+=(pt.clamp(Qm*(Mt?3.5:2.4),-Xd,Xd)-D.yawV)*Math.min(1,V*4)}else D.yawV*=Math.max(0,1-V*5);D.yaw+=D.yawV*V;let _n=Math.sin(D.yaw),Gt=Math.cos(D.yaw),ji=Gt,Ms=-_n,wi=l.aspect<.9,bs=(wi?6.4:4.4)*D.zoom,Xs=(wi?2.5:2.05)*(.75+.25*D.zoom)+D.pitch*2.6*D.zoom;w.set(B.x+_n*bs+ji*(wi?.5:.85),Xs,B.z+Gt*bs+Ms*(wi?.5:.85)),U.set(B.x-_n*6+ji*.2,1.1-D.pitch*1.6,B.z-Gt*6+Ms*.2),Z(w);let Qn=Math.hypot(w.x,w.z);Qn>je-.4&&(w.x*=(je-.4)/Qn,w.z*=(je-.4)/Qn,w.y+=(Qn-(je-.4))*.4)},K=function(w,U){let V=50;if(D.mode==="orbit"){let B=U*.045;H.set(Math.cos(B)*27,9+Math.sin(U*.1)*1.5,Math.sin(B)*27),ee.set(0,2.5,0),D.pos.lerp(H,Math.min(1,w*2)),D.look.lerp(ee,Math.min(1,w*2))}else if(D.mode==="toGame"){D.t+=w;let B=Math.min(1,D.t/2.4),Y=B*B*(3-2*B);Me(H,ee,w),D.pos.lerpVectors(D.from.p,H,Y),D.look.lerpVectors(D.from.l,ee,Y),D.pos.y+=Math.sin(Y*Math.PI)*4,B>=1&&(D.mode="game")}else if(D.mode==="game"){Me(H,ee,w);let B=1-Math.exp(-w*6);D.pos.lerp(H,B),D.look.lerp(ee,1-Math.exp(-w*8)),Z(D.pos);let Y=A.head(e()),se=Math.hypot(I.pos.x-Y.x,I.pos.z-Y.z);A.state==="charge"&&(V=50-pt.clamp((10-se)/10,0,1)*6)}else if(D.mode==="cogida"){D.t+=w;let B=I.rag.active?I.rag.get("pelvis",e()):e().copy(I.pos).setY(.8),Y=ae=>e(B.x+ae.x*4.4-D.cogDir.x*1.6,1.8,B.z+ae.z*4.4-D.cogDir.z*1.6),se=Y(D.cogSide);if(Math.hypot(se.x,se.z)>je-.7){let ae=Y(e().copy(D.cogSide).negate());Math.hypot(ae.x,ae.z)<Math.hypot(se.x,se.z)&&(D.cogSide.negate(),se=ae)}H.copy(se),ee.set(B.x,Math.max(.35,B.y*.7),B.z),D.pos.lerp(H,1-Math.exp(-w*3.5)),D.look.lerp(ee,1-Math.exp(-w*8)),V=44,(I.mode==="stance"&&D.t>.5||!["play","ending"].includes(m.state))&&(D.mode="game")}else if(D.mode==="cine"){D.cine-=w,D.shotT+=w;let B=I.pos,Y=D.cineSide,se=D.fwd,ae=D.shotT;if(D.shot===0)H.set(B.x-Y.x*4.2+se.x*(1.8-ae*.6),.75,B.z-Y.z*4.2+se.z*(1.8-ae*.6)),ee.set(B.x+Y.x*.7,1.05,B.z+Y.z*.7),V=38;else if(D.shot===1)H.set(B.x+se.x*5.2-Y.x*1.4,.55,B.z+se.z*5.2-Y.z*1.4),ee.set(B.x+Y.x*.5-se.x*1.5,1.15,B.z+Y.z*.5-se.z*1.5),V=34;else{let ze=Math.atan2(-se.x,-se.z)+ae*.5;H.set(B.x+Math.sin(ze)*3.6,5.2,B.z+Math.cos(ze)*3.6),ee.set(B.x+Y.x*.6,.4,B.z+Y.z*.6),V=46}D.shotT<w*1.5&&(D.pos.copy(H),D.look.copy(ee),D.fov=V),D.pos.lerp(H,1-Math.exp(-w*10)),D.look.lerp(ee,1-Math.exp(-w*10)),D.cine<=0&&(D.mode="game")}else if(D.mode==="entrance"){D.t+=w;let B=g.torilPos,Y=e(-B.x,0,-B.z).normalize(),se=e(-Y.z,0,Y.x);H.copy(B).addScaledVector(Y,7).addScaledVector(se,3.2).setY(.9),ee.copy(A.root.visible?A.pos:B).setY(1.1),D.t<w*1.5&&(D.pos.copy(H),D.look.copy(ee)),D.pos.lerp(H,1-Math.exp(-w*3)),D.look.lerp(ee,1-Math.exp(-w*6)),V=40,D.t>3&&(D.mode="game")}else if(D.mode==="triumph"){D.t+=w;let B=D.t*.32+D.yaw,Y=I.pos;H.set(Y.x+Math.sin(B)*5.2,1.6+Math.sin(D.t*.4)*.3,Y.z+Math.cos(B)*5.2),ee.set(Y.x,1.35,Y.z),D.pos.lerp(H,1-Math.exp(-w*3)),D.look.lerp(ee,1-Math.exp(-w*4)),V=42}else if(D.mode==="palco"){D.t+=w;let B=v.focus,Y=e(-B.x,0,-B.z).normalize(),se=e(-Y.z,0,Y.x);H.copy(B).addScaledVector(Y,13-D.t*.5).addScaledVector(se,1.6).setY(B.y-3.2),ee.copy(B).setY(B.y+.1),D.t<w*1.5&&(D.pos.copy(H),D.look.copy(ee),D.fov=24),D.pos.lerp(H,1-Math.exp(-w*6)),D.look.lerp(ee,1-Math.exp(-w*6)),V=24}else if(D.mode==="ranch"){D.drag||(D.wa+=w*.05);let B=St.focus!=null?G.animal(St.focus):null,Y=B?e().copy(B.pos).add(Zr):Zr,se=B?6.5:30,ae=B?2.2:9;H.set(Y.x+Math.sin(D.wa)*se,ae,Y.z+Math.cos(D.wa)*se),ee.set(Y.x,B?.9:1.5,Y.z),D.pos.lerp(H,1-Math.exp(-w*2.5)),D.look.lerp(ee,1-Math.exp(-w*3)),V=l.aspect<.9?40:44}else if(D.mode==="wardrobe"){D.drag||(D.wa+=w*.16);let B=I.pos,Y=l.aspect<.9||innerWidth<=700,se=Y?8.6:4.4;H.set(B.x+Math.sin(D.wa)*se,1.4,B.z+Math.cos(D.wa)*se),ee.set(B.x,.98,B.z),D.pos.lerp(H,1-Math.exp(-w*5)),D.look.lerp(ee,1-Math.exp(-w*5)),V=Y?36:34}else if(D.mode==="over"){D.t+=w;let B=I.pos;H.set(B.x+3+D.t*.4,2+D.t*1.4,B.z+3),ee.set(B.x,.5,B.z),D.pos.lerp(H,1-Math.exp(-w*1.5)),D.look.lerp(ee,1-Math.exp(-w*3))}if(l.aspect<.9&&(V*=1.25),A?.root.visible&&D.mode!=="cine"){let B=A.pos,Y=D.pos.x-B.x,se=D.pos.z-B.z,ae=Math.hypot(Y,se);ae<2.2&&(D.pos.y+=(2.2-ae)*.6*Math.min(1,w*10))}u.enabled=n.high&&D.mode==="cine",u.enabled&&(u.uniforms.focus.value=D.pos.distanceTo(I.pos)),D.fov+=(V-D.fov)*Math.min(1,w*4),l.fov=D.fov,l.updateProjectionMatrix(),l.position.copy(D.pos),m.shake>0&&!i&&(l.position.x+=(Math.random()-.5)*m.shake*.35,l.position.y+=(Math.random()-.5)*m.shake*.35,m.shake=Math.max(0,m.shake-w*1.8)),l.lookAt(D.look)},De=function(){let w=Math.max(0,Math.ceil((m.mode==="tienta"?O:P)-m.faenaT)),U=[m.hearts,m.score,m.combo,m.round,Math.round(m.ovation),m.mode,w].join("|");if(U!==be){if(be=U,s("hearts").innerHTML=[0,1,2].map(V=>fe(V<m.hearts)).join(""),s("score").textContent=m.score.toLocaleString("fr-FR"),s("combo").textContent=m.combo>=2?`S\xE9rie \xD7${ve()}`:"",m.mode==="career")s("round").textContent=`Taureau ${m.round}/3 \xB7 ${Math.floor(w/60)}:${String(w%60).padStart(2,"0")}`,s("round").classList.toggle("late",m.avisos>0);else if(m.mode==="tienta"){let V=Math.max(0,Math.ceil(O-m.faenaT));s("round").textContent=`Tienta \xB7 ${Math.floor(V/60)}:${String(V%60).padStart(2,"0")}`,s("round").classList.toggle("late",V<15)}else s("round").textContent=`Manche ${m.round}`,s("round").classList.remove("late");s("meter").style.width=Math.min(100,m.ovation)+"%"}},Ee=function(w,U="",V=!1){let B=s("fb");if(B.innerHTML="",B.append(w),U){let Y=document.createElement("small");Y.textContent=U,B.append(Y)}B.className=V?"bad":"",B.offsetWidth,B.classList.add("show")},ie=function(w,U,V=2.4){s("bTitle").textContent=w,s("bSub").textContent=U||"",s("banner").classList.add("on"),oe(V,()=>s("banner").classList.remove("on"))},N=function(w){w!==pe&&(pe=w,s("hint").textContent=w,s("hint").style.opacity=w?1:0)},ye=function(w,U){m.slowTo=w,m.slowT=U},$e=function(w){let U=zn[w.temper],V=m.mode==="career"?8.6+dn[m.ci].speed:Math.min(13,8.6+(m.round-1)*.9);A.setMutations(w.muts||[]),A.sense=0,A.learn=m.diff==="aficionado"?.1:.05,m.senseMsg=!1,A.vmax=Math.min(15,(V+U.vmax)*A.mod.vmax),A.setTemper(U),A.setCoat(w.coat)},Ne=function(w){return e(Math.cos(w),0,-Math.sin(w))},j=function(w,U="veronica"){if(m.chicArmed&&(U="chic"),m.state!=="play"||!I)return;if(m.capeLost){N("Ramasse d\u2019abord ta cape : marche dessus");return}let V=A.state==="charge"&&!A.lured;if(V&&!I.canMove){m.buffer={side:w,t:.22};return}if(!V){I.mode==="stance"&&(I.cite(),y.whoosh(.4),A.state==="prepare"&&(A.t=Math.max(A.t,A.prep-.45)));return}let B=Math.atan2(A.pos.x-I.pos.x,A.pos.z-I.pos.z);if(!I.pass(w,B,U))return;m.passKind=U,m.chicArmed=!1,s("tC")?.classList.remove("on"),y.whoosh(1);let Y=A.head(e()),ae=(Math.hypot(I.pos.x-Y.x,I.pos.z-Y.z)-A.goreR(I.pos))/Math.max(A.speed,4);if(m.idleT=0,ae>R[0]){m.pending=0,m.bs.miss++,y.whistles(.25,1.2),Ee("Trop t\xF4t !","Esquive avec Espace",!0),m.ovation=Math.max(0,m.ovation-5);return}if(m.pending=ae<=R[2]?3:ae<=R[1]?2:1,Math.random()<A.sense*[0,.6,.25,.08][m.pending]){m.pending=0,m.combo=0,Ee("\xA1Cuidado!","Il a vu l\u2019homme derri\xE8re la cape : esquive !",!0),N(t?"Touche Esquive !":"ESPACE !");return}m.passA0=Math.max(.5,e().subVectors(I.pos,Y).dot(A.fwd)),A.lure(Ne(B).multiplyScalar(w))},ce=function(){if(m.state!=="play"||I.mode==="pass"&&A.lured)return;let w=e().subVectors(I.pos,A.pos).setY(0).normalize(),U=e(-w.z,0,w.x).multiplyScalar(Ze.lengthSq()>.1&&Ze.dot(e(-w.z,0,w.x))<0?-1:1);I.dodge(U.addScaledVector(w,.3))&&(y.whoosh(.6),x.emit(I.pos,12,.4,.8))},xe=function(){if(m.state!=="play")return;let w=A.pos.distanceTo(I.pos)>6&&["prepare","recover","runout"].includes(A.state);if(m.combo<2){Ee("Pas encore","Encha\xEEne 2 passes avant de saluer",!0);return}if(!w||m.desplante||!I.desplante())return;m.desplante=!0,m.bs.desp++;let U=150*ve();m.score+=U,m.ovation+=10,k.cheer(.8,2.5),y.cheer(1,3),Ee("Desplante !",`+${U}`),He()},He=function(){m.ovation<100||m.state!=="play"||(m.ovation=100,le("triumph"))},Ie=function(w){let U=w.name+"|"+w.ranch;_.bullsMet.some(V=>V.k===U)||_.bullsMet.push({k:U,name:w.name,ranch:w.ranch,temper:w.temper,coat:w.coat,kg:w.kg,muts:w.muts||[]})},le=function(w){if(m.mode==="tienta"){$(w);return}m.state="triumph",N(""),m.buffer=null;let U=Om({st:m.bs,ovation:m.ovation,res:w,sev:Pe(),avisos:m.avisos,info:m.info});m.results.push({info:m.info,res:w,j:U,st:{...m.bs}}),m.ears=(m.ears||0)+U.ears+(U.rabo?1:0),Ie(m.info),U.orange&&Ye(m.info);let V=Rm(_,m.info,U);V&&(jt(_),oe(Re(w,U)+1.5,()=>Ee(`Ton toro : ${V.msg||"combat termin\xE9"}`,V.prime?`+${Se(V.prime)} pesetas pour ton \xE9levage`:"")));let B=sc[w],Y=Bm(U);m.score+=U.ears*600*m.round+(U.rabo?1500:0)+(U.blue?300:0)+(U.orange?2500:0),A.exit(g.torilPos),g.setToril(!0);let se=w==="triumph"||w==="ovation"||U.flags.length>0,ae=se?3:0;se&&(k.wave(!0),k.cheer(.7,3),y.cheer(.8,3),ie("La foule r\xE9clame","Les mouchoirs blancs s\u2019agitent vers la pr\xE9sidence\u2026",1.4),oe(1.1,()=>{v.show(U.flags.length?U.flags:[],5),i||(D.mode="palco",D.t=0,Ae(!0)),U.flags.length||y.gasp(),U.ears&&y.clarin("call")}),oe(2,()=>{let ze=[`Note ${U.note.toFixed(1)}/10`,U.blue?"mouchoir bleu : honneur au taureau":"",U.orange?`${m.info.name} retourne vivant \xE0 l\u2019\xE9levage`:""].filter(Boolean).join(" \xB7 ");Y?ie(Y,ze,3.2):ie(U.refused?"Le pr\xE9sident refuse":m.avisos>=3?"Troisi\xE8me avis":B.label,U.refused?`${ze} \xB7 la foule siffle la pr\xE9sidence`:ze,3),U.refused&&(k.cheer(.4,2),y.whistles(1,3)),U.ears&&oe(1.2,()=>y.chant(2,1))})),oe(ae,()=>{if(w==="triumph"||U.ears){let ze=I.pos;I.triumph(),k.wave(!0),k.cheer(1,7),b.burst(ze,120+80*U.ears),y.clarin("triumph"),y.cheer(1.2,5),D.mode="triumph",D.t=0,D.yaw=Math.atan2(D.pos.x-ze.x,D.pos.z-ze.z),Ae(!0),se||ie("\xA1Triunfo!",`${m.info.name} \xB7 ${B.sub}`,3.6),m.score+=1e3*m.round,oe(3.8,()=>{Ae(!1),ke(w,U)})}else D.mode==="palco"&&(D.mode="game"),Ae(!1),se||ie(B.label,`${m.info.name} \xB7 ${B.sub} \xB7 note ${U.note.toFixed(1)}/10`,2.8),w==="silence"?(y.clarin("fail"),y.whistles(m.avisos>=3?1:.7,2.5),oe(3.4,W)):(k.cheer(w==="ovation"?.8:.5,3),y.cheer(w==="ovation"?1:.6,3),oe(2.6,()=>ke(w,U)))})},Ye=function(w){_.indultos=_.indultos||[],_.indultos.some(U=>U.name===w.name&&U.ranch===w.ranch)||_.indultos.push({name:w.name,ranch:w.ranch,temper:w.temper,coat:w.coat,kg:w.kg,muts:w.muts||[]}),jt(_)},et=function(w){let U=Math.random();return w==="palmas"?U<.85?"rose":"panuelo":w==="ovation"?U<.62?"rose":U<.84?"panuelo":U<.94?"abanico":"sombrero":U<.48?"rose":U<.65?"panuelo":U<.81?"abanico":U<.98?"sombrero":"clavel"},ke=function(w,U){let V=sc[w],B=U?U.ears+(U.rabo?1:0):0,Y=Math.max(V.vuelta,B?9+B*3:0);m.state="vuelta",m.vueltaT=Y,m.vueltaMax=Y,I.mode="stance",I.t=0,D.mode="game",D.yawV=0,k.wave(!0),k.cheer(.7,V.vuelta),B&&k.ola(8),N(t?"Tour d\u2019honneur : ramasse ce que la foule te lance !":"Tour d\u2019honneur : cours (Maj) ramasser ce que la foule te lance !");let se=V.throw+B*5,ae=Math.min(4.5,Y*.45);m.toThrow=se;for(let ze=0;ze<se;ze++)oe(.3+ze*(ae/se)+Math.random()*.2,()=>{m.state==="vuelta"&&(m.toThrow--,T.throw(et(B>=2?"triumph":B?"ovation":w),I.pos))});me("vuelta",!0),st()},ft=function(w){m.got[w]=(m.got[w]||0)+1,y.pick(w==="clavel"),w==="clavel"&&Ee("\u0152illet d\u2019or !",`objet rare \xB7 +${gi.clavel.value} pesetas`),st(w)},st=function(w){s("vuT").textContent=`${Math.max(0,Math.ceil(m.vueltaT))} s`;let U=Y=>Object.keys(gi).filter(se=>m.got[se]).map(se=>`<span class="${se===Y?"bump":""}">${X(se)}${m.got[se]}</span>`).join(""),V=U(),B=s("vuItems");w?(B.innerHTML=U(w),B.dataset.h=V):B.dataset.h!==V&&(B.innerHTML=V,B.dataset.h=V)},At=function(){m.state="between",T.fadeAll(),k.wave(!1),N(""),me("vuelta",!1),oe(.9,W)},W=function(){if(m.mode==="career"&&m.round>=3){it(!1);return}m.round++,m.ovation=0,m.combo=0,m.desplante=!1,m.faenaT=0,m.avisos=0,m.hearts=Math.min(3,m.hearts+1),m.state="play",I.mode="stance",D.mode="game",Le()},Le=function(){if(m.info=m.mode==="career"?m.bulls[m.round-1]:m.mode==="tienta"?m.tienta.info:_m(m.round),m.hinted=!1,m.feintHint=!1,m.faenaT=0,m.avisos=0,m.capeLost=!1,m.bs=Fe(),m.idleT=0,$e(m.info),m.info.tienta){let V=m.info.sex==="f"?.84:.92;A.root.scale.multiplyScalar(V),A.size*=V,A.len*=V}te(m.info),g.setToril(!0),y.clarin("call");let w=zn[m.info.temper],U=(m.info.muts||[]).filter(V=>V!=="legende");m.info.legend?(ie(`${m.info.name}, le l\xE9gendaire`,`${w.label} \xB7 ${m.info.kg} kg \xB7 ${m.info.ranch}`,3.6),oe(3.2,()=>Ee("Taureau l\xE9gendaire !",an.legende.desc)),_.legendMet=!0,jt(_)):m.info.tienta?ie(`Tienta : ${m.info.name}`,`${w.label} \xB7 montre sa bravoure en 1 minute`,3):m.info.mine?ie(m.info.name,`Ton toro ! ${w.label} \xB7 ${m.info.kg} kg \xB7 ${m.info.ranch}`,3.2):ie(m.info.name,`${w.label} \xB7 ${m.info.kg} kg \xB7 ${m.info.ranch}${U.length?" \xB7 "+U.slice(-3).map(_s).join(", ")+(U.length>3?` +${U.length-3}`:""):""}`,3),m.mode==="endless"&&m.info.fresh&&oe(3.1,()=>Ee(`Mutation : ${_s(m.info.fresh)} !`,an[m.info.fresh].desc)),oe(1.6,()=>{let V=e().copy(I.pos).add(e(2.5,0,5));A.enter(g.torilPos.clone(),V),y.cheer(.7,2),!i&&D.mode!=="toGame"&&(D.mode="entrance",D.t=0,Ae(!0),oe(2.9,()=>Ae(!1)))}),oe(4.5,()=>g.setToril(!1))},re=function(w="endless",U=0){if(y.start(),Object.assign(m,{mode:w,ci:U,bulls:w==="career"?Nd(_,U,Cd(U,!_.legendMet)):null,results:[],got:{},faenaT:0,avisos:0,info:null,ears:0,bs:Fe(),state:"play",score:0,hearts:3,round:1,combo:0,ovation:0,passes:0,oles:0,pending:0,desplante:!1,charges:0,diff:_.diff==="aficionado"?"aficionado":"novice"}),R=F[m.diff],m.bandT=w==="career"?7:0,m.idleT=0,q.length=0,b.clear(),T.clear(),k.wave(!1),p.clear(),I.clearWounds(),m.wound=null,A.state="hidden",A.root.visible=!1,I.reset(e(-3,0,0),Math.PI/2),z.pinWeight=1,I.update(0,e(),null),z.reset(I.handL,I.handR),D.mode="toGame",D.t=0,D.yawV=0,D.from={p:D.pos.clone(),l:D.look.clone()},m.buffer=null,D.yaw=Math.atan2(I.pos.x-g.torilPos.x,I.pos.z-g.torilPos.z),["title","over","help","credits","pause","career","results","vuelta","wardrobe","ranch"].forEach(V=>me(V,!1)),s("resAgain").hidden=!1,me("hud",!0),me("pauseBtn",!0),me("touch",t),be="",N(""),Ae(!1),D.pitch=0,D.manualT=99,xt(),t||oe(w==="career"?3:1.2,()=>{m.state==="play"&&!pe&&(N("Bouge la souris pour tourner la cam\xE9ra \xB7 molette : zoom"),oe(4,()=>{pe.startsWith("Bouge la souris")&&N("")}))}),w==="career"){let V=dn[U];ie(V.name,`${_.apodo} \xB7 ${V.place} \xB7 pr\xE9sidence ${Fm(V.sev)}`,2.4),oe(2.5,Le)}else Le()},Oe=function(){for(let w in m.got)_.items[w]=(_.items[w]||0)+m.got[w]},it=function(w){if(m.state==="results")return;y.band(!1),m.state="results";let U=dn[m.ci];w&&m.info&&m.results.length<m.round&&(m.results.push({info:m.info,res:"cogida"}),Ie(m.info));let V=w?Math.round(U.fee/2):U.fee,B=Math.round(m.score/20),Y=ge(m.got),se=m.ears||0,ae=Math.round(se*U.fee*.3),ze=V+B+Y+ae,nt=m.results.filter($t=>$t.res==="triumph").length,Mt=!w&&se>=2,kn=_.unlocked;_.money+=ze,Oe(),_.corridas++,_.triumphs+=nt,_.record=Math.max(_.record,m.score),m.best=_.record;let vt=_.best[U.id]||{tri:0,score:0,done:!1};if(_.best[U.id]={tri:Math.max(vt.tri,nt),score:Math.max(vt.score,m.score),done:vt.done||!w},w||(_.unlocked=Math.max(_.unlocked,Math.min(dn.length,m.ci+2))),jt(_),N(""),me("vuelta",!1),w)D.mode="over",D.t=0,y.clarin("fail"),A.exit(g.torilPos),g.setToril(!0);else{let $t=I.pos;(nt||se)&&(I.triumph(),k.wave(!0),k.cheer(1,5),y.clarin("triumph"),Mt&&(b.burst($t,260),y.chant(3,1.1),k.ola(10))),D.mode="triumph",D.t=0,D.yaw=Math.atan2(D.pos.x-$t.x,D.pos.z-$t.z)}oe(1.5,()=>{s("resNext").textContent="Continuer",s("resAgain").hidden=!1,s("resTitle").textContent=w?"\xC0 l\u2019infirmerie":Mt?"Sortie par la grande porte !":se||nt?"Belle corrida":"Corrida termin\xE9e",s("resPlace").textContent=`${_.apodo} \xB7 ${U.name} \xB7 ${U.place}`,s("resBulls").innerHTML=m.results.map(It=>{let _n=sc[It.res],Gt=It.j,ji=Gt?Gt.orange?"Indulto":zm(Gt):"",Ms=`<span><b>${It.info.name}</b> <small>${zn[It.info.temper].label} \xB7 ${It.info.kg} kg</small></span><em class="r${ji?3:_n.rank}">${ji||_n.label}${Gt?` <i class="nt">${Gt.note.toFixed(1)}</i>`:""}</em>`,wi=Gt?Gt.flags.map(Xs=>`<i class="pz ${Xs}" title="mouchoir"></i>`).join(""):"",bs=Gt&&It.res!=="cogida"?`<div class="jd">${wi}${Gt.notes.length?Gt.notes.join(" \xB7 "):"faena sans relief"}</div>`:"";return`<li>${Ms}${bs}</li>`}).join("");let $t=Object.keys(gi).filter(It=>m.got[It]);s("resItems").innerHTML=$t.length?$t.map(It=>`<span>${X(It)} ${m.got[It]} ${m.got[It]>1?gi[It].plural.toLowerCase():gi[It].label.toLowerCase()}</span>`).join(""):'<span class="none">Aucun objet ramass\xE9</span>',s("resMoney").innerHTML=`<li><span>Cachet${w?" (moiti\xE9)":""}</span><b>${Se(V)}</b></li><li><span>Points (${Se(m.score)})</span><b>${Se(B)}</b></li><li><span>Objets</span><b>${Se(Y)}</b></li>${ae?`<li><span>Troph\xE9es (${se} oreille${se>1?"s":""})</span><b>${Se(ae)}</b></li>`:""}<li class="tot"><span>Total</span><b>+${Se(ze)} pesetas</b></li>`,s("resUnlock").textContent=_.unlocked>kn?`Nouvelle corrida d\xE9bloqu\xE9e : ${dn[_.unlocked-1].name}`:w?"Termine les 3 taureaux pour d\xE9bloquer la corrida suivante.":"",me("results",!0),me("hud",!1),me("touch",!1),me("pauseBtn",!1),s("resNext").focus()})},Nt=function(){y.band(!1),m.state="over",D.mode="over",D.t=0,y.clarin("fail");let w=Math.round(m.score/20)+ge(m.got);if(_.money+=w,Oe(),m.score>m.best){m.best=m.score;try{localStorage.setItem("ole.best",String(m.best))}catch{}}_.record=Math.max(_.record,m.best),jt(_),oe(1.6,()=>{s("overScore").textContent=Se(m.score),s("overSub").textContent=`Manche ${m.round} \xB7 ${m.passes} passe${m.passes>1?"s":""} \xB7 ${m.oles} \xAB \xA1Ol\xE9! \xBB \xB7 record : ${Se(m.best)}`,s("overMoney").textContent=`+${Se(w)} pesetas`,me("over",!0),me("hud",!1),me("touch",!1),me("pauseBtn",!1),A.exit(g.torilPos),g.setToril(!0)})},Ft=function(){y.band(!1),m.state="title",D.mode="orbit",q.length=0,T.clear(),k.wave(!1),["over","pause","hud","touch","pauseBtn","career","results","vuelta","wardrobe","ranch"].forEach(w=>me(w,!1)),me("title",!0),s("bestLine").textContent=[_.apodo,m.best?`Record : ${Se(m.best)} points`:"",_.money?`${Se(_.money)} pesetas`:""].filter(Boolean).join(" \xB7 "),Ae(!1),N("")},An=function(w){let U=Wm(w);I.setLook(U.torero),z.setColors(U.cape.front,U.cape.back)},sa=function(w,U){return w==="traje"||w==="peau"?`<span class="chip" style="background:${U.hex}"></span>`:w==="bordado"?`<span class="chip" style="background:linear-gradient(135deg,${jr(U.rgb.map(V=>V*2.2+.05))},${jr(U.rgb)} 55%,${jr(U.rgb.map(V=>V*.35))})"></span>`:w==="cape"?`<span class="chip" style="background:linear-gradient(135deg,${jr(U.front)} 50%,${jr(U.back)} 50%)"></span>`:w==="motif"?`<svg class="chip" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="#7d0a17"/>${ia[U.n]}</svg>`:`<svg class="chip" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="#3a2a22"/><path d="M8 30q0-14 14-14t14 14z" fill="#0c0b0b"/><circle cx="10" cy="27" r="6" fill="#0c0b0b"/><circle cx="34" cy="27" r="6" fill="#0c0b0b"/>${U.trim>=1?'<path d="M6 30h32" stroke="#e7b53f" stroke-width="2.6"/>':""}${U.trim>=2?'<circle cx="5" cy="29" r="3.4" fill="#e7b53f"/><circle cx="39" cy="29" r="3.4" fill="#e7b53f"/>':""}</svg>`},ai=function(w){return[w.price?`${Se(w.price)} pesetas`:"",w.clavel?`${w.clavel} \u0153illets d\u2019or`:""].filter(Boolean).join(" + ")||"Gratuit"},yi=function(w){if(!w){l.clearViewOffset();return}let U=innerWidth,V=innerHeight;U<=700||U/V<.9?l.setViewOffset(U,V,0,V*.28,U,V):l.setViewOffset(U,V,(Math.min(430,U*.42)+16)/2,0,U,V)},Vs=function(w){y.start(),tt.from=w,tt.sel={..._.look},m.state="wardrobe",["title","career","results","over"].forEach(U=>me(U,!1)),q.length=0,T.clear(),k.wave(!1),A.state="hidden",A.root.visible=!1,I.reset(e(0,0,0),2.2),I.clearWounds(),p.clear(),m.wound=null,I.mode="show",I.update(0,e(),null),z.pinWeight=1,z.reset(I.handL,I.handR),D.mode="wardrobe",D.wa=I.yaw+.45,D.drag=null,yi(!0),me("wardrobe",!0),_i(),s("wBack").focus()},Gs=function(){An(_.look),yi(!1),I.mode="stance",me("wardrobe",!1),D.drag=null,tt.from==="career"?(D.mode="orbit",we()):Ft()},_i=function(){if(s("wMoney").textContent=`${Se(_.money)} pesetas`,s("wClavel").innerHTML=`${X("clavel")} ${_.items.clavel||0} \u0153illet${(_.items.clavel||0)>1?"s":""} d\u2019or`,s("wTabs").innerHTML=[...Hm,"apodo"].map(B=>`<button role="tab" aria-selected="${B===tt.tab}" data-t="${B}">${B==="apodo"?"Surnom":Kr[B].label}${B!=="apodo"&&!na(_,B,tt.sel[B])?'<i class="trial" title="Essai pas encore achet\xE9"></i>':""}</button>`).join(""),tt.tab==="apodo"){s("wGrid").innerHTML=`<label class="wap">Ton nom de torero<input id="wApodo" maxlength="24" value="${Xt(_.apodo)}" autocomplete="off"></label>
        <button class="ghost wrand" id="wRand">Un surnom au hasard</button>
        <p class="wnote">Il est annonc\xE9 au d\xE9but de chaque corrida et figure sur ton bilan.</p>`,s("wApodo").addEventListener("input",B=>{_.apodo=B.target.value.trim().slice(0,24)||"El Novato",jt(_)}),s("wRand").onclick=()=>{_.apodo=Xm(),s("wApodo").value=_.apodo,jt(_)},s("wBuy").hidden=!0;return}let w=tt.tab;s("wGrid").innerHTML=Kr[w].items.map(B=>{let Y=na(_,w,B.id),se=_.look[w]===B.id,ae=tt.sel[w]===B.id,ze=se?"Port\xE9":Y?"\xC0 toi":ai(B);return`<button class="sw${ae?" on":""}${Y?"":" lock"}" data-id="${B.id}" aria-pressed="${ae}">${sa(w,B)}<b>${B.name}</b><small>${ze}</small></button>`}).join("");let U=vi(w,tt.sel[w]);if(na(_,w,U.id)){s("wBuy").hidden=!0;return}let V=Od(_,U);s("wBuy").hidden=!1,s("wBuyName").textContent=`${U.name} \xB7 ${ai(U)}`,s("wWhy").textContent=V||"Essay\xE9 : ach\xE8te-le pour le garder",s("wWhy").classList.toggle("ok",!V),s("wBuyBtn").textContent="Acheter",s("wBuyBtn").disabled=!!V},Qr=function(w){g.sun.target.position.copy(w),g.sun.position.copy(w).addScaledVector(g.sunDir,80),g.sun.target.updateMatrixWorld()},Ws=function(){y.start(),wm(_),jt(_),m.state="ranch",["title","career","results","over","wardrobe"].forEach(w=>me(w,!1)),q.length=0,T.clear(),k.wave(!1),A.state="hidden",A.root.visible=!1,G||(G=Pm(a)),G.group.visible=!0,G.paint(_.ranch),G.setHerd(_.ranch.herd,io),Qr(Zr),y.crowdGain?.gain.setTargetAtTime(0,y.ctx.currentTime,.5),m.bellT=1,D.mode="ranch",D.wa=.3,D.drag=null,St.focus=null,St.sellFor=null,yi(!0),me("ranch",!0),Mi(),s("rBack").focus()},eo=function(w="career"){G.group.visible=!1,Qr(e(0,0,0)),yi(!1),me("ranch",!1),D.drag=null,y.crowdLevel(0),D.mode="orbit",w==="career"&&we()},Mi=function(){let w=_.ranch;s("rName").textContent=w.name,s("rHierro").innerHTML=ac(w,44,"#e7b53f"),s("rMoney").textContent=`${Se(_.money)} pesetas`,s("rInfo").innerHTML=`<span class="dv" style="display:inline-block;width:30px;height:11px;border-radius:3px;background:${Im(w.divisa)}"></span> ${w.herd.length}/${Zi} b\xEAtes \xB7 prestige ${w.prestige}`;let U={herd:"Troupeau",breed:"Croiser",market:"March\xE9",brand:"Fer & devise"};s("rTabs").innerHTML=Object.keys(U).map(B=>`<button role="tab" aria-selected="${B===St.tab}" data-t="${B}">${U[B]}</button>`).join("");let V=s("rBody");if(St.tab==="herd"){let B=dn.map((Y,se)=>se<_.unlocked?`<option value="${se}">${Y.name}</option>`:"").join("");if(V.innerHTML=w.herd.map(Y=>{let se=[];return Y.adult&&!Y.tested&&se.push(`<button data-act="tienta" data-id="${Y.id}">Tienta</button>`),Y.adult&&Y.sex==="m"&&Y.tested&&!Y.stud&&Y.bravura>=.55&&se.push(`<button class="ghost" data-act="stud" data-id="${Y.id}">Garder comme \xE9talon</button>`),Y.adult&&Y.sex==="m"&&!Y.stud&&se.push(St.sellFor===Y.id?`<select data-id="${Y.id}" id="rSellSel">${B}</select><button data-act="sellgo" data-id="${Y.id}">Vendre</button>`:`<button class="ghost" data-act="sell" data-id="${Y.id}">Vendre \xE0 une ar\xE8ne</button>`),w.herd.length>2&&se.push(`<button class="ghost" data-act="cull" data-id="${Y.id}">R\xE9former (+60)</button>`),`<div class="rcard${St.focus===Y.id?" on":""}" data-id="${Y.id}">
          <div class="rtop"><b>${Xt(Y.name)}</b><span class="st" title="bravoure">${Y.tested?ta(Y.bravura):"bravoure ?"}</span></div>
          <small>${Sm(Y)} \xB7 ${zn[Y.temper].label} \xB7 ${Y.kg} kg \xB7 ${Xt(Y.origin)}${Y.adult?"":" \xB7 adulte apr\xE8s la prochaine corrida"}</small>
          ${Y.muts.length?`<div class="mu">${ra(Y)}</div>`:""}
          ${se.length?`<div class="racts">${se.join("")}</div>`:""}
        </div>`}).join("")+(w.sold.length?`<p class="rnote">En route vers l\u2019ar\xE8ne : ${w.sold.map(Y=>`${Xt(Y.info.name)} (${dn.find(se=>se.id===Y.cid).name})`).join(", ")}. Tu l\u2019affronteras en premier taureau de cette corrida.</p>`:"")+'<p class="rnote">La tienta r\xE9v\xE8le la bravoure. Les bons m\xE2les deviennent \xE9talons ou sont vendus ; un taureau graci\xE9 \xE0 l\u2019ar\xE8ne revient ici comme \xE9talon.</p>',St.sellFor!=null){let Y=s("rSellSel"),se=w.herd.find(ze=>ze.id===St.sellFor),ae=()=>{let ze=Y.nextElementSibling;ze.textContent=`Vendre ${Se(Ud(se,+Y.value,w.prestige))} pesetas`};Y.value=String(_.unlocked-1),Y.onchange=ae,ae()}}else if(St.tab==="breed"){let B=w.herd.filter(ae=>ae.adult&&ae.sex==="m"&&ae.stud),Y=w.herd.filter(ae=>ae.adult&&ae.sex==="f"),se=Y.filter(ae=>ae.bredAt!==_.corridas);V.innerHTML=`<div class="rform">
        <label>\xC9talon<select id="rSire">${B.map(ae=>`<option value="${ae.id}">${Xt(ae.name)} \xB7 ${zn[ae.temper].label} \xB7 ${ae.tested?ta(ae.bravura):"?"}${ae.muts.length?" \xB7 "+ae.muts.map(_s).join(", "):""}</option>`).join("")}</select></label>
        <label>Vache<select id="rDam">${se.map(ae=>`<option value="${ae.id}">${Xt(ae.name)} \xB7 ${zn[ae.temper].label} \xB7 ${ae.tested?ta(ae.bravura):"?"}${ae.muts.length?" \xB7 "+ae.muts.map(_s).join(", "):""}</option>`).join("")}</select></label>
        <button id="rBreed"${!B.length||!se.length||w.herd.length>=Zi||_.money<ea?" disabled":""}>Croiser \xB7 ${ea} pesetas</button>
        <p class="rnote">${B.length?"":"Il te faut un \xE9talon (un m\xE2le test\xE9 \xE0 la tienta, ou un taureau graci\xE9). "}${Y.length&&!se.length?"Tes vaches ont d\xE9j\xE0 \xE9t\xE9 crois\xE9es : attends la prochaine corrida. ":""}${w.herd.length>=Zi?"Troupeau complet : vends ou r\xE9forme une b\xEAte. ":""}Le veau prend le caract\xE8re d\u2019un parent. Chaque mutation d\u2019un parent a une chance sur deux de passer, et parfois une nouvelle appara\xEEt. Il devient adulte apr\xE8s la prochaine corrida.</p>
      </div>`}else if(St.tab==="market")V.innerHTML=Dd(_).map((B,Y)=>`<div class="rcard"><div class="rtop"><b>${Xt(B.a.name)}</b><span class="st">bravoure ?</span></div>
        <small>${B.a.sex==="f"?"Vache":"Toro"} \xB7 ${zn[B.a.temper].label}</small>${B.a.muts.length?`<div class="mu">${ra(B.a)}</div>`:""}
        <div class="racts"><button data-act="buy" data-i="${Y}"${B.sold||_.money<B.price||w.herd.length>=Zi?" disabled":""}>${B.sold?"Achet\xE9":`Acheter \xB7 ${Se(B.price)} pesetas`}</button></div></div>`).join("")+'<p class="rnote">De nouvelles b\xEAtes arrivent apr\xE8s chaque corrida.</p>';else{let B=ae=>Yi.map((ze,nt)=>`<button data-sw="${ae}" data-c="${nt}" class="${w.divisa[ae]===nt?"on":""}" style="background:#${ze.toString(16).padStart(6,"0")}" aria-label="couleur ${nt+1}"></button>`).join("");V.innerHTML=`<div class="rform">
        <label>Nom de l\u2019\xE9levage<input id="rNameIn" maxlength="32" value="${Xt(w.name)}" autocomplete="off"></label>
        <label>Lettre du fer<input id="rLetter" maxlength="2" value="${Xt(w.letter)}" autocomplete="off"></label>
        <div><b>Forme du fer</b><div class="shp">${Object.keys(Ld).map(ae=>`<button data-shape="${ae}" class="${w.shape===ae?"on":""}">${Ld[ae]}</button>`).join("")}</div></div>
        <div><b>Devise : 1re couleur</b><div class="swr">${B(0)}</div></div>
        <div><b>Devise : 2e couleur</b><div class="swr">${B(1)}</div></div>
        <p class="rnote">La devise est le ruban que portent tes taureaux \xE0 l\u2019ar\xE8ne. Le fer et le nom sont sur le panneau du p\xE2turage.</p>
      </div>`;let Y=s("rNameIn"),se=s("rLetter");Y.addEventListener("input",()=>{w.name=Y.value.trim().slice(0,32)||"Ganader\xEDa",jt(_),s("rName").textContent=w.name}),Y.addEventListener("change",()=>G.paint(w)),se.addEventListener("input",()=>{w.letter=se.value.trim().slice(0,2).toUpperCase()||"M",jt(_),s("rHierro").innerHTML=ac(w,44,"#e7b53f"),G.paint(w)})}},C=function(w){m.tienta={id:w.id,info:{temper:w.temper,name:w.name,ranch:_.ranch.name,kg:w.kg,coat:w.coat,muts:w.muts.slice(),tienta:!0,sex:w.sex,mine:!0,divisa:_.ranch.divisa.slice()}},re("tienta")},$=function(w){if(m.state==="results")return;m.state="results",N(""),y.band(!1);let U=_.ranch?.herd.find(se=>se.id===m.tienta.id),V=m.bs,B=Math.min(1,V.charges/10)*.45+Math.min(1,m.ovation/100)*.3+Math.min(1,V.passes/8)*.25,Y=U?Cm(U,B):0;jt(_),A.exit(g.torilPos),g.setToril(!0),D.mode="over",D.t=0,oe(1.2,()=>{s("resTitle").textContent="Tienta termin\xE9e",s("resPlace").textContent=`${U?U.name:""} \xB7 ${_.ranch.name}`;let se=Y>=.75?"Tr\xE8s brave ! "+(U.sex==="f"?"Une m\xE8re id\xE9ale pour ton \xE9levage.":"Un \xE9talon de r\xEAve, ou un toro \xE0 vendre cher."):Y>=.55?"Brave. "+(U.sex==="f"?"Bonne pour l\u2019\xE9levage.":"Il peut devenir \xE9talon."):Y>=.35?"Correct, sans plus.":"Manso : il fuit le combat. Mieux vaut le r\xE9former.";s("resBulls").innerHTML=`<li><span><b>Bravoure</b> <small>${V.charges} charges \xB7 ${V.passes} passes</small></span><em class="r3" style="letter-spacing:2px">${ta(Y)}</em><div class="jd">${se}${w==="cogida"?" (tienta interrompue : trop de coups)":""}</div></li>`,s("resItems").innerHTML="",s("resMoney").innerHTML="",s("resUnlock").textContent="",s("resNext").textContent="Retour \xE0 l\u2019\xE9levage",s("resAgain").hidden=!0,me("results",!0),me("hud",!1),me("touch",!1),me("pauseBtn",!1),s("resNext").focus()})},te=function(w){if(!J){J=new ht;let Y=()=>new Qe({roughness:.6,side:ct}),se=new _e(new Lt(.09,.46),Y()),ae=new _e(new Lt(.09,.46),Y());se.position.set(-.06,.2,0),se.rotation.set(0,.75,.4),ae.position.set(.06,.2,0),ae.rotation.set(0,-.75,-.4);let ze=new _e(new Zt(.06,10,8),Y());J.add(se,ae,ze),J.r=[se,ae,ze],A.root.add(J)}let U=w.divisa;if(!U){let Y=0;for(let se of w.ranch||"")Y=Y*31+se.charCodeAt(0)>>>0;U=[Y%Yi.length,(Y>>4)%Yi.length],U[0]===U[1]&&(U[1]=(U[1]+3)%Yi.length)}let[V,B]=Fd(U);if(J.r[0].material.color.set(V),J.r[1].material.color.set(B),J.r[2].material.color.set(V),!A.withers){let Y=A.mut.body,se=e(),ae=e(0,1.5,.3);A.root.updateMatrixWorld(!0),Y.skeleton?.update();for(let ze=0;ze<Y.geometry.attributes.position.count;ze++)Y.getVertexPosition(ze,se),se.applyMatrix4(Y.matrixWorld),A.root.worldToLocal(se),isFinite(se.y)&&Math.abs(se.x)<.15&&se.z>0&&se.z<A.baseLen*.3&&se.y>ae.y&&ae.copy(se);A.withers=ae}J.position.copy(A.withers).setX(0).add(e(0,-.02,-.05)),J.rotation.set(-.35,0,0)},we=function(){y.start(),m.state="career",["title","over","results","help","credits"].forEach(U=>me(U,!1)),D.mode!=="orbit"&&(D.mode="orbit"),s("money").textContent=`${Se(_.money)} pesetas`,s("coll").innerHTML=Object.keys(gi).map(U=>`<span title="${gi[U].plural}">${X(U)}${_.items[U]||0}</span>`).join(""),s("clist").innerHTML=dn.map((U,V)=>{let B=V>=_.unlocked,Y=_.best[U.id],se=Nd(_,V,Cd(V,!_.legendMet));return`<button class="poster${B?" locked":""}" data-i="${V}"${B?" disabled":""}>
        <span class="pm">${U.month} \xB7 ${U.place}</span>
        <span class="pn">${U.name}</span>
        <span class="pi">${B?"Termine la corrida pr\xE9c\xE9dente pour l\u2019ouvrir.":U.intro}</span>
        <span class="pb">${se.map(ae=>`<i class="t-${ae.temper}${ae.legend?" legend":""}${ae.mine?" mine":""}"${ae.muts.length?` title="${ae.muts.map(_s).join(", ")}"`:""}>${ae.legend?"\u2605 ":""}${ae.mine?"Ton toro \xB7 ":""}${zn[ae.temper].label}${!ae.legend&&ae.muts.length?` <b>\u2726${ae.muts.length}</b>`:""}</i>`).join("")}</span>
        <span class="pf"><span>Cachet ${Se(U.fee)} pesetas</span><span class="ps" aria-label="${Y?Y.tri:0} triomphe(s) sur 3">${[0,1,2].map(ae=>X("rose",Y&&ae<Y.tri?"":"off")).join("")}</span></span>
      </button>`}).join(""),me("career",!0);let w=s("clist").querySelectorAll(".poster:not(.locked)");w[w.length-1]?.focus()},Ve=function(w){!["play","triumph","vuelta","between"].includes(m.state)&&!Ce||(Ce=w,me("pause",w),w&&y.band(!1),w&&qt()&&document.exitPointerLock?.(),w?y.ctx?.suspend?.():y.ctx?.resume?.())},xt=function(){if(!(!mt||!yt||qt()))try{s("c").requestPointerLock?.()?.catch?.(()=>{yt=!1})}catch{yt=!1}},_t=function(w,U,V=!0){D.yaw-=w*Rt,D.pitch=pt.clamp(D.pitch+U*Rt*.8,-.28,.55),Math.abs(w)+Math.abs(U)>3&&(D.manualT=0,V&&(D.mouseUsed=!0))},Ki=function(w){let U=Un.getBoundingClientRect(),V=(w.clientX-U.left-U.width/2)/(U.width/2),B=(w.clientY-U.top-U.height/2)/(U.height/2),Y=Math.hypot(V,B);Y>1&&(V/=Y,B/=Y),Ot.x=V,Ot.y=B,Ct.style.transform=`translate(${V*40}px,${B*40}px)`},li=function(){let w=0,U=0;(Be.has("KeyA")||Be.has("ArrowLeft"))&&(w-=1),(Be.has("KeyD")||Be.has("ArrowRight"))&&(w+=1),(Be.has("KeyW")||Be.has("ArrowUp"))&&(U-=1),(Be.has("KeyS")||Be.has("ArrowDown"))&&(U+=1),w+=Ot.x,U+=Ot.y;let V=e().subVectors(D.look,D.pos).setY(0).normalize(),B=e(-V.z,0,V.x);return Ze.set(0,0,0).addScaledVector(B,w).addScaledVector(V,-U),Ze.length()>1&&Ze.normalize(),Ze},qm=function(){let w=I.pos;if(I.rag.active)return;let U=Math.hypot(w.x,w.z);U>je-.9&&(w.x*=(je-.9)/U,w.z*=(je-.9)/U);for(let Gt of g.burladeros){let ji=w.x-Gt.x,Ms=w.z-Gt.z,wi=pt.clamp(ji*Gt.tx+Ms*Gt.tz,-1,1),bs=ji-Gt.tx*wi,Xs=Ms-Gt.tz*wi,Qn=Math.hypot(bs,Xs);Qn<.45&&Qn>1e-4&&I.push(bs/Qn*(.45-Qn),Xs/Qn*(.45-Qn))}if(!A.root.visible)return;let V=A.fwd,B=A.len,Y=A.pos.x-V.x*B*.4,se=A.pos.z-V.z*B*.4,ae=V.x*B*.85,ze=V.z*B*.85,nt=w.x-Y,Mt=w.z-se,kn=pt.clamp((nt*ae+Mt*ze)/(ae*ae+ze*ze),0,1),vt=nt-ae*kn,$t=Mt-ze*kn,It=Math.hypot(vt,$t)||1e-4,_n=.78;It<_n&&(A.state==="charge"&&A.lured?(A.pos.x-=vt/It*(_n-It),A.pos.z-=$t/It*(_n-It)):I.push(vt/It*(_n-It),$t/It*(_n-It)))},Ym=function(w){let U=!1;if(A.root.visible&&["play","between"].includes(m.state)&&!["enter","exit","hidden"].includes(A.state)){no.copy(A.pos).setY(.9*A.size).project(l);let V=no.x,B=no.y;no.z>1&&(V=-V,B=-B,Math.abs(V)+Math.abs(B)<.001&&(B=-1));let Y=no.z>1||Math.abs(V)>1||Math.abs(B)>1;if(he=Y?he+w:0,Y){U=!0;let se=1/Math.max(Math.abs(V)/.9,Math.abs(B)/.84);V*=se,B*=se;let ae=Math.atan2(-B*innerHeight,V*innerWidth);hc.style.transform=`translate(${(V*.5+.5)*innerWidth}px, ${(-B*.5+.5)*innerHeight}px) translate(-50%, -50%) rotate(${ae}rad)`,hc.classList.toggle("hot",A.state==="charge"||A.state==="prepare")}}else he=0;hc.classList.toggle("on",U)},Zm=function(w){let U=m.state==="play"&&A.state==="charge"&&!A.lured&&I.canMove&&D.mode==="game"&&m.diff!=="aficionado";oa+=((U?1:0)-oa)*Math.min(1,w*(U?6:10));let V=Math.max(A.speed,4),B=A.head(e()),Y=Math.hypot(I.pos.x-B.x,I.pos.z-B.z);[R[1],R[2]].forEach((se,ae)=>{let ze=A.goreR(I.pos)+V*se,nt=$m[ae];nt.position.set(I.pos.x,.03,I.pos.z),nt.scale.setScalar(ze);let Mt=Y<=ze;nt.material.opacity=oa*(Mt?ae?.95:.5:ae?.35:.18)*(Mt&&ae?.75+.25*Math.sin(ci*40):1),nt.visible=oa>.01})},kd=function(){requestAnimationFrame(kd);let w=Math.min(Km.getDelta(),1/20);if(Ce){c.render();return}Hd(w),c.render(),aa+=w,uc++,aa>3&&(aa/uc*1e3>26&&o>.85&&(o=Math.max(.85,o-.25),r.setPixelRatio(o),c.setPixelRatio?.(o),c.setSize(innerWidth,innerHeight)),aa=0,uc=0)},Hd=function(w){m.slowT>0?(m.slowT-=w,m.timeScale+=(m.slowTo-m.timeScale)*Math.min(1,w*14)):m.timeScale+=(1-m.timeScale)*Math.min(1,w*5);let U=w*m.timeScale;ci+=U;for(let V=q.length-1;V>=0;V--)if(q[V].t-=w,q[V].t<=0){let B=q[V].fn;q.splice(V,1),B()}if(I){let V=m.state==="vuelta",B=m.state==="play"||V?li():e(),Y=e(-Math.sin(D.yaw),0,-Math.cos(D.yaw)),se=V?B.lengthSq()>.02?e().copy(I.pos).addScaledVector(B,4):null:m.state==="play"?e().copy(I.pos).addScaledVector(Y,5):A.root.visible?A.pos:null,ae=A.root.visible?A.pos:null,ze=!1;if(I.mode==="pass"&&I.phase==="sweep")if(A.state==="charge"&&A.lured){let vt=e().subVectors(I.pos,A.head(e())).dot(A.fwd);I.passDrive=pt.clamp((m.passA0-vt)/(m.passA0+1.7),0,1)}else A.state==="runout"?I.passDrive=Math.min(1,I.passU+U*2.2):I.passDrive=null;if(I.sprint=rt(),I.noCape=!!m.capeLost,I.update(U,B,se,{lockFacing:ze,lookAt:ae,faceRate:m.state==="play"?6:2.6,obstacles:A.root.visible?A.capsules():null,ringR:je-.3}),m.wound){let vt=I.woundPos(m.wound,Q);I.mode==="tossed"?p.trail(vt,e(0,.3,0),45,U):I.mode==="down"?(p.trail(vt,e(),9,U),!m.pooled&&I.t>.35&&(m.pooled=!0,p.pool(vt.x,vt.z,.6+Math.random()*.3,4))):m.bleed>0&&(m.bleed=Math.max(0,m.bleed-U/30),p.trail(vt,e(0,-.1,0),4*m.bleed,U))}if(m.buffer)if(m.buffer.t-=w,I.canMove){let vt=m.buffer;m.buffer=null,j(vt.side)}else m.buffer.t<=0&&(m.buffer=null);A.update(U,ue),qm();let nt=["tossed","down"].includes(I.mode)||I.mode==="getup"&&I.t<.75;if(m.capeLost&&I.mode==="stance"){let vt=z.center(Q);if(Math.hypot(vt.x-I.pos.x,vt.z-I.pos.z)<1.1||m.state!=="play")m.capeLost=!1,N(""),m.state==="play"&&y.whoosh(.3);else{let It=A.state==="charge"&&!A.lured;if(N(It?t?"Il charge ! touche Esquive au dernier moment":"Il charge ! ESPACE au dernier moment":"Ramasse ta cape : marche dessus"),m.capeMsg||(m.capeMsg=!0,Ee("Ta cape !","Va la ramasser",!0)),m.capeGrace>0&&(m.capeGrace-=U,A.state==="prepare"&&(A.t=Math.min(A.t,.3))),A.state==="charge"&&!A.lured&&I.vulnerable&&!m.dodgeSlow&&!i&&m.diff!=="aficionado"){let _n=A.head(Q);(Math.hypot(I.pos.x-_n.x,I.pos.z-_n.z)-A.goreR(I.pos))/Math.max(A.speed,4)<.4&&(m.dodgeSlow=!0,ye(.45,.45))}}}if(z.pinWeight=nt||m.capeLost?0:Math.min(1,z.pinWeight+U*(z.pinWeight>.95?10:2.2)),z.capsules=[...I.capsules(),...A.root.visible?A.capsules():[]],Zm(U),Ym(U),z.update(U,I.handL,I.handR,ci),T.update(U,ci,V?I.pos:null,vt=>x.emit(vt,5,.2,.5,.6),ft),V){m.vueltaT-=U,st();let vt=m.toThrow<=0&&T.items.length===0&&m.vueltaMax-m.vueltaT>2;(m.vueltaT<=0||vt)&&At()}m.state==="play"&&m.mode==="tienta"&&A.root.visible&&A.state!=="enter"&&(m.faenaT+=U,m.faenaT>O&&!["charge","feint"].includes(A.state)&&I.canMove&&le(Id(m.ovation))),m.state==="play"&&m.mode==="career"&&A.root.visible&&A.state!=="enter"&&(m.faenaT+=U,m.avisos===0&&m.faenaT>E&&(m.avisos=1,y.clarin("call"),v.show(["white"],2.5),v.nod(),ie("Premier avis",`Encore ${P-E} secondes`,2)),m.avisos===1&&m.faenaT>S&&(m.avisos=2,y.clarin("call"),v.show(["white"],2.5),v.nod(),ie("Deuxi\xE8me avis","Derni\xE8res passes !",2)),m.faenaT>P&&!["charge","feint"].includes(A.state)&&I.canMove&&(m.avisos=3,y.clarin("fail"),v.show(["white"],2.5),y.whistles(.8,2.5),le(Id(Math.min(m.ovation,59))))),k.update(ci,U),v.update(ci,U),m.bandT=Math.max(0,(m.bandT||0)-U);let Mt=m.state==="play"&&A.root.visible&&m.ovation>=(y.bandOn?40:55),kn=!Ce&&(m.bandT>0||Mt||m.state==="vuelta"||m.state==="triumph"&&(m.ears||0)>0);kn&&!y.bandOn&&Mt&&!m.bs.musica&&(m.bs.musica=!0,Ee("\xA1M\xFAsica, maestro!","La fanfare joue pour ta faena")),y.band(kn),m.state==="play"&&A.root.visible&&!["enter","hidden"].includes(A.state)&&!m.capeLost&&(m.idleT=(m.idleT||0)+U,m.idleT>18&&(m.idleT=6,y.whistles(.5,2),m.ovation=Math.max(0,m.ovation-4),Ee("La foule s\u2019impatiente","Cite le taureau !",!0))),y.crowdLevel(Math.min(1,m.ovation/100))}x.update(U),b.update(U),M.update(ci),p.update(U),m.state==="ranch"&&G&&(G.update(U),m.bellT-=U,m.bellT<=0&&(m.bellT=2+Math.random()*5,y.bell(.4+Math.random()*.6))),qt()&&!["play","vuelta","triumph","between"].includes(m.state)&&document.exitPointerLock?.(),g.update(ci),g.animateToril(U),m.red=Math.max(0,m.red-w*1.2),h.uniforms.uRed.value=m.red,h.uniforms.uTime.value=ci,I&&K(w,ci),["play","triumph","vuelta","between"].includes(m.state)&&De()},s=w=>document.getElementById(w),e=(w=0,U=0,V=0)=>new L(w,U,V),t=matchMedia("(pointer: coarse)").matches,n={high:!t&&(navigator.hardwareConcurrency||4)>=4},i=matchMedia("(prefers-reduced-motion: reduce)").matches,r=new il({canvas:s("c"),antialias:!1,powerPreference:"high-performance"}),o=Math.min(devicePixelRatio,n.high?1.75:1.5);r.setPixelRatio(o),r.setSize(innerWidth,innerHeight,!1),r.shadowMap.enabled=!0,r.shadowMap.type=pu,r.toneMapping=Vo,r.toneMappingExposure=1.05;let a=new Pr,l=new en(50,innerWidth/innerHeight,.1,2e3);l.position.set(30,12,0);let{composer:c,grade:h,bokeh:u}=xm(r,a,l,n),d=new zo;d.onProgress=(w,U,V)=>{s("loadBar").style.width=Math.round(U/V*100)+"%",s("loadTxt").textContent=`Chargement ${U} / ${V}\u2026`};let f=new Fr(d),g=Kp(a,r,f,n),v=Nm(a),x=new Ql(a),p=new cc(a,n.high?{}:{maxDrops:240,maxSplats:150}),M=gm(a),b=new ec(a),y=new tc,T=new lc(a),_=bm();_.look=Object.assign({...Vm},_.look),_.owned=_.owned||{},_.apodo=_.apodo||"El Novato";let m={state:"loading",score:0,best:0,hearts:3,round:1,combo:0,ovation:0,passes:0,oles:0,timeScale:1,slowT:0,slowTo:1,pending:0,desplante:!1,shake:0,red:0,charges:0,mode:"endless",ci:0,bulls:null,info:null,faenaT:0,avisos:0,results:[],got:{},vueltaT:0,toThrow:0},P=100,E=68,S=86,O=60,I,A,z,k,G,J,q=[],oe=(w,U)=>q.push({t:w,fn:U}),D={mode:"orbit",pos:e(30,12,0),look:e(0,2,0),yaw:0,yawV:0,pitch:0,zoom:1,manualT:99,fov:50,t:0,from:null,cine:0,cineSide:e(),shot:0,shotT:0,fwd:e()},he=0,H=e(),ee=e(),Q=e(),fe=w=>`<svg viewBox="0 0 24 24" class="${w?"":"off"}" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" fill="#c2185b" stroke="#ffe2a8" stroke-width="1.4"/></svg>`,be="",pe="",me=(w,U)=>{s(w).hidden=!U},ve=()=>Math.min(5,1+Math.floor(m.combo/2)),Ae=w=>s("bars").classList.toggle("on",w),F={novice:[.85,.48,.27],aficionado:[.7,.38,.19]},R=F.novice,ue={get torero(){return I},onPrepare(){if(m.capeLost){A.prep=Math.min(A.prep,1.1),N(t?"Sans cape ! Il va charger : touche Esquive":"Sans cape ! Il va charger : ESPACE pour esquiver");return}if(m.round===1&&m.charges<3&&(m.mode==="endless"||m.ci===0))N("Il gratte le sol\u2026 attends sa charge");else if(!m.hinted&&m.info&&m.info.temper!=="noble"){m.hinted=!0;let U=zn[m.info.temper];N(U.stubborn?`${U.label} : provoque-le avec ${t?"\u25C0 ou \u25B6":"J ou L"} pour qu'il charge`:`${U.label} : ${U.desc.toLowerCase()}`)}},onFeint(){y.snort(),x.emit(A.pos,10,.3,.8,.9),m.feintHint||(m.feintHint=!0,N("Fausse charge ! Attends la vraie"))},onPaw(w){x.emit(w,8,.25,.7,.8),Math.random()<.5&&y.snort()},onCharge(){m.charges++,m.bs.charges++,y.snort(),m.dodgeSlow=!1,A.sense>.3&&!m.senseMsg&&!m.capeLost&&(m.senseMsg=!0,oe(.1,()=>Ee("Il apprend\u2026","Termine ta faena avant qu\u2019il devienne trop malin",!0))),m.capeLost?N(t?"Il charge ! Esquive au dernier moment":"Il charge ! ESPACE au dernier moment"):m.round===1&&m.charges<4&&(m.mode==="endless"||m.ci===0)?N(t?"Il charge ! Touche \u25C0 ou \u25B6 quand il entre dans le cercle dor\xE9":"Il charge ! J / L (ou clic) quand il entre dans le cercle dor\xE9"):N("")},onHoof(w,U){x.emit(w,3,.35,1,1,2);let V=w.distanceTo(l.position);Math.random()<.55&&y.hoof(Math.min(1,8/(V+2))*(U/10))},onNear(){m.pending===3&&!i&&(ye(.28,1.15),D.mode="cine",D.cine=1.25,D.cineSide.copy(A.lureSide),D.fwd.copy(A.fwd),D.shotT=0,D.shot=(D.shot+1+Math.floor(Math.random()*2))%3,Ae(!0),oe(1,()=>{m.state==="play"&&Ae(!1)}))},onPassed(w,U){if(N(""),U&&m.pending){let V=m.pending;m.pending=0;let B=w<1.45+A.mod.reach+(A.size-1)*.8;m.combo++,m.passes++,V===3&&m.oles++;let Y=m.passKind==="chic",se=m.bs;se.passes++,se.q+=V,V===3&&se.ole++,Y&&se.chic++,se.bestCombo=Math.max(se.bestCombo,m.combo);let ae=Math.round([0,100,250,500][V]*(B?1.3*A.mod.close:1)*ve()*(m.diff==="aficionado"?1.25:1)*(Y?1.5:1));m.score+=ae,m.ovation+=[0,9,15,24][V]+(B?3:0),m.desplante=!1;let ze=Y?["","Chicuelina","Belle chicuelina !","\xA1Chicuelina, ol\xE9!"][V]:["","Bien","Superbe !","\xA1Ol\xE9!"][V];Ee(ze,`+${ae}${B?" \xB7 au ras de la cape":""}${m.combo>=2?` \xB7 s\xE9rie \xD7${ve()}`:""}`),V>=2&&(y.ole(V===3?1.2:.8),k.cheer(V===3?1:.6,V===3?3:2)),m.combo===4&&!se.chant&&(se.chant=!0,oe(1.4,()=>y.chant(1,.8))),m.combo===6&&!se.ola?(se.ola=!0,k.ola(7)):(y.cheer(.5,1.5),k.cheer(.3,1.2)),He()}else!U&&m.capeLost?(m.bs.quiebros++,m.ovation+=6,m.score+=150,Ee("\xA1Quiebro!","+150 \xB7 cours chercher ta cape"),y.cheer(.8,2),k.cheer(.6,1.6)):U||(m.combo=0,m.bs.miss++,y.whistles(.35,1.4),Ee("Esquiv\xE9","La foule siffle un peu",!0),m.ovation=Math.max(0,m.ovation-4))},onGore(w){m.pending=0;let U=I.gore(w,Math.min(1.5,(.95+Math.min(.25,A.speed/40))*A.mod.power));m.wound=U,m.bleed=1,m.pooled=!1,m.capeLost=!0,m.capeMsg=!1,m.capeGrace=1.4;let V=I.tossDir,B=e(-V.z,0,V.x);B.dot(e().subVectors(D.pos,I.pos))<0&&B.negate(),D.mode="cogida",D.t=0,D.cogSide=B,D.cogDir=V.clone(),_.blood===!1&&I.clearWounds();let Y=I.woundPos(U,e());p.burst(Y,e().copy(w).setY(.9),70,5.5,.5),p.burst(Y,e(0,1,0),25,3,.8),m.hearts--,m.combo=0,m.ovation=Math.max(0,m.ovation-18),m.bs.cogidas++,m.shake=1,m.red=1,y.thud(),y.gasp(),ye(.35,.7),Ee("\xA1Cogida!",m.hearts>0?"Rel\xE8ve-toi !":"",!0),x.emit(I.pos,40,.8,1.5,1.4),m.hearts<=0&&(m.state="ending",N(""),oe(2.2,m.mode==="career"?()=>it(!0):m.mode==="tienta"?()=>$("cogida"):Nt))},onExited(){g.setToril(!1)}},Pe=()=>m.mode==="career"?dn[m.ci].sev:Math.min(1,(m.round-1)*.12),Fe=()=>({passes:0,q:0,ole:0,bestCombo:0,chic:0,quiebros:0,desp:0,cogidas:0,miss:0,charges:0}),Re=(w,U)=>w==="triumph"||w==="ovation"||U.flags.length?3:0,ge=w=>Object.keys(w).reduce((U,V)=>U+w[V]*gi[V].value,0),Se=w=>w.toLocaleString("fr-FR"),tt={tab:"traje",sel:null,from:"title"},Xt=w=>String(w).replace(/[&<>"]/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[U]),ia={0:'<path d="M4 30c6-12 12 2 18-8s12 0 14-6M6 14c5 4 10-6 15-1s9 8 14 3" stroke="#e7b53f" stroke-width="2.4" fill="none" stroke-linecap="round"/>',1:[[12,12],[32,14],[20,30],[36,34],[6,34]].map(([w,U])=>`<g transform="translate(${w} ${U})">${[0,72,144,216,288].map(V=>`<ellipse rx="2.6" ry="4.6" transform="rotate(${V}) translate(0 -4)" fill="#e7b53f"/>`).join("")}<circle r="1.8" fill="#7a0c16"/></g>`).join(""),2:[6,18,30].map(w=>`<path d="M${w} 40c-5-8 2-12 0-22 6 6 9 14 4 22z" fill="#e7b53f"/>`).join(""),3:'<path d="M0 22 11 11 22 22 33 11 44 22M0 22l11 11 11-11 11 11 11-11M11 0 0 11M33 0l11 11M11 44 0 33M33 44l11-11" stroke="#e7b53f" stroke-width="2.4" fill="none"/>'};s("wTabs").addEventListener("click",w=>{let U=w.target.closest("[data-t]");U&&(tt.tab=U.dataset.t,_i())}),s("wGrid").addEventListener("click",w=>{let U=w.target.closest(".sw");if(!U)return;let V=tt.tab,B=U.dataset.id;tt.sel[V]=B,An(tt.sel),na(_,V,B)&&_.look[V]!==B&&(_.look[V]=B,jt(_)),y.whoosh(.25),_i()}),s("wBuyBtn").onclick=()=>{let w=tt.tab,U=vi(w,tt.sel[w]);Gm(_,w,U)&&(_.look[w]=U.id,jt(_),y.pick(!0),y.cheer(.5,1.5),_i())},s("wBack").onclick=Gs,s("c").addEventListener("pointerdown",w=>{(m.state==="wardrobe"||m.state==="ranch")&&(D.drag={x:w.clientX,a:D.wa},s("c").setPointerCapture(w.pointerId))}),s("c").addEventListener("pointermove",w=>{(m.state==="wardrobe"||m.state==="ranch")&&D.drag&&(D.wa=D.drag.a-(w.clientX-D.drag.x)*.009)});let Jr=()=>{D.drag=null};s("c").addEventListener("pointerup",Jr),s("c").addEventListener("pointercancel",Jr);let St={tab:"herd",focus:null,sellFor:null},ra=w=>(w.muts||[]).map(U=>`<i class="${w.fresh===U?"new":""}">${_s(U)}</i>`).join("");s("rTabs").addEventListener("click",w=>{let U=w.target.closest("[data-t]");U&&(St.tab=U.dataset.t,St.sellFor=null,Mi())}),s("rBack").onclick=()=>eo("career"),s("rBody").addEventListener("click",w=>{let U=_.ranch,V=w.target.closest("[data-shape]");if(V){U.shape=V.dataset.shape,jt(_),G.paint(U),Mi();return}let B=w.target.closest("[data-sw]");if(B){U.divisa[+B.dataset.sw]=+B.dataset.c,jt(_),G.paint(U),Mi();return}if(w.target.closest("#rBreed")){let ae=U.herd.find(Mt=>Mt.id===+s("rSire").value),ze=U.herd.find(Mt=>Mt.id===+s("rDam").value),nt=ae&&ze&&Em(_,ae,ze);nt&&(jt(_),y.pick(!0),G.setHerd(U.herd,io),St.tab="herd",St.focus=nt.id,Mi(),Ee(`Naissance : ${nt.name}`,nt.fresh?`Nouvelle mutation : ${_s(nt.fresh)} !`:`${nt.sex==="f"?"Une velle":"Un veau"} \xB7 ${zn[nt.temper].label}`));return}let Y=w.target.closest("[data-act]");if(Y){let ae=U.herd.find(nt=>nt.id===+Y.dataset.id),ze=Y.dataset.act;if(ze==="tienta"&&ae){eo(null),C(ae);return}if(ze==="stud"&&ae&&(ae.stud=!0,y.pick()),ze==="sell"&&ae&&(St.sellFor=ae.id),ze==="sellgo"&&ae){let nt=+s("rSellSel").value,Mt=Am(_,ae,nt);y.pick(!0),St.sellFor=null,Ee(`${ae.name} vendu`,`+${Se(Mt)} pesetas \xB7 il t\u2019attend \xE0 \xAB ${dn[nt].name} \xBB`),G.setHerd(U.herd,io)}if(ze==="cull"&&ae&&(U.herd=U.herd.filter(nt=>nt!==ae),_.money+=60,G.setHerd(U.herd,io),St.focus===ae.id&&(St.focus=null)),ze==="buy"){let nt=Dd(_)[+Y.dataset.i],Mt=Tm(_,nt);Mt&&(y.pick(!0),G.setHerd(U.herd,io),St.focus=Mt.id,Ee(`${Mt.name} rejoint ton \xE9levage`,""))}jt(_),Mi();return}if(w.target.closest("select"))return;let se=w.target.closest(".rcard[data-id]");se&&(St.focus=St.focus===+se.dataset.id?null:+se.dataset.id,Mi())});let ne={rose:'<path d="M12 13v9" stroke="#4c9a3f" stroke-width="2"/><circle cx="12" cy="8.5" r="6" fill="#d0163a"/><path d="M8.6 8c1.6-2.2 5.2-2.2 6.8 0M10 11c1.2 1 2.8 1 4 0" stroke="#7a0c16" stroke-width="1.3" fill="none"/>',panuelo:'<path d="M4 6.5 18 4l2 14-14 2.5z" fill="#f6f1e6" stroke="#b9a27b" stroke-width="1.2"/>',abanico:'<path d="M2 18a10 10 0 0 1 20 0z" fill="#c4122f" stroke="#ffe2a8" stroke-width="1"/><path d="M12 18 4.2 11M12 18 8.6 8.6M12 18l3.4-9.4M12 18l7.8-7" stroke="#1d1210" stroke-width="1.5"/>',sombrero:'<ellipse cx="12" cy="17" rx="10" ry="3" fill="#1d1614" stroke="#e7d3a8" stroke-width="1"/><path d="M7 16.5V9.5q0-1.5 1.5-1.5h7q1.5 0 1.5 1.5v7" fill="#1d1614" stroke="#e7d3a8" stroke-width="1"/><path d="M7 13.2h10" stroke="#c4122f" stroke-width="2"/>',clavel:'<path d="M12 13v9" stroke="#c9a13a" stroke-width="2"/><circle cx="12" cy="8.5" r="6.2" fill="#ffcf4a"/><circle cx="12" cy="8.5" r="2.6" fill="#e0901c"/>'},X=(w,U="")=>`<svg class="ic ${U}" viewBox="0 0 24 24" aria-hidden="true">${ne[w]}</svg>`;s("clist").addEventListener("click",w=>{let U=w.target.closest(".poster");U&&!U.disabled&&re("career",+U.dataset.i)});let Ce=!1,Be=new Set,Ze=e();addEventListener("keydown",w=>{w.repeat||(Be.add(w.code),m.state==="play"&&!Ce&&(w.code==="KeyJ"&&j(1),w.code==="KeyL"&&j(-1),w.code==="KeyU"&&j(1,"chic"),w.code==="KeyO"&&j(-1,"chic"),w.code==="Space"&&(ce(),w.preventDefault()),w.code==="KeyE"&&xe()),(w.code==="Escape"&&performance.now()-We>250||w.code==="KeyP")&&Ve(!Ce),w.code==="Enter"&&m.state==="title"&&s("help").hidden&&s("credits").hidden&&(w.preventDefault(),we()),w.code==="Escape"&&m.state==="career"&&Ft(),w.code==="Escape"&&m.state==="wardrobe"&&Gs())}),addEventListener("keyup",w=>Be.delete(w.code));let rt=()=>Be.has("ShiftLeft")||Be.has("ShiftRight"),Ge=()=>m.state==="play"||m.state==="vuelta";addEventListener("blur",()=>{Be.clear(),Ge()&&Ve(!0)}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ge()&&Ve(!0)}),s("c").addEventListener("pointerdown",w=>{w.pointerType!=="mouse"||Ce||Ge()&&!qt()&&mt&&(xt(),yt)||(w.button===0?j(1):w.button===2&&j(-1))});let mt=!t,yt=!0,Rt=.0026,qt=()=>document.pointerLockElement===s("c");document.addEventListener("pointerlockerror",()=>{yt=!1});let We=0;document.addEventListener("pointerlockchange",()=>{qt()||(We=performance.now(),Ge()&&!Ce&&Ve(!0))});let Rn=()=>D.mode==="game"&&["play","vuelta","triumph","between"].includes(m.state)&&!Ce;addEventListener("mousemove",w=>{!Rn()||t||(qt()||!yt)&&_t(w.movementX||0,w.movementY||0)}),s("c").addEventListener("wheel",w=>{Rn()&&(w.preventDefault(),D.zoom=pt.clamp(D.zoom*Math.exp(w.deltaY*.0012),.65,1.8))},{passive:!1});let kt={id:null,x:0,y:0};s("c").addEventListener("pointerdown",w=>{w.pointerType==="touch"&&Rn()&&kt.id===null&&(kt.id=w.pointerId,kt.x=w.clientX,kt.y=w.clientY)}),s("c").addEventListener("pointermove",w=>{w.pointerId===kt.id&&Rn()&&(_t((w.clientX-kt.x)*1.4,(w.clientY-kt.y)*1.4,!1),kt.x=w.clientX,kt.y=w.clientY)});let bi=w=>{w.pointerId===kt.id&&(kt.id=null)};s("c").addEventListener("pointerup",bi),s("c").addEventListener("pointercancel",bi),s("c").addEventListener("contextmenu",w=>w.preventDefault());let Ot={id:null,x:0,y:0},Un=s("stick"),Ct=Un.querySelector("i");Un.addEventListener("pointerdown",w=>{Ot.id=w.pointerId,Un.setPointerCapture(w.pointerId),Ki(w)}),Un.addEventListener("pointermove",w=>{w.pointerId===Ot.id&&Ki(w)});let Nn=w=>{w.pointerId===Ot.id&&(Ot.id=null,Ot.x=Ot.y=0,Ct.style.transform="")};Un.addEventListener("pointerup",Nn),Un.addEventListener("pointercancel",Nn);let ln=(w,U)=>s(w).addEventListener("pointerdown",V=>{V.preventDefault(),U()});ln("tL",()=>j(1)),ln("tR",()=>j(-1)),ln("tC",()=>{m.chicArmed=!m.chicArmed,s("tC").classList.toggle("on",m.chicArmed)}),ln("tD",ce),ln("tE",xe),s("play").onclick=we,s("endless").onclick=()=>re("endless",0);let Jn=()=>{s("diffBtn").textContent=_.diff==="aficionado"?"Niveau : Aficionado":"Niveau : Novice",s("diffBtn").title=_.diff==="aficionado"?"Sans cercles, timing plus court, taureaux qui apprennent vite \xB7 +25 % de points":"Cercles de timing au sol, taureaux plus patients"};s("diffBtn").onclick=()=>{_.diff=_.diff==="aficionado"?"novice":"aficionado",jt(_),Jn()},Jn(),s("again").onclick=()=>re("endless",0),s("careerBack").onclick=Ft,s("wardBtn").onclick=()=>Vs("title"),s("careerWard").onclick=()=>Vs("career"),s("resNext").onclick=()=>m.mode==="tienta"?Ws():we(),s("resAgain").onclick=()=>re("career",m.ci),s("careerRanch").onclick=()=>Ws(),s("toTitle").onclick=Ft,s("quit").onclick=()=>{Ce=!1,y.ctx?.resume?.(),Ft()},s("resume").onclick=()=>{Ve(!1),xt()},s("pauseBtn").onclick=()=>Ve(!0),s("helpBtn").onclick=()=>{me("help",!0),me("title",!1)},s("helpClose").onclick=()=>{me("help",!1),me("title",!0)},s("credBtn").onclick=()=>{me("credits",!0),me("title",!1)},s("credClose").onclick=()=>{me("credits",!1),me("title",!0)};let to=()=>{s("bloodBtn").textContent=_.blood===!1?"Remettre le sang":"Masquer le sang"};p.setEnabled(_.blood!==!1),to(),s("bloodBtn").onclick=()=>{_.blood=_.blood===!1,jt(_),p.setEnabled(_.blood),_.blood||I?.clearWounds(),to()},s("muteBtn").onclick=()=>{y.setMuted(!y.muted),s("muteBtn").textContent=y.muted?"Remettre le son":"Couper le son"};let Bd=()=>{x.mat.uniforms.uScale.value=innerHeight*.6};Bd(),t&&document.body.classList.add("touch"),addEventListener("resize",()=>{Bd(),r.setSize(innerWidth,innerHeight,!1),c.setSize(innerWidth,innerHeight),l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),m.state==="wardrobe"&&yi(!0)});let zd=w=>new pn({color:w,transparent:!0,opacity:0,depthWrite:!1,blending:Xn,polygonOffset:!0,polygonOffsetFactor:-4}),$m=[zd(16777215),zd(16761402)].map(w=>{let U=new _e(new oi(.93,1,96),w);return U.rotation.x=-Math.PI/2,U.position.y=.03,a.add(U),U}),oa=0,hc=s("bullArrow"),no=e(),Km=new zr,ci=0,aa=0,uc=0,jm=new Xo(d),la=null;async function io(){if(!la){let{glb:w}=await(await fetch("models/taureau.json")).json(),U=atob(w);la=new Uint8Array(U.length);for(let V=0;V<U.length;V++)la[V]=U.charCodeAt(V)}return new Xo().parseAsync(la.slice().buffer,"")}async function Jm(w){let U=`models/${w}.json`;d.itemStart(U);try{let{glb:V}=await(await fetch(U)).json(),B=atob(V),Y=new Uint8Array(B.length);for(let se=0;se<B.length;se++)Y[se]=B.charCodeAt(se);return await jm.parseAsync(Y.buffer,"")}finally{d.itemEnd(U)}}async function Vd(w){m.best=Math.max(_.record,w?.best||0),window.claude?.hot?.snapshot?.(()=>({best:m.best})),kd();try{let[U,V,B,Y,se]=await Promise.all(["torero","torero","taureau","spectatrice","spectateur"].map(Jm));im(),k=em(a,{man:V,woman:Y,human:se},n),I=new Xl(U,a),A=new qr(B,a),z=new Ol(a,n.high?{}:{cols:30,rows:17}),An(_.look),I.rag.onImpact=(ae,ze,nt)=>{y.thud(),x.emit(ze,Math.min(36,8+ae*4),.6,.9,1.3),m.shake=Math.max(m.shake,Math.min(.6,ae*.08)),nt!=="head"&&m.wound&&p.splat(ze.x+(Math.random()-.5)*.3,ze.z+(Math.random()-.5)*.3,.12+Math.random()*.1)},I.reset(e(-3,0,0),Math.PI/2),I.update(0,e(),g.torilPos),z.reset(I.handL,I.handR),r.compile(a,l),me("loading",!1),Ft(),window.__ole={doDodge:ce,physicsReady:sm,G:m,torero:I,bull:A,cape:z,cam:D,startGame:re,doPass:j,doDesplante:xe,scene:a,camera:l,save:_,throwables:T,blood:p,ctx:ue,endBull:le,openCareer:we,finishCorrida:it,toTitle:Ft,openWardrobe:Vs,closeWardrobe:Gs,applyLook:An,W:tt,crowd:k,audio:y,palco:v,openRanch:Ws,closeRanch:eo,RN:St,get pasture(){return G},startTienta:C,sim(ae,ze=1/60,nt){for(let Mt=0;Mt<ae;Mt+=ze)Hd(ze),nt?.()}}}catch(U){s("loadTxt").textContent="Impossible de charger l\u2019ar\xE8ne. Recharge la page.",console.error(U)}}window.claude?.hot?.ready?window.claude.hot.ready(Vd):Vd(window.claude?.hot?.data??{})}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
