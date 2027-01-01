(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",jh=0,vl=1,Kh=2,Kc=1,Jh=2,kn=3,si=0,Xt=1,Wt=2,ei=0,ns=1,is=2,yl=3,Ml=4,Qh=5,vi=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Za=204,ja=205,ld=206,cd=207,hd=208,dd=209,fd=210,ud=211,pd=212,md=213,gd=214,Ka=0,Ja=1,Qa=2,cs=3,eo=4,to=5,no=6,io=7,Xr=0,xd=1,_d=2,ti=0,vd=1,yd=2,Md=3,Jc=4,Sd=5,bd=6,wd=7,Qc=300,hs=301,ds=302,so=303,ro=304,qr=306,Os=1e3,Mi=1001,ao=1002,Qt=1003,Td=1004,Ys=1005,gn=1006,ra=1007,Qn=1008,Vn=1009,eh=1010,th=1011,Bs=1012,Xo=1013,wi=1014,wn=1015,Ws=1016,qo=1017,Yo=1018,fs=1020,nh=35902,ih=1021,sh=1022,xn=1023,rh=1024,ah=1025,ss=1026,us=1027,$o=1028,Zo=1029,oh=1030,jo=1031,Ko=1033,Cr=33776,Pr=33777,Lr=33778,Ir=33779,oo=35840,lo=35841,co=35842,ho=35843,fo=36196,uo=37492,po=37496,mo=37808,go=37809,xo=37810,_o=37811,vo=37812,yo=37813,Mo=37814,So=37815,bo=37816,wo=37817,To=37818,Eo=37819,Ao=37820,Ro=37821,Dr=36492,Co=36494,Po=36495,lh=36283,Lo=36284,Io=36285,Do=36286,Ed=3200,Ad=3201,Jo=0,Rd=1,Jn="",Ot="srgb",xs="srgb-linear",Yr="linear",it="srgb",Ci=7680,Sl=519,Cd=512,Pd=513,Ld=514,ch=515,Id=516,Dd=517,Ud=518,Nd=519,Uo=35044,bl="300 es",Fn=2e3,zr=2001;class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,No=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function oa(i,e,t){return(1-t)*i+t*e}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,s,r,a,o,c,l){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],R=s[2],A=s[5],w=s[8];return r[0]=a*x+o*_+c*R,r[3]=a*m+o*v+c*A,r[6]=a*p+o*y+c*w,r[1]=l*x+h*_+d*R,r[4]=l*m+h*v+d*A,r[7]=l*p+h*y+d*w,r[2]=f*x+u*_+g*R,r[5]=f*m+u*v+g*A,r[8]=f*p+u*y+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const la=new Fe;function hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){const i=Or("canvas");return i.style.display="block",i}const wl={};function Ns(i){i in wl||(wl[i]=!0,console.warn(i))}function zd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Od(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?Yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Tl=[.64,.33,.3,.6,.15,.06],El=[.2126,.7152,.0722],Al=[.3127,.329],Rl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[xs]:{primaries:Tl,whitePoint:Al,transfer:Yr,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:El,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:Tl,whitePoint:Al,transfer:it,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:El,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let Pi;class Hd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Or("canvas")),Pi.width=e.width,Pi.height=e.height;const n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vd=0;class dh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gd=0;class Ut extends _s{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=Mi,s=Mi,r=gn,a=Qn,o=xn,c=Vn,l=Ut.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ni(),this.name="",this.source=new dh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Qc;Ut.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,y=(u+1)/2,R=(p+1)/2,A=(h+f)/4,w=(d+x)/4,P=(g+m)/4;return v>y&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=w/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=w/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends _s{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ut(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new dh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fh extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==u||h!==g){let m=1-o;const p=c*f+l*u+h*g+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const R=Math.sqrt(v),A=Math.atan2(R,p*_);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}const y=o*_;if(c=c*m+f*y,l=l*m+u*y,h=h*m+g*y,d=d*m+x*y,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*u-l*f,e[t+1]=c*g+h*f+l*d-o*u,e[t+2]=l*g+h*u+o*f-c*d,e[t+3]=h*g-o*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new D,Pl=new Rn;class Ai{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),Zs.subVectors(this.max,Ts),Li.subVectors(e.a,Ts),Ii.subVectors(e.b,Ts),Di.subVectors(e.c,Ts),Xn.subVectors(Ii,Li),qn.subVectors(Di,Ii),ci.subVectors(Li,Di);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!da(t,Li,Ii,Di,Zs)||(t=[1,0,0,0,1,0,0,0,1],!da(t,Li,Ii,Di,Zs))?!1:(js.crossVectors(Xn,qn),t=[js.x,js.y,js.z],da(t,Li,Ii,Di,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,$s=new Ai,Li=new D,Ii=new D,Di=new D,Xn=new D,qn=new D,ci=new D,Ts=new D,Zs=new D,js=new D,hi=new D;function da(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),c=e.dot(hi),l=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const qd=new Ai,Es=new D,fa=new D;class vs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(fa)),this.expandByPoint(Es.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new D,ua=new D,Ks=new D,Yn=new D,pa=new D,Js=new D,ma=new D;class uh{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ua.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Yn.dot(this.direction),c=-Yn.dot(Ks),l=Yn.lengthSq(),h=Math.abs(1-a*a);let d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){const x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ua).addScaledVector(Ks,f),u}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){pa.subVectors(t,e),Js.subVectors(n,e),ma.crossVectors(pa,Js);let a=this.direction.dot(ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,e);const c=o*this.direction.dot(Js.crossVectors(Yn,Js));if(c<0)return null;const l=o*this.direction.dot(pa.cross(Yn));if(l<0||c+l>a)return null;const h=-o*Yn.dot(ma);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,s,r,a,o,c,l,h,d,f,u,g,x,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,f,u,g,x,m)}set(e,t,n,s,r,a,o,c,l,h,d,f,u,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,u=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+u*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f+x*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*h,u=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,u=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*c,u=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,$d)}lookAt(e,t,n){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),$n.crossVectors(n,$t),$n.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),$n.crossVectors(n,$t)),$n.normalize(),Qs.crossVectors($t,$n),s[0]=$n.x,s[4]=Qs.x,s[8]=$t.x,s[1]=$n.y,s[5]=Qs.y,s[9]=$t.y,s[2]=$n.z,s[6]=Qs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],v=n[7],y=n[11],R=n[15],A=s[0],w=s[4],P=s[8],b=s[12],M=s[1],L=s[5],I=s[9],N=s[13],V=s[2],X=s[6],Y=s[10],Q=s[14],W=s[3],re=s[7],fe=s[11],Se=s[15];return r[0]=a*A+o*M+c*V+l*W,r[4]=a*w+o*L+c*X+l*re,r[8]=a*P+o*I+c*Y+l*fe,r[12]=a*b+o*N+c*Q+l*Se,r[1]=h*A+d*M+f*V+u*W,r[5]=h*w+d*L+f*X+u*re,r[9]=h*P+d*I+f*Y+u*fe,r[13]=h*b+d*N+f*Q+u*Se,r[2]=g*A+x*M+m*V+p*W,r[6]=g*w+x*L+m*X+p*re,r[10]=g*P+x*I+m*Y+p*fe,r[14]=g*b+x*N+m*Q+p*Se,r[3]=_*A+v*M+y*V+R*W,r[7]=_*w+v*L+y*X+R*re,r[11]=_*P+v*I+y*Y+R*fe,r[15]=_*b+v*N+y*Q+R*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+x*(+t*c*u-t*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+t*l*d-t*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-t*c*d+t*o*f+s*a*d-n*a*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=d*m*l-x*f*l+x*c*u-o*m*u-d*c*p+o*f*p,v=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,y=h*x*l-g*d*l+g*o*u-a*x*u-h*o*p+a*d*p,R=g*d*c-h*x*c-g*o*f+a*x*f+h*o*m-a*d*m,A=t*_+n*v+s*y+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=_*w,e[1]=(x*f*r-d*m*r-x*s*u+n*m*u+d*s*p-n*f*p)*w,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*w,e[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*w,e[4]=v*w,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*p+t*f*p)*w,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*w,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*u+t*c*u)*w,e[8]=y*w,e[9]=(g*d*r-h*x*r-g*n*u+t*x*u+h*n*p-t*d*p)*w,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*w,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*u-t*o*u)*w,e[12]=R*w,e[13]=(h*x*s-g*d*s+g*n*f-t*x*f-h*n*m+t*d*m)*w,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*m-t*o*m)*w,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*f+t*o*f)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,x=a*h,m=a*d,p=o*d,_=c*l,v=c*h,y=c*d,R=n.x,A=n.y,w=n.z;return s[0]=(1-(x+p))*R,s[1]=(u+y)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(u-y)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+v)*w,s[9]=(m-_)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const a=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);const l=1/r,h=1/a,d=1/o;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Fn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let u,g;if(o===Fn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zr)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn){const c=this.elements,l=1/(t-e),h=1/(n-s),d=1/(a-r),f=(t+e)*l,u=(n+s)*h;let g,x;if(o===Fn)g=(a+r)*d,x=-2*d;else if(o===zr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ui=new D,un=new tt,Yd=new D(0,0,0),$d=new D(1,1,1),$n=new D,Qs=new D,$t=new D,Ll=new tt,Il=new Rn;class ln{constructor(e=0,t=0,n=0,s=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Il.setFromEuler(this),this.setFromQuaternion(Il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const Dl=new D,Ni=new Rn,Dn=new tt,er=new D,As=new D,jd=new D,Kd=new Rn,Ul=new D(1,0,0),Nl=new D(0,1,0),kl=new D(0,0,1),Fl={type:"added"},Jd={type:"removed"},ki={type:"childadded",child:null},ga={type:"childremoved",child:null};class Tt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new D,t=new ln,n=new Rn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Fe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Ul,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ul,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(As,er,this.up):Dn.lookAt(er,As,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new D(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new D,Un=new D,xa=new D,Nn=new D,Fi=new D,zi=new D,zl=new D,_a=new D,va=new D,ya=new D,Ma=new gt,Sa=new gt,ba=new gt;class on{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Un.subVectors(n,t),xa.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Un),c=pn.dot(xa),l=Un.dot(Un),h=Un.dot(xa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ma.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(Sa,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Un.subVectors(e,t),pn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),pn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return on.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Fi.subVectors(s,n),zi.subVectors(r,n),_a.subVectors(e,n);const c=Fi.dot(_a),l=zi.dot(_a);if(c<=0&&l<=0)return t.copy(n);va.subVectors(e,s);const h=Fi.dot(va),d=zi.dot(va);if(h>=0&&d<=h)return t.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Fi,a);ya.subVectors(e,r);const u=Fi.dot(ya),g=zi.dot(ya);if(g>=0&&u<=g)return t.copy(r);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(zi,o);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return zl.subVectors(r,s),o=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(zl,o);const p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Fi,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function wa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=kd(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wa(a,r,e+1/3),this.g=wa(a,r,e),this.b=wa(a,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ke.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Gt(Dt.r*255,0,255))*65536+Math.round(Gt(Dt.g*255,0,255))*256+Math.round(Gt(Dt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Dt.copy(this),t);const n=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ot){Ke.fromWorkingColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,s=Dt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(tr);const n=oa(Zn.h,tr.h,t),s=oa(Zn.s,tr.s,t),r=oa(Zn.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Pe;Pe.NAMES=mh;let Qd=0;class ai extends _s{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ni(),this.name="",this.blending=ns,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=ja,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new D,nr=new Ie;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uo&&(e.usage=this.usage),e}}class gh extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xh extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ef=0;const nn=new tt,Ta=new Tt,Oi=new D,Zt=new Ai,Rs=new Ai,Rt=new D;class Pt extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?xh:gh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Zt.min,Rs.min),Zt.expandByPoint(Rt),Rt.addVectors(Zt.max,Rs.max),Zt.expandByPoint(Rt)):(Zt.expandByPoint(Rs.min),Zt.expandByPoint(Rs.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(e,l),Rt.add(Oi)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new D,c[P]=new D;const l=new D,h=new D,d=new D,f=new Ie,u=new Ie,g=new Ie,x=new D,m=new D;function p(P,b,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),u.sub(f),g.sub(f);const L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(L),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(x),o[b].add(x),o[M].add(x),c[P].add(m),c[b].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,b=_.length;P<b;++P){const M=_[P],L=M.start,I=M.count;for(let N=L,V=L+I;N<V;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new D,y=new D,R=new D,A=new D;function w(P){R.fromBufferAttribute(s,P),A.copy(R);const b=o[P];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(A,b);const L=y.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=_.length;P<b;++P){const M=_[P],L=M.start,I=M.count;for(let N=L,V=L+I;N<V;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new Ht(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=e(f,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ol=new tt,di=new uh,ir=new vs,Bl=new D,sr=new D,rr=new D,ar=new D,Ea=new D,or=new D,Hl=new D,lr=new D;class Be extends Tt{constructor(e=new Pt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Ea.fromBufferAttribute(d,e),a?or.addScaledVector(Ea,h):or.addScaledVector(Ea.sub(t),h))}t.add(or)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(ir.containsPoint(di.origin)===!1&&(di.intersectSphere(ir,Bl)===null||di.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Ol.copy(r).invert(),di.copy(e.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=v;y<R;y+=3){const A=o.getX(y),w=o.getX(y+1),P=o.getX(y+2);s=cr(this,p,e,n,l,h,d,A,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const _=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=cr(this,a,e,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,R=v;y<R;y+=3){const A=y,w=y+1,P=y+2;s=cr(this,p,e,n,l,h,d,A,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const _=m,v=m+1,y=m+2;s=cr(this,a,e,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function tf(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===si,o),c===null)return null;lr.copy(o),lr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lr);return l<t.near||l>t.far?null:{distance:l,point:lr.clone(),object:i}}function cr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,sr),i.getVertexPosition(c,rr),i.getVertexPosition(l,ar);const h=tf(i,e,t,n,sr,rr,ar,Hl);if(h){const d=new D;on.getBarycoord(Hl,sr,rr,ar,d),s&&(h.uv=on.getInterpolatedAttribute(s,o,c,l,d,new Ie)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,c,l,d,new Ie)),a&&(h.normal=on.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new D,materialIndex:0};on.getNormal(sr,rr,ar,f.normal),h.face=f,h.barycoord=d}return h}class qt extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function g(x,m,p,_,v,y,R,A,w,P,b){const M=y/w,L=R/P,I=y/2,N=R/2,V=A/2,X=w+1,Y=P+1;let Q=0,W=0;const re=new D;for(let fe=0;fe<Y;fe++){const Se=fe*L-N;for(let He=0;He<X;He++){const rt=He*M-I;re[x]=rt*_,re[m]=Se*v,re[p]=V,l.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=A>0?1:-1,h.push(re.x,re.y,re.z),d.push(He/w),d.push(1-fe/P),Q+=1}}for(let fe=0;fe<P;fe++)for(let Se=0;Se<w;Se++){const He=f+Se+X*fe,rt=f+Se+X*(fe+1),Z=f+(Se+1)+X*(fe+1),ne=f+(Se+1)+X*fe;c.push(He,rt,ne),c.push(rt,Z,ne),W+=6}o.addGroup(u,W,b),u+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zt(i){const e={};for(let t=0;t<i.length;t++){const n=ps(i[t]);for(const s in n)e[s]=n[s]}return e}function nf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const sf={clone:ps,merge:zt};var rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vh extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new D,Vl=new Ie,Gl=new Ie;class an extends vh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Gl),t.subVectors(Gl,Vl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,Hi=1;class of extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Bi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new an(Bi,Hi,e,t);r.layers=this.layers,this.add(r);const a=new an(Bi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new an(Bi,Hi,e,t);o.layers=this.layers,this.add(o);const c=new an(Bi,Hi,e,t);c.layers=this.layers,this.add(c);const l=new an(Bi,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yh extends Ut{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lf extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ei});r.uniforms.tEquirect.value=t;const a=new Be(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=gn),new of(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Aa=new D,cf=new D,hf=new Fe;class xi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Aa.subVectors(n,t).cross(cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new vs,hr=new D;class Qo{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,m-u,y-p).normalize(),n[1].setComponents(c+r,f+l,m+u,y+p).normalize(),n[2].setComponents(c+a,f+h,m+g,y+_).normalize(),n[3].setComponents(c-a,f-h,m-g,y-_).normalize(),n[4].setComponents(c-o,f-d,m-x,y-v).normalize(),t===Fn)n[5].setComponents(c+o,f+d,m+x,y+v).normalize();else if(t===zr)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function df(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class oi extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const _=p*f-a;for(let v=0;v<l;v++){const y=v*d-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const v=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),A=_+1+l*p;u.push(v,y,A),u.push(y,R,A)}this.setIndex(u),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.widthSegments,e.heightSegments)}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iu=`uniform bool receiveShadow;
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
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cu=`PhysicalMaterial material;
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
#endif`,hu=`struct PhysicalMaterial {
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
}`,du=`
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`#ifdef USE_MORPHTARGETS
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
#endif`,Ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uu=`#ifdef USE_NORMALMAP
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
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ju=`float getShadowMask() {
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
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,zp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:ff,alphahash_pars_fragment:uf,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Tf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:If,color_pars_vertex:Df,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:zf,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:su,envmap_vertex:$f,fog_vertex:Zf,fog_pars_vertex:jf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:eu,lights_lambert_fragment:tu,lights_lambert_pars_fragment:nu,lights_pars_begin:iu,lights_toon_fragment:ru,lights_toon_pars_fragment:au,lights_phong_fragment:ou,lights_phong_pars_fragment:lu,lights_physical_fragment:cu,lights_physical_pars_fragment:hu,lights_fragment_begin:du,lights_fragment_maps:fu,lights_fragment_end:uu,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:mu,logdepthbuf_pars_vertex:gu,logdepthbuf_vertex:xu,map_fragment:_u,map_pars_fragment:vu,map_particle_fragment:yu,map_particle_pars_fragment:Mu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:bu,morphinstance_vertex:wu,morphcolor_vertex:Tu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Au,morphtarget_vertex:Ru,normal_fragment_begin:Cu,normal_fragment_maps:Pu,normal_pars_fragment:Lu,normal_pars_vertex:Iu,normal_vertex:Du,normalmap_pars_fragment:Uu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:ku,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:zu,opaque_fragment:Ou,packing:Bu,premultiplied_alpha_fragment:Hu,project_vertex:Vu,dithering_fragment:Gu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Yu,shadowmap_pars_vertex:$u,shadowmap_vertex:Zu,shadowmask_pars_fragment:ju,skinbase_vertex:Ku,skinning_pars_vertex:Ju,skinning_vertex:Qu,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:dp,background_frag:fp,backgroundCube_vert:up,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:_p,distanceRGBA_vert:vp,distanceRGBA_frag:yp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:wp,meshbasic_vert:Tp,meshbasic_frag:Ep,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Ip,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:kp,meshtoon_vert:Fp,meshtoon_frag:zp,points_vert:Op,points_frag:Bp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Gp,sprite_frag:Wp},ie={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},vn={basic:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:zt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:zt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:zt([ie.points,ie.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:zt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:zt([ie.common,ie.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:zt([ie.sprite,ie.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:zt([ie.common,ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:zt([ie.lights,ie.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};vn.physical={uniforms:zt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const dr={r:0,b:0,g:0},ui=new ln,Xp=new tt;function qp(i,e,t,n,s,r,a){const o=new Pe(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1;const y=g(_);y===null?p(o,c):y&&y.isColor&&(p(y,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){const y=g(v);y&&(y.isCubeTexture||y.mapping===qr)?(h===void 0&&(h=new Be(new qt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ps(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ui.copy(v.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(ui)),h.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,(d!==y||f!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Be(new oi(2,2),new ri({name:"BackgroundMaterial",uniforms:ps(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(dr,_h(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:x,addToRenderList:m}}function Yp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,L,I,N,V){let X=!1;const Y=d(N,I,L);r!==Y&&(r=Y,l(r.object)),X=u(M,N,I,V),X&&g(M,N,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(M,L,I,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,L,I){const N=I.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let X=V[L.id];X===void 0&&(X={},V[L.id]=X);let Y=X[N];return Y===void 0&&(Y=f(c()),X[N]=Y),Y}function f(M){const L=[],I=[],N=[];for(let V=0;V<t;V++)L[V]=0,I[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:N,object:M,attributes:{},index:null}}function u(M,L,I,N){const V=r.attributes,X=L.attributes;let Y=0;const Q=I.getAttributes();for(const W in Q)if(Q[W].location>=0){const fe=V[W];let Se=X[W];if(Se===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function g(M,L,I,N){const V={},X=L.attributes;let Y=0;const Q=I.getAttributes();for(const W in Q)if(Q[W].location>=0){let fe=X[W];fe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),V[W]=Se,Y++}r.attributes=V,r.attributesNum=Y,r.index=N}function x(){const M=r.newAttributes;for(let L=0,I=M.length;L<I;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const I=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;I[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),V[M]!==L&&(i.vertexAttribDivisor(M,L),V[M]=L)}function _(){const M=r.newAttributes,L=r.enabledAttributes;for(let I=0,N=L.length;I<N;I++)L[I]!==M[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function v(M,L,I,N,V,X,Y){Y===!0?i.vertexAttribIPointer(M,L,I,V,X):i.vertexAttribPointer(M,L,I,N,V,X)}function y(M,L,I,N){x();const V=N.attributes,X=I.getAttributes(),Y=L.defaultAttributeValues;for(const Q in X){const W=X[Q];if(W.location>=0){let re=V[Q];if(re===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const fe=re.normalized,Se=re.itemSize,He=e.get(re);if(He===void 0)continue;const rt=He.buffer,Z=He.type,ne=He.bytesPerElement,ve=Z===i.INT||Z===i.UNSIGNED_INT||re.gpuType===Xo;if(re.isInterleavedBufferAttribute){const ae=re.data,Re=ae.stride,De=re.offset;if(ae.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve,ae.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ve=0;Ve<W.locationSize;Ve++)v(W.location+Ve,Se/W.locationSize,Z,fe,Re*ne,(De+Se/W.locationSize*Ve)*ne,ve)}else{if(re.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae,re.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ae=0;ae<W.locationSize;ae++)v(W.location+ae,Se/W.locationSize,Z,fe,Se*ne,Se/W.locationSize*ae*ne,ve)}}else if(Y!==void 0){const fe=Y[Q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}_()}function R(){P();for(const M in n){const L=n[M];for(const I in L){const N=L[I];for(const V in N)h(N[V].object),delete N[V];delete L[I]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const I in L){const N=L[I];for(const V in N)h(N[V].object),delete N[V];delete L[I]}delete n[M.id]}function w(M){for(const L in n){const I=n[L];if(I[M.id]===void 0)continue;const N=I[M.id];for(const V in N)h(N[V].object),delete N[V];delete I[M.id]}}function P(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function $p(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];t.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Zp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==xn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==wn&&!P)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function jp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new xi,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,v=_*4;let y=p.clippingState||null;c.value=y,y=h(g,f,v,u);for(let R=0;R!==v;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=u+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=u;v!==x;++v,y+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Kp(i){let e=new WeakMap;function t(a,o){return o===so?a.mapping=hs:o===ro&&(a.mapping=ds),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new lf(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Sh extends vh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ji=4,Wl=[.125,.215,.35,.446,.526,.582],yi=20,Ra=new Sh,Xl=new Pe;let Ca=null,Pa=0,La=0,Ia=!1;const _i=(1+Math.sqrt(5))/2,Vi=1/_i,ql=[new D(-_i,Vi,0),new D(_i,Vi,0),new D(-Vi,0,_i),new D(Vi,0,_i),new D(0,_i,-Vi),new D(0,_i,Vi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Yl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Pa,La),this._renderer.xr.enabled=Ia,e.scissorTest=!1,fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Ws,format:xn,colorSpace:xs,depthBuffer:!1},s=$l(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(r)),this._blurMaterial=Qp(r,e,t)}return s}_compileMaterial(e){const t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,n,s){const o=new an(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Xl),h.toneMapping=ti,h.autoClear=!1;const u=new Bt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new Be(new qt,u);let x=!1;const m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,x=!0):(u.color.copy(Xl),x=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const v=this._cubeSize;fr(s,_*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===hs||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;fr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ra)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ql[(s-r-1)%ql.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Be(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*yi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const p=[];let _=0;for(let w=0;w<yi;++w){const P=w/x,b=Math.exp(-P*P/2);p.push(b),w===0?_+=b:w<m&&(_+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const y=this._sizeLods[s],R=3*y*(s>v-Ji?s-v+Ji:0),A=4*(this._cubeSize-y);fr(t,R,A,3*y,2*y),c.setRenderTarget(t),c.render(d,Ra)}}function Jp(i){const e=[],t=[],n=[];let s=i;const r=i-Ji+1+Wl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ji?c=Wl[a-i+Ji-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),v=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let A=0;A<u;A++){const w=A%3*2/3-1,P=A>2?0:-1,b=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];_.set(b,x*g*A),v.set(f,m*g*A);const M=[A,A,A,A,A,A];y.set(M,p*g*A)}const R=new Pt;R.setAttribute("position",new Ht(_,x)),R.setAttribute("uv",new Ht(v,m)),R.setAttribute("faceIndex",new Ht(y,p)),e.push(R),s>Ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $l(i,e,t){const n=new Ti(i,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qp(i,e,t){const n=new Float32Array(yi),s=new D(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zl(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function jl(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function e0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===so||c===ro,h=c===hs||c===ds;if(l||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Yl(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Yl(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function t0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n0(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const g in u){const x=u[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(d){const f=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const _=u.array;x=u.version;for(let v=0,y=_.length;v<y;v+=3){const R=_[v+0],A=_[v+1],w=_[v+2];f.push(R,A,A,w,w,R)}}else if(g!==void 0){const _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const R=v+0,A=v+1,w=v+2;f.push(R,A,A,w,w,R)}}else return;const m=new(hh(f)?xh:gh)(f,1);m.version=x;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function i0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function d(f,u,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function s0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function r0(i,e,t){const n=new WeakMap,s=new gt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var u=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const w=new Float32Array(R*A*4*d),P=new fh(w,R,A,d);P.type=wn,P.needsUpdate=!0;const b=y*4;for(let L=0;L<d;L++){const I=p[L],N=_[L],V=v[L],X=R*A*4*L;for(let Y=0;Y<I.count;Y++){const Q=Y*b;g===!0&&(s.fromBufferAttribute(I,Y),w[X+Q+0]=s.x,w[X+Q+1]=s.y,w[X+Q+2]=s.z,w[X+Q+3]=0),x===!0&&(s.fromBufferAttribute(N,Y),w[X+Q+4]=s.x,w[X+Q+5]=s.y,w[X+Q+6]=s.z,w[X+Q+7]=0),m===!0&&(s.fromBufferAttribute(V,Y),w[X+Q+8]=s.x,w[X+Q+9]=s.y,w[X+Q+10]=s.z,w[X+Q+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new Ie(R,A)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function a0(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class bh extends Ut{constructor(e,t,n,s,r,a,o,c,l,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=wi),n===void 0&&h===us&&(n=fs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=c!==void 0?c:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wh=new Ut,Kl=new bh(1,1),Th=new fh,Eh=new Xd,Ah=new yh,Jl=[],Ql=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function ys(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $r(i,e){let t=Ql[e];t===void 0&&(t=new Int32Array(e),Ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function h0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function d0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),At(t,n)}}function f0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;tc.set(n),i.uniformMatrix3fv(this.addr,!1,tc),At(t,n)}}function u0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;ec.set(n),i.uniformMatrix4fv(this.addr,!1,ec),At(t,n)}}function p0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function g0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function x0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function _0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function M0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function S0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=ch,r=Kl):r=wh,t.setTexture2D(e||r,s)}function b0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Eh,s)}function w0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ah,s)}function T0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Th,s)}function E0(i){switch(i){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return d0;case 35675:return f0;case 35676:return u0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return _0;case 36294:return v0;case 36295:return y0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}function A0(i,e){i.uniform1fv(this.addr,e)}function R0(i,e){const t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function C0(i,e){const t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function P0(i,e){const t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function L0(i,e){const t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I0(i,e){const t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D0(i,e){const t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function U0(i,e){i.uniform1iv(this.addr,e)}function N0(i,e){i.uniform2iv(this.addr,e)}function k0(i,e){i.uniform3iv(this.addr,e)}function F0(i,e){i.uniform4iv(this.addr,e)}function z0(i,e){i.uniform1uiv(this.addr,e)}function O0(i,e){i.uniform2uiv(this.addr,e)}function B0(i,e){i.uniform3uiv(this.addr,e)}function H0(i,e){i.uniform4uiv(this.addr,e)}function V0(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||wh,r[a])}function G0(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eh,r[a])}function W0(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ah,r[a])}function X0(i,e,t){const n=this.cache,s=e.length,r=$r(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Th,r[a])}function q0(i){switch(i){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return L0;case 35675:return I0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return k0;case 35669:case 35673:return F0;case 5125:return z0;case 36294:return O0;case 36295:return B0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}class Y0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E0(t.type)}}class $0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}}class Z0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function ic(i,e){i.seq.push(e),i.map[e.id]=e}function j0(i,e,t){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),a=Da.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ic(t,l===void 0?new Y0(o,i,e):new $0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Z0(o),ic(t,d)),t=d}}}class Ur{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);j0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function sc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const K0=37297;let J0=0;function Q0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rc=new Fe;function em(i){Ke._getMatrix(rc,Ke.workingColorSpace,i);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ac(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q0(i.getShaderSource(e),a)}else return s}function tm(i,e){const t=em(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nm(i,e){let t;switch(e){case vd:t="Linear";break;case yd:t="Reinhard";break;case Md:t="Cineon";break;case Jc:t="ACESFilmic";break;case bd:t="AgX";break;case wd:t="Neutral";break;case Sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ur=new D;function im(){Ke.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),e=ur.y.toFixed(4),t=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function rm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function am(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ks(i){return i!==""}function oc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const om=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(i){return i.replace(om,cm)}const lm=new Map;function cm(i,e){let t=Oe[e];if(t===void 0){const n=lm.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ko(t)}const hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(hm,dm)}function dm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function um(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case ds:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function mm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xr:e="ENVMAP_BLENDING_MULTIPLY";break;case xd:e="ENVMAP_BLENDING_MIX";break;case _d:e="ENVMAP_BLENDING_ADD";break}return e}function gm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xm(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=fm(t),l=um(t),h=pm(t),d=mm(t),f=gm(t),u=sm(t),g=rm(r),x=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Oe.tonemapping_pars_fragment:"",t.toneMapping!==ti?nm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,tm("linearToOutputTexel",t.outputColorSpace),im(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=ko(a),a=oc(a,t),a=lc(a,t),o=ko(o),o=oc(o,t),o=lc(o,t),a=cc(a),o=cc(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+m+a,y=_+p+o,R=sc(s,s.VERTEX_SHADER,v),A=sc(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(A).trim();let X=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{const Q=ac(s,R,"vertex"),W=ac(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+Q+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||V==="")&&(Y=!1);Y&&(L.diagnostics={runnable:X,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(R),s.deleteShader(A),P=new Ur(s,x),b=am(s,x)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,K0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}let _m=0;class vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ym(e),t.set(e,n)),n}}class ym{constructor(e){this.id=_m++,this.code=e,this.usedTimes=0}}function Mm(i,e,t,n,s,r,a){const o=new ph,c=new vm,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,I,N){const V=I.fog,X=N.geometry,Y=b.isMeshStandardMaterial?I.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),W=Q&&Q.mapping===qr?Q.image.height:null,re=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=fe!==void 0?fe.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let rt,Z,ne,ve;if(re){const nt=vn[re];rt=nt.vertexShader,Z=nt.fragmentShader}else rt=b.vertexShader,Z=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),ve=c.getFragmentShaderID(b);const ae=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,Ve=N.isBatchedMesh===!0,ft=!!b.map,Ze=!!b.matcap,_t=!!Q,z=!!b.aoMap,en=!!b.lightMap,qe=!!b.bumpMap,Ye=!!b.normalMap,Ee=!!b.displacementMap,lt=!!b.emissiveMap,Te=!!b.metalnessMap,C=!!b.roughnessMap,T=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,J=b.iridescence>0,$=b.sheen>0,ye=b.transmission>0,oe=T&&!!b.anisotropyMap,ue=O&&!!b.clearcoatMap,je=O&&!!b.clearcoatNormalMap,ee=O&&!!b.clearcoatRoughnessMap,pe=J&&!!b.iridescenceMap,Ae=J&&!!b.iridescenceThicknessMap,Ce=$&&!!b.sheenColorMap,me=$&&!!b.sheenRoughnessMap,$e=!!b.specularMap,ze=!!b.specularColorMap,at=!!b.specularIntensityMap,U=ye&&!!b.transmissionMap,se=ye&&!!b.thicknessMap,G=!!b.gradientMap,K=!!b.alphaMap,he=b.alphaTest>0,le=!!b.alphaHash,Ne=!!b.extensions;let mt=ti;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(mt=i.toneMapping);const Lt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:rt,fragmentShader:Z,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ve,batchingColor:Ve&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:xs,alphaToCoverage:!!b.alphaToCoverage,map:ft,matcap:Ze,envMap:_t,envMapMode:_t&&Q.mapping,envMapCubeUVHeight:W,aoMap:z,lightMap:en,bumpMap:qe,normalMap:Ye,displacementMap:f&&Ee,emissiveMap:lt,normalMapObjectSpace:Ye&&b.normalMapType===Rd,normalMapTangentSpace:Ye&&b.normalMapType===Jo,metalnessMap:Te,roughnessMap:C,anisotropy:T,anisotropyMap:oe,clearcoat:O,clearcoatMap:ue,clearcoatNormalMap:je,clearcoatRoughnessMap:ee,dispersion:j,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:$,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:$e,specularColorMap:ze,specularIntensityMap:at,transmission:ye,transmissionMap:U,thicknessMap:se,gradientMap:G,opaque:b.transparent===!1&&b.blending===ns&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:he,alphaHash:le,combine:b.combine,mapUv:ft&&x(b.map.channel),aoMapUv:z&&x(b.aoMap.channel),lightMapUv:en&&x(b.lightMap.channel),bumpMapUv:qe&&x(b.bumpMap.channel),normalMapUv:Ye&&x(b.normalMap.channel),displacementMapUv:Ee&&x(b.displacementMap.channel),emissiveMapUv:lt&&x(b.emissiveMap.channel),metalnessMapUv:Te&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:oe&&x(b.anisotropyMap.channel),clearcoatMapUv:ue&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(b.sheenRoughnessMap.channel),specularMapUv:$e&&x(b.specularMap.channel),specularColorMapUv:ze&&x(b.specularColorMap.channel),specularIntensityMapUv:at&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:se&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ye||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(ft||K),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ft&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=g[b.type];let L;if(M){const I=vn[M];L=sf.clone(I.uniforms)}else L=b.uniforms;return L}function R(b,M){let L;for(let I=0,N=h.length;I<N;I++){const V=h[I];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new xm(i,M,b,r),h.push(L)),L}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:P}}function Sm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,u,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function o(d,f,u,g,x,m){const p=a(d,f,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(d,f,u,g,x,m){const p=a(d,f,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||bm),n.length>1&&n.sort(f||dc),s.length>1&&s.sort(f||dc)}function h(){for(let d=e,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function wm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new fc,i.set(n,[a])):s>=r.length?(a=new fc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Em(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Am=0;function Rm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cm(i){const e=new Tm,t=Em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new tt,a=new tt;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,R=0,A=0,w=0;l.sort(Rm);for(let b=0,M=l.length;b<M;b++){const L=l[b],I=L.color,N=L.intensity,V=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*N,d+=I.g*N,f+=I.b*N;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],N);w++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=L.shadow.matrix,_++}n.directional[u]=Y,u++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(I).multiplyScalar(N),Y.distance=V,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[x]=Y;const Q=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,Q.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,y++}x++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(I).multiplyScalar(N),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Y,m++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const Q=L.shadow,W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(N),Y.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,P.directionalLength=u,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=w,n.version=Am++)}function c(l,h){let d=0,f=0,u=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const v=l[p];if(v.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){const y=n.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function uc(i){const e=new Cm(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Pm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new uc(i),e.set(s,[o])):r>=a.length?(o=new uc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Lm extends ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Im extends ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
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
}`;function Nm(i,e,t){let n=new Qo;const s=new Ie,r=new Ie,a=new gt,o=new Lm({depthPacking:Ad}),c=new Im,l={},h=t.maxTextureSize,d={[si]:Xt,[Xt]:si,[Wt]:Wt},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Dm,fragmentShader:Um}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(A,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ei),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==kn&&this.type===kn,V=p===kn&&this.type!==kn;for(let X=0,Y=A.length;X<Y;X++){const Q=A[X],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();if(s.multiply(re),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,W.mapSize.y=r.y)),W.map===null||N===!0||V===!0){const Se=this.type!==kn?{minFilter:Qt,magFilter:Qt}:{};W.map!==null&&W.map.dispose(),W.map=new Ti(s.x,s.y,Se),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const fe=W.getViewportCount();for(let Se=0;Se<fe;Se++){const He=W.getViewport(Se);a.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),I.viewport(a),W.updateMatrices(Q,Se),n=W.getFrustum(),y(w,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&_(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,L)};function _(A,w){const P=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,P,f,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,P,u,x,null)}function v(A,w,P,b){let M=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=M.uuid,N=w.uuid;let V=l[I];V===void 0&&(V={},l[I]=V);let X=V[N];X===void 0&&(X=M.clone(),V[N]=X,w.addEventListener("dispose",R)),M=X}if(M.visible=w.visible,M.wireframe=w.wireframe,b===kn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=P}return M}function y(A,w,P,b,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const N=e.update(A),V=A.material;if(Array.isArray(V)){const X=N.groups;for(let Y=0,Q=X.length;Y<Q;Y++){const W=X[Y],re=V[W.materialIndex];if(re&&re.visible){const fe=v(A,re,b,M);A.onBeforeShadow(i,A,w,P,N,fe,W),i.renderBufferDirect(P,null,N,fe,A,W),A.onAfterShadow(i,A,w,P,N,fe,W)}}}else if(V.visible){const X=v(A,V,b,M);A.onBeforeShadow(i,A,w,P,N,X,null),i.renderBufferDirect(P,null,N,X,A,null),A.onAfterShadow(i,A,w,P,N,X,null)}}const I=A.children;for(let N=0,V=I.length;N<V;N++)y(I[N],w,P,b,M)}function R(A){A.target.removeEventListener("dispose",R);for(const P in l){const b=l[P],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const km={[Ka]:Ja,[Qa]:no,[eo]:io,[cs]:to,[Ja]:Ka,[no]:Qa,[io]:eo,[to]:cs};function Fm(i,e){function t(){let U=!1;const se=new gt;let G=null;const K=new gt(0,0,0,0);return{setMask:function(he){G!==he&&!U&&(i.colorMask(he,he,he,he),G=he)},setLocked:function(he){U=he},setClear:function(he,le,Ne,mt,Lt){Lt===!0&&(he*=mt,le*=mt,Ne*=mt),se.set(he,le,Ne,mt),K.equals(se)===!1&&(i.clearColor(he,le,Ne,mt),K.copy(se))},reset:function(){U=!1,G=null,K.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,G=null,K=null,he=null;return{setReversed:function(le){if(se!==le){const Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const mt=he;he=null,this.setClear(mt)}se=le},getReversed:function(){return se},setTest:function(le){le?ae(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(le){G!==le&&!U&&(i.depthMask(le),G=le)},setFunc:function(le){if(se&&(le=km[le]),K!==le){switch(le){case Ka:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=le}},setLocked:function(le){U=le},setClear:function(le){he!==le&&(se&&(le=1-le),i.clearDepth(le),he=le)},reset:function(){U=!1,G=null,K=null,he=null,se=!1}}}function s(){let U=!1,se=null,G=null,K=null,he=null,le=null,Ne=null,mt=null,Lt=null;return{setTest:function(nt){U||(nt?ae(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(nt){se!==nt&&!U&&(i.stencilMask(nt),se=nt)},setFunc:function(nt,hn,Cn){(G!==nt||K!==hn||he!==Cn)&&(i.stencilFunc(nt,hn,Cn),G=nt,K=hn,he=Cn)},setOp:function(nt,hn,Cn){(le!==nt||Ne!==hn||mt!==Cn)&&(i.stencilOp(nt,hn,Cn),le=nt,Ne=hn,mt=Cn)},setLocked:function(nt){U=nt},setClear:function(nt){Lt!==nt&&(i.clearStencil(nt),Lt=nt)},reset:function(){U=!1,se=null,G=null,K=null,he=null,le=null,Ne=null,mt=null,Lt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,R=null,A=null,w=new Pe(0,0,0),P=0,b=!1,M=null,L=null,I=null,N=null,V=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=Q>=2);let re=null,fe={};const Se=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),rt=new gt().fromArray(Se),Z=new gt().fromArray(He);function ne(U,se,G,K){const he=new Uint8Array(4),le=i.createTexture();i.bindTexture(U,le),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<G;Ne++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(se+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}const ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(cs),qe(!1),Ye(vl),ae(i.CULL_FACE),z(ei);function ae(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function De(U,se){return d[U]!==se?(i.bindFramebuffer(U,se),d[U]=se,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ve(U,se){let G=u,K=!1;if(U){G=f.get(se),G===void 0&&(G=[],f.set(se,G));const he=U.textures;if(G.length!==he.length||G[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ne=he.length;le<Ne;le++)G[le]=i.COLOR_ATTACHMENT0+le;G.length=he.length,K=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,K=!0);K&&i.drawBuffers(G)}function ft(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Ze={[vi]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};Ze[nd]=i.MIN,Ze[id]=i.MAX;const _t={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(U,se,G,K,he,le,Ne,mt,Lt,nt){if(U===ei){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),U!==Qh){if(U!==m||nt!==b){if((p!==vi||y!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,y=vi),nt)switch(U){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,v=null,R=null,A=null,w.set(0,0,0),P=0,m=U,b=nt}return}he=he||se,le=le||G,Ne=Ne||K,(se!==p||he!==y)&&(i.blendEquationSeparate(Ze[se],Ze[he]),p=se,y=he),(G!==_||K!==v||le!==R||Ne!==A)&&(i.blendFuncSeparate(_t[G],_t[K],_t[le],_t[Ne]),_=G,v=K,R=le,A=Ne),(mt.equals(w)===!1||Lt!==P)&&(i.blendColor(mt.r,mt.g,mt.b,Lt),w.copy(mt),P=Lt),m=U,b=!1}function en(U,se){U.side===Wt?Re(i.CULL_FACE):ae(i.CULL_FACE);let G=U.side===Xt;se&&(G=!G),qe(G),U.blending===ns&&U.transparent===!1?z(ei):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;o.setTest(K),K&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Ye(U){U!==jh?(ae(i.CULL_FACE),U!==L&&(U===vl?i.cullFace(i.BACK):U===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),L=U}function Ee(U){U!==I&&(Y&&i.lineWidth(U),I=U)}function lt(U,se,G){U?(ae(i.POLYGON_OFFSET_FILL),(N!==se||V!==G)&&(i.polygonOffset(se,G),N=se,V=G)):Re(i.POLYGON_OFFSET_FILL)}function Te(U){U?ae(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+X-1),re!==U&&(i.activeTexture(U),re=U)}function T(U,se,G){G===void 0&&(re===null?G=i.TEXTURE0+X-1:G=re);let K=fe[G];K===void 0&&(K={type:void 0,texture:void 0},fe[G]=K),(K.type!==U||K.texture!==se)&&(re!==G&&(i.activeTexture(G),re=G),i.bindTexture(U,se||ve[U]),K.type=U,K.texture=se)}function O(){const U=fe[re];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(U){rt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),rt.copy(U))}function me(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function $e(U,se){let G=l.get(se);G===void 0&&(G=new WeakMap,l.set(se,G));let K=G.get(U);K===void 0&&(K=i.getUniformBlockIndex(se,U.name),G.set(U,K))}function ze(U,se){const K=l.get(se).get(U);c.get(se)!==K&&(i.uniformBlockBinding(se,K,U.__bindingPointIndex),c.set(se,K))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,fe={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,R=null,A=null,w=new Pe(0,0,0),P=0,b=!1,M=null,L=null,I=null,N=null,V=null,rt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Re,bindFramebuffer:De,drawBuffers:Ve,useProgram:ft,setBlending:z,setMaterial:en,setFlipSided:qe,setCullFace:Ye,setLineWidth:Ee,setPolygonOffset:lt,setScissorTest:Te,activeTexture:C,bindTexture:T,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ae,updateUBOMapping:$e,uniformBlockBinding:ze,texStorage2D:je,texStorage3D:ee,texSubImage2D:$,texSubImage3D:ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:ue,scissor:Ce,viewport:me,reset:at}}function pc(i,e,t,n){const s=zm(n);switch(t){case ih:return i*e;case rh:return i*e;case ah:return i*e*2;case $o:return i*e/s.components*s.byteLength;case Zo:return i*e/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case sh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ko:return i*e*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(e,8)/4;case oo:case co:return Math.max(i,8)*Math.max(e,8)/2;case fo:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dr:case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case Vn:case eh:return{byteLength:1,components:1};case Bs:case th:case Ws:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case wi:case Xo:case wn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Om(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return u?new OffscreenCanvas(C,T):Or("canvas")}function x(C,T,O){let j=1;const J=Te(C);if((J.width>O||J.height>O)&&(j=O/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(j*J.width),ye=Math.floor(j*J.height);d===void 0&&(d=g($,ye));const oe=T?g($,ye):d;return oe.width=$,oe.height=ye,oe.getContext("2d").drawImage(C,0,0,$,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+ye+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,O,j,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=T;if(T===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),T===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),T===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),T===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),T===i.RGBA){const ye=J?Yr:Ke.getTransfer(j);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=ye===it?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(C,T){let O;return C?T===null||T===wi||T===fs?O=i.DEPTH24_STENCIL8:T===wn?O=i.DEPTH32F_STENCIL8:T===Bs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===fs?O=i.DEPTH_COMPONENT24:T===wn?O=i.DEPTH_COMPONENT32F:T===Bs&&(O=i.DEPTH_COMPONENT16),O}function R(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){const T=C.target;T.removeEventListener("dispose",A),P(T),T.isVideoTexture&&h.delete(T)}function w(C){const T=C.target;T.removeEventListener("dispose",w),M(T)}function P(C){const T=n.get(C);if(T.__webglInit===void 0)return;const O=C.source,j=f.get(O);if(j){const J=j[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(C),Object.keys(j).length===0&&f.delete(O)}n.remove(C)}function b(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const O=C.source,j=f.get(O);delete j[T.__cacheKey],a.memory.textures--}function M(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let J=0;J<T.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(T.__webglFramebuffer[j][J]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const O=C.textures;for(let j=0,J=O.length;j<J;j++){const $=n.get(O[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(C)}let L=0;function I(){L=0}function N(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function V(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function X(C,T){const O=n.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,C,T);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function Y(C,T){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Z(O,C,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T)}function Q(C,T){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Z(O,C,T);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)}function W(C,T){const O=n.get(C);if(C.version>0&&O.__version!==C.version){ne(O,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}const re={[Os]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},fe={[Qt]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Se={[Cd]:i.NEVER,[Nd]:i.ALWAYS,[Pd]:i.LESS,[ch]:i.LEQUAL,[Ld]:i.EQUAL,[Ud]:i.GEQUAL,[Id]:i.GREATER,[Dd]:i.NOTEQUAL};function He(C,T){if(T.type===wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===ra||T.magFilter===Ys||T.magFilter===Qn||T.minFilter===gn||T.minFilter===ra||T.minFilter===Ys||T.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,re[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==Ys&&T.minFilter!==Qn||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(C,T){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",A));const j=T.source;let J=f.get(j);J===void 0&&(J={},f.set(j,J));const $=V(T);if($!==C.__cacheKey){J[$]===void 0&&(J[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[$].usedTimes++;const ye=J[C.__cacheKey];ye!==void 0&&(J[C.__cacheKey].usedTimes--,ye.usedTimes===0&&b(T)),C.__cacheKey=$,C.__webglTexture=J[$].texture}return O}function Z(C,T,O){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);const J=rt(C,T),$=T.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+O);const ye=n.get($);if($.version!==ye.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const oe=Ke.getPrimaries(Ke.workingColorSpace),ue=T.colorSpace===Jn?null:Ke.getPrimaries(T.colorSpace),je=T.colorSpace===Jn||oe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ee=x(T.image,!1,s.maxTextureSize);ee=lt(T,ee);const pe=r.convert(T.format,T.colorSpace),Ae=r.convert(T.type);let Ce=v(T.internalFormat,pe,Ae,T.colorSpace,T.isVideoTexture);He(j,T);let me;const $e=T.mipmaps,ze=T.isVideoTexture!==!0,at=ye.__version===void 0||J===!0,U=$.dataReady,se=R(T,ee);if(T.isDepthTexture)Ce=y(T.format===us,T.type),at&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Ce,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,pe,Ae,null));else if(T.isDataTexture)if($e.length>0){ze&&at&&t.texStorage2D(i.TEXTURE_2D,se,Ce,$e[0].width,$e[0].height);for(let G=0,K=$e.length;G<K;G++)me=$e[G],ze?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,G,Ce,me.width,me.height,0,pe,Ae,me.data);T.generateMipmaps=!1}else ze?(at&&t.texStorage2D(i.TEXTURE_2D,se,Ce,ee.width,ee.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ee.width,ee.height,0,pe,Ae,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ze&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ce,$e[0].width,$e[0].height,ee.depth);for(let G=0,K=$e.length;G<K;G++)if(me=$e[G],T.format!==xn)if(pe!==null)if(ze){if(U)if(T.layerUpdates.size>0){const he=pc(me.width,me.height,T.format,T.type);for(const le of T.layerUpdates){const Ne=me.data.subarray(le*he/me.data.BYTES_PER_ELEMENT,(le+1)*he/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,le,me.width,me.height,1,pe,Ne)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Ce,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Ce,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{ze&&at&&t.texStorage2D(i.TEXTURE_2D,se,Ce,$e[0].width,$e[0].height);for(let G=0,K=$e.length;G<K;G++)me=$e[G],T.format!==xn?pe!==null?ze?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,G,Ce,me.width,me.height,0,pe,Ae,me.data)}else if(T.isDataArrayTexture)if(ze){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ce,ee.width,ee.height,ee.depth),U)if(T.layerUpdates.size>0){const G=pc(ee.width,ee.height,T.format,T.type);for(const K of T.layerUpdates){const he=ee.data.subarray(K*G/ee.data.BYTES_PER_ELEMENT,(K+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,pe,Ae,he)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(T.isData3DTexture)ze?(at&&t.texStorage3D(i.TEXTURE_3D,se,Ce,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(T.isFramebufferTexture){if(at)if(ze)t.texStorage2D(i.TEXTURE_2D,se,Ce,ee.width,ee.height);else{let G=ee.width,K=ee.height;for(let he=0;he<se;he++)t.texImage2D(i.TEXTURE_2D,he,Ce,G,K,0,pe,Ae,null),G>>=1,K>>=1}}else if($e.length>0){if(ze&&at){const G=Te($e[0]);t.texStorage2D(i.TEXTURE_2D,se,Ce,G.width,G.height)}for(let G=0,K=$e.length;G<K;G++)me=$e[G],ze?U&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe,Ae,me):t.texImage2D(i.TEXTURE_2D,G,Ce,pe,Ae,me);T.generateMipmaps=!1}else if(ze){if(at){const G=Te(ee);t.texStorage2D(i.TEXTURE_2D,se,Ce,G.width,G.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ce,pe,Ae,ee);m(T)&&p(j),ye.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ne(C,T,O){if(T.image.length!==6)return;const j=rt(C,T),J=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const $=n.get(J);if(J.version!==$.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const ye=Ke.getPrimaries(Ke.workingColorSpace),oe=T.colorSpace===Jn?null:Ke.getPrimaries(T.colorSpace),ue=T.colorSpace===Jn||ye===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const je=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let K=0;K<6;K++)!je&&!ee?pe[K]=x(T.image[K],!0,s.maxCubemapSize):pe[K]=ee?T.image[K].image:T.image[K],pe[K]=lt(T,pe[K]);const Ae=pe[0],Ce=r.convert(T.format,T.colorSpace),me=r.convert(T.type),$e=v(T.internalFormat,Ce,me,T.colorSpace),ze=T.isVideoTexture!==!0,at=$.__version===void 0||j===!0,U=J.dataReady;let se=R(T,Ae);He(i.TEXTURE_CUBE_MAP,T);let G;if(je){ze&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,$e,Ae.width,Ae.height);for(let K=0;K<6;K++){G=pe[K].mipmaps;for(let he=0;he<G.length;he++){const le=G[he];T.format!==xn?Ce!==null?ze?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,$e,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,le.width,le.height,Ce,me,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,$e,le.width,le.height,0,Ce,me,le.data)}}}else{if(G=T.mipmaps,ze&&at){G.length>0&&se++;const K=Te(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,$e,K.width,K.height)}for(let K=0;K<6;K++)if(ee){ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pe[K].width,pe[K].height,Ce,me,pe[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,pe[K].width,pe[K].height,0,Ce,me,pe[K].data);for(let he=0;he<G.length;he++){const Ne=G[he].image[K].image;ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Ne.width,Ne.height,Ce,me,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,$e,Ne.width,Ne.height,0,Ce,me,Ne.data)}}else{ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ce,me,pe[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$e,Ce,me,pe[K]);for(let he=0;he<G.length;he++){const le=G[he];ze?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Ce,me,le.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,$e,Ce,me,le.image[K])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),$.__version=J.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ve(C,T,O,j,J,$){const ye=r.convert(O.format,O.colorSpace),oe=r.convert(O.type),ue=v(O.internalFormat,ye,oe,O.colorSpace),je=n.get(T),ee=n.get(O);if(ee.__renderTarget=T,!je.__hasExternalTextures){const pe=Math.max(1,T.width>>$),Ae=Math.max(1,T.height>>$);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,$,ue,pe,Ae,T.depth,0,ye,oe,null):t.texImage2D(J,$,ue,pe,Ae,0,ye,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,ee.__webglTexture,0,qe(T)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,ee.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(C,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const j=T.depthTexture,J=j&&j.isDepthTexture?j.type:null,$=y(T.stencilBuffer,J),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=qe(T);Ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,$,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{const j=T.textures;for(let J=0;J<j.length;J++){const $=j[J],ye=r.convert($.format,$.colorSpace),oe=r.convert($.type),ue=v($.internalFormat,ye,oe,$.colorSpace),je=qe(T);O&&Ye(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ue,T.width,T.height):Ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const J=j.__webglTexture,$=qe(T);if(T.depthTexture.format===ss)Ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(T.depthTexture.format===us)Ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(C){const T=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=j}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(T.__webglFramebuffer,C)}else if(O){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),ae(T.__webglDepthbuffer[j],C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ae(T.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,T,O){const j=n.get(C);T!==void 0&&ve(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&De(C)}function ft(C){const T=C.texture,O=n.get(C),j=n.get(T);C.addEventListener("dispose",w);const J=C.textures,$=C.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let ue=0;ue<T.mipmaps.length;ue++)O.__webglFramebuffer[oe][ue]=i.createFramebuffer()}else O.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)O.__webglFramebuffer[oe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ye)for(let oe=0,ue=J.length;oe<ue;oe++){const je=n.get(J[oe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Ye(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){const ue=J[oe];O.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[oe]);const je=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),pe=v(ue.internalFormat,je,ee,ue.colorSpace,C.isXRRenderTarget===!0),Ae=qe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,O.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),He(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)ve(O.__webglFramebuffer[oe][ue],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ve(O.__webglFramebuffer[oe],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,ue=J.length;oe<ue;oe++){const je=J[oe],ee=n.get(je);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),He(i.TEXTURE_2D,je),ve(O.__webglFramebuffer,C,je,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),He(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)ve(O.__webglFramebuffer[ue],C,T,i.COLOR_ATTACHMENT0,oe,ue);else ve(O.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,oe,0);m(T)&&p(oe),t.unbindTexture()}C.depthBuffer&&De(C)}function Ze(C){const T=C.textures;for(let O=0,j=T.length;O<j;O++){const J=T[O];if(m(J)){const $=_(C),ye=n.get(J).__webglTexture;t.bindTexture($,ye),p($),t.unbindTexture()}}}const _t=[],z=[];function en(C){if(C.samples>0){if(Ye(C)===!1){const T=C.textures,O=C.width,j=C.height;let J=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),oe=T.length>1;if(oe)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ue]);const je=n.get(T[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,J,i.NEAREST),c===!0&&(_t.length=0,z.length=0,_t.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.resolveDepthBuffer===!1&&(_t.push($),z.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ue]);const je=n.get(T[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qe(C){return Math.min(s.maxSamples,C.samples)}function Ye(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ee(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function lt(C,T){const O=C.colorSpace,j=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==xs&&O!==Jn&&(Ke.getTransfer(O)===it?(j!==xn||J!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ye}function Bm(i,e){function t(n,s=Jn){let r;const a=Ke.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ws)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===xn)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===Lr||n===Ir)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===uo||n===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===uo)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===Co||n===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===Lo||n===Io||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Hm extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wm=`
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

}`;class Xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:Gm,fragmentShader:Wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qm extends _s{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null;const x=new Xm,m=t.getContextAttributes();let p=null,_=null;const v=[],y=[],R=new Ie;let A=null;const w=new an;w.viewport=new gt;const P=new an;P.viewport=new gt;const b=[w,P],M=new Hm;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ua,v[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ua,v[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ua,v[Z]=ne),ne.getHandSpace()};function N(Z){const ne=y.indexOf(Z.inputSource);if(ne===-1)return;const ve=v[ne];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<v.length;Z++){const ne=y[Z];ne!==null&&(y[Z]=null,v[Z].disconnect(ne))}L=null,I=null,x.reset(),e.setRenderTarget(p),u=null,f=null,d=null,s=null,_=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ti(u.framebufferWidth,u.framebufferHeight,{format:xn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,ve=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?us:ss,ve=m.stencil?fs:wi);const Re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ti(f.textureWidth,f.textureHeight,{format:xn,type:Vn,depthTexture:new bh(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Z){for(let ne=0;ne<Z.removed.length;ne++){const ve=Z.removed[ne],ae=y.indexOf(ve);ae>=0&&(y[ae]=null,v[ae].disconnect(ve))}for(let ne=0;ne<Z.added.length;ne++){const ve=Z.added[ne];let ae=y.indexOf(ve);if(ae===-1){for(let De=0;De<v.length;De++)if(De>=y.length){y.push(ve),ae=De;break}else if(y[De]===null){y[De]=ve,ae=De;break}if(ae===-1)break}const Re=v[ae];Re&&Re.connect(ve)}}const Y=new D,Q=new D;function W(Z,ne,ve){Y.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const ae=Y.distanceTo(Q),Re=ne.projectionMatrix.elements,De=ve.projectionMatrix.elements,Ve=Re[14]/(Re[10]-1),ft=Re[14]/(Re[10]+1),Ze=(Re[9]+1)/Re[5],_t=(Re[9]-1)/Re[5],z=(Re[8]-1)/Re[0],en=(De[8]+1)/De[0],qe=Ve*z,Ye=Ve*en,Ee=ae/(-z+en),lt=Ee*-z;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lt),Z.translateZ(Ee),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Te=Ve+Ee,C=ft+Ee,T=qe-lt,O=Ye+(ae-lt),j=Ze*ft/C*Te,J=_t*ft/C*Te;Z.projectionMatrix.makePerspective(T,O,j,J,Te,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function re(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,ve=Z.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),M.near=P.near=w.near=ne,M.far=P.far=w.far=ve,(L!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,I=M.far),w.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,M.layers.mask=w.layers.mask|P.layers.mask;const ae=Z.parent,Re=M.cameras;re(M,ae);for(let De=0;De<Re.length;De++)re(Re[De],ae);Re.length===2?W(M,w,P):M.projectionMatrix.copy(w.projectionMatrix),fe(Z,M,ae)};function fe(Z,ne,ve){ve===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=No*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Se=null;function He(Z,ne){if(h=ne.getViewerPose(l||a),g=ne,h!==null){const ve=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let ae=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let De=0;De<ve.length;De++){const Ve=ve[De];let ft=null;if(u!==null)ft=u.getViewport(Ve);else{const _t=d.getViewSubImage(f,Ve);ft=_t.viewport,De===0&&(e.setRenderTargetTextures(_,_t.colorTexture,f.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(_))}let Ze=b[De];Ze===void 0&&(Ze=new an,Ze.layers.enable(De),Ze.viewport=new gt,b[De]=Ze),Ze.matrix.fromArray(Ve.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ve.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ft.x,ft.y,ft.width,ft.height),De===0&&(M.matrix.copy(Ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(Ze)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const De=d.getDepthInformation(ve[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let ve=0;ve<v.length;ve++){const ae=y[ve],Re=v[ve];ae!==null&&Re!==void 0&&Re.update(ae,ne,l||a)}Se&&Se(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const rt=new Mh;rt.setAnimationLoop(He),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}}const pi=new ln,Ym=new tt;function $m(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(pi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zm(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));const R=v.program;n.updateUBOMapping(_,R);const A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const v=d();_.__bindingPointIndex=v;const y=i.createBuffer(),R=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const v=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,w=y.length;A<w;A++){const P=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,M=P.length;b<M;b++){const L=P[b];if(u(L,A,b,R)===!0){const I=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let X=0;X<N.length;X++){const Y=N[X],Q=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,I+V,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,v,y,R){const A=_.value,w=v+"_"+y;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{const P=R[w];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[w]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){const v=_.uniforms;let y=0;const R=16;for(let w=0,P=v.length;w<P;w++){const b=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,L=b.length;M<L;M++){const I=b[M],N=Array.isArray(I.value)?I.value:[I.value];for(let V=0,X=N.length;V<X;V++){const Y=N[V],Q=x(Y),W=y%R,re=W%Q.boundary,fe=W+re;y+=re,fe!==0&&R-fe<Q.storage&&(y+=R-fe),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}const A=y%R;return A>0&&(y+=R-A),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){const v=_.target;v.removeEventListener("dispose",m);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class jm{constructor(e={}){const{canvas:t=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=ti,this.toneMappingExposure=1;const y=this;let R=!1,A=0,w=0,P=null,b=-1,M=null;const L=new gt,I=new gt;let N=null;const V=new Pe(0);let X=0,Y=t.width,Q=t.height,W=1,re=null,fe=null;const Se=new gt(0,0,Y,Q),He=new gt(0,0,Y,Q);let rt=!1;const Z=new Qo;let ne=!1,ve=!1;const ae=new tt,Re=new tt,De=new D,Ve=new gt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function _t(){return P===null?W:1}let z=n;function en(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wo}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),z===null){const k="webgl2";if(z=en(k,E),z===null)throw en(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qe,Ye,Ee,lt,Te,C,T,O,j,J,$,ye,oe,ue,je,ee,pe,Ae,Ce,me,$e,ze,at,U;function se(){qe=new t0(z),qe.init(),ze=new Bm(z,qe),Ye=new Zp(z,qe,e,ze),Ee=new Fm(z,qe),Ye.reverseDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),lt=new s0(z),Te=new Sm,C=new Om(z,qe,Ee,Te,Ye,ze,lt),T=new Kp(y),O=new e0(y),j=new df(z),at=new Yp(z,j),J=new n0(z,j,lt,at),$=new a0(z,J,j,lt),Ce=new r0(z,Ye,C),ee=new jp(Te),ye=new Mm(y,T,O,qe,Ye,at,ee),oe=new $m(y,Te),ue=new wm,je=new Pm(qe),Ae=new qp(y,T,O,Ee,$,u,c),pe=new Nm(y,$,Ye),U=new Zm(z,lt,Ye,Ee),me=new $p(z,qe,lt),$e=new i0(z,qe,lt),lt.programs=ye.programs,y.capabilities=Ye,y.extensions=qe,y.properties=Te,y.renderLists=ue,y.shadowMap=pe,y.state=Ee,y.info=lt}se();const G=new qm(y,z);this.xr=G,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(Y,Q,!1))},this.getSize=function(E){return E.set(Y,Q)},this.setSize=function(E,k,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,Q=k,t.width=Math.floor(E*W),t.height=Math.floor(k*W),B===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Y*W,Q*W).floor()},this.setDrawingBufferSize=function(E,k,B){Y=E,Q=k,W=B,t.width=Math.floor(E*B),t.height=Math.floor(k*B),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,k,B,H){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,k,B,H),Ee.viewport(L.copy(Se).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,k,B,H){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,k,B,H),Ee.scissor(I.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){Ee.setScissorTest(rt=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(E=!0,k=!0,B=!0){let H=0;if(E){let F=!1;if(P!==null){const te=P.texture.format;F=te===Ko||te===jo||te===Zo}if(F){const te=P.texture.type,ce=te===Vn||te===wi||te===Bs||te===fs||te===qo||te===Yo,ge=Ae.getClearColor(),xe=Ae.getClearAlpha(),Le=ge.r,ke=ge.g,_e=ge.b;ce?(g[0]=Le,g[1]=ke,g[2]=_e,g[3]=xe,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Le,x[1]=ke,x[2]=_e,x[3]=xe,z.clearBufferiv(z.COLOR,0,x))}else H|=z.COLOR_BUFFER_BIT}k&&(H|=z.DEPTH_BUFFER_BIT),B&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ue.dispose(),je.dispose(),Te.dispose(),T.dispose(),O.dispose(),$.dispose(),at.dispose(),U.dispose(),ye.dispose(),G.dispose(),G.removeEventListener("sessionstart",dl),G.removeEventListener("sessionend",fl),li.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=lt.autoReset,k=pe.enabled,B=pe.autoUpdate,H=pe.needsUpdate,F=pe.type;se(),lt.autoReset=E,pe.enabled=k,pe.autoUpdate=B,pe.needsUpdate=H,pe.type=F}function le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ne(E){const k=E.target;k.removeEventListener("dispose",Ne),mt(k)}function mt(E){Lt(E),Te.remove(E)}function Lt(E){const k=Te.get(E).programs;k!==void 0&&(k.forEach(function(B){ye.releaseProgram(B)}),E.isShaderMaterial&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,B,H,F,te){k===null&&(k=ft);const ce=F.isMesh&&F.matrixWorld.determinant()<0,ge=Yh(E,k,B,H,F);Ee.setMaterial(H,ce);let xe=B.index,Le=1;if(H.wireframe===!0){if(xe=J.getWireframeAttribute(B),xe===void 0)return;Le=2}const ke=B.drawRange,_e=B.attributes.position;let Je=ke.start*Le,ot=(ke.start+ke.count)*Le;te!==null&&(Je=Math.max(Je,te.start*Le),ot=Math.min(ot,(te.start+te.count)*Le)),xe!==null?(Je=Math.max(Je,0),ot=Math.min(ot,xe.count)):_e!=null&&(Je=Math.max(Je,0),ot=Math.min(ot,_e.count));const ct=ot-Je;if(ct<0||ct===1/0)return;at.setup(F,H,ge,B,xe);let Vt,Qe=me;if(xe!==null&&(Vt=j.get(xe),Qe=$e,Qe.setIndex(Vt)),F.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*_t()),Qe.setMode(z.LINES)):Qe.setMode(z.TRIANGLES);else if(F.isLine){let Me=H.linewidth;Me===void 0&&(Me=1),Ee.setLineWidth(Me*_t()),F.isLineSegments?Qe.setMode(z.LINES):F.isLineLoop?Qe.setMode(z.LINE_LOOP):Qe.setMode(z.LINE_STRIP)}else F.isPoints?Qe.setMode(z.POINTS):F.isSprite&&Qe.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Me=F._multiDrawStarts,Pn=F._multiDrawCounts,et=F._multiDrawCount,dn=xe?j.get(xe).bytesPerElement:1,Ri=Te.get(H).currentProgram.getUniforms();for(let Yt=0;Yt<et;Yt++)Ri.setValue(z,"_gl_DrawID",Yt),Qe.render(Me[Yt]/dn,Pn[Yt])}else if(F.isInstancedMesh)Qe.renderInstances(Je,ct,F.count);else if(B.isInstancedBufferGeometry){const Me=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Pn=Math.min(B.instanceCount,Me);Qe.renderInstances(Je,ct,Pn)}else Qe.render(Je,ct)};function nt(E,k,B){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=Xt,E.needsUpdate=!0,qs(E,k,B),E.side=si,E.needsUpdate=!0,qs(E,k,B),E.side=Wt):qs(E,k,B)}this.compile=function(E,k,B=null){B===null&&(B=E),p=je.get(B),p.init(k),v.push(p),B.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==B&&E.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const H=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const te=F.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){const ge=te[ce];nt(ge,B,F),H.add(ge)}else nt(te,B,F),H.add(te)}),v.pop(),p=null,H},this.compileAsync=function(E,k,B=null){const H=this.compile(E,k,B);return new Promise(F=>{function te(){if(H.forEach(function(ce){Te.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){F(E);return}setTimeout(te,10)}qe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let hn=null;function Cn(E){hn&&hn(E)}function dl(){li.stop()}function fl(){li.start()}const li=new Mh;li.setAnimationLoop(Cn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(E){hn=E,G.setAnimationLoop(E),E===null?li.stop():li.start()},G.addEventListener("sessionstart",dl),G.addEventListener("sessionend",fl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(k),k=G.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,k,P),p=je.get(E,v.length),p.init(k),v.push(p),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ve),m=ue.get(E,_.length),m.init(),_.push(m),G.enabled===!0&&G.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&sa(te,k,-1/0,y.sortObjects)}sa(E,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,fe),Ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ze&&Ae.addToRenderList(m,E),this.info.render.frame++,ne===!0&&ee.beginShadows();const B=p.state.shadowsArray;pe.render(B,E,k),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(p.setupLights(),k.isArrayCamera){const te=k.cameras;if(F.length>0)for(let ce=0,ge=te.length;ce<ge;ce++){const xe=te[ce];pl(H,F,E,xe)}Ze&&Ae.render(E);for(let ce=0,ge=te.length;ce<ge;ce++){const xe=te[ce];ul(m,E,xe,xe.viewport)}}else F.length>0&&pl(H,F,E,k),Ze&&Ae.render(E),ul(m,E,k);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,k),at.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function sa(E,k,B,H){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){H&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);const ce=$.update(E),ge=E.material;ge.visible&&m.push(E,ce,ge,B,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const ce=$.update(E),ge=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ve.copy(ce.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(ge)){const xe=ce.groups;for(let Le=0,ke=xe.length;Le<ke;Le++){const _e=xe[Le],Je=ge[_e.materialIndex];Je&&Je.visible&&m.push(E,ce,Je,B,Ve.z,_e)}}else ge.visible&&m.push(E,ce,ge,B,Ve.z,null)}}const te=E.children;for(let ce=0,ge=te.length;ce<ge;ce++)sa(te[ce],k,B,H)}function ul(E,k,B,H){const F=E.opaque,te=E.transmissive,ce=E.transparent;p.setupLightsView(B),ne===!0&&ee.setGlobalState(y.clippingPlanes,B),H&&Ee.viewport(L.copy(H)),F.length>0&&Xs(F,k,B),te.length>0&&Xs(te,k,B),ce.length>0&&Xs(ce,k,B),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function pl(E,k,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ti(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Ws:Vn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const te=p.state.transmissionRenderTarget[H.id],ce=H.viewport||L;te.setSize(ce.z,ce.w);const ge=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(V),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&Ae.render(B);const xe=y.toneMapping;y.toneMapping=ti;const Le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&ee.setGlobalState(y.clippingPlanes,H),Xs(E,B,H),C.updateMultisampleRenderTarget(te),C.updateRenderTargetMipmap(te),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let _e=0,Je=k.length;_e<Je;_e++){const ot=k[_e],ct=ot.object,Vt=ot.geometry,Qe=ot.material,Me=ot.group;if(Qe.side===Wt&&ct.layers.test(H.layers)){const Pn=Qe.side;Qe.side=Xt,Qe.needsUpdate=!0,ml(ct,B,H,Vt,Qe,Me),Qe.side=Pn,Qe.needsUpdate=!0,ke=!0}}ke===!0&&(C.updateMultisampleRenderTarget(te),C.updateRenderTargetMipmap(te))}y.setRenderTarget(ge),y.setClearColor(V,X),Le!==void 0&&(H.viewport=Le),y.toneMapping=xe}function Xs(E,k,B){const H=k.isScene===!0?k.overrideMaterial:null;for(let F=0,te=E.length;F<te;F++){const ce=E[F],ge=ce.object,xe=ce.geometry,Le=H===null?ce.material:H,ke=ce.group;ge.layers.test(B.layers)&&ml(ge,k,B,xe,Le,ke)}}function ml(E,k,B,H,F,te){E.onBeforeRender(y,k,B,H,F,te),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,k,B,H,E,te),F.transparent===!0&&F.side===Wt&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,y.renderBufferDirect(B,k,H,F,E,te),F.side=si,F.needsUpdate=!0,y.renderBufferDirect(B,k,H,F,E,te),F.side=Wt):y.renderBufferDirect(B,k,H,F,E,te),E.onAfterRender(y,k,B,H,F,te)}function qs(E,k,B){k.isScene!==!0&&(k=ft);const H=Te.get(E),F=p.state.lights,te=p.state.shadowsArray,ce=F.state.version,ge=ye.getParameters(E,F.state,te,k,B),xe=ye.getProgramCacheKey(ge);let Le=H.programs;H.environment=E.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(E.isMeshStandardMaterial?O:T).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Ne),Le=new Map,H.programs=Le);let ke=Le.get(xe);if(ke!==void 0){if(H.currentProgram===ke&&H.lightsStateVersion===ce)return xl(E,ge),ke}else ge.uniforms=ye.getUniforms(E),E.onBeforeCompile(ge,y),ke=ye.acquireProgram(ge,xe),Le.set(xe,ke),H.uniforms=ge.uniforms;const _e=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(_e.clippingPlanes=ee.uniform),xl(E,ge),H.needsLights=Zh(E),H.lightsStateVersion=ce,H.needsLights&&(_e.ambientLightColor.value=F.state.ambient,_e.lightProbe.value=F.state.probe,_e.directionalLights.value=F.state.directional,_e.directionalLightShadows.value=F.state.directionalShadow,_e.spotLights.value=F.state.spot,_e.spotLightShadows.value=F.state.spotShadow,_e.rectAreaLights.value=F.state.rectArea,_e.ltc_1.value=F.state.rectAreaLTC1,_e.ltc_2.value=F.state.rectAreaLTC2,_e.pointLights.value=F.state.point,_e.pointLightShadows.value=F.state.pointShadow,_e.hemisphereLights.value=F.state.hemi,_e.directionalShadowMap.value=F.state.directionalShadowMap,_e.directionalShadowMatrix.value=F.state.directionalShadowMatrix,_e.spotShadowMap.value=F.state.spotShadowMap,_e.spotLightMatrix.value=F.state.spotLightMatrix,_e.spotLightMap.value=F.state.spotLightMap,_e.pointShadowMap.value=F.state.pointShadowMap,_e.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=ke,H.uniformsList=null,ke}function gl(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Ur.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function xl(E,k){const B=Te.get(E);B.outputColorSpace=k.outputColorSpace,B.batching=k.batching,B.batchingColor=k.batchingColor,B.instancing=k.instancing,B.instancingColor=k.instancingColor,B.instancingMorph=k.instancingMorph,B.skinning=k.skinning,B.morphTargets=k.morphTargets,B.morphNormals=k.morphNormals,B.morphColors=k.morphColors,B.morphTargetsCount=k.morphTargetsCount,B.numClippingPlanes=k.numClippingPlanes,B.numIntersection=k.numClipIntersection,B.vertexAlphas=k.vertexAlphas,B.vertexTangents=k.vertexTangents,B.toneMapping=k.toneMapping}function Yh(E,k,B,H,F){k.isScene!==!0&&(k=ft),C.resetTextureUnits();const te=k.fog,ce=H.isMeshStandardMaterial?k.environment:null,ge=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xs,xe=(H.isMeshStandardMaterial?O:T).get(H.envMap||ce),Le=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ke=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_e=!!B.morphAttributes.position,Je=!!B.morphAttributes.normal,ot=!!B.morphAttributes.color;let ct=ti;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ct=y.toneMapping);const Vt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qe=Vt!==void 0?Vt.length:0,Me=Te.get(H),Pn=p.state.lights;if(ne===!0&&(ve===!0||E!==M)){const tn=E===M&&H.id===b;ee.setState(H,E,tn)}let et=!1;H.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Pn.state.version||Me.outputColorSpace!==ge||F.isBatchedMesh&&Me.batching===!1||!F.isBatchedMesh&&Me.batching===!0||F.isBatchedMesh&&Me.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Me.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Me.instancing===!1||!F.isInstancedMesh&&Me.instancing===!0||F.isSkinnedMesh&&Me.skinning===!1||!F.isSkinnedMesh&&Me.skinning===!0||F.isInstancedMesh&&Me.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Me.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Me.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Me.instancingMorph===!1&&F.morphTexture!==null||Me.envMap!==xe||H.fog===!0&&Me.fog!==te||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==Le||Me.vertexTangents!==ke||Me.morphTargets!==_e||Me.morphNormals!==Je||Me.morphColors!==ot||Me.toneMapping!==ct||Me.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Me.__version=H.version);let dn=Me.currentProgram;et===!0&&(dn=qs(H,k,F));let Ri=!1,Yt=!1,bs=!1;const ht=dn.getUniforms(),_n=Me.uniforms;if(Ee.useProgram(dn.program)&&(Ri=!0,Yt=!0,bs=!0),H.id!==b&&(b=H.id,Yt=!0),Ri||M!==E){Ee.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),Od(ae),Bd(ae),ht.setValue(z,"projectionMatrix",ae)):ht.setValue(z,"projectionMatrix",E.projectionMatrix),ht.setValue(z,"viewMatrix",E.matrixWorldInverse);const Gn=ht.map.cameraPosition;Gn!==void 0&&Gn.setValue(z,De.setFromMatrixPosition(E.matrixWorld)),Ye.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Yt=!0,bs=!0)}if(F.isSkinnedMesh){ht.setOptional(z,F,"bindMatrix"),ht.setOptional(z,F,"bindMatrixInverse");const tn=F.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ht.setValue(z,"boneTexture",tn.boneTexture,C))}F.isBatchedMesh&&(ht.setOptional(z,F,"batchingTexture"),ht.setValue(z,"batchingTexture",F._matricesTexture,C),ht.setOptional(z,F,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",F._indirectTexture,C),ht.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",F._colorsTexture,C));const ws=B.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&Ce.update(F,B,dn),(Yt||Me.receiveShadow!==F.receiveShadow)&&(Me.receiveShadow=F.receiveShadow,ht.setValue(z,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_n.envMap.value=xe,_n.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(_n.envMapIntensity.value=k.environmentIntensity),Yt&&(ht.setValue(z,"toneMappingExposure",y.toneMappingExposure),Me.needsLights&&$h(_n,bs),te&&H.fog===!0&&oe.refreshFogUniforms(_n,te),oe.refreshMaterialUniforms(_n,H,W,Q,p.state.transmissionRenderTarget[E.id]),Ur.upload(z,gl(Me),_n,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ur.upload(z,gl(Me),_n,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(z,"center",F.center),ht.setValue(z,"modelViewMatrix",F.modelViewMatrix),ht.setValue(z,"normalMatrix",F.normalMatrix),ht.setValue(z,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const tn=H.uniformsGroups;for(let Gn=0,Wn=tn.length;Gn<Wn;Gn++){const _l=tn[Gn];U.update(_l,dn),U.bind(_l,dn)}}return dn}function $h(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Zh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,B){Te.get(E.texture).__webglTexture=k,Te.get(E.depthTexture).__webglTexture=B;const H=Te.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const B=Te.get(E);B.__webglFramebuffer=k,B.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,B=0){P=E,A=k,w=B;let H=!0,F=null,te=!1,ce=!1;if(E){const xe=Te.get(E);if(xe.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(z.FRAMEBUFFER,null),H=!1;else if(xe.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(xe.__hasExternalTextures)C.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const _e=E.depthTexture;if(xe.__boundDepthTexture!==_e){if(_e!==null&&Te.has(_e)&&(E.width!==_e.image.width||E.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ce=!0);const ke=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?F=ke[k][B]:F=ke[k],te=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?F=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?F=ke[B]:F=ke,L.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else L.copy(Se).multiplyScalar(W).floor(),I.copy(He).multiplyScalar(W).floor(),N=rt;if(Ee.bindFramebuffer(z.FRAMEBUFFER,F)&&H&&Ee.drawBuffers(E,F),Ee.viewport(L),Ee.scissor(I),Ee.setScissorTest(N),te){const xe=Te.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,B)}else if(ce){const xe=Te.get(E.texture),Le=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,B||0,Le)}b=-1},this.readRenderTargetPixels=function(E,k,B,H,F,te,ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){Ee.bindFramebuffer(z.FRAMEBUFFER,ge);try{const xe=E.texture,Le=xe.format,ke=xe.type;if(!Ye.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-H&&B>=0&&B<=E.height-F&&z.readPixels(k,B,H,F,ze.convert(Le),ze.convert(ke),te)}finally{const xe=P!==null?Te.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,k,B,H,F,te,ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){const xe=E.texture,Le=xe.format,ke=xe.type;if(!Ye.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-H&&B>=0&&B<=E.height-F){Ee.bindFramebuffer(z.FRAMEBUFFER,ge);const _e=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_e),z.bufferData(z.PIXEL_PACK_BUFFER,te.byteLength,z.STREAM_READ),z.readPixels(k,B,H,F,ze.convert(Le),ze.convert(ke),0);const Je=P!==null?Te.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,Je);const ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zd(z,ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_e),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,te),z.deleteBuffer(_e),z.deleteSync(ot),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,B=0){E.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-B),F=Math.floor(E.image.width*H),te=Math.floor(E.image.height*H),ce=k!==null?k.x:0,ge=k!==null?k.y:0;C.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,B,0,0,ce,ge,F,te),Ee.unbindTexture()},this.copyTextureToTexture=function(E,k,B=null,H=null,F=0){E.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],k=arguments[2],F=arguments[3]||0,B=null);let te,ce,ge,xe,Le,ke,_e,Je,ot;const ct=E.isCompressedTexture?E.mipmaps[F]:E.image;B!==null?(te=B.max.x-B.min.x,ce=B.max.y-B.min.y,ge=B.isBox3?B.max.z-B.min.z:1,xe=B.min.x,Le=B.min.y,ke=B.isBox3?B.min.z:0):(te=ct.width,ce=ct.height,ge=ct.depth||1,xe=0,Le=0,ke=0),H!==null?(_e=H.x,Je=H.y,ot=H.z):(_e=0,Je=0,ot=0);const Vt=ze.convert(k.format),Qe=ze.convert(k.type);let Me;k.isData3DTexture?(C.setTexture3D(k,0),Me=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Me=z.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Me=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const Pn=z.getParameter(z.UNPACK_ROW_LENGTH),et=z.getParameter(z.UNPACK_IMAGE_HEIGHT),dn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ri=z.getParameter(z.UNPACK_SKIP_ROWS),Yt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Le),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ke);const bs=E.isDataArrayTexture||E.isData3DTexture,ht=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const _n=Te.get(E),ws=Te.get(k),tn=Te.get(_n.__renderTarget),Gn=Te.get(ws.__renderTarget);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,tn.__webglFramebuffer),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<ge;Wn++)bs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,F,ke+Wn),E.isDepthTexture?(ht&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(k).__webglTexture,F,ot+Wn),z.blitFramebuffer(xe,Le,te,ce,_e,Je,te,ce,z.DEPTH_BUFFER_BIT,z.NEAREST)):ht?z.copyTexSubImage3D(Me,F,_e,Je,ot+Wn,xe,Le,te,ce):z.copyTexSubImage2D(Me,F,_e,Je,ot+Wn,xe,Le,te,ce);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Me,F,_e,Je,ot,te,ce,ge,Vt,Qe,ct.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Me,F,_e,Je,ot,te,ce,ge,Vt,ct.data):z.texSubImage3D(Me,F,_e,Je,ot,te,ce,ge,Vt,Qe,ct):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,_e,Je,te,ce,Vt,Qe,ct.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,_e,Je,ct.width,ct.height,Vt,ct.data):z.texSubImage2D(z.TEXTURE_2D,F,_e,Je,te,ce,Vt,Qe,ct);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,et),z.pixelStorei(z.UNPACK_SKIP_PIXELS,dn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ri),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Yt),F===0&&k.generateMipmaps&&z.generateMipmap(Me),Ee.unbindTexture()},this.copyTextureToTexture3D=function(E,k,B=null,H=null,F=0){return E.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,E=arguments[2],k=arguments[3],F=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,B,H,F)},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Ee.unbindTexture()},this.resetState=function(){A=0,w=0,P=null,Ee.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class tl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Km extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Jm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new D;class Br{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zr extends ai{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gi;const Cs=new D,Wi=new D,Xi=new D,qi=new Ie,Ps=new Ie,Rh=new tt,pr=new D,Ls=new D,mr=new D,mc=new Ie,Na=new Ie,gc=new Ie;class nl extends Tt{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jm(t,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Br(n,3,0,!1)),Gi.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Gi,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Rh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;gr(pr.set(-.5,-.5,0),Xi,a,Wi,s,r),gr(Ls.set(.5,-.5,0),Xi,a,Wi,s,r),gr(mr.set(.5,.5,0),Xi,a,Wi,s,r),mc.set(0,0),Na.set(1,0),gc.set(1,1);let o=e.ray.intersectTriangle(pr,Ls,mr,!1,Cs);if(o===null&&(gr(Ls.set(-.5,.5,0),Xi,a,Wi,s,r),Na.set(0,1),o=e.ray.intersectTriangle(pr,mr,Ls,!1,Cs),o===null))return;const c=e.ray.origin.distanceTo(Cs);c<e.near||c>e.far||t.push({distance:c,point:Cs.clone(),uv:on.getInterpolation(Cs,pr,Ls,mr,mc,Na,gc,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gr(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*qi.x-s*qi.y,Ps.y=s*qi.x+r*qi.y):Ps.copy(qi),i.copy(e),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Rh)}class Qm extends Ut{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,h=Qt,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xc extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new tt,_c=new tt,xr=[],vc=new Ai,eg=new tt,Is=new Be,Ds=new vs;class Nr extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),vc.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(vc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Ds.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),_c.multiplyMatrices(n,Yi),Is.matrixWorld=_c,Is.raycast(e,xr);for(let a=0,o=xr.length;a<o;a++){const c=xr[a];c.instanceId=r,c.object=this,t.push(c)}xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(s*this.count),s,this.count,$o,wn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ch extends ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hr=new D,Vr=new D,yc=new tt,Us=new uh,_r=new vs,ka=new D,Mc=new D;class tg extends Tt{constructor(e=new Pt,t=new Ch){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hr.fromBufferAttribute(t,s-1),Vr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hr.distanceTo(Vr);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;yc.copy(s).invert(),Us.copy(e.ray).applyMatrix4(yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){const p=h.getX(x),_=h.getX(x+1),v=vr(this,e,Us,c,p,_);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(u),p=vr(this,e,Us,c,x,m);p&&t.push(p)}}else{const u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){const p=vr(this,e,Us,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=vr(this,e,Us,c,g-1,u);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function vr(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Hr.fromBufferAttribute(a,s),Vr.fromBufferAttribute(a,r),t.distanceSqToSegment(Hr,Vr,ka,Mc)>n)return;ka.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ka);if(!(c<e.near||c>e.far))return{distance:c,point:Mc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Ph extends Ut{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class il extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new D,h=new Ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const u=n+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class En extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let g=0;const x=[],m=n/2;let p=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(u,2));function _(){const y=new D,R=new D;let A=0;const w=(t-e)/n;for(let P=0;P<=r;P++){const b=[],M=P/r,L=M*(t-e)+e;for(let I=0;I<=s;I++){const N=I/s,V=N*c+o,X=Math.sin(V),Y=Math.cos(V);R.x=L*X,R.y=-M*n+m,R.z=L*Y,d.push(R.x,R.y,R.z),y.set(X,w,Y).normalize(),f.push(y.x,y.y,y.z),u.push(N,1-M),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const M=x[b][P],L=x[b+1][P],I=x[b+1][P+1],N=x[b][P+1];(e>0||b!==0)&&(h.push(M,L,N),A+=3),(t>0||b!==r-1)&&(h.push(L,I,N),A+=3)}l.addGroup(p,A,0),p+=A}function v(y){const R=g,A=new Ie,w=new D;let P=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),g++;const L=g;for(let I=0;I<=s;I++){const V=I/s*c+o,X=Math.cos(V),Y=Math.sin(V);w.x=b*Y,w.y=m*M,w.z=b*X,d.push(w.x,w.y,w.z),f.push(0,M,0),A.x=X*.5+.5,A.y=Y*.5*M+.5,u.push(A.x,A.y),g++}for(let I=0;I<s;I++){const N=R+I,V=L+I;y===!0?h.push(V,V+1,N):h.push(V+1,V,N),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sl extends En{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new sl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jr extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const v=new D,y=new D,R=new D;for(let A=0;A<t.length;A+=3)u(t[A+0],v),u(t[A+1],y),u(t[A+2],R),c(v,y,R,_)}function c(_,v,y,R){const A=R+1,w=[];for(let P=0;P<=A;P++){w[P]=[];const b=_.clone().lerp(y,P/A),M=v.clone().lerp(y,P/A),L=A-P;for(let I=0;I<=L;I++)I===0&&P===A?w[P][I]=b:w[P][I]=b.clone().lerp(M,I/L)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const M=Math.floor(b/2);b%2===0?(f(w[P][M+1]),f(w[P+1][M]),f(w[P][M])):(f(w[P][M+1]),f(w[P+1][M+1]),f(w[P+1][M]))}}function l(_){const v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(y,1-R)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const v=a[_+0],y=a[_+2],R=a[_+4],A=Math.max(v,y,R),w=Math.min(v,y,R);A>.9&&w<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,v){const y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){const _=new D,v=new D,y=new D,R=new D,A=new Ie,w=new Ie,P=new Ie;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),A.set(a[M+0],a[M+1]),w.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(_).add(v).add(y).divideScalar(3);const L=m(R);x(A,M+0,_,L),x(w,M+2,v,L),x(P,M+4,y,L)}}function x(_,v,y,R){R<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.vertices,e.indices,e.radius,e.details)}}class rl extends jr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rl(e.radius,e.detail)}}class al extends jr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new al(e.radius,e.detail)}}class Hs extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=e;const f=(t-e)/s,u=new D,g=new Ie;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const _=p+m,v=_,y=_+n+1,R=_+n+2,A=_+1;o.push(v,y,A),o.push(y,R,A)}}this.setIndex(o),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ol extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new D,f=new D,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const _=[],v=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const A=R/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(A+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const v=h[p][_+1],y=h[p][_],R=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&u.push(v,y,A),(p!==n-1||c<Math.PI)&&u.push(y,R,A)}this.setIndex(u),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lh extends ai{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class An extends ai{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ll extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ng extends ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fa=new tt,Sc=new D,bc=new D;class ig{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sc),bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bc),t.updateMatrixWorld(),Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sg extends ig{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wc extends ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new sg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rg extends ll{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);const Tc=Math.PI*2;function Kr(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const de=(i,e,t)=>i<e?e:i>t?t:i,ag=(i,e,t)=>i+(e-i)*t,Mt=(i,e,t,n)=>ag(i,e,1-Math.exp(-t*n));function Ki(i){return i=(i+Math.PI)%Tc,i<0&&(i+=Tc),i-Math.PI}function Bn(i,e,t,n){return i+Ki(e-i)*(1-Math.exp(-t*n))}function Sn(i,e){return e[Math.floor(i()*e.length)%e.length]}function yr(i,e,t="0"){return String(i).padStart(e,t)}function Kt(i){return"$"+Math.floor(i).toLocaleString("en-US")}const ms=80,Mr=32,Ec=8,yn=[-320,-240,-160,-80,0,80,160,240,320],Tn={minX:-330,maxX:330,minZ:-330,maxZ:330},zn={minX:428,maxX:772,minZ:-336,maxZ:336},Sr={minX:-258,maxX:182,minZ:329,maxZ:374},Qi={minX:-134,maxX:-106,minZ:329,maxZ:386},za={minX:326,maxX:432,halfW:8.4},Xe={minX:-390,maxX:840,minZ:-410,maxZ:430},og={x:-112,z:-94,heading:Math.PI},lg={x:-112,z:-68,heading:Math.PI},cg={x:-120,z:-88,heading:Math.PI/2};function Jr(i,e){return{x:(i-3.5)*ms,z:(e-3.5)*ms}}function hg(i,e){const t=(i-3.5)*ms,n=(e-3.5)*ms;return{minX:t-Mr,maxX:t+Mr,minZ:n-Mr,maxZ:n+Mr}}function Ih(i,e){return{i:Math.max(0,Math.min(7,Math.floor((i+320)/ms))),j:Math.max(0,Math.min(7,Math.floor((e+320)/ms)))}}function as(i,e){return i>=Tn.minX&&i<=Tn.maxX&&e>=Tn.minZ&&e<=Tn.maxZ}function gs(i,e){return i>=Sr.minX&&i<=Sr.maxX&&e>=Sr.minZ&&e<=Sr.maxZ}function Qr(i,e){return i>=Qi.minX&&i<=Qi.maxX&&e>=Qi.minZ&&e<=Qi.maxZ}function Ms(i,e){return i>=za.minX&&i<=za.maxX&&Math.abs(e)<=za.halfW}function ea(i,e){return i>=zn.minX&&i<=zn.maxX&&e>=zn.minZ&&e<=zn.maxZ}function yt(i,e){return as(i,e)||gs(i,e)||Qr(i,e)||Ms(i,e)||ea(i,e)}function Dh(i,e){if(!as(i,e))return!1;for(const t of yn)if(Math.abs(i-t)<=Ec&&Math.abs(e)<=324||Math.abs(e-t)<=Ec&&Math.abs(i)<=324)return!0;return!1}function Uh(i,e){return ea(i,e)?Math.abs(e)<=7&&i>=426&&i<=762||Math.abs(i-670)<=6&&e>=-232&&e<=232||Math.abs(e+160)<=5&&i>=560&&i<=670||Math.abs(e-170)<=5&&i>=560&&i<=670:!1}function dg(i,e){return Dh(i,e)||Uh(i,e)||Ms(i,e)}function xt(i,e){return Ms(i,e)?.08:Qr(i,e)&&i>=Qi.minX&&i<=Qi.maxX&&e>=329&&e<=386?.16:as(i,e)?e>325&&gs(i,e)?.14:Dh(i,e)?.03:.14:gs(i,e)?.13:ea(i,e)?Uh(i,e)?.06:.08:-.55}function Fo(i,e){if(!yt(i,e))return"water";if(Ms(i,e)||dg(i,e))return"road";if(Qr(i,e))return"wood";if(gs(i,e))return"sand";if(ea(i,e))return"grass";const{i:t,j:n}=Ih(i,e);return t===2&&n===3||t===6&&n===4?"grass":"lot"}function Nh(i,e){if(Ms(i,e)||i>330&&i<426&&Math.abs(e)<30)return"Riverside Bridge";if(i>=zn.minX)return i>590&&e>90?"Briar Farmlands":i>590?"Briar County":"Riverside Fields";if(i>182&&i<330&&e>320||gs(i,e)||as(i,e)&&e>312&&i>=168&&i<=330)return"Sunset Beach";if(Qr(i,e)||as(i,e)&&e>312&&i<=168)return"Harbor Docks";if(as(i,e)){const{i:t,j:n}=Ih(i,e);return n>=6&&t<=5?"Harbor District":t<=1&&n<=5?"Maple Heights":n<=1&&t>=2&&t<=4?"Market District":n<=1&&t>=5?"Northside":t>=3&&t<=5&&n>=2&&n<=5?"Downtown":t>=6&&n>=4?"Eastside":"Midtown"}return"Brickhaven"}function br(i,e,t){const n=hg(i,e),s=1.75,r=[[n.minX-s,n.minZ-s],[n.maxX+s,n.minZ-s],[n.maxX+s,n.maxZ+s],[n.minX-s,n.maxZ+s]];return{x:r[t][0],z:r[t][1]}}const kh="brickhaven_settings_v1",Fh="brickhaven_save_v1",Ac={master:.8,music:.35,sfx:.8,sens:1,quality:"medium",touch:"auto",invertY:!1,showFps:!1,name:""};function fg(){try{const i=JSON.parse(localStorage.getItem(kh)||"{}");return{...Ac,...i}}catch{return{...Ac}}}function ug(i){try{localStorage.setItem(kh,JSON.stringify(i))}catch{}}function Rc(){try{const i=JSON.parse(localStorage.getItem(Fh)||"null");return!i||i.version!==1?null:i}catch{return null}}function pg(i){try{return localStorage.setItem(Fh,JSON.stringify({version:1,savedAt:Date.now(),...i})),!0}catch{return!1}}const mg=8;function ta(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function na(i,{repeat:e=!0,aniso:t=1}={}){const n=new Ph(i);return n.colorSpace=Ot,e&&(n.wrapS=Os,n.wrapT=Os),n.anisotropy=t,n.magFilter=gn,n.minFilter=Qn,n.generateMipmaps=!0,n}function ii(i,e,t,n,s,r,a=1,o=3,c=.35){for(let l=0;l<s;l++){i.globalAlpha=c*(.4+n()*.6),i.fillStyle=r[Math.floor(n()*r.length)];const h=a+n()*(o-a);i.fillRect(n()*e,n()*t,h,h)}i.globalAlpha=1}function gg(i,e,t,n){i.fillStyle="#5d8a3f",i.fillRect(0,0,e,t);for(let s=0;s<260;s++){i.fillStyle=["#6d9c48","#507d35","#7cab51","#486f2f"][s%4],i.globalAlpha=.6;const r=n()*e,a=n()*t;i.fillRect(r,a,2,4+n()*5)}i.globalAlpha=1}function xg(i,e,t,n){i.fillStyle="#3c4047",i.fillRect(0,0,e,t),ii(i,e,t,n,1600,["#555a62","#2d3036","#484c53","#696e74"],1,2.4,.5),i.strokeStyle="rgba(25,27,31,0.35)",i.lineWidth=2,i.beginPath(),i.moveTo(10,t*.2),i.lineTo(e*.6,t*.24),i.stroke()}function _g(i,e,t,n){i.fillStyle="#bdb5a5",i.fillRect(0,0,e,t),ii(i,e,t,n,900,["#d0c9bb","#a9a191","#c7bfb0","#9c9486"],1,2.5,.5),i.strokeStyle="rgba(105,98,86,0.55)",i.lineWidth=2;for(let s=0;s<=2;s++)i.beginPath(),i.moveTo(s*e/2,0),i.lineTo(s*e/2,t),i.stroke(),i.beginPath(),i.moveTo(0,s*t/2),i.lineTo(e,s*t/2),i.stroke()}function vg(i,e,t,n){i.fillStyle="#e3c88c",i.fillRect(0,0,e,t),ii(i,e,t,n,1200,["#f1dca8","#d2b478","#ecd49b","#c9aa6d"],1,3,.45),i.strokeStyle="rgba(180,150,95,0.25)",i.lineWidth=2;for(let s=0;s<4;s++){i.beginPath();for(let r=0;r<=e;r+=8)i.lineTo(r,s*32+Math.sin(r*.12+s)*5+8);i.stroke()}}function yg(i,e,t,n){i.fillStyle="#4d5157",i.fillRect(0,0,e,t),ii(i,e,t,n,500,["#666b71","#393c41","#5b6067","#747980"],1,3,.55),i.strokeStyle="rgba(30,32,36,0.35)",i.lineWidth=2,i.strokeRect(2,2,e-4,t-4)}function Mg(i,e,t,n){const s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#17617e"),s.addColorStop(.5,"#1e7c9b"),s.addColorStop(1,"#17617e"),i.fillStyle=s,i.fillRect(0,0,e,t);for(let r=0;r<26;r++){i.strokeStyle=r%3===0?"rgba(190,240,245,0.30)":"rgba(10,60,84,0.30)",i.lineWidth=1.5+n()*2;const a=n()*t,o=n()*e,c=14+n()*40;i.beginPath(),i.moveTo(o-c/2,a),i.quadraticCurveTo(o-c/4,a-4,o,a),i.quadraticCurveTo(o+c/4,a+4,o+c/2,a),i.stroke()}}function Sg(i,e,t){i.fillStyle="#6f8538",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=16)i.fillStyle="#8ea146",i.fillRect(0,n,e,8),i.fillStyle="#5b7030",i.fillRect(0,n+8,e,4);for(let n=0;n<e;n+=32)i.fillStyle="rgba(50,66,30,0.3)",i.fillRect(n,0,3,t)}function bg(i,e,t,n){i.fillStyle="#8c5e3c",i.fillRect(0,0,e,t);for(let s=0;s<e;s+=16)i.fillStyle=s%32===0?"#966745":"#7e5234",i.fillRect(s,0,15,t),i.fillStyle="rgba(45,25,12,0.45)",i.fillRect(s+15,0,1,t);ii(i,e,t,n,200,["#6f472c","#a27650"],1,8,.25)}function Oa(i,e,t,n,s,r,a={}){const{frame:o="#d9d4c8",glassA:c="#1f4a63",glassB:l="#3f7d99",litChance:h=.18,sill:d=!0}=a;i.fillStyle=o,i.fillRect(e-4,t-4,n+8,s+8);const f=i.createLinearGradient(e,t,e+n,t+s);f.addColorStop(0,l),f.addColorStop(.55,c),f.addColorStop(1,"#122c3d"),i.fillStyle=f,i.fillRect(e,t,n,s),r()<h?(i.fillStyle="rgba(255,208,120,0.72)",i.fillRect(e+3,t+3,n-6,s-6)):(i.fillStyle="rgba(255,196,130,0.22)",i.beginPath(),i.moveTo(e+4,t+s*.65),i.lineTo(e+n*.6,t+2),i.lineTo(e+n-4,t+2),i.lineTo(e+4,t+s-4),i.closePath(),i.fill()),i.fillStyle="rgba(16,30,40,0.65)",i.fillRect(e+n/2-1.5,t,3,s),i.fillRect(e,t+s*.48,n,3),d&&(i.fillStyle="rgba(70,66,58,0.6)",i.fillRect(e-6,t+s+4,n+12,4))}function wg(i,e,t){const s=ta(256,256),r=s.getContext("2d"),a=256/2;if(i==="glass"){r.fillStyle="#112b40",r.fillRect(0,0,256,256);for(let o=0;o<2;o++)for(let c=0;c<2;c++){const l=c*a+8,h=o*a+10,d=a-16,f=a-24,u=r.createLinearGradient(l,h,l+d,h+f);e()<.13?(u.addColorStop(0,"#ffd489"),u.addColorStop(1,"#d8964a")):(u.addColorStop(0,"#4f93b5"),u.addColorStop(.45,"#245a7d"),u.addColorStop(1,"#10324c")),r.fillStyle=u,r.fillRect(l,h,d,f),r.fillStyle="rgba(255,255,255,0.12)",r.beginPath(),r.moveTo(l,h+f*.7),r.lineTo(l+d*.65,h),r.lineTo(l+d,h),r.lineTo(l,h+f),r.closePath(),r.fill(),r.fillStyle="#9fb2bf",r.fillRect(l+d/2-2,h,4,f)}r.fillStyle="#a9b7c2";for(let o=0;o<=2;o++)r.fillRect(o*a-4,0,8,256);r.fillStyle="#0c2235";for(let o=0;o<=2;o++)r.fillRect(0,o*a-5,256,10)}else if(i==="office"){r.fillStyle="#b3a894",r.fillRect(0,0,256,256),ii(r,256,256,e,300,["#c3b9a6","#9f9480","#bcb19d"],1,3,.4);for(let o=0;o<2;o++)for(let c=0;c<2;c++)Oa(r,c*a+30,o*a+26,a-60,a-62,e,{frame:"#8c8272",litChance:.2});r.fillStyle="rgba(90,82,70,0.45)";for(let o=0;o<3;o++)r.fillRect(0,o*a-2,256,4)}else if(i==="brick"){r.fillStyle="#964b3b",r.fillRect(0,0,256,256);for(let o=0;o<256;o+=10){r.fillStyle="rgba(220,190,170,0.16)",r.fillRect(0,o,256,2);for(let c=o/10%2*14;c<256;c+=28)r.fillStyle="rgba(70,30,24,0.22)",r.fillRect(c,o,2,10),e()<.25&&(r.fillStyle="rgba(190,110,80,0.25)",r.fillRect(c+2,o+2,24,8))}for(let o=0;o<2;o++)for(let c=0;c<2;c++){const l=c*a+32,h=o*a+28,d=a-64,f=a-66;r.fillStyle="#d8c9ad",r.fillRect(l-8,h-8,d+16,f+16),Oa(r,l,h,d,f,e,{frame:"#3a2e29",litChance:.15,sill:!1}),r.fillStyle="#e5d8c0",r.fillRect(l-12,h+f+8,d+24,7)}}else if(i.startsWith("stucco")){const o={stuccoA:["#e3cfaa","#f0e0c0","#b79c72"],stuccoB:["#cf8166","#e3a086","#9e5a44"],stuccoC:["#9bb7c4","#b7ced8","#6f8c9a"],stuccoD:["#a8c19d","#c1d6b8","#7e9976"]}[i];r.fillStyle=o[0],r.fillRect(0,0,256,256),ii(r,256,256,e,320,[o[1],o[2],o[0]],1,4,.35);for(let c=0;c<2;c++)for(let l=0;l<2;l++){r.fillStyle=o[2],r.fillRect(l*a,c*a+a-6,a,6);const h=l*a+34,d=c*a+26,f=a-68,u=a-64;r.fillStyle="#f3ead8",r.fillRect(h-7,d-7,f+14,u+14),Oa(r,h,d,f,u,e,{frame:"#6d533f",glassA:"#24475b",glassB:"#5b91a8",litChance:.16,sill:!1}),r.fillStyle=o[2],r.fillRect(h-22,d,13,u),r.fillRect(h+f+9,d,13,u),r.fillStyle="#f1e3c8",r.fillRect(h-10,d+u+7,f+20,6)}}else if(i==="warehouse"){r.fillStyle="#7c8b93",r.fillRect(0,0,256,256);for(let o=0;o<256;o+=12)r.fillStyle=o%24===0?"#8d9ba3":"#6c7b84",r.fillRect(o,0,7,256),r.fillStyle="rgba(35,45,52,0.3)",r.fillRect(o+7,0,2,256);r.fillStyle="#55646c",r.fillRect(0,0,256,20),r.fillRect(0,240,256,16);for(let o=0;o<2;o++){const c=o*a+16,l=30,h=a-32,d=34;r.fillStyle="#263b48",r.fillRect(c,l,h,d);const f=r.createLinearGradient(c,l,c+h,l+d);f.addColorStop(0,"#7aa3b8"),f.addColorStop(1,"#213b4d"),r.fillStyle=f,r.fillRect(c+3,l+3,h-6,d-6),r.fillStyle="rgba(240,210,150,0.25)",r.fillRect(c+h*.4,l+3,8,d-6)}r.fillStyle="#47565e",r.fillRect(244,80,8,160)}else if(i==="civic"){r.fillStyle="#d5cbb8",r.fillRect(0,0,256,256),ii(r,256,256,e,300,["#e5dccb","#c3b8a3","#dbd1bf"],1,3,.35),r.fillStyle="#b8ac97";for(let o=0;o<=2;o++)r.fillRect(0,o*a-5,256,10);for(let o=0;o<2;o++)for(let c=0;c<2;c++){const l=c*a+44,h=o*a+22,d=a-88,f=a-48;r.fillStyle="#efe7d7",r.fillRect(l-7,h-7,d+14,f+14);const u=r.createLinearGradient(l,h,l+d,h+f);u.addColorStop(0,"#78a7bf"),u.addColorStop(.5,"#305d78"),u.addColorStop(1,"#19394d"),r.fillStyle=u,r.fillRect(l,h,d,f),r.fillStyle="#5e6a70",r.fillRect(l+d/2-1.5,h,3,f),r.fillRect(l,h+f*.4,d,3)}}else r.fillStyle="#777",r.fillRect(0,0,256,256);return na(s,{aniso:t})}function Tg(i,{bg:e="#151515",fg:t="#ffe9b0",accent:n="#ff5b3d",sub:s="",border:r=!0}={}){const c=ta(640,160),l=c.getContext("2d");l.fillStyle=e,l.fillRect(0,0,640,160),r&&(l.strokeStyle=n,l.lineWidth=8,l.strokeRect(7,7,626,146)),l.fillStyle=n,l.fillRect(0,0,20,160),l.fillRect(620,0,20,160),l.textAlign="center",l.textBaseline="middle",l.fillStyle=t;const h=s?76:92;return l.font=`${h}px "Bebas Neue", Impact, "Arial Narrow", sans-serif`,l.fillText(i.toUpperCase(),640/2,s?160*.42:160*.52),s&&(l.font="700 22px Inter, Arial, sans-serif",l.fillStyle=n,l.fillText(s.toUpperCase(),640/2,160*.8)),na(c,{repeat:!1})}function Ba(i,e){const t=ta(i,i),n=t.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return e.forEach(([r,a])=>s.addColorStop(r,a)),n.fillStyle=s,n.fillRect(0,0,i,i),na(t,{repeat:!1})}function Eg(i){const e=Math.min(4,i.capabilities.getMaxAnisotropy()),t=Kr(90210),n=r=>{const a=ta(128,128),o=a.getContext("2d");return r(o,128,128,t),na(a,{aniso:Math.min(2,e)})},s={};return["glass","office","brick","stuccoA","stuccoB","stuccoC","stuccoD","warehouse","civic"].forEach(r=>{s[r]=wg(r,t,e)}),{grass:n(gg),asphalt:n(xg),concrete:n(_g),sand:n(vg),roof:n(yg),water:n(Mg),field:n(Sg),wood:n(bg),facades:s,shadow:Ba(128,[[0,"rgba(0,0,0,0.55)"],[.55,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),glow:Ba(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.7)"],[1,"rgba(255,255,255,0)"]]),smoke:Ba(64,[[0,"rgba(255,255,255,0.75)"],[.6,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]]),aniso:e}}function cl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Pt;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Cc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);const g=Cc(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Cc(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Ht(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/t;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<t;g++){const x=h.getComponent(f,g);o.setComponent(f+d,g,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const wr=new Pe,Gr=new tt,Pc=new Rn,Lc=new ln;function Ss(i,e){wr.set(e);const t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n[s*3]=wr.r,n[s*3+1]=wr.g,n[s*3+2]=wr.b;return i.setAttribute("color",new Ht(n,3)),i}function Ge(i,e=0,t=0,n=0,s=0,r=0,a=0,o=1,c=1,l=1){return Lc.set(s,r,a),Pc.setFromEuler(Lc),Gr.compose(new D(e,t,n),Pc,new D(o,c,l)),i.applyMatrix4(Gr),i}function S(i,e,t,n,s,r,a,o=0,c=0,l=0){const h=new qt(i,e,t);return Ss(h,a),(o||c||l)&&Ge(h,0,0,0,c,o,l),h.translate(n,s,r),h}function we(i,e,t,n,s,r,a,o,c=0,l=0,h=0){const d=new En(i,e,t,n,1);return Ss(d,o),(l||c||h)&&Ge(d,0,0,0,c,l,h),d.translate(s,r,a),d}function Wr(i,e,t,n,s,r,a,o=1){const c=new ol(i,e,t);return Ss(c,a),o!==1&&c.scale(1,o,1),c.translate(n,s,r),c}function zo(i,e,t,n,s,r){const a=new qt(i,s,e),o=a.attributes.position;for(let c=0;c<o.count;c++)o.getY(c)>0&&(o.setX(c,o.getX(c)*(t/i)),o.setZ(c,o.getZ(c)*(n/e)));return a.translate(0,s/2,0),a.computeVertexNormals(),Ss(a,r),a}function os(i,e,t,n){const s=i/2,r=e/2,a=[-s,0,-r,0,t,-r,0,t,r,-s,0,r,s,0,-r,s,0,r,0,t,r,0,t,-r,-s,0,-r,s,0,-r,0,t,-r,-s,0,r,0,t,r,s,0,r,-s,0,-r,-s,0,r,s,0,r,s,0,-r],o=new Pt;o.setAttribute("position",new dt(a,3));const c=[];for(let l=0;l<a.length/3;l++)c.push(0,0);return o.setAttribute("uv",new dt(c,2)),o.setIndex([...Array(a.length/3).keys()]),o.computeVertexNormals(),Ss(o,n),o}function ia(i,e,t,n=mg){const s=new qt(i,e,t),r=s.attributes.uv,a=[t/n,t/n,i/n,i/n,i/n,i/n],o=[e/n,e/n,t/n,t/n,e/n,e/n];for(let c=0;c<6;c++)for(let l=0;l<4;l++){const h=c*4+l;r.setXY(h,r.getX(h)*a[c],r.getY(h)*o[c])}return s}function pt(i,e,t,n=4,s=!1){const r=new qt(i,e,t),a=r.attributes.uv,o=[t/n,t/n,i/n,i/n,i/n,i/n],c=[e/n,e/n,t/n,t/n,e/n,e/n];for(let l=0;l<6;l++)for(let h=0;h<4;h++){const d=l*4+h;a.setXY(d,a.getX(d)*o[l],a.getY(d)*c[l])}return r}function es(i,e,t,n,s,r,a,o,c=5){const l=new D(i,e,t),h=new D(n,s,r),d=new D().subVectors(h,l),f=d.length(),u=new En(a,a,f,c,1);Ss(u,o);const g=new Rn().setFromUnitVectors(new D(0,1,0),d.normalize()),x=new D().addVectors(l,h).multiplyScalar(.5);return Gr.compose(x,g,new D(1,1,1)),u.applyMatrix4(Gr),u}class Ag{constructor(){this.groups=new Map}add(e,t){let n=this.groups.get(e);return n||(n=[],this.groups.set(e,n)),n.push(t),t}addColored(e,t="prop"){return this.add(t,e)}build(e){const t=new bt;t.name="static-world";for(const[n,s]of this.groups){const r=e[n];if(!r){console.warn("Missing static material",n);continue}const a=cl(s,!1);if(!a){console.warn("Merge failed for",n);continue}a.computeBoundingSphere();const o=new Be(a,r);o.matrixAutoUpdate=!1,o.frustumCulled=!0,(n==="glow"||n==="markings")&&(o.renderOrder=1),t.add(o),s.forEach(c=>c.dispose())}return t}}let bn=null,zh=null,Oh=null;const Ha=new Map;function Rg(i){bn||(bn=new An({vertexColors:!0}),Oh=new An({vertexColors:!0}),zh=new Bt({map:i.shadow,transparent:!0,depthWrite:!1,opacity:.8,color:0}))}const Cg={id:"hero",skin:12155476,hair:1512207,top:1863032,sleeve:1863032,forearm:1863032,trim:15918538,pants:2372170,shoes:16052454,accent:16756794,style:"fade",belt:1710618},Pg={id:"cop",skin:13671026,hair:2760986,top:1981023,sleeve:1981023,forearm:1981023,trim:10469600,pants:1582909,shoes:1184792,accent:15911244,style:"cap",hat:1320511,belt:988187},Si=[{id:"ped0",skin:14725258,hair:3877404,top:13191226,sleeve:13191226,forearm:14725258,trim:16051417,pants:2833749,shoes:15328472,style:"short"},{id:"ped1",skin:9067068,hair:1183758,top:3972206,sleeve:3972206,forearm:3972206,trim:15853002,pants:3816004,shoes:2764081,style:"fade"},{id:"ped2",skin:15778204,hair:13208378,top:15184442,sleeve:15184442,forearm:15778204,trim:2965074,pants:5991814,shoes:16118248,style:"long"},{id:"ped3",skin:7292464,hair:986380,top:8211112,sleeve:8211112,forearm:7292464,trim:16765286,pants:2434347,shoes:15789540,style:"short"},{id:"ped4",skin:14198143,hair:5913895,top:3047331,sleeve:3047331,forearm:3047331,trim:16183522,pants:9074264,shoes:4864556,style:"cap",hat:14240573},{id:"ped5",skin:15911336,hair:1840402,top:15043482,sleeve:15043482,forearm:15911336,trim:16777215,pants:4016739,shoes:15920868,style:"long"},{id:"ped6",skin:10119240,hair:2300437,top:5923952,sleeve:5923952,forearm:5923952,trim:15315516,pants:2896960,shoes:1908514,style:"beanie",hat:15315516},{id:"ped7",skin:15119760,hair:7162414,top:15786696,sleeve:15786696,forearm:15119760,trim:2984591,pants:3955314,shoes:15262163,style:"short"},{id:"ped8",skin:6109993,hair:854794,top:14251054,sleeve:14251054,forearm:6109993,trim:15984588,pants:3160908,shoes:15855074,style:"fade"},{id:"ped9",skin:14395522,hair:9080726,top:5081690,sleeve:5081690,forearm:5081690,trim:15787469,pants:5919046,shoes:3025446,style:"long"}],Fs=[{id:"thug0",skin:11827796,hair:1118222,top:2829105,sleeve:2829105,forearm:11827796,trim:14039855,pants:1974824,shoes:1184533,style:"bandana",hat:14039855,belt:14039855},{id:"thug1",skin:9198654,hair:920844,top:3943211,sleeve:3943211,forearm:9198654,trim:14039855,pants:2303532,shoes:15196888,style:"beanie",hat:1842208},{id:"thug2",skin:14065786,hair:2759957,top:2044216,sleeve:2044216,forearm:14065786,trim:16756794,pants:2764856,shoes:1513756,style:"short"}],Vs={hero:Cg,cop:Pg};Si.forEach(i=>{Vs[i.id]=i});Fs.forEach(i=>{Vs[i.id]=i});for(let i=0;i<8;i++){const e={...Si[(i*3+1)%Si.length]};e.id="remote"+i,e.top=[15158332,2600544,2719929,15965202,9323693,1482885,13849600,12597547][i],e.sleeve=e.top,e.trim=16773590,Vs[e.id]=e}function Lg(i){return Vs[i]||Vs.ped0}function Ig(i){return Si[(i%Si.length+Si.length)%Si.length].id}function Dg(i){return Fs[(i%Fs.length+Fs.length)%Fs.length].id}function Ug(i){return"remote"+(i%8+8)%8}function Hn(i){const e=cl(i,!1);return i.forEach(t=>t.dispose()),e}function Ng(i){const e=[];if(e.push(S(.42,.2,.27,0,-.01,0,i.pants)),e.push(S(.47,.075,.285,0,.105,0,i.belt||2236962)),e.push(S(.52,.47,.29,0,.375,0,i.top)),e.push(S(.55,.12,.31,0,.585,0,i.trim||i.top)),e.push(S(.05,.4,.025,0,.36,.15,i.trim||i.top)),e.push(S(.13,.12,.15,0,.7,0,i.skin)),e.push(S(.3,.3,.29,0,.855,.01,i.skin)),e.push(S(.21,.09,.25,0,.73,.04,i.skin)),e.push(S(.06,.045,.025,-.072,.885,.158,1708816)),e.push(S(.06,.045,.025,.072,.885,.158,1708816)),e.push(S(.032,.055,.035,0,.845,.16,i.skin)),i.style==="cap"||i.style==="beanie"){const t=i.hat||2236962;e.push(S(.325,.13,.315,0,1.005,0,t)),i.style==="cap"&&e.push(S(.28,.035,.18,0,.948,.23,t)),e.push(S(.31,.12,.07,0,.9,-.15,i.hair))}else if(i.style==="bandana")e.push(S(.33,.1,.31,0,1.005,0,i.hat||14039855)),e.push(S(.31,.16,.065,0,.92,-.15,i.hair)),e.push(S(.08,.2,.07,.18,.9,-.14,i.hat||14039855));else{const t=i.style==="long";e.push(S(.32,.105,.305,0,.998,-.015,i.hair)),e.push(S(.32,t?.26:.17,.07,0,t?.88:.92,-.155,i.hair)),e.push(S(.045,t?.22:.1,.25,-.16,t?.885:.94,-.03,i.hair)),e.push(S(.045,t?.22:.1,.25,.16,t?.885:.94,-.03,i.hair)),i.style==="fade"&&e.push(S(.33,.045,.2,0,1.035,.04,i.hair))}return Hn(e)}function kg(i){return Hn([S(.17,.12,.19,0,-.01,0,i.sleeve||i.top),S(.15,.31,.17,0,-.18,0,i.sleeve||i.top)])}function Fg(i){const e=i.forearm||i.skin,t=[S(.165,.09,.185,0,-.045,0,i.trim||i.top),S(.13,.25,.145,0,-.2,0,e),S(.135,.13,.145,0,-.38,0,i.skin)];return Hn(t)}function zg(i){return Hn([S(.195,.45,.215,0,-.22,0,i.pants)])}function Og(i){return Hn([S(.165,.38,.185,0,-.18,0,i.pants),S(.175,.12,.31,0,-.425,.055,i.shoes),S(.18,.045,.32,0,-.487,.055,2763824)])}function Bg(i){if(Ha.has(i))return Ha.get(i);const e=Lg(i),t={torso:Ng(e),upperArm:kg(e),foreArm:Fg(e),thigh:zg(e),shin:Og(e)};return Ha.set(i,t),t}function zs(i="hero",{shadow:e=!0}={}){const t=Bg(i),n=new bt;n.name="character";const s=new bt;s.position.y=.93,n.add(s);const r=new bt;s.add(r);const a=new Be(t.torso,bn);r.add(a);const o=x=>{const m=new bt;m.position.set(x,.57,0),r.add(m),m.add(new Be(t.upperArm,bn));const p=new bt;return p.position.y=-.33,m.add(p),p.add(new Be(t.foreArm,bn)),{arm:m,fore:p}},c=o(.33),l=o(-.33),h=x=>{const m=new bt;m.position.set(x,0,0),s.add(m),m.add(new Be(t.thigh,bn));const p=new bt;return p.position.y=-.44,m.add(p),p.add(new Be(t.shin,bn)),{leg:m,knee:p}},d=h(.125),f=h(-.125);let u=null;if(e){const x=new oi(1.35,1.35);x.rotateX(-Math.PI/2),u=new Be(x,zh),u.position.y=.045,u.renderOrder=1,n.add(u)}return n.scale.setScalar(.95),{root:n,hips:s,torso:r,armR:c.arm,armL:l.arm,foreR:c.fore,foreL:l.fore,legR:d.leg,legL:f.leg,kneeR:d.knee,kneeL:f.knee,shadow:u,phase:Math.random()*6,weapon:null,weaponType:"fists",baseScale:.95}}const Va={};function Hg(i){if(Va[i])return Va[i];let e=[];if(i==="pistol")e.push(S(.07,.36,.1,0,-.53,.02,2961976)),e.push(S(.075,.14,.085,0,-.37,-.02,4863269)),e.push(S(.05,.1,.05,0,-.415,.04,1711392)),e.push(S(.04,.08,.04,0,-.7,.02,1382427));else if(i==="smg")e.push(S(.085,.58,.12,0,-.62,.03,2369838)),e.push(S(.06,.24,.06,0,-.98,.03,1382427)),e.push(S(.07,.24,.1,0,-.48,-.08,4863269)),e.push(S(.07,.26,.075,0,-.62,.14,3356991)),e.push(S(.1,.1,.2,0,-.52,.02,3883592));else if(i==="bat")e.push(we(.035,.045,.34,7,0,-.5,0,2764081)),e.push(we(.08,.045,.82,7,0,-1.05,0,12158280)),e.push(we(.085,.085,.05,7,0,-1.45,0,10251319)),e.push(we(.05,.05,.04,7,0,-.34,0,1974564));else return null;const t=Hn(e);return Va[i]=t,t}function Ei(i,e){i.weapon&&(i.foreR.remove(i.weapon),i.weapon=null),i.weaponType=e||"fists";const t=Hg(i.weaponType);if(!t)return;const n=new Be(t,Oh);n.position.set(0,-.34,.03),i.foreR.add(n),i.weapon=n}const Ic=new D;function Bh(i,e=new D){return i.weapon?(i.foreR.updateWorldMatrix(!0,!1),Ic.set(0,-1.02,.04).applyMatrix4(i.foreR.matrixWorld),e.copy(Ic)):(i.foreR.getWorldPosition(e),e)}function Vg(i,e,t,n,s){i[e]=Mt(i[e],t,n,s)}function Ct(i,e,t,n,s){i.rotation[e]=Mt(i.rotation[e],t,n,s)}function Gs(i,e,t,n=0){const s=e.mode||"idle",r=e.weaponType||i.weaponType||"fists",a=r==="pistol"||r==="smg",o=r==="bat",c=e.speed||0,l={hipsY:.93,torsoX:0,torsoY:0,torsoZ:0,armRx:[0,0],armRz:[0,0],armRy:[0,0],foreRx:[-.12,-.12],legRx:[0,0],legRz:[0,0],kneeRx:[0,0]};let h=0,d=0,f=14,u=!0;if(s==="idle"){const g=Math.sin(n*2.1+i.phase);l.hipsY=.93+g*.008,l.torsoX=.02+g*.01,l.armRx[0]=.04+g*.03,l.armRx[1]=-.04-g*.03,l.armRz[0]=.07,l.armRz[1]=-.07,l.foreRx[0]=-.16,l.foreRx[1]=-.16}else if(s==="walk"||s==="run"){const g=s==="run";i.phase+=t*(g?Math.max(8.5,c*1.95):Math.max(5.2,c*3.2));const x=i.phase,m=Math.sin(x),p=Math.cos(x),_=g?.95:.46,v=g?.8:.36;l.legRx[0]=-m*_,l.legRx[1]=m*_,l.kneeRx[0]=Math.max(0,Math.sin(x+Math.PI*.5+.4))*(g?1.35:.62),l.kneeRx[1]=Math.max(0,Math.sin(x+Math.PI*1.5+.4))*(g?1.35:.62),l.armRx[0]=m*v,l.armRx[1]=-m*v,l.foreRx[0]=-.25-(g?.9:.2)*Math.max(0,m),l.foreRx[1]=-.25-(g?.9:.2)*Math.max(0,-m),l.hipsY=.93+(g?.065:.025)*Math.abs(p),l.torsoX=g?.16:.045,l.torsoY=m*(g?.1:.05),l.torsoZ=p*(g?.03:.015),f=19}else if(s==="jump"||s==="fall")l.legRx[0]=-.45,l.legRx[1]=.25,l.kneeRx[0]=.95,l.kneeRx[1]=.55,l.armRx[0]=-1.4,l.armRx[1]=-1.1,l.armRz[0]=.35,l.armRz[1]=-.35,l.foreRx[0]=-.35,l.foreRx[1]=-.35,l.torsoX=s==="jump"?.12:-.05,l.hipsY=.95,f=12;else if(s==="swim"){i.phase+=t*4.2;const g=Math.sin(i.phase);l.armRx[0]=-1.55+g*1.1,l.armRx[1]=-1.55-g*1.1,l.armRz[0]=.3,l.armRz[1]=-.3,l.foreRx[0]=-.25,l.foreRx[1]=-.25,l.legRx[0]=Math.sin(i.phase*2)*.28,l.legRx[1]=-Math.sin(i.phase*2)*.28,l.kneeRx[0]=.12,l.kneeRx[1]=.12,l.torsoY=g*.16,l.hipsY=.9,h=1.18,u=!1,f=8}else s==="seated"?(l.hipsY=.18,l.legRx[0]=-1.2,l.legRx[1]=-1.2,l.legRz[0]=.3,l.legRz[1]=-.46,l.kneeRx[0]=1.45,l.kneeRx[1]=1.45,l.torsoX=.25,l.torsoY=0,l.armRx[0]=-1.3,l.armRx[1]=-1.3,l.armRz[0]=.28,l.armRz[1]=-.28,l.foreRx[0]=-.32,l.foreRx[1]=-.32,f=16):s==="dead"&&(d=1.48,u=!0,f=9,l.hipsY=.95,l.torsoX=0,l.torsoZ=.1,l.legRx[0]=-.25,l.legRx[1]=.35,l.legRz[0]=.2,l.legRz[1]=-.25,l.kneeRx[0]=.5,l.kneeRx[1]=.2,l.armRx[0]=.35,l.armRx[1]=-.4,l.armRz[0]=.85,l.armRz[1]=-.9,l.foreRx[0]=-.35,l.foreRx[1]=-.5);if((s==="idle"||s==="walk"||s==="run")&&a&&!(e.attacking&&e.attackKind==="kick")?(l.armRx[0]=-1.42,l.armRz[0]=.08,l.foreRx[0]=-.14,l.armRx[1]=r==="smg"?-1.22:-.95,l.armRz[1]=-.5,l.foreRx[1]=-.55,l.torsoY*=.35):(s==="idle"||s==="walk"||s==="run")&&o&&(l.armRx[0]=-.42,l.armRz[0]=.18,l.foreRx[0]=-1.42),e.attacking){const g=de(e.attackT/Math.max(.12,e.attackDur||.4),0,1),x=Math.sin(g*Math.PI),m=e.attackKind||"punchR";if(f=30,m==="shoot")l.armRx[0]=-1.42+.3*x,l.foreRx[0]=-.14-.18*x,l.torsoX-=.05*x,r==="smg"&&(l.armRx[1]=-1.22+.2*x,l.foreRx[1]=-.55-.1*x);else if(m==="punchR"||m==="punchL"){const p=m==="punchR"?0:1,_=1-p,v=Math.sin(Math.min(1,g*1.55)*Math.PI);l.armRx[p]=-.35-1.48*v,l.foreRx[p]=-1.35+1.28*v,l.armRz[p]=(p===0?.18:-.18)-(p===0?.32:-.32)*v,l.torsoY=(p===0?-.48:.48)*x,l.torsoX=.1+.12*v,l.armRx[_]=-.5-.25*v,l.foreRx[_]=-1.25,l.legRx[p]=-.25*v,l.legRx[_]=.2*v}else if(m==="kick"){const p=Math.sin(Math.min(1,g*1.5)*Math.PI);l.legRx[0]=-1.45*p,l.kneeRx[0]=.9*(1-p)+.08,l.legRx[1]=.12,l.kneeRx[1]=.22,l.torsoX=-.22*p,l.torsoY=.18*p,l.armRx[0]=-.6-.5*p,l.armRx[1]=.45*p,l.armRz[0]=.45,l.armRz[1]=-.55,l.foreRx[0]=-1,l.foreRx[1]=-.8}else m==="swing"&&(l.armRx[0]=-1.15-.75*x,l.armRz[0]=.22+.55*Math.sin(g*Math.PI*2),l.foreRx[0]=-.9+.75*x,l.torsoY=-.55*x,l.torsoX=.12*x,l.armRx[1]=-.5-.3*x,l.foreRx[1]=-.9,l.legRx[0]=-.18*x,l.legRx[1]=.16*x)}if(e.hurtT>0){const g=Math.min(1,e.hurtT*4);l.torsoX-=.28*g,l.armRx[0]+=.5*g,l.armRx[1]+=.5*g,l.armRz[0]+=.3*g,l.armRz[1]-=.3*g}Vg(i.hips.position,"y",l.hipsY,f,t),Ct(i.torso,"x",l.torsoX,f,t),Ct(i.torso,"y",l.torsoY,f,t),Ct(i.torso,"z",l.torsoZ,f,t),Ct(i.armR,"x",l.armRx[0],f,t),Ct(i.armL,"x",l.armRx[1],f,t),Ct(i.armR,"z",l.armRz[0],f,t),Ct(i.armL,"z",l.armRz[1],f,t),Ct(i.armR,"y",l.armRy[0],f,t),Ct(i.armL,"y",l.armRy[1],f,t),Ct(i.foreR,"x",l.foreRx[0],f*1.15,t),Ct(i.foreL,"x",l.foreRx[1],f*1.15,t),Ct(i.legR,"x",l.legRx[0],f,t),Ct(i.legL,"x",l.legRx[1],f,t),Ct(i.legR,"z",l.legRz[0],f,t),Ct(i.legL,"z",l.legRz[1],f,t),Ct(i.kneeR,"x",l.kneeRx[0],f*1.1,t),Ct(i.kneeL,"x",l.kneeRx[1],f*1.1,t),i.root.rotation.x=Mt(i.root.rotation.x,h,7,t),i.root.rotation.z=Mt(i.root.rotation.z,d,s==="dead"?7:10,t),i.shadow&&(i.shadow.visible=u)}function Gg(i){const e=new bt;let t;if(i==="cash"){const n=Hn([S(.62,.1,.34,0,0,0,3116892),S(.68,.04,.4,0,0,0,4173424),S(.16,.12,.16,0,0,0,15983792)]);t=new Be(n,bn)}else if(i==="health"){const n=Hn([S(.62,.62,.2,0,0,0,16052197),S(.14,.46,.24,0,0,0,14169903),S(.46,.14,.24,0,0,0,14169903)]);t=new Be(n,bn)}else{const n=Hn([S(.62,.42,.36,0,0,0,5069371),S(.66,.1,.4,0,.13,0,8358482),S(.2,.1,.4,0,.04,0,15773754)]);t=new Be(n,bn)}return e.add(t),e}let Oo=null,Hh=null,Vh=null,Gh=null,Wh=null;const Ga=new Map,ts=1453373,mn=2106666,bi=12107974,Bo=16773826,ls=14430764,Dc={sedan:{label:"Brickhaven B70",maxSpeed:27,accel:10.5,brake:22,reverse:8.5,steerRate:2,grip:6.5,mass:1,radius:1.5,halfW:.98,halfL:2.48,wheelR:.36,wheelW:.25,seatY:.78,headlightY:.72,wheels:[[.86,.36,1.42,1],[-.86,.36,1.42,1],[.86,.36,-1.42,0],[-.86,.36,-1.42,0]]},sports:{label:"Vortex GT",maxSpeed:36,accel:14.5,brake:25,reverse:10,steerRate:2.45,grip:7.3,mass:.9,radius:1.5,halfW:1,halfL:2.5,wheelR:.36,wheelW:.28,seatY:.7,headlightY:.66,wheels:[[.88,.36,1.42,1],[-.88,.36,1.42,1],[.88,.36,-1.42,0],[-.88,.36,-1.42,0]]},taxi:{label:"City Cab",maxSpeed:27,accel:10.5,brake:22,reverse:8.5,steerRate:2.05,grip:6.5,mass:1,radius:1.5,halfW:.98,halfL:2.48,wheelR:.36,wheelW:.25,seatY:.78,headlightY:.72,wheels:[[.86,.36,1.42,1],[-.86,.36,1.42,1],[.86,.36,-1.42,0],[-.86,.36,-1.42,0]]},police:{label:"Brickhaven PD Cruiser",maxSpeed:31,accel:12.5,brake:24,reverse:9,steerRate:2.2,grip:6.9,mass:1.1,radius:1.52,halfW:.98,halfL:2.48,wheelR:.36,wheelW:.26,seatY:.78,headlightY:.72,wheels:[[.86,.36,1.42,1],[-.86,.36,1.42,1],[.86,.36,-1.42,0],[-.86,.36,-1.42,0]]},van:{label:"Hauler Van",maxSpeed:23,accel:8.2,brake:19,reverse:7,steerRate:1.75,grip:5.7,mass:1.6,radius:1.8,halfW:1.1,halfL:3.05,wheelR:.42,wheelW:.3,seatY:.95,headlightY:.82,wheels:[[.98,.42,1.78,1],[-.98,.42,1.78,1],[.98,.42,-1.62,0],[-.98,.42,-1.62,0]]},truck:{label:"Big Rig",maxSpeed:21,accel:6.2,brake:17,reverse:5.5,steerRate:1.45,grip:5.2,mass:2.8,radius:2.45,halfW:1.3,halfL:4.85,wheelR:.5,wheelW:.36,seatY:1.25,headlightY:.95,wheels:[[1.1,.5,3.35,1],[-1.1,.5,3.35,1],[1.1,.5,-1.55,0],[-1.1,.5,-1.55,0],[1.1,.5,-2.95,0],[-1.1,.5,-2.95,0]]},bike:{label:"Stingray 650",maxSpeed:35,accel:16,brake:24,reverse:4,steerRate:3.4,grip:6.8,mass:.35,radius:.95,halfW:.5,halfL:1.2,wheelR:.33,wheelW:.16,seatY:.74,headlightY:.96,isBike:!0,wheels:[[0,.33,.78,1],[0,.33,-.78,0]]}};function Wg(i){Oo||(Oo=new An({vertexColors:!0}),Hh=new An({color:1579549}),Vh=new Bt({map:i.shadow,transparent:!0,depthWrite:!1,opacity:.85,color:0}),Gh=new Bt({color:16724776,toneMapped:!1}),Wh=new Bt({color:3112447,toneMapped:!1}))}function Xg(i){const e=cl(i,!1);return i.forEach(t=>t.dispose()),e}function Tr(i,e=!1){const t=[];e?(t.push(S(1.88,.36,4.44,0,.58,0,i)),t.push(S(1.9,.16,4.5,0,.38,0,mn)),t.push(S(1.76,.12,1.52,0,.8,1.38,i)),t.push(S(1.74,.14,.92,0,.82,-1.74,i)),t.push(Ge(zo(1.66,2.05,1.2,1.22,.46,ts),0,.8,-.26)),t.push(S(1.26,.08,1.22,0,1.3,-.26,i)),t.push(S(.12,.36,.1,.68,1.02,-.28,i)),t.push(S(.12,.36,.1,-.68,1.02,-.28,i)),t.push(S(.36,.03,1.5,0,.875,1.36,16115914)),t.push(S(.36,.03,.9,0,.905,-1.74,16115914)),t.push(S(1.76,.075,.42,0,1.2,-2.12,i)),t.push(S(.08,.32,.2,.66,1.04,-2.08,mn)),t.push(S(.08,.32,.2,-.66,1.04,-2.08,mn)),t.push(S(.07,.1,.34,.962,.66,.1,16115914)),t.push(S(.07,.1,.34,-.962,.66,.1,16115914)),t.push(S(.17,.09,.22,1,.95,.58,i)),t.push(S(.17,.09,.22,-1,.95,.58,i))):(t.push(S(1.82,.5,4.42,0,.64,0,i)),t.push(S(1.84,.18,4.46,0,.4,0,mn)),t.push(S(1.7,.12,1.28,0,.92,1.42,i)),t.push(S(1.7,.14,.98,0,.93,-1.65,i)),t.push(Ge(zo(1.72,2.45,1.36,1.62,.56,ts),0,.88,-.18)),t.push(S(1.4,.1,1.55,0,1.47,-.18,i)),t.push(S(.12,.44,.12,.74,1.14,-.2,i)),t.push(S(.12,.44,.12,-.74,1.14,-.2,i)),t.push(S(.17,.1,.24,.99,1.02,.62,i)),t.push(S(.17,.1,.24,-.99,1.02,.62,i)),t.push(S(1.4,.06,.06,0,.94,-2.1,bi))),t.push(S(1.88,.2,.25,0,.5,2.28,mn)),t.push(S(1.88,.2,.25,0,.5,-2.28,mn)),t.push(S(.86,.18,.08,0,.74,e?2.22:2.225,1185048));for(const n of[-1,1])t.push(S(.4,.16,.1,n*.62,e?.7:.74,e?2.2:2.21,Bo)),t.push(S(.42,.15,.08,n*.62,.78,e?-2.23:-2.22,ls)),t.push(S(.06,.11,.24,n*.94,.62,1.3,ls)),t.push(S(.06,.11,.24,n*.94,.62,-1.3,ls));return t.push(S(.42,.13,.035,0,.48,2.43,15721672)),t.push(S(.42,.13,.035,0,.52,-2.425,15721672)),t.push(we(.045,.045,.22,6,.45,.32,-2.3,bi,Math.PI/2,0,0)),t.push(we(.045,.045,.22,6,-.45,.32,-2.3,bi,Math.PI/2,0,0)),t}function qg(i,e){const t=i+":"+e;if(Ga.has(t))return Ga.get(t);const n=e;let s;if(i==="sports")s=Tr(n,!0);else if(i==="taxi"){s=Tr(n,!1),s.push(S(.95,.24,.34,0,1.66,-.18,16773309)),s.push(S(.5,.16,.36,0,1.67,-.18,1513756));for(const a of[-1,1])for(let o=0;o<6;o++)s.push(S(.03,.14,.26,a*.94,.72,-.9+o*.36+(a>0?.18:0),o%2?1710618:15774266))}else if(i==="police"){s=Tr(15526369,!1);for(const a of[-1,1])s.push(S(.035,.47,2.15,a*.938,.63,-.02,1582652)),s.push(S(.04,.2,.55,a*.946,.64,.52,15184698));s.push(S(1.5,.12,.1,0,.62,2.47,1777186)),s.push(S(.1,.42,.1,-.55,.72,2.47,1777186)),s.push(S(.1,.42,.1,.55,.72,2.47,1777186)),s.push(S(1.15,.1,.32,0,1.55,-.18,2303788)),s.push(S(.46,.1,.28,-.3,1.66,-.18,8003354)),s.push(S(.46,.1,.28,.3,1.66,-.18,1718904))}else if(i==="van"){s=[S(2.04,1.85,4.7,0,1.26,-.15,n),S(2.06,.3,4.86,0,.45,0,mn),S(1.98,.1,4.66,0,2.22,-.15,14472386),S(1.94,.42,.74,0,.86,2.55,n),S(2.08,.24,.25,0,.56,2.95,mn),S(2.08,.24,.25,0,.56,-2.6,mn),S(1.86,.7,.08,0,1.66,2.21,ts),S(.85,.62,.08,0,1.64,2.205,2243920,0,0,0),S(.06,.62,1.25,1.04,1.66,1.05,ts),S(.06,.62,1.25,-1.04,1.66,1.05,ts),S(.065,.09,4.2,1.04,1.15,-.3,14209215),S(.065,.09,4.2,-1.04,1.15,-.3,14209215),S(1.2,.1,.08,0,2.3,-2.52,3422784),S(.1,1.65,.08,0,1.26,-2.52,3422784),S(1.6,.08,2.3,0,2.36,-.35,3883078)];for(const a of[-1,1])s.push(S(.36,.22,.08,a*.68,.88,2.55,Bo)),s.push(S(.22,.45,.08,a*.82,1.02,-2.52,ls));s.push(S(.42,.13,.035,0,.62,3.08,15721672))}else if(i==="truck"){s=[S(2.36,2.25,2.15,0,1.75,3.1,n),S(2.08,.74,.08,0,2.36,4.19,ts),S(2.42,.16,.6,0,2.92,4,n),S(1.55,.82,.1,0,1.38,4.19,2764596),S(2.46,.34,.28,0,.66,4.32,bi),S(2.08,.32,7.3,0,.72,-.35,2896182),S(2.48,2.9,7,0,2.2,-1.35,15262162),S(2.52,.42,7.04,0,1.38,-1.35,n),S(2.5,.14,7.04,0,3.6,-1.35,13748664),S(.1,2.8,.08,0,2.2,-4.87,4870230),S(2.2,.1,.1,0,2.95,-4.88,4870230),S(2.2,.1,.1,0,1.45,-4.88,4870230)];for(const a of[-1,1])s.push(S(.38,.24,.08,a*.86,.94,4.2,Bo)),s.push(S(.28,.26,.08,a*.92,.92,-4.87,ls)),s.push(we(.09,.09,2.6,6,a*1.02,2.5,2.05,bi)),s.push(we(.38,.38,1.35,8,a*1.06,.72,.35,9081238,0,0,Math.PI/2)),s.push(S(.14,.1,.3,a*1.08,2.05,3.9,2764596)),s.push(S(.36,.12,.78,a*.88,1.6,3.72,2501424,0,0,0));s.push(S(1.55,.62,.1,0,2.2,4.2,2764596)),s.push(S(.42,.14,.04,0,.7,4.48,15721672))}else if(i==="bike"){s=[S(.28,.28,1.45,0,.72,0,mn),Ge(zo(.44,.95,.32,.72,.36,n),0,.82,.16),S(.4,.14,.74,0,.96,-.42,1842978),S(.46,.36,.56,0,.58,.04,4541523),S(.12,.12,.95,.3,.46,-.38,bi),S(.74,.07,.07,0,1.1,.7,2237994),S(.28,.24,.2,0,.95,.92,16773309),S(.2,.1,.08,0,.86,-.94,ls),S(.3,.14,.85,0,.62,-.72,1382427),S(.3,.12,.55,0,.62,.68,n)];for(const a of[-1,1])s.push(es(a*.14,.36,.78,a*.28,1.1,.7,.045,bi,5)),s.push(es(a*.14,.36,-.78,a*.2,.82,-.32,.05,mn,5))}else s=Tr(n,!1);const r=Xg(s);return Ga.set(t,r),r}function Ho(i){return Dc[i]||Dc.sedan}function Yg(i,e=12073518,t){const n=Ho(i),s=new bt;s.name="vehicle-"+i,s.rotation.order="YXZ";const r=qg(i,e),a=new Be(r,Oo);a.matrixAutoUpdate=!1,a.updateMatrix(),s.add(a);const o=new En(1,1,1,10,1);o.rotateZ(Math.PI/2);const c=new Nr(o,Hh,n.wheels.length);c.frustumCulled=!1,s.add(c);const l=new oi(1,1);l.rotateX(-Math.PI/2);const h=new Be(l,Vh);h.scale.set(n.halfW*2+.9,1,n.halfL*2+.7),h.position.y=.07,h.renderOrder=1,s.add(h);let d=null,f=null;i==="police"&&(d=new Be(new qt(.4,.15,.24),Gh),f=new Be(new qt(.4,.15,.24),Wh),d.position.set(-.31,1.72,-.18),f.position.set(.31,1.72,-.18),d.visible=!1,f.visible=!1,s.add(d,f));const u={type:i,name:t||n.label,color:e,cfg:n,group:s,body:a,wheels:c,shadow:h,sirenRed:d,sirenBlue:f,roll:0,lean:0,sirenOn:!1,wheelCount:n.wheels.length};return kr(u,0,0,0),u}const Uc=new tt,Nc=new D,Wa=new Rn,kc=new Rn,Fc=new D,$g=new D(0,1,0),Zg=new D(1,0,0);function kr(i,e,t,n){const s=i.cfg;i.roll+=t/s.wheelR*e;const r=n*.48;for(let a=0;a<s.wheels.length;a++){const o=s.wheels[a];Nc.set(o[0],o[1],o[2]),Wa.setFromAxisAngle($g,o[3]?r:0),kc.setFromAxisAngle(Zg,i.roll),Wa.multiply(kc),Fc.set(s.wheelW,s.wheelR,s.wheelR),Uc.compose(Nc,Wa,Fc),i.wheels.setMatrixAt(a,Uc)}i.wheels.instanceMatrix.needsUpdate=!0}function Er(i,e,t){if(!i.sirenRed)return;i.sirenOn=e;const n=Math.floor(t*7)%2;i.sirenRed.visible=e&&n===0,i.sirenBlue.visible=e&&n===1}const zc=[9390902,5392981,7162426,4152427,10115644,4871520],Oc=[14240573,2067087,14722351,3041960,10239858,4033106],Bc=["stuccoA","stuccoB","stuccoC","stuccoD","stuccoA","stuccoB"],Hc=[["PAWN & LOAN","#1c1a2e","#ffd27a","#ff5b3d"],["HOTEL AZURE","#0e2c45","#f5f0dc","#45b6c9"],["TATTOO CO.","#151515","#ff5d8f","#2ad1c2"],["PIZZA SLICE","#2c1410","#ffe3a3","#e8502f"],["BOOKS & INK","#14302a","#f1e4c6","#f0b23c"],["ARCADE 84","#1b1035","#54f0e0","#ff4fa3"],["LAUNDROMAT","#e9e1d0","#14324a","#2b8eb5"],["NOODLE BAR","#3a1a0e","#ffe0a8","#ff8c3a"],["CITY CASINO","#270f38","#ffd76a","#e0407e"],["BAIL BONDS","#102a1c","#e8f0d8","#ffbf3f"]];function jg(i){const e=n=>new An(n),t={prop:new An({vertexColors:!0}),glow:new Bt({vertexColors:!0,toneMapped:!1}),grass:e({map:i.grass}),asphalt:e({map:i.asphalt}),concrete:e({map:i.concrete}),sand:e({map:i.sand}),roof:e({map:i.roof}),field:e({map:i.field}),wood:e({map:i.wood}),water:new Lh({map:i.water,shininess:70,specular:new Pe(8370121)})};for(const n of["glass","office","brick","stuccoA","stuccoB","stuccoC","stuccoD","warehouse","civic"])t[n]=e({map:i.facades[n]});return t}class Kg{constructor(e){this.group=new bt,this.group.name="signs",e.add(this.group),this.cache=new Map,this.count=0}texture(e,t){const n=e+"|"+JSON.stringify(t||{});return this.cache.has(n)||this.cache.set(n,Tg(e,t)),this.cache.get(n)}add({text:e,x:t,y:n,z:s,w:r=8,h:a=2,ry:o=0,bg:c="#17181d",fg:l="#ffefc7",accent:h="#ffb03a",sub:d="",border:f=!0}){const u=new Bt({map:this.texture(e,{bg:c,fg:l,accent:h,sub:d,border:f}),toneMapped:!1}),g=new Be(new oi(r,a),u);return g.position.set(t,n,s),g.rotation.y=o,g.matrixAutoUpdate=!1,g.updateMatrix(),this.group.add(g),this.count++,g}}class Jg{constructor(e=40){this.cell=e,this.boxes=[],this.circles=[],this.cells=new Map}_key(e,t){return e*10007+t}_insert(e,t,n=2.5){const s=this.cell,r=Math.floor((t.minX-n)/s),a=Math.floor((t.maxX+n)/s),o=Math.floor((t.minZ-n)/s),c=Math.floor((t.maxZ+n)/s);for(let l=r;l<=a;l++)for(let h=o;h<=c;h++){const d=this._key(l,h);let f=this.cells.get(d);f||(f=[],this.cells.set(d,f)),f.push(e)}}addBox(e,t,n,s,r=12,a="building"){const o=this.boxes.length,c={minX:e,maxX:t,minZ:n,maxZ:s,maxY:r,tag:a};return this.boxes.push(c),this._insert(o,c),o}addCircle(e,t,n,s=8,r="prop"){const a={x:e,z:t,r:n,maxY:s,tag:r};return this.circles.push(a),a}query(e,t,n,s=[]){s.length=0;const r=this.cell,a=n+2.5,o=Math.floor((e-a)/r),c=Math.floor((e+a)/r),l=Math.floor((t-a)/r),h=Math.floor((t+a)/r);for(let d=o;d<=c;d++)for(let f=l;f<=h;f++){const u=this.cells.get(this._key(d,f));if(u)for(let g=0;g<u.length;g++){const x=this.boxes[u[g]];s.includes(x)||s.push(x)}}return s}solidAt(e,t,n){const s=this.cell,r=this.cells.get(this._key(Math.floor(e/s),Math.floor(n/s)));if(r)for(let a=0;a<r.length;a++){const o=this.boxes[r[a]];if(e>o.minX&&e<o.maxX&&n>o.minZ&&n<o.maxZ&&t<o.maxY)return!0}for(const a of this.circles)if(t<a.maxY&&(e-a.x)**2+(n-a.z)**2<a.r*a.r)return!0;return!1}resolveCircle(e,t,n,s=[]){let r=!1,a=0,o=0,c=0,l=0,h="";this.query(e,t,n,s);for(let d=0;d<2;d++){for(let f=0;f<s.length;f++){const u=s[f];if(e+n<=u.minX||e-n>=u.maxX||t+n<=u.minZ||t-n>=u.maxZ)continue;const g=Math.max(u.minX,Math.min(e,u.maxX)),x=Math.max(u.minZ,Math.min(t,u.maxZ));let m=e-g,p=t-x,_=m*m+p*p;if(_>1e-8){const v=Math.sqrt(_);if(v<n){const y=n-v;e+=m/v*y,t+=p/v*y,r=!0,a=m/v,o=p/v,c=g,l=x,h=u.tag}}else{const v=e-u.minX,y=u.maxX-e,R=t-u.minZ,A=u.maxZ-t,w=Math.min(v,y,R,A);w===v?(e=u.minX-n,a=-1,o=0):w===y?(e=u.maxX+n,a=1,o=0):w===R?(t=u.minZ-n,a=0,o=-1):(t=u.maxZ+n,a=0,o=1),r=!0,c=g,l=x,h=u.tag}}for(let f=0;f<this.circles.length;f++){const u=this.circles[f];let g=e-u.x,x=t-u.z;const m=n+u.r,p=g*g+x*x;if(p<m*m){let _=Math.sqrt(p);_<1e-5&&(g=1,x=0,_=1);const v=m-_;e+=g/_*v,t+=x/_*v,r=!0,a=g/_,o=x/_,c=u.x,l=u.z,h=u.tag}}}return{x:e,z:t,hit:r,nx:a,nz:o,bx:c,bz:l,tag:h}}rayBoxes(e,t,n,s,r){let a=r;const o=this.cell*.75,c=new Set;for(let l=0;l<=r+o;l+=o){const h=e+n*Math.min(l,r),d=t+s*Math.min(l,r),f=this.cells.get(this._key(Math.floor(h/this.cell),Math.floor(d/this.cell)));if(f)for(const u of f){if(c.has(u))continue;c.add(u);const g=this.boxes[u],x=Qg(e,t,n,s,g.minX,g.maxX,g.minZ,g.maxZ);x!==null&&x<a&&(a=x)}if(l>=r)break}return a}}function Qg(i,e,t,n,s,r,a,o){let c=0,l=1/0;if(Math.abs(t)<1e-8){if(i<s||i>r)return null}else{let h=(s-i)/t,d=(r-i)/t;if(h>d&&([h,d]=[d,h]),c=Math.max(c,h),l=Math.min(l,d),c>l)return null}if(Math.abs(n)<1e-8){if(e<a||e>o)return null}else{let h=(a-e)/n,d=(o-e)/n;if(h>d&&([h,d]=[d,h]),c=Math.max(c,h),l=Math.min(l,d),c>l)return null}return c}const hl=[{minX:486,maxX:586,minZ:-228,maxZ:-86},{minX:706,maxX:752,minZ:-125,maxZ:85},{minX:458,maxX:548,minZ:92,maxZ:214}];function sn(i,e,t,n,s,r,a,o,c=4){i.add(e,Ge(pt(t,n,s,c),r,a-n/2,o))}function ex(i,e,t,n=1,s=.12){const r=5.2*n;for(let h=0;h<4;h++){const d=h/4;i.addColored(we(.17*n-d*.02,.22*n-d*.02,r/4+.15,5,e+Math.sin(s)*(d*r),.1+r*(d+.125),t,h%2?8215357:9135942,0,0,-s))}const a=e+Math.sin(s)*r,o=.1+r+.1,c=t,l=()=>{const h=new qt(.85*n,.12*n,3.3*n);return Vc(h,4886341),h.translate(0,0,1.65*n),h};for(let h=0;h<7;h++){const d=h/7*Math.PI*2+e*.3,f=l();Ge(f,0,0,0,.5+h%2*.18,d,0),f.translate(a,o,c),h%2&&Vc(f,4029756),i.addColored(f)}i.addColored(Wr(.28*n,6,4,a,o-.1,c,7031340)),i.addColored(Wr(.25*n,6,4,a+.35,o-.15,c+.2,7031340))}function Vc(i,e){const t=new Pe(e),n=i.attributes.color.array;for(let s=0;s<n.length;s+=3)n[s]=t.r,n[s+1]=t.g,n[s+2]=t.b;return i}function $i(i,{axis:e,center:t,from:n,to:s,crossings:r,laneOffsets:a=[-4,4],y:o,dash:c=!0}){const f=[...r].sort((x,m)=>x-m);let u=n;const g=[];for(const x of f)x-10>u&&g.push([u,Math.min(x-10,s)]),u=Math.max(u,x+10);u<s&&g.push([u,s]);for(const[x,m]of g){const p=m-x,_=(x+m)/2;for(const v of[-.17,.17])e==="x"?i.add("glow",S(p,.022,.12,_,o,t+v,14856762)):i.add("glow",S(.12,.022,p,t+v,o,_,14856762));if(c){let R=x+1.5;for(;R+3.1<=m;){for(const A of a)e==="x"?i.add("glow",S(3.1,.022,.14,R+3.1/2,o,t+A,14210248)):i.add("glow",S(.14,.022,3.1,t+A,o,R+3.1/2,14210248));R+=8}}}}function tx(i){const{B:e,cw:t,tex:n}=i,s=new oi(1640,1180,1,1);s.rotateX(-Math.PI/2);const r=s.attributes.uv;for(let _=0;_<r.count;_++)r.setXY(_,r.getX(_)*36,r.getY(_)*26);n.water.repeat.set(1,1);const a=new Lh({map:n.water,color:16777215,shininess:80,specular:new Pe(9422294)}),o=new Be(s,a);o.position.set(220,-.52,-25),o.matrixAutoUpdate=!1,o.updateMatrix(),o.name="bay-water",i.scene.add(o),i.waterMat=a,sn(e,"concrete",660,1.4,660,0,0,0,4),sn(e,"grass",344,1.25,672,600,.05,0,7),sn(e,"sand",440,.6,45,-38,.1,351.5,5),sn(e,"wood",440,.1,5.2,-38,.16,331.6,3),e.addColored(S(440,.5,.5,-38,-.05,374.25,12103064));for(const _ of yn)sn(e,"asphalt",648,.06,16,0,.03,_,6),sn(e,"asphalt",16,.06,648,_,.034,0,6);const c=.062;for(const _ of yn)$i(e,{axis:"x",center:_,from:-324,to:324,crossings:yn,laneOffsets:[-4,4],y:c}),$i(e,{axis:"z",center:_,from:-324,to:324,crossings:yn,laneOffsets:[-4,4],y:c});for(const _ of yn)for(const v of yn)for(let y=-2;y<=2;y++){const R=y*2.35;e.add("glow",S(.6,.024,2.5,_+R,c,v-10.4,14473420)),e.add("glow",S(.6,.024,2.5,_+R,c,v+10.4,14473420)),e.add("glow",S(2.5,.024,.6,_-10.4,c,v+R,14473420)),e.add("glow",S(2.5,.024,.6,_+10.4,c,v+R,14473420))}sn(e,"asphalt",338,.06,14,594,.075,0,6),sn(e,"asphalt",12,.06,464,670,.076,0,6),sn(e,"asphalt",110,.06,10,615,.076,-160,6),sn(e,"asphalt",110,.06,10,615,.076,170,6);const l=.098;$i(e,{axis:"x",center:0,from:434,to:760,crossings:[670],laneOffsets:[-3.4,3.4],y:l,dash:!0}),$i(e,{axis:"z",center:670,from:-230,to:230,crossings:[-160,0,170],laneOffsets:[-2.6,2.6],y:l,dash:!0}),$i(e,{axis:"x",center:-160,from:562,to:664,crossings:[],laneOffsets:[],y:l,dash:!1}),$i(e,{axis:"x",center:170,from:562,to:664,crossings:[],laneOffsets:[],y:l,dash:!1});for(const _ of hl){const v=_.maxX-_.minX,y=_.maxZ-_.minZ;e.add("field",Ge(pt(v,.03,y,10),(_.minX+_.maxX)/2,.064,(_.minZ+_.maxZ)/2));const R=9071173;for(let A=_.minX;A<=_.maxX+.1;A+=8)e.addColored(S(.24,1.25,.24,A,.68,_.minZ,R)),e.addColored(S(.24,1.25,.24,A,.68,_.maxZ,R));for(let A=_.minZ;A<=_.maxZ+.1;A+=8)e.addColored(S(.24,1.25,.24,_.minX,.68,A,R)),e.addColored(S(.24,1.25,.24,_.maxX,.68,A,R));e.addColored(S(v,.13,.12,(_.minX+_.maxX)/2,.92,_.minZ,R)),e.addColored(S(v,.13,.12,(_.minX+_.maxX)/2,.92,_.maxZ,R)),e.addColored(S(.12,.13,y,_.minX,.92,(_.minZ+_.maxZ)/2,R)),e.addColored(S(.12,.13,y,_.maxX,.92,(_.minZ+_.maxZ)/2,R))}const h=13129007,d=10108452;sn(e,"asphalt",108,.26,16.6,379,.06,0,6);for(const _ of[-5.2,0,5.2])e.addColored(S(104,.9,.7,379,-.5,_,d));for(const _ of[-8.25,8.25]){e.addColored(S(104,.16,.2,379,1.2,_,h)),e.addColored(S(104,.1,.14,379,.72,_,h));for(let v=328;v<=430;v+=4.5)e.addColored(S(.18,1.2,.18,v,.68,_,h))}for(const _ of[352,406]){for(const v of[-9.4,9.4])e.addColored(S(1.5,27,1.5,_,12.6,v,h)),e.addColored(S(2.1,1,2.1,_,.45,v,d));e.addColored(S(1.3,1.3,20.2,_,25.6,0,h)),e.addColored(S(.9,.9,19,_,11.2,0,d)),e.addColored(S(.7,.7,1.6,_,25.6,-10.6,16762967)),e.addColored(S(.7,.7,1.6,_,25.6,10.6,16762967))}const f=.115;for(const _ of[-9.4,9.4]){e.addColored(es(326,1.3,_,352,25.4,_,f*1.3,d,5)),e.addColored(es(432,1.3,_,406,25.4,_,f*1.3,d,5));let v={x:352,y:25.2};for(let y=1;y<=8;y++){const R=352+54*y/8,A=Math.abs(R-379)/27,w=6.2+19*Math.pow(A,1.15);e.addColored(es(v.x,v.y,_,R,w,_,f,14707262,5)),y>0&&y<8&&e.addColored(S(.1,w-.3,.1,R,.5+(w-.3)/2,_,d)),v={x:R,y:w}}}for(let _=332;_<=348;_+=5.3){const v=1.3+(_-326)/26*24.1;for(const y of[-9.4,9.4])e.addColored(S(.09,v-.2,.09,_,.55+(v-.2)/2,y,d))}for(let _=410;_<=428;_+=5.3){const v=1.3+(432-_)/26*24.1;for(const y of[-9.4,9.4])e.addColored(S(.09,v-.2,.09,_,.55+(v-.2)/2,y,d))}i.signs.add({text:"RIVERSIDE BRIDGE",x:352,y:14.6,z:10.24,w:7.2,h:1.8,ry:0,bg:"#7e2e1b",fg:"#ffe9c2",accent:"#ffc857",sub:"EST. 1958"}),sn(e,"wood",28,.18,57,-120,.16,357.5,3);for(const _ of[-131.5,-108.5]){for(let v=336;v<=383;v+=7.5)e.addColored(we(.42,.5,7.5,6,_,-2.9,v,5913640)),e.addColored(we(.47,.47,.3,6,_,.45,v,3942941));e.addColored(S(.28,.22,54,_,1.02,357.5,7031344));for(let v=333;v<=382;v+=7)e.addColored(S(.2,1,.2,_,.66,v,7031344))}const u=14709548,g=11884063;for(const _ of[-132.2,-107.8]){for(const v of[337.5,349.5])e.addColored(S(.95,12.6,.95,_,6.45,v,u)),t.addCircle(_,v,.75,13,"crane");e.addColored(S(1,1.05,14.2,_,12.9,343.5,u)),e.addColored(es(_,8.6,338.2,_,11.8,348.8,.24,g,5))}e.addColored(S(26.4,1.1,1.05,-120,13,337.5,u)),e.addColored(S(26.4,1.1,1.05,-120,13,349.5,u)),e.addColored(S(2.8,1.3,4.2,-115.5,12.1,343.5,3094848)),e.addColored(S(.25,4,.25,-115.5,9.9,343.5,2304044)),e.addColored(S(2.5,2.6,5.6,-115.5,7,343.5,2849685)),e.addColored(S(2.58,.35,5.68,-115.5,7.4,343.5,2056051));for(const[_,v,y,R,A,w]of[[-129.5,371,4.2,2.4,4.2,12157498],[-129.7,366,3.2,1.7,3.2,9267773],[-110.3,376,4.4,2.7,4.4,3108746],[-110.2,371.5,3,1.5,3,10114614]])e.addColored(S(y,R,A,_,.16+R/2,v,w)),t.addBox(_-y/2,_+y/2,v-A/2,v+A/2,3,"crate");i.signs.add({text:"PIER 9",x:-106,y:6,z:343.5,w:5.5,h:1.4,ry:Math.PI/2,bg:"#173142",fg:"#ffe8c4",accent:"#ffb03a",sub:"HARBOR DOCKS"});for(const[_,v]of[[-10,360],[102,362],[160,358]]){for(const A of[-1.6,1.6])for(const w of[-1.6,1.6])e.addColored(S(.22,3.2,.22,_+A,1.72,v+w,12754800));e.addColored(S(4.3,.25,4.3,_,3.42,v,14203276)),e.addColored(S(3.4,2,3.4,_,4.55,v,9425110)),e.addColored(S(3.8,.22,3.8,_,5.68,v,14772810)),e.addColored(nx(_,5.76,v)(os(4.5,4.5,1,14243903)),"prop"),e.addColored(S(1.2,.1,.4,_,4.7,v+1.72,1981773)),t.addBox(_-1.9,_+1.9,v-1.9,v+1.9,6,"lifeguard")}const x=[14896188,2854568,15906354,14638222,3972206,15761198],m=i.rng;for(let _=0;_<26;_++){const v=-240+m()*405,y=338+m()*30;if(Math.abs(v+120)<17&&y>335)continue;const R=x[_%x.length];e.addColored(we(.07,.09,2.9,5,v,1.55,y,15787730)),e.addColored(we(.1,2.3,.75,8,v,3.08,y,R)),e.addColored(we(2.3,2.34,.1,8,v,2.74,y,16774109));const A=m()*.8-.4;e.addColored(S(1,.06,2.1,v+1.2,.16,y+.6,[2916256,15259573,14704973,4694139][_%4],A))}const p=[[-244,337],[-205,344],[-182,357],[-150,351],[-72,345],[-40,363],[18,349],[52,360],[132,344],[176,354]];for(const[_,v]of p)ex(e,_,v,.95+_*7%5*.04,_%3===0?.1:-.08);i.signs.add({text:"SUNSET BEACH",x:148,y:2.4,z:336.2,w:12,h:3,ry:0,bg:"#0f5566",fg:"#fff0cc",accent:"#ffb03a",sub:"BRICKHAVEN PARKS DEPT."}),e.addColored(S(.35,3.4,.35,143.5,1.8,336,8149562)),e.addColored(S(.35,3.4,.35,152.5,1.8,336,8149562)),i.palms=p}function nx(i,e,t){return n=>(n.translate(i,e,t),n)}function Nt(i,{x:e,z:t,w:n,d:s,h:r,mat:a,y0:o=.14,collider:c=!0,roofColor:l=null,plinth:h=null}){const{B:d,cw:f}=i;return d.add(a,Ge(ia(n,r,s),e,o+r/2,t)),d.add("roof",Ge(pt(n+.8,.42,s+.8,4),e,o+r+.21,t)),c&&f.addBox(e-n/2,e+n/2,t-s/2,t+s/2,o+r+.5,"building"),(h||l)&&d.addColored(S(n+.16,.9,s+.16,e,o+.45,t,h||6117458)),o+r+.42}function ix(i,{x:e,z:t,w:n,d:s,h:r,mat:a,y0:o=.14,dir:c=1,sign:l=!0,awning:h=!0}){const{B:d}=i,f=t+c*(s/2);d.addColored(S(n+.14,2.65,s+.14,e,o+1.33,t,1518905));for(let u=-1;u<=1;u++)d.addColored(S(.22,2.5,.18,e+u*(n*.28),o+1.35,f+c*.1,14273976));if(d.addColored(S(n+.3,.26,.38,e,o+2.72,f+c*.08,h?15786955:3817284)),h){const u=Oc[Math.floor(i.rng()*Oc.length)];d.addColored(S(n*.64,.24,1.35,e,o+3.02,f+c*.62,u)),d.addColored(S(n*.64,.1,.16,e,o+2.86,f+c*1.3,16116952))}if(l){const u=Hc[Math.floor(i.rng()*Hc.length)],g=Math.min(n-2.5,9.4),x=g/4;i.signs.add({text:u[0],x:e,y:o+4.15,z:f+c*.16,w:g,h:x,ry:c<0?Math.PI:0,bg:u[1],fg:u[2],accent:u[3]})}}function Gc(i,e,t,n,s,r,a,o="urban"){const{B:c}=i,l=1+Math.floor(a()*2.2);for(let h=0;h<l;h++){const d=e+(a()-.5)*s*.45,f=t+(a()-.5)*r*.45,u=1.8+a()*2.2,g=1.1+a()*1.5;c.addColored(S(u,g,u*(.7+a()*.5),d,n+g/2,f,h%2?8357259:10133669))}if(o==="tower"){const h=5+a()*8;c.addColored(we(.16,.3,h,6,e+(a()-.5)*s*.3,n+h/2,t+(a()-.5)*r*.3,9213081)),c.addColored(we(.5,.7,2.2,6,e-s*.16,n+1.1,t+r*.1,10988978))}}function sx(i,e,t,n){const{x:s,z:r}=Jr(e,t),{rng:a}=i,o=n==="Downtown",c=n==="Harbor District",l=n==="Market District",h=n==="Northside",d=n==="Eastside",f=n==="Midtown",u=[[-1,-1],[1,-1],[-1,1],[1,1]];if(c){for(let x=0;x<u.length;x++){const[m,p]=u[x];if(x===0&&a()<.5)continue;const _=x===2||x===3,v=_?25:21+a()*2,y=_?21:18+a()*2,R=_?9+a()*2.5:6.5+a()*2.5,A=s+m*14.8,w=r+p*14.2,P=Nt(i,{x:A,z:w,w:v,d:y,h:R,mat:"warehouse",plinth:5661290}),b=p<0?-1:1;if(ax(i,A,w+b*(y/2+.9),v*.72,b,.14+2.9),a()<.6&&Gc(i,A,w,P,v,y,a,"ware"),a()<.55){const M=[12863279,2846613,14198317,3112277,9063836,13134376],L=A+(m>0?-v*.22:v*.22),I=w+(p>0?-y*.15:y*.15);i.B.addColored(S(2.5,2.6,6.1,L,1.5,I,M[Math.floor(a()*M.length)])),i.B.addColored(S(2.58,.3,6.18,L,2.3,I,2764596)),i.cw.addBox(L-1.25,L+1.25,I-3.05,I+3.05,3,"container")}}for(let x=-26;x<=26;x+=5.2)i.B.addColored(S(.16,1.7,.16,s+x,1,r-29.6,7173242));i.B.addColored(S(55,.1,.08,s,1.5,r-29.6,8291980));return}const g=(x,m)=>{const p=s+x*14.8,_=r+m*14.2;let v,y,R,A;if(o){v=24+a()*1.4,y=21+a()*1.6,R=44+a()*(f?55:68);const w=a();A=w<.5?"glass":w<.82?"office":"brick",f&&R<52&&(R=52+a()*30)}else if(f||d){v=22+a()*1.8,y=19+a()*2.2,R=(f?17:12)+a()*(f?24:17);const w=a();A=w<.34?"brick":w<.62?"office":w<.8?"stuccoA":w<.9?"stuccoC":"glass"}else{v=21+a()*2.6,y=18+a()*2.6,R=9.5+a()*9.5;const w=a();A=w<.3?"brick":w<.55?"stuccoA":w<.72?"stuccoB":w<.86?"stuccoD":"office"}return{x:p,z:_,w:v,d:y,h:R,mat:A,sx:x,sz:m}};for(const[x,m]of u){if(!o&&(x===1&&m===1&&a()<.35||x===-1&&m===1&&a()<.2)){const y=s+x*14.8,R=r+m*14.2;ox(i,y,R,24,22,a,1);continue}const p=g(x,m);e===5&&t===4&&x===-1&&m===-1&&(p.w=25.2,p.d=22.4,p.h=100,p.mat="glass");let v=Nt(i,{...p,plinth:o?4869973:a()<.5?7037528:null});if(Gc(i,p.x,p.z,v,p.w,p.d,a,o?"tower":"urban"),o)p.h>70&&(rx(i,p.x,p.z,p.w,p.d,v,2899533),i.B.add("roof",Ge(pt(p.w*.55,3.2,p.d*.55,4),p.x,v+1.6,p.z)),i.B.addColored(S(p.w*.56,.3,p.d*.56,p.x,v+3.3,p.z,12174023)));else{const y=l||h?.95:f||d?.55:.2;a()<y&&ix(i,{x:p.x,z:p.z,w:p.w,d:p.d,h:p.h,mat:p.mat,dir:m<0?-1:1,awning:l||h||a()<.6})}}if(e===5&&t===4){const x=s-14.8,m=r-14.2,p=.14+100.42;i.B.add("glass",Ge(ia(15.5,37,14.2),x,p+18.5,m)),i.B.add("roof",Ge(pt(16.3,.5,15,4),x,p+37.25,m)),i.B.addColored(S(2.4,12,2.4,x,p+37+6,m,2514819)),i.B.addColored(we(.2,.38,16,6,x,p+37+20,m,13620954)),i.B.addColored(S(.9,.9,.9,x,p+37+28.5,m,16734780)),i.signs.add({text:"BRICKHAVEN TOWER",x,y:p-5.5,z:m+q.d/2+.72,w:14.5,h:3.6,ry:0,bg:"#0e2233",fg:"#e8f4f8",accent:"#ffb03a",sub:"OBSERVATION DECK • 1962"})}}function rx(i,e,t,n,s,r,a){i.B.addColored(S(n+1,.9,s+1,e,r+.45,t,a))}function ax(i,e,t,n,s,r){const a=r+.9;i.B.addColored(S(n,.24,2.4,e,a,t,4674395)),i.B.addColored(S(n,.85,.2,e,a-.2,t+s*1.15,13129007));for(const o of[-1,1])i.B.addColored(S(.2,a-.14,.2,e+o*(n/2-.3),.14+(a-.14)/2,t+s*1,3753035))}function ox(i,e,t,n,s,r,a=2,o=[]){const{B:c,cw:l}=i;c.add("asphalt",Ge(pt(n,.04,s,5),e,.16,t));const h=4,d=(n-6)/h;for(let f=0;f<a;f++){const u=t+(f===0?-s*.24:s*.24);c.addColored(S(n-5,.02,.14,e,.188,u-2.8,14210248)),c.addColored(S(n-5,.02,.14,e,.188,u+2.8,14210248));for(let g=0;g<=h;g++)c.addColored(S(.14,.02,5.6,e-(n-6)/2+g*d,.188,u,14210248))}return{cols:h,rows:a}}function lx(i,e,t){const{x:n,z:s}=Jr(e,t),{rng:r,B:a,cw:o}=i;a.add("grass",Ge(pt(56.6,.03,56.6,6),n,.155,s));const c=[[-17,-16,-1],[17,-16,-1],[-17,16,1],[17,16,1]];for(let l=0;l<c.length;l++){const[h,d,f]=c[l],u=n+h,g=s+d,x=15.2+r()*.8,m=10.4+r()*1,p=3.9+r()*1.3,_=Bc[Math.floor(r()*Bc.length)],v=zc[Math.floor(r()*zc.length)],y=2.3+r()*.8,R=.16;a.add(_,Ge(ia(x,p,m),u,R+p/2,g));const A=os(m+1.5,x+1.4,y,v);Ge(A,0,0,0,0,Math.PI/2,0),A.translate(u,R+p,g),a.addColored(A),o.addBox(u-x/2,u+x/2,g-m/2,g+m/2,R+p+y,"house");const w=g+f*(m/2);a.addColored(S(1.05,2.05,.16,u,R+1.04,w+f*.06,l%2?5978662:3099738)),a.addColored(S(1.3,.14,.3,u,R+2.12,w+f*.08,15787730)),a.addColored(S(4.6,.2,2.1,u,R+.1,w+f*1,13221030)),a.addColored(S(4.8,.18,2.3,u,R+2.78,w+f*1.05,15853523));for(const M of[-2.15,2.15])a.addColored(S(.2,2.6,.2,u+M,R+1.45,w+f*1.95,15260871));a.addColored(S(.85,2.4,.85,u+(l%2?3.7:-3.7),R+p+y*.62,g+1.4,9722186));const P=u-4.5,b=6.2;a.add("asphalt",Ge(pt(3.2,.028,b,4),P,.174,w+f*(1.5+b/2-.9))),a.addColored(S(3.6,.75,.7,u+4.4,R+.38,w+f*.55,4160061)),i.trees.push({x:n+(h>0?27.4:-27.4)+(r()-.5)*.6,z:s+d+(f<0?5.5:-5.5),s:.85+r()*.3}),l===0&&i.trees.push({x:n+1.5,z:s+25.2,s:.8+r()*.3}),l===1&&i.trees.push({x:n-1,z:s-25.4,s:.85+r()*.3}),l===2&&i.trees.push({x:n+25.6,z:s-1.5,s:.75+r()*.3})}r()<.7&&i.trees.push({x:n-14,z:s-31,s:.65+r()*.2}),r()<.7&&i.trees.push({x:n+19,z:s+31,s:.65+r()*.2})}const be=.15;function cn(i,e,t,n=1){i.trees.push({x:e,z:t,s:n})}function Wc(i,e,t){const{B:n}=i;n.addColored(we(.1,.14,.78,6,e,.55,t,3817284)),n.addColored(we(.8,.8,.1,10,e,.98,t,15327955)),n.addColored(we(.07,.07,2.5,5,e+.3,1.3,t,15327955)),n.addColored(we(.12,1.55,.55,8,e+.3,2.75,t,14240573)),n.addColored(we(1.55,1.58,.08,8,e+.3,2.45,t,16248539))}function cx(i,e,t){const{B:n,signs:s}=i,r=e,a=t-4,o=44,c=40;Nt(i,{x:r,z:a,w:o,d:c,h:8.6,mat:"stuccoA",plinth:9383719});const h=a+c/2;n.addColored(S(o+.2,.8,.28,r,be+2.25,h+.08,13057844)),n.addColored(S(o*.86,.3,2.4,r,be+3.5,h+1.05,14240573));for(let d=-4;d<=4;d++)n.addColored(S(1.7,.32,2.42,r+d*4.2,be+3.51,h+1.05,16116437));n.addColored(S(5.4,2.55,.18,r,be+1.3,h+.1,1717313)),n.addColored(S(.18,2.55,.22,r,be+1.3,h+.12,15327177)),s.add({text:"RUSTY ANCHOR",x:r,y:be+6,z:h+.18,w:21,h:5,ry:0,bg:"#14384a",fg:"#ffe9c4",accent:"#ffb03a",sub:"DINER • SINCE 1974"}),n.addColored(S(o*.72+.7,.25,.3,r,be+8.75,h-3,2310222));for(const d of[-1,1])n.addColored(S(.32,2.6,.32,r+d*o*.35,be+9.8,h-3,2310222)),n.addColored(S(.2,2.2,.2,r+d*o*.15,be+9.55,h-3,2310222));s.add({text:"EAT",x:r,y:be+10.1,z:h-2.82,w:7,h:2.3,ry:0,bg:"#d94b3d",fg:"#fff3dc",accent:"#14384a",sub:"OPEN 24 HRS",border:!0});for(let d=0;d<3;d++)n.addColored(S(.2,.55,c*.82,r-o/2-.08,be+2.1+d*.72,a,d===1?15984335:2067087));Wc(i,e-14.5,t+20.5),Wc(i,e+14.5,t+20.5),i.points.dinerContact={x:e,z:t+28},i.points.diner={x:e,z:t+28},i.shops.push({id:"diner",type:"health",name:"Rusty Anchor Diner",pos:[e,t+28],radius:3,price:20,color:"#ff8a3d",blip:"diner"}),cn(i,e+25,t-24,1),cn(i,e+20,t-27,.85)}function hx(i,e,t){const{B:n,signs:s}=i,r=e,a=t-4,o=40,c=38;Nt(i,{x:r,z:a,w:o,d:c,h:10.4,mat:"brick",plinth:2765612});const h=a+c/2;n.addColored(S(o+.14,2.7,c+.14,r,be+1.35,a,1582623));for(const d of[-1,0,1])n.addColored(S(.22,2.6,.2,r+d*9.5,be+1.35,h+.12,14208440));n.addColored(S(o*.56,.28,1.5,r,be+3.1,h+.68,5464122)),n.addColored(S(3.6,2.5,.22,r,be+1.3,h+.13,1055510)),s.add({text:"AMMO NATION",x:r,y:be+5.85,z:h+.2,w:14.5,h:3.6,ry:0,bg:"#1b211b",fg:"#f4e7c9",accent:"#ffb03a",sub:"FIREARMS • AMMO • SURPLUS"}),n.addColored(S(1.8,1,1.2,r+5.8,be+.5,h+.85,9402962)),n.addColored(S(1.3,.9,1,r+6.3,be+1.45,h+.85,10258011)),n.addColored(S(1.6,.9,1.1,r-5.6,be+.45,h+.8,8293218)),i.points.ammoContact={x:e,z:t+29},i.points.ammo={x:e,z:t+29},i.shops.push({id:"ammo",type:"ammo",name:"AmmoNation",pos:[e,t+29],radius:3,price:60,color:"#ffb03a",blip:"ammo"}),cn(i,e-25,t-25,.95)}function dx(i,e,t){const{B:n,signs:s}=i,r=e,a=t-4,o=38,c=38;Nt(i,{x:r,z:a,w:o,d:c,h:9.2,mat:"stuccoB",plinth:3812390});const h=a+c/2;n.addColored(S(o+.14,2.7,c+.14,r,be+1.35,a,1912632)),n.addColored(S(o*.62,.3,1.6,r,be+3.15,h+.72,16761415)),n.addColored(S(4.4,2.5,.2,r,be+1.3,h+.12,1320237)),s.add({text:"BIG BITE",x:r,y:be+5.9,z:h+.2,w:13.5,h:3.5,ry:0,bg:"#2b1511",fg:"#ffe8a8",accent:"#ff5b3d",sub:"BURGERS • SHAKES • FRIES"}),n.addColored(we(1.05,1.05,.42,10,r-12.5,be+9.75,h-4.5,14260805)),n.addColored(we(1.2,1.2,.22,10,r-12.5,be+10.1,h-4.5,5016124)),n.addColored(we(1.15,1.15,.3,10,r-12.5,be+10.36,h-4.5,7158306)),n.addColored(we(1.05,.9,.55,10,r-12.5,be+10.78,h-4.5,14721102)),i.points.burgerContact={x:e,z:t+29},i.points.burger={x:e,z:t+29},i.shops.push({id:"burger",type:"health",name:"Big Bite Burgers",pos:[e,t+29],radius:3,price:25,color:"#ff5b3d",blip:"diner"}),cn(i,e+25,t-25,.9)}function fx(i,e,t){const{B:n,signs:s,cw:r}=i,a=e-21,o=t;Nt(i,{x:a,z:o,w:14,d:32,h:7.4,mat:"stuccoD",plinth:3098173}),n.addColored(S(14.14,2.7,32.14,a,be+1.35,o,1388586));for(const x of[-1,0,1])n.addColored(S(.2,2.55,.2,a-7.1,be+1.35,o+x*9,14800576));n.addColored(S(1.35,.26,22,a-7.55,be+3.05,o,3120760)),n.addColored(S(.16,.1,22,a-8.2,be+2.92,o,16051417)),s.add({text:"CORNER 24",x:a-7.18,y:be+4.85,z:o,w:12.5,h:3.1,ry:-Math.PI/2,bg:"#0f2c25",fg:"#eaf6ed",accent:"#39c28f",sub:"MARKET • OPEN LATE"});const c=e+9.5,l=t-2,h=22,d=20,f=7.4;n.add("stuccoA",Ge(ia(h,f,d),c,.16+f/2,l)),n.add("roof",Ge(pt(h+.8,.38,d+.8,4),c,.16+f+.19,l));const u=os(d+1.4,h+1.4,2.9,9390902);Ge(u,0,0,0,0,Math.PI/2,0),u.translate(c,.16+f+.38,l),n.addColored(u),r.addBox(c-h/2,c+h/2,l-d/2,l+d/2,.16+f+3.4,"safehouse");const g=l+d/2;n.addColored(S(6.2,2.7,.2,c+5.6,.16+1.35,g+.08,13616044));for(let x=0;x<4;x++)n.addColored(S(6,.08,.24,c+5.6,.16+.5+x*.62,g+.1,10194809));n.addColored(S(1.1,2.2,.18,c-5.6,.16+1.1,g+.09,5911585)),n.addColored(S(3.8,.18,2,c-5.6,.16+2.85,g+.85,15853523));for(const x of[-7.5,-3.7])n.addColored(S(.2,2.7,.2,c+x,.16+1.45,g+1.7,15260871));n.addColored(S(5,.2,2,c-5.6,.16+.1,g+.95,13089187)),s.add({text:"VEGA",x:c-5.6,y:.16+3.45,z:g+.12,w:2.4,h:.62,ry:0,bg:"#152a35",fg:"#ffe2b0",accent:"#ffb03a",border:!1}),n.add("concrete",Ge(pt(23,.03,18.4,4),c,.158,g+9.2)),n.addColored(S(4.2,.7,.65,c-8.8,.16+.35,l-3,4160061)),n.addColored(S(3.2,.85,.85,c+9.6,.16+.42,g+.8,4291392)),cn(i,c+10.2,l-6.6,.82),cn(i,e-24.5,t-27.5,.9),i.points.safehouse={x:c,z:g+18},i.points.corner24={x:a-9.7,z:o},i.points.corner24Shop={x:a-10,z:o},i.shops.push({id:"corner24",type:"health",name:"Corner 24 Market",pos:[a-10,o],radius:2.6,price:15,color:"#39c28f",blip:"diner"})}function ux(i,e,t){const{B:n}=i;n.addColored(we(4.4,4.6,.35,8,e,.33,t,13286823));for(let s=0;s<8;s++){const r=s/8*Math.PI*2;n.addColored(S(.22,3,.22,e+Math.cos(r)*3.7,2,t+Math.sin(r)*3.7,15787731))}n.addColored(we(.25,5.2,2,8,e,4.55,t,3112312)),n.addColored(we(.1,.45,.8,6,e,5.85,t,14922300)),i.cw.addCircle(e,t,4.3,6,"gazebo")}function Xc(i,e,t,n=0){const{B:s,cw:r,signs:a}=i;if(s.add("grass",Ge(pt(57,.04,57,6),e,.16,t)),s.add("concrete",Ge(pt(57,.035,3.4,4),e,.172,t)),s.add("concrete",Ge(pt(3.4,.035,57,4),e,.173,t)),n===0){s.addColored(we(3.7,4,.55,14,e,.42,t,12366237)),s.addColored(we(3.25,3.25,.16,14,e,.74,t,4892356)),s.addColored(we(.55,.75,1.8,10,e,1.5,t,13616562)),s.addColored(we(1.45,.7,.35,12,e,2.45,t,12366237)),s.addColored(we(1.2,1.2,.12,12,e,2.64,t,6733013)),s.addColored(we(.2,.28,1.1,8,e,3.1,t,14208441)),r.addCircle(e,t,3.9,2.8,"fountain");for(const[o,c]of[[-20,-19],[19,-20],[-21,18],[20,19],[-25,0],[25,2]])cn(i,e+o,t+c,.85+(o+c+50)%5*.05);for(const[o,c,l]of[[-7,0,Math.PI/2],[7,0,-Math.PI/2],[0,-7,0],[0,7,Math.PI]])s.addColored(S(2,.12,.6,e+o,.7,t+c,9069118,l)),s.addColored(S(.14,.65,.55,e+o+(l===Math.PI/2,0),.5,t+c,3817284,l));a.add({text:"MEMORIAL PARK",x:e,y:.16+3.2,z:t-31.4,w:12,h:2.8,ry:Math.PI,bg:"#1d4434",fg:"#f3e9cf",accent:"#e6b23c",sub:"EST. 1946"});for(const o of[-1,1])s.addColored(S(.3,2.2,.3,e+o*5.4,1.25,t-31,8149562));i.points.park={x:e-10,z:t+0}}else{ux(i,e,t-9);for(const[o,c]of[[-19,-20],[19,-21],[-22,16],[21,19],[-9,22],[12,23]])cn(i,e+o,t+c,.9+(o+c+60)%4*.06);a.add({text:"EASTSIDE PARK",x:e,y:.16+3.1,z:t-31.4,w:12,h:2.8,ry:Math.PI,bg:"#173a4a",fg:"#ffeccb",accent:"#2fb5a8",sub:"COMMUNITY GREEN"});for(const o of[-1,1])s.addColored(S(.3,2.1,.3,e+o*5.4,1.2,t-31,8149562));i.points.eastsidePark={x:e,z:t+8}}}function px(i,e,t){const{B:n,signs:s,cw:r}=i,a=e,o=t+3,c=44,l=38;Nt(i,{x:a,z:o,w:c,d:l,h:22,mat:"civic",plinth:8221798});const d=o-l/2;n.addColored(S(44.2,.9,38.2,a,be+5.1,o,10433856)),n.addColored(S(5.4,2.7,.18,a,be+1.35,d-.08,1587014)),n.addColored(S(1.1,4,.22,a,be+15.5,d-.1,14960703)),n.addColored(S(4,1.1,.22,a,be+15.5,d-.1,14960703)),s.add({text:"BRICKHAVEN GENERAL",x:a,y:be+10.2,z:d-.2,w:22,h:4.8,ry:Math.PI,bg:"#122d3d",fg:"#f4f1e8",accent:"#e4483f",sub:"EMERGENCY • 24 HOURS"}),n.addColored(S(13,.32,5.2,a,be+4.35,d-2.3,15327956)),n.addColored(S(13.2,.35,.3,a,be+4.25,d-4.9,14960703));for(const f of[-5.6,5.6])n.addColored(we(.3,.34,4.2,8,a+f,be+2.1,d-4.4,14933199)),r.addCircle(a+f,d-4.4,.45,5,"column");n.add("asphalt",Ge(pt(9,.025,14,4),a+14,.15,d-9));for(let f=0;f<3;f++)n.addColored(S(.25,.02,7,a+11+f*3,.172,d-9,15327697));i.points.hospital={x:a,z:d-6.5},i.points.respawn={x:a,z:d-9,heading:Math.PI},cn(i,e-25.5,t+26,.9),cn(i,e+25.5,t+26,.9)}function mx(i,e,t){const{B:n,signs:s,cw:r}=i,a=e+2,o=t-6,c=36,l=32;Nt(i,{x:a,z:o,w:c,d:l,h:96,mat:"office",plinth:6643026});const d=o+l/2;n.addColored(S(c+.3,1.3,l+.3,a,be+1.8,o,7234904)),n.addColored(S(7,3.8,.2,a,be+2,d+.12,1453886)),n.addColored(S(8.2,.35,.3,a,be+4.15,d+.14,14201434)),s.add({text:"BRICKHAVEN TRUST",x:a,y:be+9.6,z:d+.2,w:22,h:5.2,ry:0,bg:"#122737",fg:"#f3ecd9",accent:"#f0b83c",sub:"FOUNDED 1921 • VAULT • LOANS"});for(const f of[-13,-4.5,4.5,13]){const u=a+f,g=d+9;n.addColored(S(1.5,.5,1.5,u,.42,g,13879992)),n.addColored(we(.55,.65,8,10,u,4.65,g,15130576)),n.addColored(S(1.4,.45,1.4,u,8.85,g,13879992)),r.addCircle(u,g,.8,9,"column")}n.add("concrete",Ge(pt(56,.03,21,4.5),a,.156,d+10.2)),n.addColored(S(14,.22,2.2,a,.26,d+1.3,14143422)),n.addColored(S(12,.22,2.2,a,.42,d+.7,14867145)),i.points.bankTruck={x:32,z:-18,heading:0},cn(i,e-25.5,t+25.5,.9),cn(i,e+25.5,t+25.5,.9)}function gx(i,e,t){const{B:n,signs:s}=i,r=e,a=t+6,o=48,c=40;Nt(i,{x:r,z:a,w:o,d:c,h:20,mat:"civic",plinth:4083553});const h=a-c/2;n.addColored(S(o+.2,1.5,c+.2,r,be+2,a,2441567)),n.addColored(S(6.2,2.9,.2,r,be+1.45,h-.1,1321789)),n.addColored(S(7.4,.32,.32,r,be+4.1,h-.18,10467534)),n.addColored(S(4.2,4.6,.3,r,be+12.8,h-.12,2377322)),s.add({text:"BRICKHAVEN PD",x:r,y:be+12.8,z:h-.32,w:9.6,h:2.4,ry:Math.PI,bg:"#10233e",fg:"#f0f4f8",accent:"#6fb0f0",sub:"9TH PRECINCT"}),s.add({text:"POLICE",x:r,y:be+7.4,z:h-.22,w:9.5,h:2.6,ry:Math.PI,bg:"#f0ede4",fg:"#16304d",accent:"#2f6fb5",sub:"PROTECT & SERVE"});for(const d of[-1,1])n.add("glow",S(.5,.5,.3,r+d*4.2,be+3.4,h-.2,5810431));n.addColored(S(.18,12,.18,r-19,6.2,h-6.5,13225683)),n.addColored(S(2.8,1.6,.08,r-17.65,11.2,h-6.5,15184698)),n.addColored(S(.7,1.6,.1,r-17.65,11.2,h-6.5,2313610)),i.points.police={x:r,z:h-5}}function xx(i,e,t){const{B:n,cw:s}=i;n.add("sand",Ge(pt(57,.035,57,6),e,.158,t));for(let f=-27;f<=27;f+=4.5)Math.abs(f-4)<6||n.addColored(S(.18,2,.18,e+f,1.16,t-30.6,7305085));n.addColored(S(22,.12,.12,e-15,1.9,t-30.6,7305085));const r=e+20,a=t-15,o=16,c=22,l=3,h=4.6;for(const f of[-o/2,0,o/2])for(const u of[-c/2,0,c/2])n.addColored(S(.7,l*h+1.2,.7,r+f,(l*h+1.2)/2+.14,a+u,11182999));for(let f=1;f<=l;f++)n.addColored(S(o+1.2,.4,c+1.2,r,.14+f*h,a,10459276)),f===l&&(n.addColored(S(o+1.3,.16,.16,r,.14+f*h+1.25,a-c/2-.5,15764014)),n.addColored(S(o+1.3,.16,.16,r,.14+f*h+1.25,a+c/2+.5,15764014)),n.addColored(S(.16,.16,c+1.2,r-o/2-.5,.14+f*h+1.25,a,15764014)));n.addColored(S(1,8,1,r-o/2,.14+l*h+4.3,a-c/2,10064518)),n.addColored(we(.1,.14,5,5,r-o/2,.14+l*h+10.5,a-c/2,6186089)),s.addBox(r-o/2-.6,r+o/2+.6,a-c/2-.6,a+c/2+.6,16,"construction"),n.addColored(S(5.6,2.6,2.5,e-19,1.46,t-22,14999764)),n.addColored(S(5.7,.25,2.6,e-19,2.86,t-22,3112078)),n.addColored(S(1.2,.8,.1,e-17.5,1.9,t-20.72,2706524)),s.addBox(e-21.8,e-16.2,t-23.25,t-20.75,3,"site-office");const d=[[e-10,t+14,14711342],[e-8.4,t+15.2,3895976],[e-12.5,t-15,14197292],[e-16,t+5,5212753]];for(const[f,u,g]of d)n.addColored(we(.42,.42,1.15,8,f,.74,u,g));for(const[f,u,g]of[[e-8,t-10,.2],[e-3,t-22,-.3],[e+4,t+20,.5]])n.addColored(S(3.4,.35,.3,f,1.15,u,15905076,g)),n.addColored(S(.16,1.1,.16,f-1.4,.7,u,15327954,g)),n.addColored(S(.16,1.1,.16,f+1.4,.7,u,15327954,g));i.points.construction={x:e-8,z:t}}const wt=.15;function _x(i,e,t){const{B:n,signs:s,cw:r}=i,a=e-1,o=t-11,c=42,l=34;Nt(i,{x:a,z:o,w:c,d:l,h:8,mat:"warehouse",plinth:4015950});const d=o+l/2;n.addColored(S(24,3.8,.25,a,wt+1.9,d+.13,13189942));for(let u=0;u<5;u++)n.addColored(S(24,.12,.28,a,wt+.5+u*.72,d+.14,9382947));n.addColored(S(30,.28,2.6,a,wt+4.25,d+1.15,3753035)),n.addColored(S(8.6,2.5,.2,a+14,wt+1.25,d+.12,1784133)),s.add({text:"AUTO FIX",x:a,y:wt+6.15,z:d+.24,w:16,h:3.9,ry:0,bg:"#16181c",fg:"#ffd25a",accent:"#e4483f",sub:"REPAIRS • RESPRAY • TOWING"}),n.add("asphalt",Ge(pt(60,.035,24.5,5),e,.155,t+19.2));for(let u=0;u<5;u++)n.addColored(S(.15,.02,5.6,e-26+u*4.6,.185,t+26.6,14933713));n.addColored(S(19,.02,.15,e-16.8,.185,t+23.8,14933713));const f=2369323;for(const[u,g,x]of[[e+24,t+12,3],[e+23.2,t+15,2],[e-26,t+9,2]])for(let m=0;m<x;m++)n.addColored(we(.62,.62,.34,9,u,.35+m*.36,g,f));r.addCircle(e+24,t+12,.9,2,"tires");for(const[u,g,x]of[[e+20.5,t+20,1.5],[e-25,t+21,1.2]])n.addColored(S(x,x,x,u,.16+x/2,g,9399106));i.points.garage={x:e+3,z:t+19.5},i.shops.push({id:"garage",type:"repair",name:"Auto Fix Garage",pos:[e-17,t+15],radius:3.4,price:50,color:"#ffd25a",blip:"garage"})}function vx(i,e,t){const{B:n,signs:s,cw:r}=i,a=e,o=t-13,c=52,l=34;Nt(i,{x:a,z:o,w:c,d:l,h:11.5,mat:"warehouse",plinth:4608602});const d=o+l/2;for(const g of[-14,0,14]){n.addColored(S(6.4,4.4,.25,a+g,wt+2.2,d+.13,2438204));for(let x=0;x<5;x++)n.addColored(S(6.4,.08,.28,a+g,wt+.55+x*.82,d+.14,5202026))}n.addColored(S(26,.3,2.6,a,wt+4.8,d+1.15,3753035)),s.add({text:"HARBOR FREIGHT",x:a,y:wt+8.1,z:d+.24,w:22,h:5.2,ry:0,bg:"#102535",fg:"#ffe8c2",accent:"#f08a2e",sub:"LOGISTICS • BERTH 7 • NO TRESPASSING"}),n.add("asphalt",Ge(pt(62,.035,26.5,5),e,.155,t+18.2));const f=[12863279,2846613,14198317,3112277,9063836];[[e-25,t+18,2.5,6.2,2.6,f[0]],[e-25,t+24.5,2.5,6.2,2.6,f[1]],[e+25,t+18,2.5,6.2,2.6,f[2]],[e+25,t+24.5,2.5,6.2,2.6,f[3]],[e+25,t+21.2,2.5,6.2,2.6,f[4]],[e-17,t+26.5,6.2,2.5,2.6,f[2]]].forEach(([g,x,m,p,_,v],y)=>{const R=y===4?2.81:.16;n.addColored(S(m,_,p,g,R+_/2,x,v)),n.addColored(S(m+.08,.22,p+.08,g,R+_-.3,x,2896696)),r.addBox(g-m/2,g+m/2,x-p/2,x+p/2,4,"container")}),i.points.freight={x:e,z:t+19.5}}function yx(i,e,t){const{B:n,signs:s,cw:r}=i,a=e-1,o=t-14,c=50,l=32;Nt(i,{x:a,z:o,w:c,d:l,h:10.5,mat:"warehouse",plinth:4608602});const d=o+l/2;for(const u of[-13,0,13]){n.addColored(S(5.8,4,.25,a+u,wt+2,d+.13,2241082));for(let g=0;g<4;g++)n.addColored(S(5.8,.08,.28,a+u,wt+.55+g*.85,d+.14,5070440))}s.add({text:"PIER 9 DOCKS",x:a,y:wt+7.4,z:d+.24,w:21,h:4.8,ry:0,bg:"#0f2b3a",fg:"#fff0d0",accent:"#ffb03a",sub:"CARGO • CUSTOMS • STORAGE"}),n.add("asphalt",Ge(pt(58,.035,27,5),e,.155,t+18.5));const f=[[e+25,t+14,4.2,2.5,4.2,3108746],[e+26,t+21,3.2,1.7,3.2,12157498],[e-25.5,t+15.5,3.4,2.2,3.4,9851183]];for(const[u,g,x,m,p,_]of f)n.addColored(S(x,m,p,u,.16+m/2,g,_)),n.addColored(S(x+.08,.18,p+.08,u,.16+m-.2,g,2896696)),r.addBox(u-x/2,u+x/2,g-p/2,g+p/2,3.5,"crate");for(let u=0;u<4;u++)n.addColored(S(.3,.02,2.4,e-1,.188,t+5+u*5.5,14472904));i.points.package={x:-120,z:374}}function Mx(i,e,t){const{B:n,signs:s,cw:r}=i,a=e-12,o=t-14,c=28,l=24;Nt(i,{x:a,z:o,w:c,d:l,h:8.2,mat:"stuccoB",plinth:2959914});const d=o+l/2;n.addColored(S(c+.14,2.7,l+.14,a,wt+1.35,o,1843750));for(const f of[-1,0,1])n.addColored(S(.22,2.6,.2,a+f*8.5,wt+1.35,d+.12,14208440));n.addColored(S(c*.58,.28,1.4,a,wt+3.1,d+.65,3116442)),s.add({text:"SUNSET LIQUOR",x:a,y:wt+5.6,z:d+.22,w:13.5,h:3.4,ry:0,bg:"#1a1410",fg:"#ffe0a3",accent:"#ef4d6f",sub:"COLD BEER • ICE • LOTTO"}),n.add("asphalt",Ge(pt(18,.035,22,5),e+19,.157,t+6));for(let f=0;f<3;f++)n.addColored(S(.15,.02,5.4,e+12+f*5.6,.186,t+6,14933713));i.points.liquor={x:a,z:d+13},i.shops.push({id:"liquor",type:"health",name:"Sunset Liquor",pos:[a,d+13],radius:3.2,price:20,color:"#ef4d6f",blip:"diner"})}function qc(i,e,t,n=0){const{B:s,signs:r,cw:a}=i;if(s.add("sand",Ge(pt(57,.04,57,6),e,.16,t)),n===0){const o=e+14,c=t+8,l=12,h=8;Nt(i,{x:o,z:c,w:l,d:h,h:4.1,mat:"stuccoD",plinth:2772830});const f=c+h/2;s.addColored(S(l+.12,2.5,h+.12,o,wt+1.25,c,1588299)),s.addColored(S(l*.8,.28,1.8,o,wt+2.95,f+.8,2597816)),r.add({text:"SURF SHACK",x:o,y:wt+4.35,z:f+.2,w:8.5,h:2.1,ry:0,bg:"#0f4d60",fg:"#fff0c9",accent:"#ffd257",sub:"RENTALS • SHAVED ICE"});for(let u=0;u<4;u++)s.addColored(S(.55,2.6,.2,o-8.2,1.5,c+1.6+u*.65,[16763722,16739157,3523765,15986661][u],0,0,.12));a.addBox(o-8.6,o-7.8,c+1.2,c+4.2,3,"surf-rack"),a.addCircle(o-15.5,t-10,1.6,2,"palapa"),s.addColored(we(.18,.22,3.4,6,o-15.5,1.85,t-10,9069118)),s.addColored(we(.3,3.4,1.3,8,o-15.5,4,t-10,14201694)),s.addColored(Wr(.35,6,4,o-15.5,4.85,t-10,9069118)),i.points.surfShack={x:o,z:f+8}}else{s.add("sand",Ge(pt(18,.02,12,5),e,.19,t));for(const o of[-1,1])s.addColored(S(.16,2.6,.16,e+o*6.5,1.48,t,15854300)),s.addColored(S(.08,.08,3.2,e+o*6.5,1.55,t,15854300));s.addColored(S(13,.9,.06,e,2.3,t,16051939)),s.addColored(S(13,.1,.08,e,2.78,t,2846624));for(const[o,c,l]of[[e-14,t-15,14772810],[e+14,t-15,2854568]])s.addColored(S(4.6,2.6,4,o,1.46,c,l)),s.addColored(S(5.2,.26,4.6,o,2.86,c,15919059)),s.addColored(S(1.2,1.9,.15,o,1.2,c+2.05,1782849)),a.addBox(o-2.4,o+2.4,c-2.1,c+2.1,3,"cabana");i.points.volleyball={x:e,z:t+9}}}function Sx(i){const{B:e,signs:t,cw:n,scene:s}=i;t.add({text:"BRIAR COUNTY",x:438.2,y:3.6,z:13.6,w:10.5,h:2.8,ry:-Math.PI/2,bg:"#1c4730",fg:"#fff0cf",accent:"#ffb03a",sub:"WELCOME • DRIVE SAFELY"});for(const I of[9.2,18])e.addColored(S(.3,3.6,.3,438.3,1.85,I,8018490));const r=620,a=-52,o=28,c=21,l=9.2;Nt(i,{x:r,z:a,w:o,d:c,h:l,mat:"brick",plinth:4860450});const h=os(c+1.8,o+1.6,5.2,5594212);Ge(h,0,0,0,0,Math.PI/2,0),h.translate(r,.16+l+.42,a),e.addColored(h);const d=a+c/2;e.addColored(S(8.4,6.4,.22,r,.16+3.2,d+.1,5189154)),e.addColored(S(8.8,.36,.28,r,.16+6.5,d+.14,15787730)),e.addColored(S(.32,6.4,.28,r,.16+3.2,d+.14,15787730)),e.addColored(S(12,.3,.26,r,.16+6.7,d+.12,15787730)),e.addColored(S(.8,3.2,.8,r,.16+l+6.2,a,9187110)),e.addColored(bx(r,.16+l+4.75,a)(os(2.6,2.6,1.2,4607059))),e.addColored(we(4.5,4.5,16,12,643,8.2,-58,12567492)),e.addColored(we(4.56,4.6,.5,12,643,5.2,-58,9410459)),e.addColored(we(4.56,4.6,.5,12,643,11.2,-58,9410459)),e.addColored(Wr(4.5,12,6,643,16.2,-58,10133924,.55)),n.addCircle(643,-58,4.8,18,"silo");const f=650,u=49,g=19,x=14,m=6.2;Nt(i,{x:f,z:u,w:g,d:x,h:m,mat:"stuccoA",plinth:7165256});const p=os(x+1.8,g+1.7,3.2,9390902);Ge(p,0,0,0,0,Math.PI/2,0),p.translate(f,.16+m+.42,u),e.addColored(p);const _=u-x/2-.7;e.addColored(S(8.6,.25,2.6,f-2.5,.16+3,_-.5,15853008));for(const I of[-6.2,1.4])e.addColored(S(.24,2.9,.24,f+I,.16+1.5,_-1.5,15195078));e.addColored(S(1.2,2.25,.2,f-2.5,.16+1.12,_+.68,5190435));for(const I of[-7.2,4.2])e.addColored(S(.2,2.2,.24,f+I,.16+3.9,_+.68,16116953)),e.addColored(S(2.4,.2,.24,f+I,.16+4.95,_+.68,16116953)),e.addColored(S(2.4,.2,.24,f+I,.16+2.85,_+.68,16116953)),e.addColored(S(.8,1.95,.25,f+I,.16+3.9,_+.7,4094607));e.addColored(S(.9,2.6,.9,f+5.4,.16+m+3.6,u-1,9394762)),t.add({text:"BRIAR FARM",x:f-2.5,y:.16+3.45,z:_-.95,w:4.8,h:1.2,ry:Math.PI,bg:"#284a34",fg:"#ffeccb",accent:"#e9b24a",border:!1}),i.points.farm={x:650,z:24};const v=598,y=84;for(let I=0;I<4;I++){const N=I/4*Math.PI*2+.4;e.addColored(S(.24,13.5,.24,v+Math.cos(N)*.9,6.9,y+Math.sin(N)*.9,9202245,0,.055*Math.cos(N),-.055*Math.sin(N)))}for(const I of[3.5,7.2,10.5])e.addColored(S(2.5-I*.08,.2,2.5-I*.08,v,I,y,8150077));e.addColored(S(3,.32,3,v,13.8,y,7229749)),n.addCircle(v,y,1.8,14,"windmill");const R=new bt,A=new An({color:5913896}),w=new An({color:15260867,side:Wt}),P=new Be(new En(.42,.42,1,8),A);P.rotation.x=Math.PI/2,R.add(P);for(let I=0;I<4;I++){const N=new bt,V=new Be(new qt(.22,8,.18),A);V.position.y=4,N.add(V);const X=new Be(new qt(1.1,5.8,.08),w);X.position.set(.45,5,.05),N.add(X),N.rotation.z=I/4*Math.PI*2,R.add(N)}R.position.set(v,16,y+1.7),R.name="windmill-rotor",s.add(R),i.dynamic.windmill=R;for(const[I,N,V]of[[604,-28,.2],[607,-25.5,.5],[640,-34,1.2],[636,-36,.8]])e.addColored(we(1.15,1.15,1.6,10,I,1.15,N,14266972,Math.PI/2,V,0)),n.addCircle(I,N,1.2,2.5,"hay");const b=674,M=29;e.addColored(S(2,1.25,3.6,b,1.15,M,3112266)),e.addColored(S(1.7,1.5,1.6,b,2.15,M-.6,2517310)),e.addColored(S(1.45,.9,.2,b,2.25,M+.24,2178379)),e.addColored(S(1.2,.9,.05,b,2.2,M-1.42,2178379));for(const[I,N,V,X]of[[-1.05,-1,.95,.55],[1.05,-1,.95,.55],[-.95,1.25,.55,.4],[.95,1.25,.55,.4]])e.addColored(we(V,V,X,10,b+I,V,M+N,2303530,0,0,Math.PI/2)),e.addColored(we(V*.45,V*.45,X+.06,8,b+I,V,M+N,14200906,0,0,Math.PI/2));e.addColored(we(.14,.18,1.8,6,b+.65,2.75,M+1,3422526)),n.addBox(b-1.4,b+1.4,M-2,M+2,3.2,"tractor");const L=10848870;for(const[I,N,V]of[[628,643,18],[657,692,18]]){for(let X=I;X<=N+.1;X+=4)e.addColored(S(.2,1.3,.2,X,.72,V,L));e.addColored(S(N-I,.14,.1,(I+N)/2,.95,V,L)),e.addColored(S(N-I,.14,.1,(I+N)/2,.52,V,L))}for(const I of[628,692]){for(let N=18;N<=62;N+=4.5)e.addColored(S(.2,1.3,.2,I,.72,N,L));e.addColored(S(.1,.14,44,I,.95,40,L)),e.addColored(S(.1,.14,44,I,.52,40,L))}}function bx(i,e,t){return n=>(n.translate(i,e,t),n)}const Vo={"2,1":cx,"3,1":hx,"5,1":dx,"2,2":fx,"2,3":(i,e,t)=>Xc(i,e,t,0),"2,4":px,"4,2":xx,"4,3":mx,"4,5":gx,"3,6":_x,"1,6":vx,"2,7":yx,"6,6":Mx,"6,7":(i,e,t)=>qc(i,e,t,0),"7,7":(i,e,t)=>qc(i,e,t,1),"6,4":(i,e,t)=>Xc(i,e,t,1)};function Xh(i,e){return e>=6&&i<=5?"Harbor District":i<=1&&e<=5?"Maple Heights":e<=1&&i>=2&&i<=4?"Market District":e<=1&&i>=5?"Northside":i>=3&&i<=5&&e>=2&&e<=5?"Downtown":i>=6&&e>=4?"Eastside":"Midtown"}function wx(i){const n=s=>[-320,-240,-160,-80,0,80,160,240,320].some(r=>Math.abs(s-r)<11);for(const s of[-320,-240,-160,-80,0,80,160,240,320])for(let r=-300;r<=300;r+=30)if(!n(r)){for(const a of[-1,1]){const o=s+a*6.8;i.addColored(we(.1,.15,5.3,5,r,2.75,o,3093818)),i.addColored(S(.12,.12,1.5,r,5.32,o-a*.6,3093818)),i.add("glow",S(.42,.16,.75,r,5.25,o-a*1.2,16766604))}for(const a of[-1,1]){const o=s+a*6.8;i.addColored(we(.1,.15,5.3,5,o,2.75,r,3093818)),i.addColored(S(1.5,.12,.12,o-a*.6,5.32,r,3093818)),i.add("glow",S(.75,.16,.42,o-a*1.2,5.25,r,16766604))}}}function Tx(i){const{rng:e}=i,t=(a,o,c=5)=>hl.some(l=>a>l.minX-c&&a<l.maxX+c&&o>l.minZ-c&&o<l.maxZ+c),n=(a,o)=>Math.abs(o)<=11||Math.abs(a-670)<=10&&Math.abs(o)<=238||Math.abs(o+160)<=8&&a>=550&&a<=680||Math.abs(o-170)<=8&&a>=550&&a<=680;let s=0,r=0;for(;s<185&&r<4e3;){r++;const a=434+e()*332,o=-332+e()*664;n(a,o)||t(a,o)||a>602&&a<704&&o>-82&&o<80||a<472&&Math.abs(o)<30||(a-598)**2+(o-84)**2<64||(i.trees.push({x:a,z:o,s:.95+e()*.7,pine:e()<.3,wild:!0}),s++)}for(const[a,o,c]of[[630,8,1.05],[700,30,1.15],[690,-20,1],[606,68,.95],[462,60,1.1],[476,-42,1]])i.trees.push({x:a,z:o,s:c,wild:!0})}function Ex(i,e,t){const n=new En(.16,.26,1,5);n.translate(0,.5,0);const s=new rl(1,0),r=new sl(1,1,6),a=new An({color:16777215}),o=new An({color:16777215,flatShading:!0}),c=i.filter(w=>w.pine),l=i.filter(w=>!w.pine),h=new Nr(n,a,i.length),d=new Nr(s,o,Math.max(1,l.length)),f=new Nr(r,o,Math.max(1,c.length)),u=new tt,g=new Rn,x=new D,m=new D,p=new Pe,_=[5082173,6265925,4160058,7250762,8037706,4883527],v=[13601330,12805434,14067259];let y=0,R=0,A=0;for(const w of i){const P=w.s||1,b=!!w.pine,M=(b?2.6:3.1)*P;if(x.set(w.x,xt(w.x,w.z)-.05,w.z),g.identity(),m.set(P,M,P),u.compose(x,g,m),h.setMatrixAt(y,u),p.setHex(Sn(t,[7031343,7754550,6243371])),h.setColorAt(y,p),y++,b)x.set(w.x,xt(w.x,w.z)+4*P,w.z),m.set(1.85*P,5.2*P,1.85*P),u.compose(x,g,m),f.setMatrixAt(A,u),p.setHex(Sn(t,[3107398,3765843,2776384])),f.setColorAt(A,p),A++;else{const L=2.05*P*(.9+t()*.25);x.set(w.x+(t()-.5)*.3,xt(w.x,w.z)+4.1*P,w.z+(t()-.5)*.3),m.set(L*1.08,L*1.14,L*1.05),u.compose(x,g,m),d.setMatrixAt(R,u),p.setHex(w.wild&&t()<.13?Sn(t,v):Sn(t,_)),d.setColorAt(R,p),R++}}for(let w=A;w<f.count;w++)u.makeScale(0,0,0),f.setMatrixAt(w,u);for(let w=R;w<d.count;w++)u.makeScale(0,0,0),d.setMatrixAt(w,u);for(const w of[h,d,f])w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),w.matrixAutoUpdate=!1,w.frustumCulled=!1,w.name="trees-instanced",e.add(w);return{trunks:h,leaves:d,cones:f}}function Ax(i,e){const t=Xe.maxX-Xe.minX,n=Xe.maxZ-Xe.minZ,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d"),a=d=>d-Xe.minX,o=d=>d-Xe.minZ,c=(d,f,u,g,x)=>{r.fillStyle=x,r.fillRect(a(d),o(f),u-d,g-f)};c(Xe.minX,Xe.minZ,Xe.maxX,Xe.maxZ,"#12475f"),r.strokeStyle="rgba(160,220,230,0.08)",r.lineWidth=2;for(let d=0;d<n;d+=26)r.beginPath(),r.moveTo(0,d),r.lineTo(t,d+14),r.stroke();c(Tn.minX,Tn.minZ,Tn.maxX,Tn.maxZ,"#bdb4a3"),c(zn.minX,zn.minZ,zn.maxX,zn.maxZ,"#6f8e4d"),c(-258,329,182,374,"#e3c88c"),c(-134,329,-106,386,"#9b7048"),c(326,-8.4,432,8.4,"#71503c");for(const d of hl){c(d.minX,d.minZ,d.maxX,d.maxZ,"#92a54b"),r.strokeStyle="rgba(70,90,35,0.45)",r.lineWidth=1;for(let f=d.minZ;f<d.maxZ;f+=8)r.beginPath(),r.moveTo(a(d.minX),o(f)),r.lineTo(a(d.maxX),o(f)),r.stroke()}for(let d=0;d<8;d++)for(let f=0;f<8;f++){const{x:u,z:g}=Jr(d,f),x=d+","+f,m={x0:u-32,z0:g-32,x1:u+32,z1:g+32};c(m.x0,m.z0,m.x1,m.z1,"#d3cab8");let p="#c1b7a5";const _=Vo[x]?null:Xh(d,f);x==="2,3"||x==="6,4"?p="#6f9a53":x==="6,7"||x==="7,7"?p="#e3c88c":x==="4,2"||x==="3,6"?p="#a79b88":_==="Maple Heights"||d>=6&&d<=7&&f<=1?p="#86a35e":_==="Harbor District"?p="#9a948a":_==="Downtown"?p="#aca69b":(_==="Market District"||_==="Northside")&&(p="#c9b9a0"),c(m.x0+3.5,m.z0+3.5,m.x1-3.5,m.z1-3.5,p),(x==="2,2"||x==="2,4"||x==="4,3"||x==="4,5"||x==="1,6"||x==="2,7"||x==="6,6"||x==="2,1"||x==="3,1"||x==="5,1"||x==="3,6"||x==="6,7")&&(r.fillStyle="#736c61",x==="2,2"&&(r.fillRect(a(u-27),o(g-14),14,28),r.fillRect(a(u-2),o(g-10),22,20)),x==="2,1"&&r.fillRect(a(u-22),o(g-24),44,40),(x==="3,1"||x==="5,1")&&r.fillRect(a(u-20),o(g-23),40,38),x==="2,4"&&r.fillRect(a(u-22),o(g-16),44,38),x==="4,3"&&r.fillRect(a(u-16),o(g-22),36,32),x==="4,5"&&r.fillRect(a(u-24),o(g-14),48,40),x==="1,6"&&r.fillRect(a(u-26),o(g-28),52,34),x==="2,7"&&r.fillRect(a(u-26),o(g-30),50,32),x==="3,6"&&r.fillRect(a(u-22),o(g-28),42,34),x==="6,6"&&r.fillRect(a(u-26),o(g-26),28,24))}const l=(d,f,u,g)=>c(d,f,u,g,"#4a4e55");for(const d of[-320,-240,-160,-80,0,80,160,240,320])l(d-8,-330,d+8,330),l(-330,d-8,330,d+8);l(330,-7,434,7),l(426,-7,763,7),l(664,-232,676,232),l(560,-165,676,-155),l(560,165,676,175),r.strokeStyle="rgba(240,205,90,0.55)",r.lineWidth=1;for(const d of[-320,-240,-160,-80,0,80,160,240,320])r.beginPath(),r.moveTo(a(-330),o(d)),r.lineTo(a(330),o(d)),r.stroke(),r.beginPath(),r.moveTo(a(d),o(-330)),r.lineTo(a(d),o(330)),r.stroke();r.beginPath(),r.moveTo(a(330),o(0)),r.lineTo(a(762),o(0)),r.stroke(),r.beginPath(),r.moveTo(a(670),o(-232)),r.lineTo(a(670),o(232)),r.stroke(),r.strokeStyle="#e06a3e",r.lineWidth=3,r.strokeRect(a(326),o(-8.4),106,16.8),r.textAlign="center",r.textBaseline="middle";const h=(d,f,u,g=20,x=.8)=>{r.font=`${g}px "Bebas Neue", Impact, sans-serif`,r.fillStyle=`rgba(20,26,34,${x})`,r.fillText(d,a(f)+1,o(u)+1),r.fillStyle=`rgba(255,246,226,${x})`,r.fillText(d,a(f),o(u))};return h("MAPLE HEIGHTS",-200,100,24),h("MARKET",-80,-245,22),h("NORTHSIDE",160,-255,22),h("DOWNTOWN",40,40,28),h("EASTSIDE",240,120,24),h("HARBOR DISTRICT",-40,345,22),h("SUNSET BEACH",40,392,24),h("BRIAR COUNTY",650,-255,32),h("BRIAR FARMLANDS",660,235,26),h("RIVERSIDE BRIDGE",379,-28,16),s}function Rx(i,e,t){const n=jg(e),s=new Ag,r=new Jg(40),a=new Kg(i),o=Kr(19770412),c={scene:i,B:s,cw:r,signs:a,rng:o,tex:e,trees:[],shops:[],points:{},dynamic:{},parked:[],materials:n};tx(c);for(let g=0;g<8;g++)for(let x=0;x<8;x++){const{x:m,z:p}=Jr(g,x);s.add("concrete",Ge(pt(64,.14,64,4),m,.07,p));const _=g+","+x;if(Vo[_]){Vo[_](c,m,p);continue}g<=1&&x<=5||g>=6&&x<=1?lx(c,g,x):sx(c,g,x,Xh(g,x))}wx(s),Sx(c),Tx(c),c.signs.add({text:"SUNSET BEACH",x:512,y:7.4,z:13.5,w:15,h:3.8,ry:-Math.PI/2,bg:"#0f4a5e",fg:"#fff1cf",accent:"#ffb03a",sub:"SURF • SUN • 5 MI WEST"});for(const g of[9,18])c.B.addColored(S(.36,8.2,.36,512.2,4.2,g,7031856));const l=s.build(n);i.add(l);const h=Ex(c.trees,i,o),d=[{x:-92,z:-176,heading:.15,type:"sedan",color:2780060,name:"Brickhaven B70"},{x:-22.5,z:-176.5,heading:1.5,type:"sedan",color:12073518,name:"Brickhaven B70"},{x:101,z:-177,heading:-1.45,type:"taxi",color:15316267,name:"City Cab"},{x:-118.5,z:-99.2,heading:1.57,type:"sports",color:1874579,name:"Vortex GT"},{x:24.5,z:97.5,heading:Math.PI,type:"police",color:15921384,name:"Brickhaven PD"},{x:54.5,z:97.5,heading:Math.PI,type:"police",color:15921384,name:"Brickhaven PD"},{x:56.5,z:299,heading:1.57,type:"van",color:15130056,name:"Hauler Van"},{x:64.5,z:299,heading:-1.57,type:"sedan",color:4081746,name:"Brickhaven B70"},{x:214.9,z:206,heading:0,type:"bike",color:14039855,name:"Stingray 650"},{x:225.7,z:206,heading:0,type:"sedan",color:15065042,name:"Brickhaven B70"},{x:223,z:301.5,heading:.5,type:"van",color:15787208,name:"Surf Van"},{x:266,z:300,heading:1.57,type:"sports",color:14840362,name:"Vortex GT"},{x:276,z:300,heading:1.57,type:"bike",color:3360604,name:"Stingray 650"},{x:664,z:15.5,heading:1.6,type:"van",color:9189931,name:"Farm Truck"},{x:-238,z:162.5,heading:0,type:"truck",color:3627640,name:"Big Rig"},{x:230.5,z:-238,heading:1.57,type:"sedan",color:7159180,name:"Brickhaven B70"}],f=Ax();return{group:l,materials:n,signs:a,colliders:r,shops:c.shops,points:c.points,parked:d,dynamic:c.dynamic,waterMat:c.waterMat,trees:c.trees,treeMeshes:h,map:{canvas:f,ox:Xe.minX,oz:Xe.minZ,w:Xe.maxX-Xe.minX,h:Xe.maxZ-Xe.minZ,groundAt:xt,surfaceAt:Fo,zoneAt:Nh},update(g){e.water.offset.x=(e.water.offset.x+g*.006)%1,e.water.offset.y=(e.water.offset.y+g*.0035)%1,c.dynamic.windmill&&(c.dynamic.windmill.rotation.z+=g*.75)}}}const Ft={A2:110,F2:87.31,C3:130.81,G2:98,A3:220,C4:261.63,E4:329.63,F3:174.61,G3:196,B3:246.94,D4:293.66};class Cx{constructor(e){this.settings=e,this.ctx=null,this.ready=!1,this.engine=null,this.sirenNode=null,this.sirenOn=!1,this.sirenPhase=0,this.musicOn=!1,this.musicIntensity=0,this.step=0,this.nextStepTime=0,this.bpm=94,this._lastHorn=0}unlock(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.master=t.createGain(),this.musicGain=t.createGain(),this.sfxGain=t.createGain(),this.musicFilter=t.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=2600,this.musicFilter.Q.value=.4,this.musicGain.connect(this.musicFilter),this.musicFilter.connect(this.master),this.sfxGain.connect(this.master),this.master.connect(t.destination),this.noiseBuf=this._makeNoise(t,1.2),this.ready=!0,this.applySettings(this.settings),this.nextStepTime=t.currentTime+.15}catch{this.ready=!1}}applySettings(e){if(this.settings=e,!this.ready)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(de(e.master,0,1),t,.03),this.musicGain.gain.setTargetAtTime(de(e.music,0,1)*.9,t,.05),this.sfxGain.gain.setTargetAtTime(de(e.sfx,0,1),t,.03)}_makeNoise(e,t){const n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;return s}_noise({dur:e=.2,vol:t=.4,freq:n=1200,q:s=.8,type:r="bandpass",delay:a=0,sweepTo:o=0,dest:c=null,rate:l=1}){if(!this.ready)return;const h=this.ctx,d=h.currentTime+a,f=h.createBufferSource();f.buffer=this.noiseBuf,f.playbackRate.value=l,f.loop=!0;const u=h.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(n,d),u.Q.value=s,o&&u.frequency.exponentialRampToValueAtTime(Math.max(40,o),d+e);const g=h.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),d+.008),g.gain.exponentialRampToValueAtTime(1e-4,d+e),f.connect(u),u.connect(g),g.connect(c||this.sfxGain),f.start(d),f.stop(d+e+.05),f.onended=()=>{try{u.disconnect(),g.disconnect()}catch{}}}_tone({freq:e=440,to:t=0,type:n="sine",dur:s=.2,vol:r=.3,delay:a=0,attack:o=.005,dest:c=null,curve:l="exp"}){if(!this.ready)return;const h=this.ctx,d=h.currentTime+a,f=h.createOscillator();f.type=n,f.frequency.setValueAtTime(Math.max(20,e),d),t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+s);const u=h.createGain();u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),d+o),l==="exp"?u.gain.exponentialRampToValueAtTime(1e-4,d+s):u.gain.linearRampToValueAtTime(1e-4,d+s),f.connect(u),u.connect(c||this.sfxGain),f.start(d),f.stop(d+s+.05),f.onended=()=>{try{u.disconnect()}catch{}}}ui(){this._tone({freq:620,to:880,type:"triangle",dur:.07,vol:.18})}uiBack(){this._tone({freq:520,to:340,type:"triangle",dur:.08,vol:.16})}pickup(e="cash"){e==="health"?(this._tone({freq:523,type:"sine",dur:.12,vol:.24}),this._tone({freq:784,type:"sine",dur:.2,vol:.22,delay:.08})):e==="ammo"||e==="weapon"?(this._tone({freq:300,to:180,type:"square",dur:.08,vol:.16}),this._tone({freq:420,to:260,type:"square",dur:.1,vol:.16,delay:.09})):(this._tone({freq:880,type:"triangle",dur:.09,vol:.22}),this._tone({freq:1320,type:"triangle",dur:.16,vol:.22,delay:.07}))}cash(){this._tone({freq:1318,type:"triangle",dur:.1,vol:.22}),this._tone({freq:1760,type:"triangle",dur:.22,vol:.22,delay:.08}),this._tone({freq:988,type:"sine",dur:.18,vol:.12})}punch(e=!1){this._noise({dur:e?.16:.1,vol:e?.6:.42,freq:e?420:700,q:.7,sweepTo:140}),this._tone({freq:e?110:150,to:50,type:"sine",dur:.14,vol:e?.5:.34})}swing(){this._noise({dur:.12,vol:.16,freq:900,q:1.2,sweepTo:2400,type:"bandpass"})}shot(e="pistol"){const t=e==="smg";this._noise({dur:t?.11:.2,vol:t?.55:.7,freq:t?1900:1400,q:.6,sweepTo:t?500:260,type:"lowpass"}),this._tone({freq:t?170:130,to:44,type:"square",dur:t?.08:.13,vol:.34}),this._noise({dur:.05,vol:.3,freq:4200,q:1,type:"highpass",delay:.005})}shell(){this._tone({freq:2100,to:1500,type:"triangle",dur:.06,vol:.07,delay:.16})}empty(){this._tone({freq:240,type:"square",dur:.05,vol:.12})}reload(){this._tone({freq:320,type:"square",dur:.05,vol:.14}),this._noise({dur:.08,vol:.2,freq:1500,q:1,delay:.22}),this._tone({freq:460,to:300,type:"square",dur:.06,vol:.14,delay:.32})}crash(e=1){const t=de(e,.3,1.4);this._noise({dur:.24,vol:.55*t,freq:900,q:.5,sweepTo:180,type:"lowpass"}),this._tone({freq:90,to:38,type:"sine",dur:.22,vol:.5*t}),this._noise({dur:.12,vol:.25*t,freq:3600,q:1.2,type:"bandpass"})}explosion(){this._noise({dur:.9,vol:.95,freq:1400,q:.5,sweepTo:70,type:"lowpass"}),this._tone({freq:70,to:26,type:"sine",dur:.8,vol:.8}),this._noise({dur:.35,vol:.5,freq:3200,q:.6,type:"highpass",delay:.02})}hurt(){this._tone({freq:220,to:110,type:"sawtooth",dur:.16,vol:.22}),this._noise({dur:.08,vol:.25,freq:600,q:.8})}splash(){this._noise({dur:.4,vol:.4,freq:700,q:.4,sweepTo:2600,type:"bandpass"})}door(){this._tone({freq:120,to:70,type:"square",dur:.08,vol:.2}),this._noise({dur:.08,vol:.22,freq:240,q:1,type:"lowpass",delay:.05})}horn(){if(!this.ready)return;const e=performance.now();e-this._lastHorn<350||(this._lastHorn=e,this._tone({freq:392,type:"sawtooth",dur:.34,vol:.2,attack:.01,curve:"lin"}),this._tone({freq:494,type:"sawtooth",dur:.34,vol:.16,attack:.01,curve:"lin"}))}success(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this._tone({freq:t,type:"triangle",dur:.28,vol:.24,delay:n*.11}),this._tone({freq:t/2,type:"sine",dur:.3,vol:.16,delay:n*.11})})}fail(){[392,329.63,261.63,196].forEach((t,n)=>{this._tone({freq:t,type:"sawtooth",dur:.32,vol:.16,delay:n*.15})})}star(){this._tone({freq:1040,type:"square",dur:.07,vol:.12}),this._tone({freq:780,type:"square",dur:.09,vol:.12,delay:.07})}heal(){this._tone({freq:440,to:880,type:"sine",dur:.35,vol:.2})}splashIn(){this._noise({dur:.3,vol:.35,freq:1100,q:.5,sweepTo:400,type:"bandpass"})}sirenSet(e){if(!this.ready){this.sirenOn=e;return}if(e!==this.sirenOn){if(this.sirenOn=e,e){const t=this.ctx,n=t.createOscillator();n.type="sawtooth",n.frequency.value=720;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=1.2;const r=t.createGain();r.gain.value=.055,n.connect(s),s.connect(r),r.connect(this.sfxGain),n.start(),this.sirenNode={o:n,g:r,f:s}}else if(this.sirenNode){try{this.sirenNode.o.stop(),this.sirenNode.o.disconnect(),this.sirenNode.g.disconnect(),this.sirenNode.f.disconnect()}catch{}this.sirenNode=null}}}engineSet(e){if(this.ready){if(e&&!this.engine){const t=this.ctx,n=t.createOscillator();n.type="sawtooth",n.frequency.value=52;const s=t.createOscillator();s.type="square",s.frequency.value=26;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=340,r.Q.value=1.2;const a=t.createGain();a.gain.value=0,n.connect(r),s.connect(r),r.connect(a),a.connect(this.sfxGain),n.start(),s.start(),this.engine={o1:n,o2:s,f:r,g:a}}else if(!e&&this.engine){const t=this.engine;this.engine=null;try{t.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05),t.o1.stop(this.ctx.currentTime+.3),t.o2.stop(this.ctx.currentTime+.3)}catch{}}}}engineUpdate(e,t,n){if(!this.ready||!this.engine)return;const s=this.engine,r=this.ctx.currentTime,a=42+e*128+t*10;s.o1.frequency.setTargetAtTime(a,r,.05),s.o2.frequency.setTargetAtTime(a*.5,r,.05),s.f.frequency.setTargetAtTime(260+e*900+t*200,r,.06),s.g.gain.setTargetAtTime(n?.06+e*.07+t*.03:0,r,.08)}musicStart(){this.ready&&(this.musicOn=!0,this.nextStepTime=Math.max(this.nextStepTime,this.ctx.currentTime+.1))}musicSetIntensity(e){this.musicIntensity=e}update(){if(!this.ready||!this.musicOn)return;if(this.sirenNode){const n=this.ctx.currentTime,s=Math.floor(n/.3)%2;this.sirenNode.o.frequency.setTargetAtTime(s?940:690,n,.03)}const e=60/this.bpm/4;let t=0;for(;this.nextStepTime<this.ctx.currentTime+.14&&t++<8;)this._scheduleStep(this.step,this.nextStepTime,e),this.step=(this.step+1)%64,this.nextStepTime+=e}_scheduleStep(e,t,n){const s=this.ctx,r=Math.floor(e/16)%4,a=e%16,c=[Ft.A2,Ft.F2,Ft.C3,Ft.G2][r],l=this.musicIntensity>=1,h=Math.max(0,t-s.currentTime),d=this.musicGain;if(l&&((a===0||a===8||a===10||r===3&&a===14)&&this._tone({freq:135,to:42,type:"sine",dur:.2,vol:.85,delay:h,dest:d}),(a===4||a===12)&&(this._noise({dur:.14,vol:.34,freq:1800,q:.7,type:"bandpass",delay:h,dest:d}),this._tone({freq:190,to:120,type:"triangle",dur:.09,vol:.2,delay:h,dest:d})),a%2===0&&this._noise({dur:.035,vol:a%4===2?.16:.09,freq:7600,q:.9,type:"highpass",delay:h,dest:d}),a===14&&r%2===1&&this._noise({dur:.22,vol:.15,freq:5200,q:.8,type:"highpass",delay:h,dest:d})),[1,0,0,1,0,0,1.5,0,0,0,1,0,0,1.5,0,1.5][a]){const g=a===6||a===13?2:1;this._tone({freq:c*g,type:"sawtooth",dur:n*1.7,vol:.26,delay:h,dest:d,attack:.01}),this._tone({freq:c*g*1.005,type:"square",dur:n*1.5,vol:.08,delay:h,dest:d,attack:.01})}if(a===0){const g=[[Ft.A3,Ft.C4,Ft.E4],[Ft.F3,Ft.A3,Ft.C4],[Ft.C4,Ft.E4,392],[Ft.G3,Ft.B3,Ft.D4]];g[r].forEach(x=>this._tone({freq:x,type:"triangle",dur:n*16,vol:.085,delay:h,dest:d,attack:.5,curve:"lin"})),g[r].forEach(x=>this._tone({freq:x*2,type:"sine",dur:n*16,vol:.035,delay:h,dest:d,attack:.8,curve:"lin"}))}const u={0:{2:659.25,6:783.99,11:880},1:{2:698.46,7:659.25,12:523.25},2:{0:783.99,5:659.25,10:587.33,14:523.25},3:{3:587.33,8:659.25,13:783.99}}[r];u&&u[a]!==void 0&&(l||a%2===0)&&(this._tone({freq:u[a],type:"triangle",dur:.28,vol:l?.16:.12,delay:h,dest:d,attack:.01}),this._tone({freq:u[a]*2,type:"sine",dur:.18,vol:.05,delay:h,dest:d,attack:.01}))}}const Ue=i=>document.getElementById(i),Yc=["Harbor Row","Maple Avenue","Cedar Street","Vega Street","Mission Boulevard","Market Street","Northside Avenue","Sunset Boulevard","Riverside Way"],Px={fists:'<svg viewBox="0 0 64 40"><rect x="14" y="14" width="34" height="19" rx="6"/><rect x="18" y="9" width="8" height="12" rx="4"/><rect x="27" y="7" width="8" height="14" rx="4"/><rect x="36" y="9" width="8" height="12" rx="4"/><rect x="8" y="20" width="12" height="9" rx="4" transform="rotate(-24 8 20)"/></svg>',bat:'<svg viewBox="0 0 64 40"><polygon points="10,31 15,34 23,28 22,25"/><polygon points="21,28 48,9 52,10 53,15 26,32"/><rect x="7" y="29" width="9" height="7" rx="2" transform="rotate(35 11 32)"/></svg>',pistol:'<svg viewBox="0 0 64 40"><rect x="8" y="11" width="42" height="10" rx="2"/><polygon points="14,21 25,21 22,37 13,36"/><rect x="26" y="21" width="8" height="6"/><rect x="48" y="13" width="6" height="5"/></svg>',smg:'<svg viewBox="0 0 64 40"><rect x="6" y="12" width="46" height="9" rx="2"/><rect x="51" y="14" width="8" height="5"/><polygon points="26,21 34,21 32,31 25,30"/><rect x="16" y="21" width="7" height="15" rx="2"/><rect x="36" y="21" width="7" height="12" rx="2"/><rect x="10" y="8" width="16" height="5" rx="2"/></svg>'};class Lx{constructor(e){this.game=e,this.obj=null,this.el={hud:Ue("hud"),menu:Ue("menu"),loading:Ue("loading"),loadingFill:Ue("loading-fill"),loadingText:Ue("loading-text"),touchUI:Ue("touch-ui"),rotateHint:Ue("rotate-hint"),fps:Ue("fps"),hpFill:Ue("hud-health-fill"),armorFill:Ue("hud-armor-fill"),hpMeter:document.querySelector(".meter.health"),armorMeter:document.querySelector(".meter.armor"),money:Ue("hud-money"),stars:Ue("hud-stars"),objective:Ue("hud-objective"),objTag:Ue("obj-tag"),objTitle:Ue("obj-title"),objText:Ue("obj-text"),objDist:Ue("obj-dist"),zoneName:Ue("hud-zone-name"),street:Ue("hud-street"),clock:Ue("hud-clock"),mpChip:Ue("hud-mp"),radio:Ue("hud-radio"),weaponCard:Ue("hud-weapon"),weaponIcon:Ue("weapon-icon"),weaponName:Ue("hud-weapon-name"),ammo:Ue("hud-ammo"),vehicleCard:Ue("hud-vehicle"),vehicleName:Ue("hud-vehicle-name"),speed:Ue("hud-speed"),vehFill:Ue("hud-veh-fill"),vehBar:document.querySelector(".veh-bar"),prompt:Ue("prompt"),toasts:Ue("toasts"),banner:Ue("banner"),bannerKicker:Ue("banner-kicker"),bannerTitle:Ue("banner-title"),bannerSub:Ue("banner-sub"),bigtext:Ue("bigtext"),bigtextMain:Ue("bigtext-main"),bigtextSub:Ue("bigtext-sub"),timer:Ue("mission-timer"),minimap:Ue("minimap"),fullmap:Ue("fullmap"),mapPanel:document.querySelector(".panel-map"),bannerTimer:null,bigtextTimer:null,toastId:0,fpsAcc:0,fpsFrames:0,hudT:0,lastZone:"",lastStreet:"",starEls:[],lastWeapon:null,lastObjDist:null};for(let t=0;t<5;t++){const n=document.createElement("i");n.textContent="★",this.el.stars.appendChild(n),this.el.starEls.push(n)}this.mm=this.el.minimap?this.el.minimap.getContext("2d"):null,this.fm=this.el.fullmap?this.el.fullmap.getContext("2d"):null,this.loadingDone=!1}setLoading(e,t){this.el.loadingFill&&(this.el.loadingFill.style.width=e+"%"),t&&this.el.loadingText&&(this.el.loadingText.textContent=t)}hideLoading(){this.loadingDone||(this.loadingDone=!0,this.el.loading.classList.add("done"),setTimeout(()=>this.el.loading.classList.add("hidden"),650))}setObjective(e){if(!e){this.obj=null,this.el.objective.classList.add("hidden");return}this.obj=e,this.el.objective.classList.remove("hidden"),this.el.objTag.textContent=e.tag||"",this.el.objTitle.textContent=e.title||"",this.el.objTitle.style.display=e.title?"":"none",this.el.objText.textContent=e.text||"",e.dist?this.el.objDist.classList.remove("hidden"):this.el.objDist.classList.add("hidden"),this.lastObjDist=null}setTimer(e){const t=this.el.timer;if(e==null){t.classList.contains("hidden")||t.classList.add("hidden");return}t.classList.remove("hidden");const n=Math.max(0,Math.ceil(e));t.textContent=yr(Math.floor(n/60),2)+":"+yr(n%60,2),t.classList.toggle("warn",n<=10)}toast(e,t="",n=3200){const s=this.el.toasts;if(!s)return;for(;s.children.length>=4;)s.removeChild(s.firstChild);const r=document.createElement("div");r.className="toast "+t,r.textContent=e,s.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),380)},n)}banner(e,t,n="",s="",r=3400){const a=this.el.banner;clearTimeout(this.el.bannerTimer),this.el.bannerKicker.textContent=e||"",this.el.bannerTitle.textContent=t||"",this.el.bannerSub.textContent=n||"",a.className="banner "+s,a.offsetWidth,this.el.bannerTimer=setTimeout(()=>a.classList.add("hidden"),r)}bigtext(e,t,n="",s=3.2){const r=this.el.bigtext;clearTimeout(this.el.bigtextTimer),this.el.bigtextMain.textContent=t,this.el.bigtextSub.textContent=n,r.className="bigtext "+e,r.offsetWidth,this.el.bigtextTimer=setTimeout(()=>r.classList.add("hidden"),s*1e3)}hideBigtext(){clearTimeout(this.el.bigtextTimer),this.el.bigtext.classList.add("hidden")}prompt(e){const t=this.el.prompt;if(t){if(!e){t.classList.contains("hidden")||(t.classList.add("hidden"),t.innerHTML="");return}t.classList.remove("hidden"),t.innerHTML!==e&&(t.innerHTML=e)}}setMP(e){const t=this.el.mpChip;if(t){if(!e){t.classList.add("hidden"),t.innerHTML="";return}t.classList.remove("hidden"),t.innerHTML!==e&&(t.innerHTML=e)}}showHUD(e){this.el.hud.classList.toggle("hidden",!e)}showTouchUI(e){this.el.touchUI.classList.toggle("hidden",!e)}showMenuPanel(e){this.el.menu.classList.remove("hidden"),this.el.menu.classList.toggle("no-shade",e!=="main"&&e!=="mp"),document.querySelectorAll("#menu .panel").forEach(t=>{t.classList.toggle("hidden",t.dataset.panel!==e)})}hideMenu(){this.el.menu.classList.add("hidden");const e=document.getElementById("mp-lobby");e&&e.classList.add("hidden")}_drawBlip(e,t,n,s,{r=4,shape:a="circle",stroke:o="#061018",glow:c=!1}={}){if(e.save(),e.fillStyle=s,e.strokeStyle=o,e.lineWidth=1.6,c&&(e.shadowColor=s,e.shadowBlur=9),a==="square")e.fillRect(t-r,n-r,r*2,r*2),e.strokeRect(t-r,n-r,r*2,r*2);else if(a==="diamond")e.beginPath(),e.moveTo(t,n-r*1.3),e.lineTo(t+r*1.1,n),e.lineTo(t,n+r*1.3),e.lineTo(t-r*1.1,n),e.closePath(),e.fill(),e.stroke();else if(a==="star"){e.beginPath();for(let l=0;l<10;l++){const h=l%2?r*.5:r*1.25,d=l/10*Math.PI*2-Math.PI/2,f=t+Math.cos(d)*h,u=n+Math.sin(d)*h;l===0?e.moveTo(f,u):e.lineTo(f,u)}e.closePath(),e.fill(),e.stroke()}else e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.stroke();e.restore()}_drawArrow(e,t,n,s,r,a="#fff6e2"){const o=Math.PI-s;e.save(),e.translate(t,n),e.rotate(o),e.fillStyle=a,e.strokeStyle="#0a121b",e.lineWidth=Math.max(1.5,r*.16),e.lineJoin="round",e.beginPath(),e.moveTo(0,-r),e.lineTo(r*.72,r*.82),e.lineTo(0,r*.42),e.lineTo(-r*.72,r*.82),e.closePath(),e.fill(),e.stroke(),e.restore()}_drawWorldBlips(e,t,n,s={}){const r=t.world,a=t.player,o=s.sizeMul||1,c=s.inRange||null,l=(x,m)=>!c||c(x,m);for(const x of r.shops){const[m,p]=n(x.pos[0],x.pos[1]);if(!l(m,p))continue;const _=x.type==="repair"?"#ffd25a":x.type==="ammo"?"#ffd257":"#ff7a45";this._drawBlip(e,m,p,_,{r:4.2*o,shape:x.type==="repair"?"square":"circle"})}const h=r.points.safehouse;if(h){const[x,m]=n(h.x,h.z);l(x,m)&&this._drawBlip(e,x,m,"#4fd18b",{r:4.6*o,shape:"diamond"})}const d=r.points.police;if(d){const[x,m]=n(d.x,d.z);l(x,m)&&this._drawBlip(e,x,m,"#4d8dff",{r:4.2*o,shape:"square"})}if(t.pickups)for(const x of t.pickups.list){if(!x.active||x.type!=="cash")continue;const[m,p]=n(x.x,x.z);l(m,p)&&this._drawBlip(e,m,p,"#3fae70",{r:3.4*o,shape:"diamond"})}const f=t.missions?t.missions.marker||t.missions.contact:null;if(f&&t.mode==="story"){const[x,m]=n(f.x,f.z);l(x,m)&&this._drawBlip(e,x,m,"#ffb03a",{r:5.4*o,shape:"star",glow:!0})}if(t.mp&&t.mp.session)for(const x of t.mp.session.peers.values()){const[m,p]=n(x.x,x.z);l(m,p)&&this._drawBlip(e,m,p,x.color||"#1fb5a8",{r:4.4*o})}const[u,g]=n(a.x,a.z);this._drawArrow(e,u,g,a.heading,8.5*o,"#fff6e2")}drawMinimap(){const e=this.mm;if(!e)return;const t=this.game,n=t.world.map,s=t.player,r=360,a=190,o=r/a;e.save(),e.clearRect(0,0,r,r),e.beginPath(),e.arc(r/2,r/2,r/2,0,Math.PI*2),e.clip(),e.fillStyle="#15506b",e.fillRect(0,0,r,r);const c=s.x-a/2,l=s.z-a/2,h=c-n.ox,d=l-n.oz;e.imageSmoothingEnabled=!0,e.drawImage(n.canvas,h,d,a,a,0,0,r,r);const f=(x,m)=>[(x-c)*o,(m-l)*o],u=(x,m)=>x>-16&&x<r+16&&m>-16&&m<r+16;this._drawWorldBlips(e,t,f,{sizeMul:1.12,inRange:u});const g=e.createRadialGradient(r/2,r/2,r*.3,r/2,r/2,r*.52);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(4,10,18,0.5)"),e.fillStyle=g,e.fillRect(0,0,r,r),e.restore()}drawFullMap(){const e=this.fm;if(!e)return;const t=this.game,n=t.world.map;t.player;const s=this.el.fullmap.width,r=this.el.fullmap.height;e.clearRect(0,0,s,r),e.drawImage(n.canvas,0,0,s,r);const a=s/n.w,o=r/n.h,c=(l,h)=>[(l-n.ox)*a,(h-n.oz)*o];e.save(),this._drawWorldBlips(e,t,c,{sizeMul:1.35}),e.fillStyle="rgba(6,11,17,0.72)",e.fillRect(14,14,236,34),e.fillStyle="#ffb03a",e.font="700 14px Inter, Arial, sans-serif",e.textAlign="left",e.textBaseline="middle",e.fillText("BRICKHAVEN · BRIAR COUNTY",26,32),e.restore()}update(e,t){const n=t.player,s=this.el,r=de(n.hp/n.maxHp,0,1)*100;s.hpFill.style.width=r+"%",s.hpMeter.classList.toggle("mid",r<55&&r>=28),s.hpMeter.classList.toggle("low",r<28);const a=n.maxArmor?de(n.armor/n.maxArmor,0,1)*100:0;s.armorFill.style.width=a+"%",s.armorMeter.classList.toggle("empty",n.armor<=0),s.money.textContent=Kt(n.money);const o=t.wanted||0;for(let h=0;h<5;h++)s.starEls[h].classList.toggle("on",h<o);s.stars.classList.toggle("flash",o>=3&&t.state==="playing");const c=t.weaponDef?t.weaponDef():null;if(c){const h=c.id;if(this.lastWeapon!==h&&(this.lastWeapon=h,s.weaponIcon.innerHTML=Px[h]||"",s.weaponName.textContent=c.name),c.kind==="gun"){const d=n.weapons[h],f=n.reloadT>0?"RELOADING":`${d.mag} <small>/ ${d.reserve}</small>`;s.ammo.innerHTML!==f&&(s.ammo.innerHTML=f)}else{const d=n.attacking?"...":"READY";s.ammo.textContent!==d&&(s.ammo.textContent=d)}}const l=n.inVehicle;if(s.vehicleCard.classList.toggle("hidden",!l),l){s.vehicleName.textContent=l.name||l.cfg.label,s.speed.textContent=String(Math.round(Math.abs(l.speed)*2.23694));const h=de(l.hp/l.maxHp,0,1)*100;s.vehFill.style.width=h+"%",s.vehBar.classList.toggle("warn",h<35)}if(this.obj&&this.obj.dist){const h=t.missions?t.missions.marker||t.missions.contact:null;if(h){const d=Math.round(Math.hypot(n.x-h.x,n.z-h.z));d!==this.lastObjDist&&(this.lastObjDist=d,s.objDist.textContent=d+" m")}else this.lastObjDist!==null&&(this.lastObjDist=null,s.objDist.textContent="")}if(this.hudT-=e,this.hudT<=0){this.hudT=.25;const h=Nh(n.x,n.z);h!==this.lastZone&&(this.lastZone=h,s.zoneName.textContent=h);const d=this.streetName(n.x,n.z);d!==this.lastStreet&&(this.lastStreet=d,s.street.textContent=d);const f=Math.floor(t.clockMin)%1440;s.clock.textContent=yr(Math.floor(f/60),2)+":"+yr(f%60,2)}t.settings.showFps?(s.fps.classList.remove("hidden"),this.fpsAcc+=e,this.fpsFrames++,this.fpsAcc>=.5&&(s.fps.textContent=Math.round(this.fpsFrames/this.fpsAcc)+" FPS",this.fpsAcc=0,this.fpsFrames=0)):s.fps.classList.contains("hidden")||s.fps.classList.add("hidden"),this.drawMinimap(),!s.menu.classList.contains("hidden")&&s.mapPanel&&!s.mapPanel.classList.contains("hidden")&&this.drawFullMap()}streetName(e,t){if(e>330)return Math.abs(t)<=16?"Briar Bridge Road":Math.abs(e-670)<=15?"Farm Route 9":Math.abs(t+160)<=13||Math.abs(t-170)<=13?"Orchard Lane":"Briar County";if(t>330)return gs(e,t)||!Ms(e,t)?"Sunset Promenade":"Pier 9";let n=1/0,s="Brickhaven";for(let r=0;r<yn.length;r++){const a=yn[r];if(e>=Tn.minX&&e<=Tn.maxX&&e>=-324&&e<=324){const o=Math.abs(t-a);o<n&&o<=18&&(n=o,s=Yc[r]+" (E–W)");const c=Math.abs(e-a);c<n&&c<=18&&(n=c,s=Yc[r]+" (N–S)")}}return s}}class Ix{constructor(e){this.canvas=e,this.keys=new Set,this.joy={active:!1,id:null,x:0,y:0},this.lookDX=0,this.lookDY=0,this.touchActive=!1,this.drag=null,this.enabled=!0,this.state={attackPressed:!1,attackHeld:!1,jumpPressed:!1,enterPressed:!1,interactPressed:!1,switchPressed:!1,reloadPressed:!1,pausePressed:!1,mapPressed:!1,hornPressed:!1,weaponIndex:-1,sprintHeld:!1,handbrakeHeld:!1,gasHeld:!1,brakeHeld:!1,touchFire:!1},this._bindKeyboard(),this._bindPointer(),this._bindTouchDom()}_typing(e){const t=e.target;return t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)}_bindKeyboard(){window.addEventListener("keydown",e=>{if(!this.enabled||this._typing(e))return;const t=e.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t)&&e.preventDefault(),this.keys.add(t),e.repeat)return;const n=this.state;t==="Space"&&(n.jumpPressed=!0,n.handbrakeHeld=!0),t==="KeyF"&&(n.enterPressed=!0),t==="KeyE"&&(n.interactPressed=!0),t==="KeyQ"&&(n.switchPressed=!0),t==="KeyR"&&(n.reloadPressed=!0),t==="KeyH"&&(n.hornPressed=!0),(t==="KeyM"||t==="Tab")&&(n.mapPressed=!0),(t==="Escape"||t==="KeyP")&&(n.pausePressed=!0),(t==="KeyJ"||t==="KeyK")&&(n.attackPressed=!0,n.pressedKeysAttack=!0),t==="Digit1"&&(n.weaponIndex=0),t==="Digit2"&&(n.weaponIndex=1),t==="Digit3"&&(n.weaponIndex=2),t==="Digit4"&&(n.weaponIndex=3)}),window.addEventListener("keyup",e=>{const t=e.code;this.keys.delete(t),t==="Space"&&(this.state.handbrakeHeld=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.state.handbrakeHeld=!1})}_bindPointer(){const e=this.canvas;e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>{if(this.enabled){if(this.touchActive=this.touchActive||n.pointerType==="touch",n.pointerType==="mouse"&&n.button===2){this.state.attackHeld=!0;return}if(n.pointerType==="mouse"&&n.button===0){this.drag={id:n.pointerId,x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,moved:!1,t:performance.now(),mouse:!0};try{e.setPointerCapture(n.pointerId)}catch{}}else n.pointerType==="touch"&&(this.drag={id:n.pointerId,x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,moved:!1,t:performance.now(),mouse:!1})}}),e.addEventListener("pointermove",n=>{const s=this.drag;if(!s||s.id!==n.pointerId)return;const r=n.clientX-s.x,a=n.clientY-s.y;s.x=n.clientX,s.y=n.clientY,Math.hypot(n.clientX-s.sx,n.clientY-s.sy)>6&&(s.moved=!0),s.moved&&(this.lookDX+=r,this.lookDY+=a)});const t=n=>{const s=this.drag;!s||s.id!==n.pointerId||(this.drag=null,s.mouse&&!s.moved&&n.type==="pointerup"&&performance.now()-s.t<420&&(this.state.attackPressed=!0))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("pointerup",n=>{n.pointerType==="mouse"&&n.button===2&&(this.state.attackHeld=!1)}),e.addEventListener("wheel",n=>{this.enabled&&(n.preventDefault(),this.zoomDelta=(this.zoomDelta||0)+Math.sign(n.deltaY))},{passive:!1})}_bindTouchDom(){const e=this.state,t=document.getElementById("joy-zone"),n=document.getElementById("joy-base"),s=document.getElementById("joy-knob");if(t&&n){const o=l=>{const h=n.getBoundingClientRect();let d=l.clientX-(h.left+h.width/2),f=l.clientY-(h.top+h.height/2);const u=Math.hypot(d,f);u>46&&(d=d/u*46,f=f/u*46),this.joy.x=d/46,this.joy.y=f/46,s.style.transform=`translate(${d}px, ${f}px)`};t.addEventListener("pointerdown",l=>{l.preventDefault(),this.touchActive=!0,this.joy.active=!0,this.joy.id=l.pointerId,t.classList.add("active");try{t.setPointerCapture(l.pointerId)}catch{}o(l)}),t.addEventListener("pointermove",l=>{this.joy.active&&this.joy.id===l.pointerId&&o(l)});const c=l=>{!this.joy.active||l.pointerId!==void 0&&this.joy.id!==l.pointerId||(this.joy.active=!1,this.joy.id=null,this.joy.x=0,this.joy.y=0,s.style.transform="translate(0px, 0px)",t.classList.remove("active"))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c)}const r=(a,o,c)=>{const l=document.getElementById(a);if(!l)return;l.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),this.touchActive=!0,l.classList.add("pressed");try{l.setPointerCapture(d.pointerId)}catch{}o(d)});const h=d=>{l.classList.remove("pressed"),c&&c(d)};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",d=>{d.pointerType==="mouse"&&d.buttons&&h(d)})};r("tb-fire",()=>{e.attackPressed=!0,e.touchFire=!0,e.attackHeld=!0},()=>{e.touchFire=!1,e.attackHeld=!1}),r("tb-jump",()=>{e.jumpPressed=!0}),r("tb-sprint",()=>{},()=>{}),r("tb-enter",()=>{e.enterPressed=!0},()=>{}),r("tb-switch",()=>{e.switchPressed=!0}),r("tb-reload",()=>{e.reloadPressed=!0}),r("tb-gas",()=>{e.gasHeld=!0},()=>{e.gasHeld=!1}),r("tb-brake",()=>{e.brakeHeld=!0},()=>{e.brakeHeld=!1}),r("tb-handbrake",()=>{e.handbrakeHeld=!0},()=>{e.handbrakeHeld=!1}),this._sprintEl=document.getElementById("tb-sprint")}getMove(){const e=this.keys,t=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0)+this.joy.x,n=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0)-this.joy.y;return{x:de(t,-1,1),y:de(n,-1,1)}}getThrottle(){const e=this.keys;let t=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);return this.state.gasHeld&&(t+=1),this.state.brakeHeld&&(t-=1),de(t,-1,1)}getSteer(){const e=this.keys;return de((e.has("KeyD")?1:0)-(e.has("KeyA")?1:0)+this.joy.x,-1,1)}isSprinting(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this._sprintEl&&this._sprintEl.classList.contains("pressed")}isHandbrake(){return this.state.handbrakeHeld||this.keys.has("Space")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchHandbrake===!0}isAttackHeld(){return this.state.attackHeld||this.state.touchFire||this.keys.has("KeyJ")||this.keys.has("KeyK")}getCameraKeys(){const e=this.keys;let t=0,n=0;return(e.has("ArrowLeft")||e.has("KeyQ"))&&(t-=1),e.has("ArrowRight")&&(t+=1),e.has("ArrowUp")&&(n-=1),e.has("ArrowDown")&&(n+=1),{x:t,y:n}}consumeLook(){const e=[this.lookDX,this.lookDY,this.zoomDelta||0];return this.lookDX=0,this.lookDY=0,this.zoomDelta=0,e}endFrame(){const e=this.state;e.attackPressed=!1,e.jumpPressed=!1,e.enterPressed=!1,e.interactPressed=!1,e.switchPressed=!1,e.reloadPressed=!1,e.pausePressed=!1,e.mapPressed=!1,e.hornPressed=!1,e.weaponIndex=-1}}class Dx{constructor(e){this.camera=e,this.yaw=Math.PI,this.pitch=.26,this.zoom=6.2,this.curDist=6.2,this.manualT=0,this.shake=0,this.orbit=0,this.target=new D,this.look=new D,this.fovKick=0}resetBehind(e){this.yaw=e+Math.PI,this.manualT=0}snap(e,t,n){const s=Math.cos(this.pitch);this.camera.position.set(e+Math.sin(this.yaw)*s*this.curDist,t+1.6+Math.sin(this.pitch)*this.curDist,n+Math.cos(this.yaw)*s*this.curDist),this.camera.lookAt(e,t+1.5,n)}menu(e){this.orbit+=e*.055;const t=70,n=20,s=265,r=t+Math.sin(this.orbit)*s,a=n+Math.cos(this.orbit)*s,o=62+Math.sin(this.orbit*1.6)*16,c=1-Math.exp(-1.4*e);this.camera.position.x+=(r-this.camera.position.x)*c,this.camera.position.z+=(a-this.camera.position.z)*c,this.camera.position.y+=(o-this.camera.position.y)*c,this.look.set(55,24,-8),this.camera.lookAt(this.look)}addShake(e){this.shake=Math.min(1.4,Math.max(this.shake,e))}update(e,t,n,s,r){const a=t.sens??1;(n||s)&&(this.yaw-=n*.0045*a,this.pitch=de(this.pitch+s*.0032*a*(t.invertY?-1:1),-.32,.98),this.manualT=1.7),r&&!t.inVehicle&&(this.zoom=de(this.zoom+r*.85,3.4,11.5)),this.manualT=Math.max(0,this.manualT-e);const o=t.heading+Math.PI,c=t.inVehicle?8.6+Math.min(2.4,Math.abs(t.speed)*.06):this.zoom;t.inVehicle?Math.abs(t.speed)>1.6?this.yaw=Bn(this.yaw,o,2.3,e):this.manualT<=0&&(this.yaw=Bn(this.yaw,o,1.2,e)):this.manualT<=0&&t.follow&&(this.yaw=Bn(this.yaw,o,1,e));const l=t.y+(t.inVehicle?1.9:1.55),h=Math.sin(this.yaw),d=Math.cos(this.yaw);let f=c;if(t.colliders){const y=t.colliders.rayBoxes(t.x,t.z,h,d,c+.6);f=Math.min(c,Math.max(1.35,y-.4))}this.curDist=Mt(this.curDist,f,f<this.curDist?20:5,e);const u=Math.cos(this.pitch),g=Math.sin(this.pitch);let x=t.x+h*u*this.curDist,m=t.z+d*u*this.curDist,p=l+g*this.curDist+.4;const _=t.groundAt?t.groundAt(x,m):0;if(p<_+.6&&(p=_+.6),this.shake>.002){const y=this.shake;x+=(Math.random()-.5)*y,p+=(Math.random()-.5)*y,m+=(Math.random()-.5)*y,this.shake=Mt(this.shake,0,8,e)}this.camera.position.set(x,p,m),this.look.set(t.x,l+.1,t.z),this.camera.lookAt(this.look);const v=62+(t.inVehicle?de(Math.abs(t.speed)/36,0,1)*10:0);this.fovKick=Mt(this.fovKick,v,3,e),Math.abs(this.camera.fov-this.fovKick)>.05&&(this.camera.fov=this.fovKick,this.camera.updateProjectionMatrix())}getForward(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}}class Ux{constructor(e,t){this.scene=e,this.tex=t,this.tracers=[];for(let n=0;n<14;n++){const s=new Pt;s.setAttribute("position",new Ht(new Float32Array(6),3));const r=new Ch({color:16769696,transparent:!0,opacity:0,depthWrite:!1,blending:is,toneMapped:!1}),a=new tg(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=3,e.add(a),this.tracers.push({line:a,life:0,maxLife:.07,active:!1})}this.parts=[];for(let n=0;n<70;n++){const s=new Zr({map:t.glow,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:is,toneMapped:!1}),r=new nl(s);r.visible=!1,r.renderOrder=4,e.add(r),this.parts.push({sp:r,life:0,maxLife:1,vx:0,vy:0,vz:0,gravity:0,size:1,active:!1,drag:0})}this.partIdx=0,this.marker=null,this.markerPulse=0}tracer(e,t,n,s,r,a,o=16769696,c=.07){const l=this.tracers.find(d=>!d.active)||this.tracers[0],h=l.line.geometry.attributes.position;h.setXYZ(0,e,t,n),h.setXYZ(1,s,r,a),h.needsUpdate=!0,l.line.material.color.setHex(o),l.line.material.opacity=.95,l.life=c,l.maxLife=c,l.active=!0,l.line.visible=!0}burst(e,t,n,{count:s=5,color:r=16760928,speed:a=3.2,life:o=.35,size:c=.55,gravity:l=6,drag:h=1.2,spread:d=1,up:f=.6}={}){for(let u=0;u<s;u++){const g=this.parts[this.partIdx];this.partIdx=(this.partIdx+1)%this.parts.length;const x=Math.random()*Math.PI*2,m=Math.random()*.9+.1,p=a*(.35+Math.random()*.8);g.vx=Math.cos(x)*p*d,g.vz=Math.sin(x)*p*d,g.vy=(m*.8+f)*p,g.life=g.maxLife=o*(.65+Math.random()*.6),g.gravity=l,g.size=c*(.6+Math.random()*.8),g.drag=h,g.sp.position.set(e+(Math.random()-.5)*.25,t+(Math.random()-.5)*.25,n+(Math.random()-.5)*.25),g.sp.material.color.setHex(r),g.sp.material.opacity=1,g.sp.scale.setScalar(g.size),g.sp.visible=!0,g.active=!0}}muzzle(e,t,n,s,r){this.burst(e,t,n,{count:3,color:16765562,speed:1.6,life:.09,size:.55,gravity:0,drag:3})}sparks(e,t,n,s=16760928){this.burst(e,t,n,{count:6,color:s,speed:4.2,life:.3,size:.42,gravity:9,drag:.6})}smoke(e,t,n,s=!1){this.burst(e,t,n,{count:1,color:s?3816770:12172738,speed:1.2,life:1.1,size:1.6,gravity:-1.2,drag:1.5,up:1.2})}fire(e,t,n){this.burst(e,t,n,{count:2,color:Math.random()<.5?16747050:16764762,speed:1.6,life:.4,size:1,gravity:-3,drag:1.5,up:1.5})}update(e){for(const t of this.tracers)t.active&&(t.life-=e,t.line.material.opacity=Math.max(0,t.life/t.maxLife)*.95,t.life<=0&&(t.active=!1,t.line.visible=!1));for(const t of this.parts){if(!t.active)continue;if(t.life-=e,t.life<=0){t.active=!1,t.sp.visible=!1;continue}t.vy-=t.gravity*e;const n=Math.exp(-t.drag*e);t.vx*=n,t.vz*=n,t.vy*=n,t.sp.position.x+=t.vx*e,t.sp.position.y+=t.vy*e,t.sp.position.z+=t.vz*e;const s=t.life/t.maxLife;t.sp.material.opacity=de(s*1.4,0,1),t.sp.scale.setScalar(t.size*(.6+s*.9))}if(this.marker){this.markerPulse+=e;const t=this.marker,n=1+Math.sin(this.markerPulse*3.2)*.08;t.ring.scale.set(n,n,1),t.beam.material.opacity=.17+Math.sin(this.markerPulse*2.6)*.05,t.disc.material.opacity=.26+Math.sin(this.markerPulse*3.2)*.08,t.ring2.rotation.z+=e*.6}}_disposeMarker(){if(!this.marker)return;const e=this.marker;this.scene.remove(e.group),e.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.marker=null}setMarker(e,{color:t=16756794,radius:n=2.6,label:s="",tall:r=!0,contact:a=!1}={}){if(!e){this._disposeMarker();return}this._disposeMarker();const o=new bt,c=xt(e.x,e.z)+.06,l=new Pe(t),h=new Hs(n-.22,n,40);h.rotateX(-Math.PI/2);const d=new Be(h,new Bt({color:l,transparent:!0,opacity:.95,depthWrite:!1,side:Wt,toneMapped:!1}));d.position.y=.05,d.renderOrder=2,o.add(d);const f=new Hs(n*.62,n*.72,28,1,0,Math.PI*1.4);f.rotateX(-Math.PI/2);const u=new Be(f,new Bt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,side:Wt,toneMapped:!1}));u.position.y=.07,u.renderOrder=2,o.add(u);const g=new il(n*.92,32);g.rotateX(-Math.PI/2);const x=new Be(g,new Bt({color:l,transparent:!0,opacity:.28,depthWrite:!1,toneMapped:!1}));x.position.y=.04,x.renderOrder=1,o.add(x);let m;if(r){const y=new En(n*.55,n*.85,26,16,1,!0);m=new Be(y,new Bt({color:l,transparent:!0,opacity:.2,depthWrite:!1,side:Wt,toneMapped:!1,blending:is})),m.position.y=26/2,o.add(m)}else m=new Be(new En(.01,.01,.02),new Bt({transparent:!0,opacity:0})),o.add(m);const p=new al(.42,0),_=new Be(p,new Bt({color:l,toneMapped:!1}));_.position.y=a?3.4:5.2,_.scale.y=1.5,_.name="marker-gem",o.add(_),o.position.set(e.x,c,e.z),this.scene.add(o),this.markerPulse=0,this.marker={group:o,ring:d,ring2:u,disc:x,beam:m,gem:_,label:s}}}const Nx={cash:5230987,health:16739162,ammo:16765527,armor:5939967},kx=[["health",-104.5,-95.5],["cash",-118,-96],["armor",-116,-101],["cash",-131,-175],["cash",-108,-175],["health",-131,16.5],["armor",-109,16.5],["health",-120,8],["ammo",-30,-168],["cash",126,-175],["cash",-124,-35],["health",-137,-46],["health",209,46],["cash",190,50],["cash",24,-85],["cash",49,-15],["armor",14,100],["ammo",68,100],["cash",-21,224],["cash",-112,302],["health",-142,296],["ammo",-198,232],["cash",172,186],["health",0,332.5],["cash",-60,334],["cash",60,336],["armor",120,334],["health",-90,336],["cash",-120,383],["cash",642,31],["health",658,31],["armor",650,21],["cash",520,22]];new D;class Fx{constructor(e,t){this.game=e,this.scene=e.scene,this.tex=t,this.list=[],this.ringGeo=new Hs(.55,.72,22),this.ringGeo.rotateX(-Math.PI/2);for(const[n,s,r]of kx)this.add(n,s,r,{respawn:45})}add(e,t,n,{value:s=null,respawn:r=0,ttl:a=0}={}){const o=new bt,c=Gg(e==="armor"?"health":e);c.scale.setScalar(.95),c.position.y=.15,o.add(c);const l=new Be(this.ringGeo,new Bt({color:Nx[e]||16777215,transparent:!0,opacity:.55,depthWrite:!1,side:Wt,toneMapped:!1}));if(l.position.y=.04,l.renderOrder=2,o.add(l),e==="armor"){const u=new nl(new Zr({map:this.tex.glow,color:5217791,transparent:!0,opacity:.4,depthWrite:!1,blending:is,toneMapped:!1}));u.scale.setScalar(2.1),u.position.y=.35,o.add(u)}const h=xt(t,n);o.position.set(t,h,n),o.rotation.y=Math.random()*6.28,this.scene.add(o);const f={type:e,x:t,z:n,y:h,group:o,mesh:c,ring:l,active:!0,respawnT:0,ttl:0,value:s??{cash:40,health:45,ammo:1,armor:55}[e]??1,respawn:r,phase:Math.random()*6.28,spawnT:0,removeMe:!1};return a>0&&(f.ttl=a,f.respawn=0),this.list.push(f),f}_setActive(e,t){e.active=t,e.group.visible=t,t&&(e.spawnT=0)}update(e,t){const n=this.game,s=n.player,r=n.state==="playing"&&!s.inVehicle&&s.state!=="dead";for(let a=this.list.length-1;a>=0;a--){const o=this.list[a];if(o.removeMe){this._dispose(o),this.list.splice(a,1);continue}if(!o.active){if(o.ttl>0){o.ttl-=e,o.ttl<=0&&(o.removeMe=!0);continue}o.respawnT-=e,o.respawnT<=0&&this._setActive(o,!0);continue}o.spawnT+=e,o.group.rotation.y+=e*1.6;const c=o.y+.85+Math.sin(t*2.2+o.phase)*.12;o.group.position.y=c,o.ring.material.opacity=.38+Math.sin(t*3+o.phase)*.16;const l=o.spawnT<.35?.3+o.spawnT/.35*.7:1;if(o.group.scale.setScalar(l),!r)continue;const h=s.x-o.x,d=s.z-o.z;h*h+d*d>1.55*1.55||this._collect(o)&&(o.ttl>0?o.removeMe=!0:(this._setActive(o,!1),o.respawnT=o.respawn||45))}}_collect(e){const t=this.game,n=t.player;switch(e.type){case"cash":{const s=Math.round(e.value);return t.addMoney(s,null,!0),t.audio.cash(),t.effects.burst(e.x,e.y+.9,e.z,{count:8,color:5230987,speed:3,life:.5,size:.6}),t.ui.toast(`+$${s}`,"good",1800),!0}case"health":{if(n.hp>=n.maxHp-.5)return!1;const s=Math.min(e.value,n.maxHp-n.hp);return n.hp=Math.min(n.maxHp,n.hp+e.value),t.audio.heal(),t.effects.burst(e.x,e.y+.9,e.z,{count:8,color:16739162,speed:2.6,life:.5,size:.6}),t.ui.toast(`+${Math.round(s)} health`,"good",1600),!0}case"armor":return n.armor>=n.maxArmor-.5?!1:(n.armor=Math.min(n.maxArmor,n.armor+e.value),t.audio.pickup("weapon"),t.effects.burst(e.x,e.y+.9,e.z,{count:8,color:5939967,speed:2.6,life:.5,size:.6}),t.ui.toast("Body armor acquired","good",1600),!0);case"ammo":{const s=n.weapons.pistol,r=n.weapons.smg;if(!(s&&s.owned||r&&r.owned))return!1;let o=0;if(s&&s.owned){const c=Math.min(24,96-s.reserve);s.reserve+=c,o+=c}if(r&&r.owned){const c=Math.min(45,180-r.reserve);r.reserve+=c,o+=c}return o<=0?!1:(t.audio.pickup("ammo"),t.effects.burst(e.x,e.y+.9,e.z,{count:8,color:16765527,speed:2.6,life:.5,size:.6}),t.ui.toast("Ammo collected","good",1600),!0)}default:return!1}}dropLoot(e,t,n){const s=Math.random();n==="ped"?s<.3&&this.add("cash",e,t,{value:12+Math.floor(Math.random()*24),ttl:35}):n==="cop"?(this.add("ammo",e,t,{ttl:40}),s<.6&&this.add("cash",e+.7,t,{value:30+Math.floor(Math.random()*40),ttl:35})):s<.75?this.add("cash",e,t,{value:45+Math.floor(Math.random()*70),ttl:45}):s<.9&&this.add("health",e,t,{ttl:45})}_dispose(e){this.scene.remove(e.group),e.group.traverse(t=>{t.material&&t.material.dispose&&t.material.dispose()})}clearDrops(){for(let e=this.list.length-1;e>=0;e--){const t=this.list[e];(t.ttl>0||t.removeMe)&&(this._dispose(t),this.list.splice(e,1))}}resetStatic(){for(const e of this.list)e.ttl<=0&&(e.removeMe=!1,this._setActive(e,!0))}}const jt=yn,Kn=jt.length-1,rn=[[0,1],[1,0],[0,-1],[-1,0]],Ar=3.9,Zi=[[-Ar,0],[0,Ar],[Ar,0],[0,-Ar]],Xa=[2780060,12073518,4081746,15065042,7159180,3112277,14198317,9080726,1874579,14510636,3360604,10107730,4878218],zx=["sedan","sedan","sedan","taxi","van","sports","bike","van"],Ox=[];class Bx{constructor(e){this.game=e,this.scene=e.scene,this.list=[],this.byId=new Map,this.nextId=1,this.trafficTimer=0,this.countryTimer=0,this.sirenT=0,this.rng=Kr(4242),this.trafficTarget=10,this.countryTarget=2,this.lastChaseHonk=0}setQuality(e){this.trafficTarget=e==="low"?6:e==="high"?16:10,this.countryTarget=e==="low"?1:2}createVehicle({type:e="sedan",color:t=12073518,name:n,x:s=0,z:r=0,heading:a=0,kind:o="parked",id:c=null,hp:l,sirenColor:h=15921384}){const d=Ho(e),f=e==="police"?h:t,u=Yg(e,f,n);this.scene.add(u.group);const g={id:c||this.nextId++,type:e,cfg:d,vis:u,name:n||d.label,color:f,x:s,z:r,y:xt(s,r),heading:a,speed:0,vx:0,vz:0,steer:0,driver:null,rig:null,ai:null,kind:o,hp:l??d.mass*110+40,maxHp:l??d.mass*110+40,dead:!1,burnT:0,isPlayer:!1,remote:!1,sirenOn:!1,crashCd:0,hornCd:0,smokeT:0,seatLocked:!1,lockPlayer:!1};return o==="parked"&&(g.hp=g.maxHp=250),u.group.position.set(s,g.y,r),u.group.rotation.y=a,this.list.push(g),this.byId.set(g.id,g),g}spawnParked(e){for(const t of e){const n=this.createVehicle({type:t.type,color:t.color,name:t.name,x:t.x,z:t.z,heading:t.heading,kind:"parked"});n.hp=n.maxHp=300}}remove(e){if(!e||e.removed)return;e.removed=!0;const t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),this.byId.delete(e.id),e.rig&&e.rig.root.parent===e.vis.group&&e.vis.group.remove(e.rig.root),this.scene.remove(e.vis.group),e.vis.wheels&&e.vis.wheels.dispose?.()}spawnMissionVehicle({type:e="van",color:t=15787208,name:n="Hauler Van",x:s=0,z:r=0,heading:a=0}={}){const o=this.createVehicle({type:e,color:t,name:n,x:s,z:r,heading:a,kind:"parked"});return o.missionVehicle=!0,o.hp=o.maxHp=460,o}clearTransient(){for(const e of[...this.list])e.remote||e.kind==="parked"&&!e.missionVehicle||this.remove(e)}seatRig(e,t){e.rig=t,t.root.visible=!1,t.root.rotation.set(0,0,0),e.cfg.isBike&&t.root.parent!==e.vis.group&&(e.vis.group.add(t.root),t.root.position.set(0,e.cfg.seatY-.21,-.18),t.root.visible=!0)}unseatRig(e,t){t&&(t.root.parent===e.vis.group&&e.vis.group.remove(t.root),t.root.visible=!0,t.root.rotation.set(0,0,0),t.root.position.set(0,0,0),t.shadow&&(t.shadow.visible=!0),e.rig=null)}nearestEnterable(e,t,n=4.2,s=null){let r=null,a=1/0;for(const o of this.list){if(o.dead||o.removed||o.remote||o===s||o.lockPlayer)continue;const c=Math.hypot(o.x-e,o.z-t)-o.cfg.radius*.55;c<n&&c<a&&(a=c,r=o)}return r}spawnTrafficAt(e,t,n,s,r=0,a="traffic"){const o=Sn(this.rng,Xa),c=Ho(s);return this.createVehicle({type:s,color:o,x:e,z:t,heading:n,kind:a,name:c.label})}_spawnGridTraffic(e,t,n="traffic",s=null){for(let r=0;r<14;r++){const a=Math.floor(this.rng()*jt.length),o=Math.floor(this.rng()*jt.length),c=jt[a],l=jt[o],h=Math.hypot(c-e,l-t);if(n==="traffic"&&(h<62||h>125))continue;const d=Math.floor(this.rng()*4),f=Zi[d],u=rn[d];let g=a+u[0],x=o+u[1];if((g<0||g>Kn||x<0||x>Kn)&&(g=a-u[0],x=o-u[1],g<0||g>Kn||x<0||x>Kn))continue;const m=5+this.rng()*10,p=c+f[0]+u[0]*m,_=l+f[1]+u[1]*m;let v=!1;for(const P of this.list)if((P.x-p)**2+(P.z-_)**2<36){v=!0;break}if(v)continue;const y=n==="police"?"police":Sn(this.rng,zx),R=n==="police"?15921384:s??Sn(this.rng,Xa),A=g===a+u[0]&&x===o+u[1]?d:(d+2)%4,w=this.createVehicle({type:y,color:R,x:p,z:_,heading:Math.atan2(rn[A][0],rn[A][1]),kind:n});return w.driver="ai",w.ai={mode:n==="police"?"patrol":"grid",ix:a,iz:o,dir:A,tix:g,tiz:x,cruise:7.5+this.rng()*4.5,blockedT:0,honkT:2+this.rng()*4,idle:0,baseSpeed:.62+this.rng()*.25},w.speed=w.ai.cruise*.6,w.vx=Math.sin(w.heading)*w.speed,w.vz=Math.cos(w.heading)*w.speed,w}return null}spawnCop(e,t,n=70,s=130){for(let r=0;r<16;r++){const a=Math.floor(this.rng()*jt.length),o=Math.floor(this.rng()*jt.length),c=jt[a],l=jt[o],h=Math.hypot(c-e,l-t);if(h<n||h>s)continue;const d=Math.floor(this.rng()*4),f=rn[d],u=c+Zi[d][0]-f[0]*8,g=l+Zi[d][1]-f[1]*8;let x=!1;for(const p of this.list)if((p.x-u)**2+(p.z-g)**2<49){x=!0;break}if(x)continue;const m=this.createVehicle({type:"police",x:u,z:g,heading:Math.atan2(f[0],f[1]),kind:"police"});return m.driver="cop",m.ai={mode:"chase",stopDist:10,exitDone:!1,maxSpeed:20,cruise:17,chaseT:0},m}return null}spawnChaser(e,t,n,{color:s=5906464,type:r="sedan",maxSpeed:a=24,kind:o="chaser",gun:c=!1}={}){const l=this.createVehicle({type:r,color:s,x:e,z:t,heading:n,kind:o});return l.driver="chaser",l.ai={mode:"chase",stopDist:6.5,exitDone:!1,maxSpeed:a,cruise:a,gun:c,chaseT:0},l.speed=9,l}_countryRoute(){const e=this.rng();return e<.45?[[436,3.9],[756,3.9]]:e<.72?[[436,3.9],[650,3.9],[666.1,8.5],[666.1,226]]:[[436,3.9],[650,3.9],[673.9,1.5],[673.9,-226]]}spawnCountryCar(e,t){const n=this._countryRoute(),s=n[0][0],r=n[0][1];for(const c of this.list)if((c.x-s)**2+(c.z-r)**2<110)return null;const a=Sn(this.rng,["sedan","van","sports","taxi"]),o=this.createVehicle({type:a,color:Sn(this.rng,Xa),x:s,z:r,heading:Math.PI/2,kind:"traffic"});return o.driver="ai",o.ai={mode:"path",path:n,wp:1,cruise:11+this.rng()*4,blockedT:0,honkT:5,idle:0,baseSpeed:.8},o.speed=8,o}_aiTarget(e){const t=e.ai;rn[t.dir];const n=Zi[t.dir];if(t.mode==="path"){const s=t.path[Math.min(t.wp,t.path.length-1)];return{x:s[0],z:s[1]}}return{x:jt[t.tix]+n[0],z:jt[t.tiz]+n[1]}}_gridAdvance(e){const t=e.ai;t.ix=t.tix,t.iz=t.tiz;const n=[],s=[t.dir,(t.dir+3)%4,(t.dir+1)%4],r=[.5,.27,.23];for(let c=0;c<3;c++){const l=s[c],h=rn[l],d=t.ix+h[0],f=t.iz+h[1];d>=0&&d<=Kn&&f>=0&&f<=Kn&&n.push({d:l,nx:d,nz:f,w:r[c]})}if(!n.length){t.dir=(t.dir+2)%4,t.tix=t.ix+rn[t.dir][0],t.tiz=t.iz+rn[t.dir][1];return}let a=this.rng()*n.reduce((c,l)=>c+l.w,0),o=n[0];for(const c of n){if(a<c.w){o=c;break}a-=c.w}t.dir=o.d,t.tix=o.nx,t.tiz=o.nz}_updateAI(e,t,n,s,r){const a=e.ai,o=e.cfg;if(a.mode==="chase"||a.mode==="patrol"){this._updateChaseAI(e,t,n,s,r);return}const c=this._aiTarget(e),l=c.x-e.x,h=c.z-e.z,d=Math.hypot(l,h);if(a.mode==="grid"&&d<3.4)this._gridAdvance(e);else if(a.mode==="path"&&d<4.2&&(a.wp++,a.wp>=a.path.length)){this._despawnFar(e);return}const f=this._aiTarget(e),u=Math.atan2(f.x-e.x,f.z-e.z),g=Ki(u-e.heading),x=(o.steerRate*.8+.5)*t;e.heading+=de(g,-x,x),e.steer=de(g*1.6,-1,1);let m=a.cruise;Math.abs(g)>.35&&(m=Math.min(m,5.2)),Math.abs(g)>.9&&(m=Math.min(m,3.4));const p=Math.sin(e.heading),_=Math.cos(e.heading);let v=1/0;const y=6+e.speed*.62;for(const A of this.list){if(A===e||A.removed)continue;const w=A.x-e.x,P=A.z-e.z,b=w*p+P*_;if(b<=0||b>y)continue;Math.abs(w*_-P*p)<A.cfg.halfW+o.halfW+.45&&(v=Math.min(v,b))}{const A=n-e.x,w=s-e.z,P=A*p+w*_;P>0&&P<y&&Math.abs(A*_-w*p)<1.6&&(v=Math.min(v,P))}v<1/0?(m=Math.min(m,Math.max(0,(v-3.2)*1.5)),v<5&&e.speed<1.5&&(a.blockedT+=t,a.blockedT>a.honkT&&(a.blockedT=0,a.honkT=4+this.rng()*7,(e.x-n)**2+(e.z-s)**2<3600&&this.game.audio.horn()))):a.blockedT=0,e.speed<m?e.speed=Math.min(m,e.speed+o.accel*.5*t):e.speed=Math.max(m,e.speed-o.brake*.42*t),!["road","lot"].includes(Fo(e.x,e.z))&&(e.speed=Math.min(e.speed,6)),e.vx=p*e.speed,e.vz=_*e.speed,e.x+=e.vx*t,e.z+=e.vz*t,(e.x<-336||e.x>782||e.z<-350||e.z>300&&e.x<400)&&this._despawnFar(e)}_updateChaseAI(e,t,n,s,r){const a=e.ai,o=e.cfg,c=n-e.x,l=s-e.z,h=Math.hypot(c,l);if(a.chaseT+=t,a.mode==="patrol"){const v=this.game.wanted||0;if(v<=0){a.ix||(a.ix=4,a.iz=4,a.dir=1,a.tix=5,a.tiz=4);const y={x:jt[a.tix]+Zi[a.dir][0],z:jt[a.tiz]+Zi[a.dir][1]},R=y.x-e.x,A=y.z-e.z;if(Math.hypot(R,A)<3.4){a.ix=a.tix,a.iz=a.tiz;const b=[a.dir,(a.dir+3)%4,(a.dir+1)%4].filter(M=>{const L=a.ix+rn[M][0],I=a.iz+rn[M][1];return L>=0&&L<=Kn&&I>=0&&I<=Kn});a.dir=b.length?b[Math.floor(this.rng()*b.length)]:(a.dir+2)%4,a.tix=a.ix+rn[a.dir][0],a.tiz=a.iz+rn[a.dir][1]}const w=Math.atan2(y.x-e.x,y.z-e.z);e.heading+=de(Ki(w-e.heading),-2*t,2*t),e.steer=de(Ki(w-e.heading)*1.5,-1,1);const P=9;e.speed+=de(P-e.speed,-o.brake*.5*t,o.accel*.5*t),e.vx=Math.sin(e.heading)*e.speed,e.vz=Math.cos(e.heading)*e.speed,e.x+=e.vx*t,e.z+=e.vz*t;return}a.mode="chase",a.stopDist=9.5,a.exitDone=!1,a.maxSpeed=19+v*1.6,a.cruise=a.maxSpeed}const d=Math.atan2(c,l),f=Ki(d-e.heading),u=(o.steerRate*.95+.7)*t+Math.min(1,a.chaseT)*.002;e.heading+=de(f,-u,u),e.steer=de(f*1.8,-1,1);let g=a.maxSpeed;Math.abs(f)>.5&&(g=Math.min(g,7));let x=a.stopDist??6.5;a.mode==="chase"&&e.kind==="chaser"&&(x=Math.max(2.6,2.5+e.speed*.22)),h<x?g=0:h<x+8&&(g=Math.min(g,(h-x)*1.8));const m=Math.sin(e.heading),p=Math.cos(e.heading);if(this.game.world.colliders.rayBoxes(e.x,e.z,m,p,5+e.speed*.25)<5+e.speed*.25){const v=this.game.world.colliders.rayBoxes(e.x,e.z,Math.sin(e.heading-.7),Math.cos(e.heading-.7),14),y=this.game.world.colliders.rayBoxes(e.x,e.z,Math.sin(e.heading+.7),Math.cos(e.heading+.7),14);e.heading+=(v>y?-1:1)*2.4*t,g=Math.min(g,5.5)}e.speed<g?e.speed=Math.min(g,e.speed+o.accel*.78*t):e.speed=Math.max(g,e.speed-o.brake*.8*t),e.vx=m*e.speed,e.vz=p*e.speed,e.x+=e.vx*t,e.z+=e.vz*t,h>230&&e.kind!=="police"&&this._despawnFar(e)}_despawnFar(e){e.driver==="player"||e.isPlayer||this.remove(e)}drivePlayer(e,t,n){const s=e.cfg;Math.sin(e.heading),Math.cos(e.heading);const r=Fo(e.x,e.z),a=!yt(e.x,e.z),o=r==="sand"||r==="grass",c=a?0:n.throttle;let l=0;c>.04?e.speed<-.4?l=s.brake*c:l=s.accel*c*(1-de(e.speed/s.maxSpeed,0,1)*.82):c<-.04?e.speed>.4?l=s.brake*c:l=s.accel*.62*c*(1-de(-e.speed/s.reverse,0,1)*.85):(l=-Math.sign(e.speed)*Math.min(Math.abs(e.speed),2.4*t/Math.max(t,.001)),l=-Math.sign(e.speed)*2.4),n.handbrake&&(l-=Math.sign(e.speed)*s.brake*.75),a&&(l=-e.speed*3.2),e.speed+=l*t;const h=(o?2.6:.55)+Math.abs(e.speed)*.045;e.speed-=Math.sign(e.speed)*Math.min(Math.abs(e.speed),h*t);const d=a?1.5:s.maxSpeed*(o?.74:1);e.speed=de(e.speed,-s.reverse*.8,d),e.steer=Mt(e.steer,n.steer,8,t);const f=de(Math.abs(e.speed)/s.maxSpeed,0,1),u=de(Math.abs(e.speed)/6.5,0,1)*(1-f*.38),g=e.speed>=0?1:-1;e.heading+=e.steer*s.steerRate*u*g*t*(n.handbrake?1.3:1);const x=Math.sin(e.heading),m=Math.cos(e.heading),p=n.handbrake?s.grip*.26:s.grip*(o?.7:1),_=1-Math.exp(-p*t);e.vx+=(x*e.speed-e.vx)*_,e.vz+=(m*e.speed-e.vz)*_,e.x+=e.vx*t,e.z+=e.vz*t;const v=x,y=m,R=s.halfL,A=s.halfW+.1;let w=0,P=0,b=0;for(const M of[.74,.1,-.72]){const L=e.x+v*R*M,I=e.z+y*R*M,N=this.game.world.colliders.resolveCircle(L,I,A,Ox);if(N.hit){e.x+=N.x-L,e.z+=N.z-I;const V=e.vx*N.nx+e.vz*N.nz;V<0&&(e.vx-=N.nx*V*1.25,e.vz-=N.nz*V*1.25,w=Math.max(w,-V),P=N.nx,b=N.nz)}}if(w>.5){const M=-(v*P+y*b)>.55;w>6&&M?e.speed=-Math.sign(e.speed)*Math.min(Math.abs(e.speed)*.28,5):e.speed*=.72,e.crashCd<=0&&w>2.2&&(e.crashCd=.28,this._damage(e,Math.min(40,w*1.15),!0),Math.abs(e.x-this.game.player.x)+Math.abs(e.z-this.game.player.z)<60&&(this.game.audio.crash(de(w/12,.35,1.2)),this.game.cam.addShake(de(w*.035,.08,.55)),this.game.effects.sparks(e.x+v*R*.8+P*A,.9,e.z+y*R*.8+b*A,16760928)))}this._finalize(e,t,n)}_finalize(e,t,n){const s=xt(e.x,e.z),r=!yt(e.x,e.z),a=r?-.34:s;e.y=Mt(e.y,a,r?3:14,t),r&&Math.abs(e.speed)>2&&Math.random()<t*8&&this.game.effects.burst(e.x,.1,e.z,{count:2,color:12577010,speed:2.2,life:.5,size:.6,gravity:7}),kr(e.vis,t,e.speed,e.steer);const o=e.cfg,c=o.isBike?de(-e.steer*de(Math.abs(e.speed)/o.maxSpeed,0,1)*.55,-.6,.6):de(e.steer*de(Math.abs(e.speed)/o.maxSpeed,0,1)*.055,-.08,.08);if(e.vis.group.position.set(e.x,e.y,e.z),e.vis.group.rotation.y=e.heading,e.vis.lean=Mt(e.vis.lean,c,8,t),e.vis.group.rotation.z=e.vis.lean,e.hp<e.maxHp*.35&&!e.dead&&(e.smokeT-=t,e.smokeT<=0)){e.smokeT=e.hp<e.maxHp*.15?.07:.22;const l=Math.sin(e.heading),h=Math.cos(e.heading);e.hp<e.maxHp*.15&&this.game.effects.fire(e.x+l*o.halfL*.6,e.y+1,e.z+h*o.halfL*.6),this.game.effects.smoke(e.x+l*o.halfL*.6,e.y+1.2,e.z+h*o.halfL*.6,e.hp<e.maxHp*.15)}if(e.dead){if(e.burnT-=t,e.smokeT-=t,e.smokeT<=0){e.smokeT=.06;const l=Math.sin(e.heading),h=Math.cos(e.heading);this.game.effects.fire(e.x+l*o.halfL*.5,e.y+1,e.z+h*o.halfL*.5),this.game.effects.smoke(e.x+l*o.halfL*.5,e.y+1.5,e.z+h*o.halfL*.5,!0)}e.burnT<=0&&this._explode(e)}e.sirenOn?Er(e.vis,!0,this.game.time):e.vis.sirenRed&&Er(e.vis,!1,0)}_damage(e,t,n=!1){e.dead||(e.hp-=t,e.hp<=0&&(e.hp=0,e.dead=!0,e.burnT=3.2,e.speed=0,e.driver==="player"&&this.game.onPlayerVehicleWrecked(e)))}_explode(e){const{x:t,z:n,y:s}=e;this.game.effects.burst(t,s+1.2,n,{count:22,color:16747050,speed:9,life:.75,size:1.9,gravity:3,drag:1.2,up:.8}),this.game.effects.burst(t,s+1,n,{count:8,color:5593696,speed:5,life:1.6,size:2.6,gravity:-1.5,drag:1.4,up:1.5});const r=Math.hypot(this.game.player.x-t,this.game.player.z-n);r<90&&(this.game.audio.explosion(),this.game.cam.addShake(de(.9-r/60,.1,.9))),this.game.onVehicleExploded(e),e.driver==="player"&&this.game.onPlayerVehicleWrecked(e),this.remove(e)}update(e,t){const n=this.game,s=n.player,r=s.inVehicle,a=s.x,o=s.z;if(this.sirenT+=e,n.mode!=="multiplayer"){if(this.trafficTimer-=e,this.trafficTimer<=0){this.trafficTimer=.9;let l=0;for(const h of this.list)h.kind==="traffic"&&h.ai&&h.ai.mode==="grid"&&l++;l<this.trafficTarget&&this._spawnGridTraffic(a,o,"traffic")}if(a>320&&(this.countryTimer-=e,this.countryTimer<=0)){this.countryTimer=2.4;let l=0;for(const h of this.list)h.ai&&h.ai.mode==="path"&&l++;l<this.countryTarget&&this.spawnCountryCar(a,o)}}let c=!1;for(let l=this.list.length-1;l>=0;l--){const h=this.list[l];if(!h.removed&&!h.remote){if(h.crashCd=Math.max(0,h.crashCd-e),h.dead){this._finalize(h,e,null);continue}if(!h.isPlayer)if(h.ai){const d=(h.x-a)**2+(h.z-o)**2;if(d>260*260&&h.kind!=="police"){this._despawnFar(h);continue}d<36100&&this._updateAI(h,e,a,o,r?Math.abs(r.speed):0);const f=xt(h.x,h.z);if(h.y=Mt(h.y,yt(h.x,h.z)?f:-.34,10,e),h.kind==="police"){const u=h.ai.mode==="chase";h.sirenOn=u||(n.wanted||0)>0,h.sirenOn&&d<5625&&(c=!0)}kr(h.vis,e,h.speed,h.steer),h.vis.group.position.set(h.x,h.y,h.z),h.vis.group.rotation.y=h.heading,h.vis.lean=Mt(h.vis.lean,h.cfg.isBike?-h.steer*.3:-h.steer*de(h.speed/20,0,1)*.04,6,e),h.vis.group.rotation.z=h.vis.lean,h.sirenOn?Er(h.vis,!0,t+h.id*.13):h.vis.sirenRed&&Er(h.vis,!1,0),h.hp<h.maxHp*.3&&(h.smokeT-=e,h.smokeT<=0&&(h.smokeT=.3,this.effectsSmoke(h)))}else h.kind==="parked"&&(h.vis.group.position.y=xt(h.x,h.z))}}if(n.audio.sirenSet(c&&n.state==="playing"),this._collideVehicles(e),!r)for(const l of this.list){if(l.remote)continue;const h=s.x-l.x,d=s.z-l.z,f=l.cfg.radius+.42,u=h*h+d*d;if(u>f*f||u<1e-6)continue;const g=Math.sqrt(u),x=Math.hypot(l.vx,l.vz);if(x>4.2&&s.y<l.y+1.8){if((s.vehicleHitCd||0)<=0){s.vehicleHitCd=.7;const m=de(x*2.1,10,62);n.hurtPlayer(m,"vehicle"),s.knockX=h/g*x*.55,s.knockZ=d/g*x*.55,n.audio.crash(.8)}}else if(x<4.2){const m=f-g;s.x+=h/g*m,s.z+=d/g*m}}}effectsSmoke(e){const t=Math.sin(e.heading),n=Math.cos(e.heading);this.game.effects.smoke(e.x+t*e.cfg.halfL*.5,e.y+1.1,e.z+n*e.cfg.halfL*.5,e.hp<e.maxHp*.12),e.hp<e.maxHp*.12&&this.game.effects.fire(e.x+t*e.cfg.halfL*.5,e.y+.9,e.z+n*e.cfg.halfL*.5)}_collideVehicles(e){const t=this.list;for(let n=0;n<t.length;n++){const s=t[n];if(!(s.removed||s.remote))for(let r=n+1;r<t.length;r++){const a=t[r];if(a.removed||a.remote)continue;const o=a.x-s.x,c=a.z-s.z,l=s.cfg.radius+a.cfg.radius,h=o*o+c*c;if(h>=l*l||h<1e-6)continue;const d=Math.sqrt(h),f=o/d,u=c/d,g=l-d,x=s.cfg.mass,m=a.cfg.mass,p=x+m,_=g*(m/p),v=g*(x/p),y=!s.isPlayer&&!s.ai,R=!a.isPlayer&&!a.ai;y||(s.x-=f*_*(R?1:.85),s.z-=u*_*(R?1:.85)),R||(a.x+=f*v*(y?1:.85),a.z+=u*v*(y?1:.85));const A=(a.vx-s.vx)*f+(a.vz-s.vz)*u;if(A<0){const w=-A,P=w*.9;if(y||(s.vx-=f*P*(m/p)*1.4,s.vz-=u*P*(m/p)*1.4),R||(a.vx+=f*P*(x/p)*1.4,a.vz+=u*P*(x/p)*1.4),w>3){const b=s.x+f*s.cfg.radius,M=s.z+u*s.cfg.radius;for(const[I,N]of[[s,-1],[a,1]]){if(I.isPlayer||I.ai&&!I.dead){const V=Math.sin(I.heading),X=Math.cos(I.heading),Y=I.vx*V+I.vz*X-I.speed;I.speed+=Y*.9}w>6&&(I.isPlayer||Math.random()<.5)&&this._damage(I,Math.min(38,w*.95))}(s.isPlayer||a.isPlayer)&&(this.game.audio.crash(de(w/14,.35,1.2)),this.game.cam.addShake(de(w*.03,.06,.5)),this.game.effects.sparks(b,.85,M,16760928)),(s.isPlayer?s:a.isPlayer?a:null)&&s.dead}}}}}getRemote(e){let t=this.byId.get(e);return t&&t.remote?t:null}setRemoteVehicle(e,t){let n=this.byId.get(e);n||(n=this.createVehicle({type:t.type||"sedan",color:t.color??2780060,name:t.name,x:t.x,z:t.z,heading:t.heading||0,kind:"remote",id:e}),n.remote=!0,n.driver="remote",n.hp=n.maxHp=99999),n.tx=t.x,n.tz=t.z,n.tHead=t.heading,n.tSpeed=t.speed,n.tSteer=t.steer,(n.x===void 0||!n.hasSnap)&&(n.x=t.x,n.z=t.z,n.heading=t.heading,n.hasSnap=!0)}updateRemote(e){for(const t of this.list){if(!t.remote||t.tx===void 0)continue;const n=1-Math.exp(-14*e),s=t.x,r=t.z;t.x+=(t.tx-t.x)*n,t.z+=(t.tz-t.z)*n,t.heading+=Ki(t.tHead-t.heading)*n;const a=Math.hypot(t.x-s,t.z-r)/Math.max(e,.001);t.speed=Mt(t.speed,a,10,e),t.steer=Mt(t.steer,t.tSteer||0,10,e),t.y=Mt(t.y,yt(t.x,t.z)?xt(t.x,t.z):-.2,10,e),kr(t.vis,e,t.speed,t.steer),t.vis.group.position.set(t.x,t.y,t.z),t.vis.group.rotation.y=t.heading}}removeRemote(e){const t=this.byId.get(e);t&&t.remote&&this.remove(t)}clearRemotes(){for(const e of[...this.list])e.remote&&this.remove(e)}}const Hx=[],mi=new D;new D;class Vx{constructor(e){this.game=e,this.scene=e.scene,this.list=[],this.nextId=1,this.rng=Kr(99173),this.pedTarget=16,this.spawnTimer=0,this.copLeaveT=0}setQuality(e){this.pedTarget=e==="low"?9:e==="high"?22:16}_baseActor(e,t,n,s,r){return{id:this.nextId++,faction:t,rig:e,x:n,z:s,y:xt(n,s),heading:r,speed:0,hp:40,maxHp:40,state:"walk",attackCd:0,attackT:0,attackDur:.45,attackKind:"punchR",attackHit:!1,attacking:!1,hurtT:0,deadT:0,knockX:0,knockZ:0,armed:"fists",gunCd:.6,aggro:!1,boss:!1,missionActor:!1,blockI:0,blockJ:0,corner:0,tx:0,tz:0,idleT:0,fleeT:0,fleeX:0,fleeZ:0,arrestT:0,homeX:n,homeZ:s,voiceT:1+Math.random()*3,stride:1.3+this.rng()*.35,removed:!1,lookT:0}}spawnPed(e,t,n=46,s=96){for(let r=0;r<12;r++){const a=Math.floor(this.rng()*8),o=Math.floor(this.rng()*8),c=Math.floor(this.rng()*4),l=br(a,o,c),h=Math.hypot(l.x-e,l.z-t);if(h<n||h>s)continue;const d=zs(Ig(Math.floor(this.rng()*10)));this.scene.add(d.root);const f=this._baseActor(d,"ped",l.x,l.z,0);f.blockI=a,f.blockJ=o,f.corner=c,f.hp=f.maxHp=34;const u=(c+1)%4,g=br(a,o,u);return f.tx=g.x,f.tz=g.z,f.heading=Math.atan2(g.x-l.x,g.z-l.z),f.speed=f.stride,this.list.push(f),f}return null}spawnThug(e,t,{gun:n=!1,boss:s=!1,mission:r=!1,hp:a=null,heading:o=0,scatter:c=0}={}){c&&(e+=(this.rng()-.5)*c,t+=(this.rng()-.5)*c);const l=zs(Dg(Math.floor(this.rng()*3)));this.scene.add(l.root);const h=this._baseActor(l,"thug",e,t,o);return h.hostile=!0,h.aggro=!0,h.missionActor=r,h.armed=n?s?"smg":"pistol":this.rng()<.22?"bat":"fists",s?(h.armed="smg",h.boss=!0,h.hp=h.maxHp=a||190):h.hp=h.maxHp=a||62,Ei(l,h.armed),h.state="idle",h.idleT=.2+this.rng()*.8,this.list.push(h),h}spawnCop(e,t,{gun:n=!0,boss:s=!1}={}){const r=zs("cop");this.scene.add(r.root);const a=this._baseActor(r,"cop",e,t,0);return a.hostile=!0,a.aggro=!0,a.armed=n?"pistol":"fists",Ei(r,a.armed||"fists"),a.hp=a.maxHp=s?110:58,a.state="chase",this.list.push(a),a}removeActor(e){if(e.removed)return;e.removed=!0,this.scene.remove(e.rig.root);const t=this.list.indexOf(e);t>=0&&this.list.splice(t,1)}countAlive(e,t=!1){let n=0;for(const s of this.list)!s.removed&&s.faction===e&&!s.dead&&(!t||s.missionActor)&&n++;return n}count(e,t=!1){let n=0;for(const s of this.list)!s.removed&&s.faction===e&&(t||!s.dead)&&n++;return n}clearFaction(e,t=!1){for(const n of[...this.list])n.faction===e&&(t&&!n.missionActor||this.removeActor(n))}clearMissionActors(){for(const e of[...this.list])e.missionActor&&this.removeActor(e)}clearCops(){this.clearFaction("cop")}damage(e,t,n={}){if(e.dead||e.removed)return!1;if(e.hp-=t,e.hurtT=.28,n.x!==void 0){const s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r)||1;e.knockX+=s/a*(n.knock??2.2),e.knockZ+=r/a*(n.knock??2.2)}return e.hp<=0?(this._kill(e,n),!0):((n.type==="player"||n.type==="vehicle")&&(e.faction==="ped"&&(e.state="flee",e.fleeT=7,e.fleeX=n.x??this.game.player.x,e.fleeZ=n.z??this.game.player.z),e.faction==="thug"&&(e.aggro=!0,e.state="chase"),e.faction==="cop"&&(e.aggro=!0,e.state="chase")),!1)}_kill(e,t={}){e.dead=!0,e.state="dead",e.deadT=16,e.hp=0,e.attackT=0,e.attacking=!1,e.rig.shadow&&(e.rig.shadow.visible=!0),e.rig.weapon&&(e.rig.foreR.remove(e.rig.weapon),e.rig.weapon=null),this.game.onActorKilled(e,t)}scare(e,t,n){const s=n*n;for(const r of this.list)r.dead||r.faction!=="ped"||(r.x-e)**2+(r.z-t)**2<s&&(r.state="flee",r.fleeT=5+this.rng()*3,r.fleeX=e,r.fleeZ=t)}raycast(e,t,n,s,r,a={}){let o=null,c=r;const l=a.skipFaction||null;for(const h of this.list){if(h.dead||h.removed||l&&h.faction===l)continue;const d=h.x-e,f=h.z-t,u=d*n+f*s;if(u<.3||u>c)continue;const g=d-n*u,x=f-s*u;g*g+x*x>.46*.46||(c=u,o=h)}return o?{actor:o,t:c}:null}findAimTarget(e,t,n,s,r,a=.82){let o=null,c=-1/0;for(const l of this.list){if(l.dead||l.removed)continue;const h=l.x-e,d=l.z-t,f=Math.hypot(h,d);if(f<.8||f>r)continue;const u=(h*n+d*s)/f;if(u<a)continue;const g=l.faction!=="ped"?1:0,x=u*2+g*.9-f*.028+(l.hostile?.4:0);x>c&&(c=x,o=l)}return o}melee(e,t,n,s,r){const a=[],o=Math.sin(n),c=Math.cos(n);for(const l of this.list){if(l.dead||l.removed)continue;const h=l.x-e,d=l.z-t,f=Math.hypot(h,d);f>s+.35||f>.5&&(h*o+d*c)/f<Math.cos(r)||a.push({a:l,d:f})}return a.sort((l,h)=>l.d-h.d),a.map(l=>l.a)}update(e,t){const n=this.game,s=n.player;if(n.mode!=="multiplayer"||n.mpAllowWorld){if(this.spawnTimer-=e,this.spawnTimer<=0){this.spawnTimer=.35;let a=0;for(const o of this.list)o.faction==="ped"&&!o.dead&&a++;a<this.pedTarget&&this.spawnPed(s.x,s.z)}for(const a of[...this.list])a.dead||a.faction!=="ped"||Math.hypot(a.x-s.x,a.z-s.z)>135&&this.removeActor(a)}const r=n.wanted||0;for(const a of[...this.list]){if(a.removed)continue;const o=s.x-a.x,c=s.z-a.z,l=Math.hypot(o,c);if(a.attackCd=Math.max(0,a.attackCd-e),a.gunCd=Math.max(0,a.gunCd-e),a.hurtT=Math.max(0,a.hurtT-e),a.voiceT-=e,a.dead){a.deadT-=e,Gs(a.rig,{mode:"dead"},e,t),a.rig.root.position.set(a.x,a.y,a.z),a.rig.root.rotation.y=a.heading,a.deadT<=0&&this.removeActor(a);continue}let h=0,d=0,f="idle",u=0,g=0,x=a.heading,m=!1;if(a.faction==="ped")if(a.state==="flee"){a.fleeT-=e;const _=a.x-a.fleeX,v=a.z-a.fleeZ,y=Math.hypot(_,v)||1,R=Math.sin(a.id*12.9+t*1.3)*.5,A=_/y,w=v/y;let P=A-w*R,b=w+A*R;const M=Math.hypot(P,b)||1;if(P/=M,b/=M,h=P*4.4,d=b*4.4,m=!0,g=4.4,x=Math.atan2(P,b),f="run",u=4.4,a.voiceT<=0&&(a.voiceT=4+this.rng()*4,l<30&&n.audio.punch(!1)),a.fleeT<=0){const L=de(Math.round((a.x+320)/80),0,7),I=de(Math.round((a.z+320)/80),0,7);a.blockI=L,a.blockJ=I,a.corner=Math.floor(this.rng()*4);const N=br(L,I,(a.corner+1)%4);a.tx=N.x,a.tz=N.z,a.state="walk"}}else{const _=a.tx-a.x,v=a.tz-a.z,y=Math.hypot(_,v);if(y<.8){a.corner=(a.corner+1)%4;const R=br(a.blockI,a.blockJ,(a.corner+1)%4);a.tx=R.x,a.tz=R.z}else h=_/y*a.stride,d=v/y*a.stride,m=!0,g=a.stride,x=Math.atan2(_,v),f="walk",u=a.stride;for(const R of n.vehicles.list){if(R.remote||Math.abs(R.speed)<6)continue;const A=a.x-R.x,w=a.z-R.z;if(A*A+w*w<70){const b=Math.sin(R.heading),M=Math.cos(R.heading),L=(a.x-R.x)*b+(a.z-R.z)*M;L>0&&L<11&&Math.abs(A*M-w*b)<1.8&&(a.state="flee",a.fleeT=2.2,a.fleeX=R.x+b*6,a.fleeZ=R.z+M*6)}}}else{a.faction==="thug"||a.faction,a.faction==="cop"&&r<=0&&(a.aggro=!1,a.state="idle");const _=a.faction==="thug"?a.missionActor?38:22:120;if(!a.aggro&&l<_&&(a.aggro=!0,a.state="chase"),a.faction==="cop"&&r>0&&(a.aggro=!0),a.aggro&&(r>0||a.faction==="thug"||a.missionActor)){a.state="chase";const v=a.armed==="pistol"||a.armed==="smg",y=1.65,R=a.faction==="cop"?r>=2?15:0:a.armed==="smg"?16:13,A=v?Math.max(y,R*.72):y;if(a.attackT>0)a.attackT+=e,!a.attackHit&&a.attackT>=.2&&(a.attackHit=!0,a.faction==="cop"?l<2.3&&!s.inVehicle&&s.state!=="dead"&&((r<=1||a.armed==="fists")&&s.speed<2.6?n.busted():n.hurtPlayer(7,"cop")):l<2.25&&!s.inVehicle&&s.state!=="dead"&&n.hurtPlayer(a.boss?15:9,"thug")),a.attackT>=a.attackDur&&(a.attackT=0,a.attacking=!1,a.attackCd=.55+this.rng()*.3);else if(v&&R>0&&l<R&&l>3)x=Math.atan2(o,c),a.heading=Bn(a.heading,x,8,e),a.gunCd<=0&&s.state!=="dead"&&(a.gunCd=(a.armed==="smg"?.32:1.05)+this.rng()*.35,this._shoot(a,s)),l<4.2&&(h=-(o/(l||1))*2.2,d=-(c/(l||1))*2.2,m=!0,g=2.2,f="walk",u=2.2);else if(l>A){const b=a.boss?4.4:4.7;h=o/(l||1)*b,d=c/(l||1)*b,m=!0,g=b,f="run",u=b,x=Math.atan2(o,c)}else if(x=Math.atan2(o,c),a.heading=Bn(a.heading,x,10,e),a.attackCd<=0){const b=!v||Math.random()<.6?Sn(this.rng,["punchR","punchL","kick"]):"swing";a.attackKind=b,a.attackDur=b==="kick"?.5:.42,a.attackT=.001,a.attackHit=!1,a.attacking=!0,n.audio.swing()}}else a.idleT+=e,a.heading+=Math.sin(t*.6+a.id)*.2*e;if(a.faction==="cop"&&r<=0){if(a.leaveT=(a.leaveT||0)+e,a.leaveT>7||l>120){this.removeActor(a);continue}}else a.leaveT=0}if(Math.abs(a.knockX)+Math.abs(a.knockZ)>.05){h+=a.knockX,d+=a.knockZ;const _=Math.exp(-7*e);a.knockX*=_,a.knockZ*=_,m=!0,f==="idle"&&(f="walk",u=Math.hypot(h,d))}if(m){a.heading=Bn(a.heading,x,9,e),a.x+=h*e,a.z+=d*e,a.x=de(a.x,-385,835),a.z=de(a.z,-405,425);const _=n.world.colliders.resolveCircle(a.x,a.z,.36,Hx);_.hit&&(a.x=_.x,a.z=_.z),yt(a.x,a.z)||(a.x-=h*e,a.z-=d*e,a.faction==="ped"&&(a.state="flee",a.fleeT=1,a.fleeX=a.x+(a.x-s.x),a.fleeZ=a.z+(a.z-s.z))),a.speed=Mt(a.speed,g,10,e)}else a.speed=Mt(a.speed,0,10,e);a.y=Mt(a.y,xt(a.x,a.z),16,e);const p={mode:f,speed:u,weaponType:a.armed,attacking:a.attacking,attackT:a.attackT,attackDur:a.attackDur,attackKind:a.attackKind,hurtT:a.hurtT};Gs(a.rig,p,e,t),a.rig.root.position.set(a.x,a.y,a.z),a.rig.root.rotation.y=a.heading}if(n.mode!=="multiplayer"||n.mpAllowWorld)for(const a of n.vehicles.list){if(a.remote||a.removed)continue;const o=Math.hypot(a.vx,a.vz);if(o<3.2)continue;const c=a.cfg.radius*.86;for(const l of[...this.list]){if(l.dead||l.removed)continue;const h=l.x-a.x,d=l.z-a.z;if(h*h+d*d>c*c||a.driver==="cop"&&l.faction==="cop")continue;const f={type:a.isPlayer?"player":"vehicle",x:a.x,z:a.z,knock:6+o*.4,vehicle:a};this.scare(l.x,l.z,14),this.damage(l,o*6.5,f);const u=Math.hypot(h,d)||1;l.x+=h/u*(c-u+.6),l.z+=d/u*(c-u+.6),l.knockX+=a.vx/Math.max(1,o)*5,l.knockZ+=a.vz/Math.max(1,o)*5}}}_shoot(e,t){const n=this.game,s=e.x,r=e.z,a=t.x-s,o=t.z-r,c=Math.hypot(a,o)||1;Bh(e.rig,mi);const l=e.armed==="smg"?22:17,h=de(.72-c*.022-(t.speed>4?.14:0)-(t.inVehicle?.08:0),.16,.68),d=this.rng()<h;let f,u,g;if(d&&!t.inVehicle)f=t.x,u=t.y+1.1,g=t.z;else if(d&&t.inVehicle)f=t.x,u=t.y+1.1,g=t.z;else{const x=(this.rng()-.5)*2.6,m=Math.min(l,c+(this.rng()-.3)*3);f=s+a/c*m+-o/c*x,u=.9+this.rng()*.8,g=r+o/c*m+a/c*x}n.effects.tracer(mi.x,mi.y,mi.z,f,u,g,16765562,.06),n.audio.shot(e.armed==="smg"?"smg":"pistol"),n.effects.muzzle(mi.x,mi.y,mi.z,a/c,o/c),n.scare(e.x,e.z,16),d&&n.hurtPlayer(e.armed==="smg"?6:9,e.faction)}}const qa=16756794,Fr=16732488,qh=16765527,Gx=5939967,ut=[{id:"homecoming",title:"BACK IN BRICKHAVEN",brief:"Marco Vega is home. Rosa is waiting at the Rusty Anchor Diner.",contact:i=>({...i.world.points.dinerContact??{x:-120,z:-172},label:"Rosa · Rusty Anchor Diner"}),steps:i=>[{type:"goto",...i.world.points.safehouse,r:3.2,label:"Drop your bags at the Vega house on Vega Street"}],reward:50},{id:"delivery",title:"SPECIAL DELIVERY",brief:"Rosa needs a sealed envelope delivered across town to Duke at Auto Fix Garage.",contact:i=>({...i.world.points.dinerContact??{x:-120,z:-172},label:"Rosa · Rusty Anchor Diner"}),steps:i=>[{type:"goto",...i.world.points.garage,r:3.4,label:"Deliver the envelope to Duke at Auto Fix Garage"}],reward:150},{id:"cornerrun",title:"CORNER STORE RUN",brief:"Three shopkeepers owe the Vegas money. Collect the envelopes — and watch for collectors.",contact:i=>({...i.world.points.garage,label:"Duke · Auto Fix Garage"}),steps:i=>[{type:"collect",color:qh,label:"Collect the debt envelopes",points:[{...i.world.points.corner24,r:2.6,label:"Corner 24 Market"},{...i.world.points.ammoContact,r:2.6,label:"AmmoNation"},{...i.world.points.park,r:2.6,label:"Memorial Park"}]},{type:"kill",color:Fr,label:"Deal with the collectors in Memorial Park",spawns:e=>{const t=e.world.points.park;return[{x:t.x+6,z:t.z+4,scatter:6},{x:t.x-5,z:t.z-6,scatter:6,gun:!0},{x:t.x+9,z:t.z-8,scatter:6}]}},{type:"goto",...i.world.points.corner24,r:2.8,label:"Drop the envelopes off at Corner 24 Market"}],reward:250},{id:"cargo",title:"WRONG CARGO",brief:"Duke has a van at Harbor Freight that needs to reach Briar Farm. Somebody wants it back.",contact:i=>({...i.world.points.safehouse,label:"Vega house · safehouse"}),steps:i=>{const e=i.world.points;return[{type:"goto",...e.freight,r:4.2,label:"Go to Harbor Freight in the Harbor District"},{type:"getVehicle",label:"Take the Hauler Van parked at the loading yard",onStart:t=>{const n=i.vehicles.spawnMissionVehicle({type:"van",color:15787208,name:"Hauler Van",x:e.freight.x+4,z:e.freight.z-5,heading:Math.PI/2});t.data.vehicleId=n.id}},{type:"driveTo",color:5230987,label:"Haul the cargo to Briar Farm in the county",target:()=>({x:i.world.points.farm.x-2,z:i.world.points.farm.z-2,r:7.5}),onStart:t=>{t.data.chasers=[];const n=i.player.inVehicle,s=n?n.x:e.freight.x,r=n?n.z:e.freight.z,a=Math.sin(n?n.heading:Math.PI/2),o=Math.cos(n?n.heading:Math.PI/2);for(const[c,l,h]of[[26,-5,21],[42,5,22.5]]){const d=s-a*c+o*l,f=r-o*c-a*l,u=i.vehicles.spawnChaser(d,f,Math.atan2(a,o),{color:4858399,maxSpeed:h});t.data.chasers.push(u)}i.ui.toast("Collectors are on your tail — keep the van moving!","bad")}}]},reward:400,failOnVehicleLost:!0},{id:"trust",title:"THE TRUST JOB",brief:"Mace's crew is already inside Brickhaven Trust. Hit them first, grab the take, and lose the cops.",contact:i=>({...i.world.points.farm,label:"Briar Farm · county"}),steps:i=>{const e=i.world.points;return[{type:"goto",x:42,z:-12,r:4.2,label:"Meet the crew outside Brickhaven Trust (Downtown)"},{type:"kill",color:Fr,label:"Take down Mace and his crew",onStart:t=>{i.addWanted(2),t.data.thugs=[i.actors.spawnThug(42,-24,{boss:!0,gun:!0,mission:!0}),i.actors.spawnThug(28,-18,{gun:!0,mission:!0}),i.actors.spawnThug(55,-18,{mission:!0}),i.actors.spawnThug(24,-12,{mission:!0}),i.actors.spawnThug(60,-12,{mission:!0}),i.actors.spawnThug(48,-22,{gun:!0,mission:!0})],i.ui.toast('Mace: "You picked the wrong bank, Vega!"',"bad")}},{type:"escape",color:Gx,label:"Lose the cops",onStart:t=>{t.data.wantedAtStart=i.wanted,i.wanted<2&&i.addWanted(2)}},{type:"goto",...e.garage,r:3.6,label:"Bring the take to Duke at Auto Fix Garage"}]},reward:900},{id:"countyline",title:"COUNTY LINE",brief:"Silas, Mace's boss, is waiting at Briar Farm with what's left of the crew. End this.",contact:i=>({...i.world.points.garage,label:"Duke · Auto Fix Garage"}),steps:i=>{const e=i.world.points;return[{type:"goto",x:e.farm.x+2,z:e.farm.z-2,r:6.5,label:"Drive out to Briar Farm in Briar Farmlands"},{type:"kill",color:Fr,label:"Finish Silas and his crew",onStart:t=>{t.data.thugs=[i.actors.spawnThug(e.farm.x,e.farm.z+12,{boss:!0,gun:!0,mission:!0,hp:230}),i.actors.spawnThug(e.farm.x-10,e.farm.z+2,{gun:!0,mission:!0}),i.actors.spawnThug(e.farm.x+11,e.farm.z+1,{mission:!0}),i.actors.spawnThug(e.farm.x-7,e.farm.z+9,{mission:!0}),i.actors.spawnThug(e.farm.x+8,e.farm.z+10,{gun:!0,mission:!0}),i.actors.spawnThug(e.farm.x-14,e.farm.z-4,{mission:!0})],i.ui.toast('Silas: "Briar County is mine, Vega. Come get it."',"bad")}},{type:"goto",...e.safehouse,r:3.4,label:"Head home to Vega Street and close the ledger"}]},reward:2500}];class Wx{constructor(e){this.game=e,this.active=null,this.storyIndex=0,this.contact=null,this.contactLabel="",this.marker=null,this.objective="",this.failT=0,this.pending=null,this.cooldown=0,this.totalSteps=0}reset(e=0,t=!0){this.abort(!0),this.storyIndex=e,this.contact=null,this.pending=null,this.failT=0,t?this._showContact():this._clearMarker()}_clearMarker(){this.marker=null,this.game.effects.setMarker(null),this.game.ui.setObjective(null)}_showContact(){const e=this.game;if(this.active=null,this.objective="",this.storyIndex>=ut.length){this.contact=null,this._clearMarker();return}const t=ut[this.storyIndex],n=t.contact(e);this.contact={x:n.x,z:n.z,label:n.label,def:t},this.marker={x:n.x,z:n.z,r:2.4,color:qa,label:"Mission contact"},e.effects.setMarker(this.contact,{color:qa,radius:2.4,contact:!0}),e.ui.setObjective({tag:"STORY · MISSION "+(this.storyIndex+1)+" OF "+ut.length,title:t.title,text:"Meet "+n.label,dist:!0})}startMission(e){const t=this.game;this.contact=null,this.active={def:e,stepIndex:-1,step:null,data:{},stepT:0,timer:0,collected:[],thugs:[],finished:!1},this.totalSteps=e.steps(t).length,t.audio.success(),t.ui.banner("MISSION STARTED",e.title,e.brief,"gold"),this._nextStep()}_nextStep(){const e=this.game,t=this.active;t.stepIndex++;const n=t.def.steps(e);if(t.stepIndex>=n.length){this._completeMission();return}const s=n[t.stepIndex];if(t.step=s,t.stepT=0,t.data={},t.thugs=[],t.collected=[],t.timer=s.time||0,e.audio.pickup("chime"),s.onStart&&s.onStart(t),s.type==="driveTo"&&t.data.vehicleId){const r=e.vehicles.byId.get(t.data.vehicleId);r&&(t.data.vehicleHp=r.maxHp)}s.type==="kill"&&s.spawns&&(t.thugs=s.spawns(e).map(r=>e.actors.spawnThug(r.x,r.z,{...r,mission:!0})).filter(Boolean)),this._refreshMarker(),this._refreshObjective()}_refreshMarker(){const e=this.game,t=this.active;if(!t)return;const n=t.step;let s=null;if(n.type==="goto")s={x:n.x,z:n.z,r:n.r||2.6,color:n.color||qa};else if(n.type==="driveTo"){const r=n.target();s={x:r.x,z:r.z,r:r.r||5,color:n.color||5230987}}else if(n.type==="collect"){for(let r=0;r<n.points.length;r++)if(!t.collected[r]){const a=n.points[r];s={x:a.x,z:a.z,r:a.r||2.4,color:n.color||qh};break}}else if(n.type==="getVehicle"){const r=e.vehicles.byId.get(t.data.vehicleId);r&&(s={x:r.x,z:r.z,r:2.6,color:5230987})}else if(n.type==="kill"){const r=t.thugs.find(a=>!a.dead&&!a.removed);r&&(s={x:r.x,z:r.z,r:1.8,color:Fr,tall:!1})}else n.type==="custom"&&n.marker&&(s=n.marker(e,t));if(s){const r=this.marker,a=!r||Math.abs(r.x-s.x)>.4||Math.abs(r.z-s.z)>.4||r.color!==s.color;this.marker={...s,label:n.label},a&&e.effects.setMarker({x:s.x,z:s.z},{color:s.color,radius:s.r,tall:s.tall!==!1})}else n.type!=="kill"&&n.type!=="escape"?(this.marker=null,e.effects.setMarker(null)):this.marker=null}_refreshObjective(){const e=this.game,t=this.active;if(!t)return;const n=t.step;let s=n.label||"";if(n.type==="collect"&&(s=`${n.label} (${t.collected.filter(Boolean).length}/${n.points.length})`),n.type==="kill"){const r=t.thugs.filter(a=>!a.dead&&!a.removed).length;s=`${n.label} — ${r} left`}this.objective=s,e.ui.setObjective({tag:`MISSION ${this.storyIndex+1}/${ut.length} · ${t.def.title}`,title:"",text:s,dist:!!this.marker,step:`${t.stepIndex+1}/${this.totalSteps}`})}_completeStep(){const e=this.game,t=this.active;!t||t.finished||(e.audio.pickup("cash"),t.step.onDone&&t.step.onDone(t),this._nextStep())}_completeMission(){const e=this.game,t=this.active;if(!t||t.finished)return;t.finished=!0;const n=t.def;this.storyIndex=Math.max(this.storyIndex,ut.findIndex(r=>r.id===n.id)+1),e.addMoney(n.reward,"Mission reward"),e.audio.success();const s=this.storyIndex>=ut.length;e.ui.bigtext("passed",s?"STORY COMPLETE":"MISSION PASSED",s?"Brickhaven is yours — free roam unlocked":`${n.title} · ${Kt(n.reward)}`,3.4),s&&e.ui.toast("Thanks for playing The Vega Ledger! Free roam is always open.","gold",6e3),e.actors.clearMissionActors(),this.active=null,this.marker=null,this.objective="",e.effects.setMarker(null),e.ui.setObjective(null),this.cooldown=3.6,e.onStoryProgress(this.storyIndex),e.saveGame(!0)}fail(e="Mission failed"){const t=this.game,n=this.active;!n||n.finished||this.pending||(n.finished=!0,t.audio.fail(),t.ui.banner("MISSION FAILED",n.def.title,e,"fail"),this.pending={def:n.def,t:3.2},this._clearTransient(),this.active=null,this.marker=null,t.effects.setMarker(null),t.ui.setObjective(null))}_clearTransient(){const e=this.game;e.player.inVehicle&&e.player.inVehicle.kind!=="parked"&&e.exitVehicle(!0),e.actors.clearMissionActors(),e.actors.clearFaction("cop"),e.vehicles.clearTransient(),e.setWanted(0,!0)}abort(e=!1){this.active&&!e&&this._clearTransient(),this.active=null,this.pending=null,this.marker=null}onActorKilled(e,t){const n=this.active;n&&n.step&&n.step.type==="kill"&&e.missionActor}onPlayerDeath(){this.active&&this.fail("You were taken out")}update(e){const t=this.game,n=t.player;if(this.cooldown>0&&(this.cooldown-=e,this.cooldown<=0&&!this.active&&!this.pending&&t.mode==="story"&&this._showContact()),this.pending){if(this.pending.t-=e,this.pending.t<=0){const c=this.pending.def;if(this.pending=null,t.state==="playing"&&t.mode==="story"){const l=ut.findIndex(h=>h.id===c.id);this.storyIndex=Math.max(0,Math.min(this.storyIndex,l)),this._showContact()}}return}if(!this.active){if(this.contact&&this.storyIndex<ut.length&&t.state==="playing"&&Math.hypot(n.x-this.contact.x,n.z-this.contact.z)<2.4){const l=ut[this.storyIndex];l&&l.id===this.contact.def.id&&this.startMission(l)}return}const s=this.active,r=s.step;if(!r)return;if(s.stepT+=e,s.timer>0){if(s.timer-=e,t.ui.setTimer(Math.max(0,s.timer)),s.timer<=0){t.ui.setTimer(null),this.fail("Out of time");return}}else t.ui.setTimer(null);if(s.def.failOnVehicleLost&&s.data.vehicleId){const c=s.data.vehicleId;if(!(t.vehicles.byId.get(c)&&!t.vehicles.byId.get(c).dead)){this.fail("The cargo van was destroyed");return}}let a=!1;const o=(c,l)=>Math.hypot(n.x-c,n.z-l);switch(r.type){case"goto":{if(o(r.x,r.z)<(r.r||2.6)){if(r.byVehicle&&!n.inVehicle||r.onFoot&&n.inVehicle)break;a=!0}break}case"collect":{for(let c=0;c<r.points.length;c++){if(s.collected[c])continue;const l=r.points[c];if(o(l.x,l.z)<(l.r||2.4)){s.collected[c]=!0,t.audio.cash(),t.effects.burst(l.x,1.2,l.z,{count:10,color:16765527,speed:4,life:.5,size:.8}),t.ui.toast(`${l.label}: envelope collected (${s.collected.filter(Boolean).length}/${r.points.length})`,"gold"),this._refreshMarker();break}}a=s.collected.filter(Boolean).length===r.points.length;break}case"getVehicle":{const c=t.vehicles.byId.get(s.data.vehicleId);if(!c||c.dead){this.fail("The Hauler Van was destroyed");return}this._refreshMarker(),n.inVehicle===c&&(a=!0);break}case"driveTo":{const c=r.target();s.data.vehicleId&&n.inVehicle&&n.inVehicle.id===s.data.vehicleId&&o(c.x,c.z)<(c.r||5)&&(a=!0);break}case"kill":{const c=s.thugs.filter(l=>!l.dead&&!l.removed).length;this._refreshMarker(),a=c===0&&s.stepT>.4;break}case"escape":{t.wanted===0&&(a=!0);break}case"custom":{r.marker&&this._refreshMarker(),a=!!r.update(e,t,s);break}default:a=!0}if(a){t.ui.setTimer(null),this._completeStep();return}if(r.type==="kill"||r.type==="collect"){const c=s.thugs.filter(l=>!l.dead&&!l.removed).length;if(r.type==="kill")t.ui.setObjective({tag:`MISSION ${this.storyIndex+1}/${ut.length} · ${s.def.title}`,title:"",text:`${r.label} — ${c} left`,dist:!!this.marker,step:`${s.stepIndex+1}/${this.totalSteps}`});else{const l=`${r.label} (${s.collected.filter(Boolean).length}/${r.points.length})`;this.objective!==l&&(this.objective=l,t.ui.setObjective({tag:`MISSION ${this.storyIndex+1}/${ut.length} · ${s.def.title}`,title:"",text:l,dist:!!this.marker,step:`${s.stepIndex+1}/${this.totalSteps}`}))}}}}const We=i=>document.getElementById(i),Ya=["#ff8a3d","#1fb5a8","#ffd257","#6fb0f0","#e05fa8","#8ad66b"],$c=["192.168.43.1:3100","192.168.1.1:3100","192.168.0.1:3100","192.168.137.1:3100","172.20.10.1:3100","10.0.0.1:3100","10.42.0.1:3100","192.168.2.1:3100","192.168.8.1:3100"],Xx=12;function qx(i){return typeof i=="number"?i:typeof i=="string"&&i[0]==="#"?parseInt(i.slice(1),16):2078120}function Zc(i,e="Player"){return String(i??"").replace(/[^\w \-.]/g,"").trim().slice(0,14)||e}function Rr(i){let e=String(i||"").trim();if(!e)return"";/^https?:\/\//i.test(e)||(e="http://"+e);try{const t=new URL(e);return!t.port&&t.protocol==="http:"&&(t.port="3100"),t.origin}catch{return""}}function Yx(i){return i.replace(/^http/i,"ws").replace(/\/+$/,"")+"/ws"}function $x(i,e){const t=document.createElement("canvas");t.width=256,t.height=64;const n=t.getContext("2d");n.font="700 30px Inter, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle";const s=Math.min(240,n.measureText(i).width+36);n.fillStyle="rgba(6,11,17,0.72)",n.beginPath(),n.roundRect((256-s)/2,14,s,38,12),n.fill(),n.strokeStyle=e,n.lineWidth=3,n.stroke(),n.fillStyle="#fff6e2",n.fillText(i,128,34);const r=new Ph(t);r.colorSpace=Ot;const a=new Zr({map:r,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),o=new nl(a);return o.scale.set(3.2,.8,1),o.renderOrder=8,o}class Zx{constructor(e){this.game=e,this.ws=null,this.selfId=null,this.roomHostId=null,this.isHost=!1,this.roomCode="",this.name="Player",this.color=Ya[0],this.lobby=[],this.ready=!1,this.started=!1,this.session=null,this.peers=new Map,this.stateT=0,this.stateSeq=0,this.preferredRelay="",this.relayInfo=null,this.relays=new Map,this.scanning=!1,this.connecting=!1,this.onSessionStart=null,this.onSessionEnd=null,this._pending=null,this._nameLookup=new Map,this._visuals=new Map,this._bindDom()}_bindDom(){const e=(s,r)=>{const a=We(s);a&&a.addEventListener("click",o=>{o.preventDefault(),r(o)})};e("btn-mp-host",()=>this.host()),e("btn-mp-join",()=>this.join()),e("btn-mp-scan",()=>this.scanUI()),e("btn-mp-start",()=>this.startRoom()),e("btn-mp-lobby-start",()=>this.startRoom()),e("btn-mp-close",()=>this.leave()),e("btn-mp-leave",()=>this.leave()),e("btn-mp-lobby-ready",()=>this.toggleReady());const t=We("mp-join-code");t&&t.addEventListener("input",()=>{t.value=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)});for(const s of["mp-host-name","mp-join-name"]){const r=We(s);r&&r.addEventListener("input",()=>{r.value=r.value.slice(0,14)})}const n=We("mp-join-addr");n&&n.addEventListener("input",()=>{const s=Rr(n.value);s&&(this.preferredRelay=s)})}_status(e,t,n=""){const s=We(e);s&&(s.textContent=t,s.className="mp-status "+n)}_setLobbyVisible(e){const t=We("mp-lobby");t&&t.classList.toggle("hidden",!e)}_fillNames(){const e=this.game.settings.name||"";for(const t of["mp-host-name","mp-join-name"]){const n=We(t);n&&!n.value&&(n.value=e)}}async panelOpened(){if(this._fillNames(),this.session||this.connecting)return;this._status("mp-host-status","Relay: checking…","busy"),this._status("mp-join-status","","");const e=await this.probeRelay(location.origin);e?(this.preferredRelay=e.base,this.relayInfo=e.info,this._setRelayOnline(e)):(this._status("mp-host-status",'Relay offline here. Run "npm run lan" on a PC/phone on this WiFi, or scan the LAN.',"err"),this._status("mp-join-status","Enter a relay address, or scan for a relay on your network.",""))}_setRelayOnline(e){const n=(e.info.rooms||[]).filter(a=>!a.started&&a.players<6),s=e.base.replace(/^https?:\/\//,"");this._status("mp-host-status",`Relay online at ${s} · ${n.length} open room${n.length===1?"":"s"}`,"ok"),this._status("mp-join-status",`Relay online at ${s}. Enter a room code or scan.`,"ok");const r=We("mp-host-box");r&&this.roomCode&&r.classList.remove("hidden")}async probeRelay(e,t=1100){if(!e)return null;const n=Rr(e);if(!n)return null;try{const s=new AbortController,r=setTimeout(()=>s.abort(),t),a=await fetch(n+"/api/info",{signal:s.signal,cache:"no-store",mode:"cors"});if(clearTimeout(r),!a.ok)return null;const o=await a.json();return!o||o.app!=="brickhaven"?null:{base:n,info:o}}catch{return null}}async _localIpv4s(){const e=new Set;try{if(typeof RTCPeerConnection>"u")return[];const t=new RTCPeerConnection({iceServers:[]});t.createDataChannel("brickhaven");const n=await t.createOffer();await t.setLocalDescription(n),await new Promise(s=>{const r=()=>s(),a=setTimeout(r,900);t.onicecandidate=o=>{if(!o.candidate){clearTimeout(a),r();return}const c=/([0-9]{1,3}(?:\.[0-9]{1,3}){3})/.exec(o.candidate.candidate||"");if(c){const l=c[1];!l.startsWith("0.")&&!l.startsWith("127.")&&e.add(l)}}});try{t.close()}catch{}}catch{}return[...e]}_candidateBases(e,t){const n=new Set;/^https?:$/.test(location.protocol)&&n.add(location.origin);for(const s of $c)n.add("http://"+s);if(t){const s=new Set;for(const r of e)s.add(r.split(".").slice(0,3).join("."));for(const r of $c)s.add(r.split(".").slice(0,3).join("."));for(const r of s)for(let a=1;a<=254;a++){const o=`${r}.${a}`;e.includes(o)||n.add(`http://${o}:3100`)}}return[...n]}async discover({deep:e=!0,onFound:t=null,onProgress:n=null,maxBases:s=620}={}){const r=e?await this._localIpv4s():[];let a=this._candidateBases(r,e).filter(u=>!this.relays.has(u));a.length>s&&(a=a.slice(0,s));const o=[];let c=0,l=0;const h=a.length,d=async()=>{for(;c<h;){const u=a[c++],g=await this.probeRelay(u,850);l++,n&&n(l,h),g&&(this.relays.set(g.base,g.info),o.push(g),this.preferredRelay||(this.preferredRelay=g.base),t&&t(g))}},f=[];for(let u=0;u<Math.min(44,h);u++)f.push(d());return await Promise.all(f),o}_renderScanResults(e){const t=We("mp-scan-results");if(!t)return;t.innerHTML="";const n=e||[...this.relays.entries()].map(([s,r])=>({base:s,info:r}));if(!n.length){const s=document.createElement("div");s.className="muted small",s.textContent='No relay found yet. Make sure a device runs "npm run lan" on the same WiFi, then scan again.',t.appendChild(s);return}for(const{base:s,info:r}of n){const a=s.replace(/^https?:\/\//,""),o=(r.rooms||[]).filter(c=>!c.started&&c.players<6);if(!o.length){const c=document.createElement("div");c.className="scan-item",c.innerHTML=`<div><b>RELAY</b><small>${a} · no open rooms</small></div><span>Use as host</span>`,c.addEventListener("click",()=>{this.preferredRelay=s;const l=We("mp-join-addr");l&&(l.value=a),this._status("mp-join-status",`Relay ${a} selected. Host a room or enter a code.`,"ok")}),t.appendChild(c);continue}for(const c of o){const l=document.createElement("div");l.className="scan-item",l.innerHTML=`<div><b>${c.code}</b><small>${a} · ${c.players} player${c.players===1?"":"s"} · host ${c.host||"Player"}</small></div><span>Join →</span>`,l.addEventListener("click",()=>{this.preferredRelay=s;const h=We("mp-join-addr");h&&(h.value=a);const d=We("mp-join-code");d&&(d.value=c.code),this._status("mp-join-status",`Selected ${c.code} on ${a}. Press JOIN ROOM.`,"ok")}),t.appendChild(l)}}}async scanUI(){if(this.scanning)return;this.scanning=!0,this.relays.clear();const e=We("btn-mp-scan");e&&(e.disabled=!0),this._status("mp-join-status","Scanning local WiFi for relays…","busy");const t=We("mp-scan-results");t&&(t.innerHTML='<div class="muted small">Looking for relays on your network…</div>');try{const n=await this.discover({deep:!0,onProgress:(s,r)=>{(s%12===0||s===r)&&this._status("mp-join-status",`Scanning local WiFi… ${s}/${r}`,"busy")}});if(this._renderScanResults(n),n.length){const s=n[0];this._setRelayOnline(s);const r=We("mp-join-addr");r&&!r.value&&(r.value=s.base.replace(/^https?:\/\//,""));const a=n.reduce((o,c)=>o+(c.info.rooms||[]).filter(l=>!l.started).length,0);this._status("mp-join-status",`Found ${n.length} relay${n.length===1?"":"s"} · ${a} open room${a===1?"":"s"}. Pick a room or host one.`,"ok")}else this._status("mp-join-status",'No relay found. Start "npm run lan" on a device on this WiFi, or type its address.',"err")}finally{this.scanning=!1,e&&(e.disabled=!1)}}_pickJoinRelay(e){const t=Rr(e);return t||(this.preferredRelay?this.preferredRelay:/^https?:$/.test(location.protocol)?location.origin:"")}_openSocket(e,t,n=7e3){return new Promise((s,r)=>{let a;try{a=new WebSocket(Yx(e))}catch{r(new Error("Could not open the relay connection"));return}let o=!1;const c=setTimeout(()=>{if(!o){o=!0;try{a.close()}catch{}r(new Error("The relay did not answer. Check the address and WiFi network."))}},n),l=h=>{if(!o){o=!0,clearTimeout(c);try{a.close()}catch{}r(h instanceof Error?h:new Error(String(h)))}};a.onopen=()=>{try{a.send(JSON.stringify(t))}catch{l(new Error("Could not talk to the relay"))}},a.onerror=()=>{l(new Error("Cannot reach the relay at "+e.replace(/^https?:\/\//,"")))},a.onclose=()=>{l(new Error("Relay closed the connection"))},a.onmessage=h=>{let d;try{d=JSON.parse(h.data)}catch{return}if(!o){d.t==="hosted"||d.t==="joined"?(o=!0,clearTimeout(c),s({ws:a,msg:d})):d.t==="error"&&l(new Error(d.message||"The relay refused the request"));return}}})}_attachSocket(e,t){this.ws=e,this.selfId=t.id,this.roomCode=t.code,this.roomHostId=t.hostId,this.isHost=t.hostId===t.id,this.lobby=t.players||[],this.started=!!t.started,this.ready=!1;const n=this.lobby.find(s=>s.id===this.selfId);n&&(this.color=n.color,this._nameLookup.set(n.id,n.name)),e.onmessage=s=>{let r;try{r=JSON.parse(s.data)}catch{return}this._handleMessage(r)},e.onclose=()=>{this.ws===e&&this._onSocketClosed()},e.onerror=()=>{},e.onopen=null}_rememberPlayers(e){for(const t of e||[])this._nameLookup.set(t.id,t.name)}_handleMessage(e){switch(e.t){case"lobby":{this.lobby=e.players||[],this.roomHostId=e.hostId,this.isHost=this.roomHostId===this.selfId,this.started=!!e.started,this._rememberPlayers(this.lobby),this._renderLobby();break}case"started":{this.lobby=e.players||this.lobby,this.started=!0,this._rememberPlayers(this.lobby),this._startSession();break}case"relay":{this.session&&e.from&&e.from!==this.selfId&&this._onRelay(e.from,e.data);break}case"peer-left":{this._removePeer(e.id);break}case"closed":{const t=e.reason||"The room was closed",n=!!this.session;this._teardownSession(),this._clearRoomState(),this._setLobbyVisible(!1),this._status("mp-host-status",t,"err"),this._status("mp-join-status",t,"err");const s=We("mp-host-box");s&&s.classList.add("hidden"),this.game.ui.toast(t,"bad"),n&&this.onSessionEnd&&this.onSessionEnd(t);break}case"error":{this.game.ui.toast(e.message||"Relay error","bad");break}}e.players&&this._rememberPlayers(e.players)}_onSocketClosed(){const e=!!this.session,t=!!this.roomCode;if(this._teardownSession(),this._clearRoomState(),this._setLobbyVisible(!1),t){this._status("mp-host-status","Disconnected from relay.","err"),this._status("mp-join-status","Disconnected from relay.","err");const n=We("mp-host-box");n&&n.classList.add("hidden"),this.game.ui.toast("LAN connection lost","bad"),e&&this.onSessionEnd&&this.onSessionEnd("LAN connection lost")}}_clearRoomState(){this.ws=null,this.selfId=null,this.roomHostId=null,this.isHost=!1,this.roomCode="",this.lobby=[],this.ready=!1,this.started=!1,this.connecting=!1,this._pending=null}_myName(e){const t=We(e)?.value||"",n=Zc(t,this.game.settings.name||"Player");return this.game.settings.name=n,this.game.persistSettings?.(),n}async _resolveRelayForHost(e){const t=Rr(e);if(t){const s=await this.probeRelay(t);if(s)return s.base}if(this.preferredRelay){const s=await this.probeRelay(this.preferredRelay);if(s)return s.base}if(/^https?:$/.test(location.protocol)){const s=await this.probeRelay(location.origin);if(s)return s.base}this._status("mp-host-status","Looking for a LAN relay…","busy");const n=await this.discover({deep:!1});return n.length?n[0].base:""}async host(){if(this.connecting||this.session)return;this.connecting=!0;const e=We("btn-mp-host");e&&(e.disabled=!0);try{const t=this._myName("mp-host-name");this._status("mp-host-status","Looking for the LAN relay…","busy");const n=await this._resolveRelayForHost(We("mp-join-addr")?.value);if(!n){this._status("mp-host-status",'No relay found. Run "npm run lan" on a PC/phone on this WiFi, then scan or enter its address.',"err");return}this._status("mp-host-status",`Opening room on ${n.replace(/^https?:\/\//,"")}…`,"busy");const{ws:s,msg:r}=await this._openSocket(n,{t:"host",name:t});this.preferredRelay=n,this._attachSocket(s,r),this.relayInfo={base:n};const a=We("mp-host-box");a&&a.classList.remove("hidden"),this._setLobbyVisible(!0),this._renderLobby(),this._status("mp-host-status",`Room open on ${n.replace(/^https?:\/\//,"")}. Share code ${this.roomCode}.`,"ok"),this._status("mp-join-status","","")}catch(t){this._status("mp-host-status",t.message||"Could not host on this network.","err")}finally{this.connecting=!1,e&&(e.disabled=!1)}}async join(){if(this.connecting||this.session)return;const e=(We("mp-join-code")?.value||"").toUpperCase().trim();if(e.length!==4){this._status("mp-join-status","Enter the 4-character room code.","err");return}this.connecting=!0;const t=We("btn-mp-join");t&&(t.disabled=!0);try{const n=this._myName("mp-join-name");this._status("mp-join-status","Looking for the relay…","busy");let s=this._pickJoinRelay(We("mp-join-addr")?.value);if(s&&!await this.probeRelay(s))if(!(We("mp-join-addr")?.value||"").trim())s="";else throw new Error("No relay answered at "+s.replace(/^https?:\/\//,""));if(!s){const o=await this.discover({deep:!0});if(!o.length)throw new Error('No relay found. Start "npm run lan" on this WiFi or enter the relay address.');s=o[0].base,this._renderScanResults(o)}this.preferredRelay=s,this._status("mp-join-status",`Joining room ${e}…`,"busy");const{ws:r,msg:a}=await this._openSocket(s,{t:"join",code:e,name:n});this._attachSocket(r,a),this._setLobbyVisible(!0),this._renderLobby(),this._status("mp-join-status",`Connected to room ${this.roomCode}.`,"ok"),this._status("mp-host-status",`Relay online at ${s.replace(/^https?:\/\//,"")}`,"ok")}catch(n){this._status("mp-join-status",n.message||"Could not join that room.","err"),this._setLobbyVisible(!1)}finally{this.connecting=!1,t&&(t.disabled=!1)}}toggleReady(){!this.ws||this.isHost||(this.ready=!this.ready,this._send({t:"ready",ready:this.ready}),this._renderLobby())}startRoom(){!this.ws||!this.isHost||this.started||this._send({t:"start"})}leave(e=!1){const t=!!this.session,n=this.ws;if(n&&n.readyState===1)try{n.send(JSON.stringify({t:"leave"}))}catch{}if(n)try{n.onclose=null,n.close()}catch{}this._teardownSession(),this._clearRoomState(),this._setLobbyVisible(!1);const s=We("mp-host-box");s&&s.classList.add("hidden"),this._status("mp-host-status","",""),this._status("mp-join-status","",""),t&&!e&&this.onSessionEnd&&this.onSessionEnd("left")}_send(e){if(!this.ws||this.ws.readyState!==1)return!1;try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}}_renderLobby(){if(!this.roomCode){this._setLobbyVisible(!1);return}const e=this.lobby||[],t=this._nameLookup.get(this.roomHostId)||e.find(f=>f.host)?.name||"Host",n=We("mp-lobby-title");n&&(n.textContent=`ROOM · ${t.toUpperCase()}`);const s=We("mp-lobby-code");s&&(s.textContent=this.roomCode);const r=We("mp-lobby-players");if(r){r.innerHTML="";for(const f of e){const u=document.createElement("div");u.className="lobby-player";const g=f.id===this.roomHostId,x=f.id===this.selfId,m=g?'<span class="tag">HOST</span>':f.ready?'<span class="tag ready">READY</span>':'<span class="tag wait">WAITING</span>';u.innerHTML=`<span><i class="dotc" style="background:${f.color||"#ffb03a"}"></i>${jc(f.name||"Player")}${x?" (you)":""}</span>${m}`,r.appendChild(u)}}const a=We("mp-host-box");a&&a.classList.toggle("hidden",!this.isHost);const o=We("mp-room-code");o&&(o.textContent=this.roomCode||"----");const c=We("mp-host-players");c&&(c.innerHTML=e.map(f=>`<span class="stat-chip">${jc(f.name||"Player")}${f.id===this.roomHostId?" · host":f.ready?" · ready":""}</span>`).join(""));const l=We("btn-mp-lobby-start");l&&l.classList.toggle("hidden",!this.isHost);const h=We("btn-mp-lobby-ready");if(h){h.classList.toggle("hidden",this.isHost);const f=h.querySelector("b");f&&(f.textContent=this.ready?"NOT READY":"READY"),h.classList.toggle("btn-primary",this.ready)}const d=We("btn-mp-start");d&&(d.disabled=e.length<1)}_startSession(){this._setLobbyVisible(!1),this.session={peers:this.peers,startedAt:performance.now()},this.stateT=0;for(const t of this.lobby)t.id!==this.selfId&&this._ensurePeer(t.id,{name:t.name,color:t.color});const e=We("mp-host-box");e&&e.classList.add("hidden"),this.onSessionStart&&this.onSessionStart(this.lobby.slice())}_teardownSession(){this.session&&(this.session=null,this.peers.clear(),this._clearPeerVisuals(),this.game.vehicles?.clearRemotes())}_clearPeerVisuals(){if(this._visuals){for(const e of this._visuals.values())e.rig&&this.game.scene.remove(e.rig.root),e.tag&&(this.game.scene.remove(e.tag),e.tag.material.map?.dispose(),e.tag.material.dispose());this._visuals.clear()}}_ensurePeer(e,t={}){let n=this.peers.get(e);if(n)return n;const s=this.peers.size+1;if(n={id:e,name:Zc(t.name||this._nameLookup.get(e)||"Player"),color:t.color||Ya[s%Ya.length],x:0,y:0,z:0,heading:0,tx:0,ty:0,tz:0,th:0,has:!1,inVehicle:!1,weapon:"fists",speed:0,moving:"",lastSeen:performance.now(),vType:"sedan"},n.colorNum=qx(n.color),this.peers.set(e,n),!this.session)return n;if(this._visuals||(this._visuals=new Map),!this._visuals.has(e)){const r=zs(Ug(s)),a=$x(n.name,n.color);r.root.visible=!1,this.game.scene.add(r.root),this.game.scene.add(a),this._visuals.set(e,{rig:r,tag:a})}return n}_removePeer(e){if(!this.peers.get(e))return;this.peers.delete(e),this.lobby=this.lobby.filter(s=>s.id!==e),this._nameLookup.delete(e);const n=this._visuals?.get(e);n&&(this.game.scene.remove(n.rig.root),this.game.scene.remove(n.tag),n.tag.material.map?.dispose(),n.tag.material.dispose(),this._visuals.delete(e)),this.game.vehicles?.removeRemote("mp_"+e),this._renderLobby()}_onRelay(e,t){if(!t||typeof t!="object")return;const n=this._ensurePeer(e,{name:t.name,color:this._nameLookup.get(e)});n.lastSeen=performance.now(),t.k==="state"&&(n.has||(n.x=n.tx=t.x,n.y=n.ty=t.y??1,n.z=n.tz=t.z,n.heading=n.th=t.h||0,n.has=!0),n.tx=t.x,n.ty=t.y??1,n.tz=t.z,n.th=t.h||0,n.inVehicle=!!t.inV,n.weapon=t.wp||"fists",n.vType=t.vType||"sedan",n.vColor=t.vColor??2780060,n.vName=t.vName||"",n.vSpeed=t.vSpeed||0,n.vSteer=t.vSteer||0,n.inVehicle?this.game.vehicles.setRemoteVehicle("mp_"+e,{type:n.vType,color:n.vColor,name:n.vName,x:t.x,z:t.z,heading:t.vHeading??t.h??0,speed:t.vSpeed||0,steer:t.vSteer||0}):this.game.vehicles.getRemote("mp_"+e)&&this.game.vehicles.removeRemote("mp_"+e))}update(e,t){if(!this.session)return;const n=this.game,s=n.player;if(this.stateT-=e,this.stateT<=0){this.stateT=1/Xx;const a=s.inVehicle;this.stateSeq++,this._send({t:"relay",data:{k:"state",seq:this.stateSeq,name:this.name,x:+s.x.toFixed(2),y:+s.y.toFixed(2),z:+s.z.toFixed(2),h:+s.heading.toFixed(3),inV:!!a,vType:a?a.type:"",vColor:a?a.color:0,vName:a&&a.name||"",vHeading:a?+a.heading.toFixed(3):0,vSpeed:a?+a.speed.toFixed(2):0,vSteer:a?+a.steer.toFixed(2):0,wp:s.currentWeapon||"fists"}})}this._visuals||(this._visuals=new Map);const r=1-Math.exp(-11*e);for(const a of this.peers.values()){const o=this._visuals.get(a.id);if(!o)continue;const c=a.x,l=a.z;a.x+=(a.tx-a.x)*r,a.y+=((a.ty??1)-a.y)*r,a.z+=(a.tz-a.z)*r,a.heading=Bn(a.heading,a.th,12,e);const h=Math.hypot(a.x-c,a.z-l)/Math.max(e,1e-4);a.speed+=(h-a.speed)*(1-Math.exp(-10*e));const{rig:d,tag:f}=o;if(a.inVehicle){d.root.visible=!1,f.visible=!1;continue}d.root.visible=!0,d.weaponType!==a.weapon&&Ei(d,a.weapon);const u=a.speed>5?"run":a.speed>.35?"walk":"idle";Gs(d,{mode:u,speed:a.speed,weaponType:a.weapon},e,t);const g=xt(a.x,a.z);d.root.position.set(a.x,Math.min(a.y,g+.3),a.z),d.root.rotation.y=a.heading,f.visible=!0,f.position.set(a.x,d.root.position.y+2.25,a.z)}}get playerCount(){return this.lobby.length||(this.session?this.peers.size+1:0)}}function jc(i){return String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const Jt={fists:{id:"fists",name:"FISTS",kind:"melee",damage:9,range:2,arc:Math.PI*.42,rate:.42,auto:!1},bat:{id:"bat",name:"BALL BAT",kind:"melee",damage:22,range:2.55,arc:Math.PI*.5,rate:.56,auto:!1},pistol:{id:"pistol",name:"9MM PISTOL",kind:"gun",damage:25,rate:.27,range:46,spread:.018,cone:.86,magSize:12,reload:1.2,auto:!1},smg:{id:"smg",name:"VK SMG",kind:"gun",damage:15,rate:.085,range:38,spread:.05,cone:.8,magSize:30,reload:1.65,auto:!0}},ji=["fists","bat","pistol","smg"],jx=new D,$a=[];class Kx{constructor(e){this.game=e,this.rig=zs("hero"),e.scene.add(this.rig.root),this.maxHp=100,this.maxArmor=100,this._waterEl=document.getElementById("water-tint"),this._swingN=0,this.reset({x:0,z:0,heading:Math.PI})}reset({x:e=0,z:t=0,heading:n=Math.PI}={}){this.x=e,this.z=t,this.y=xt(e,t),this.heading=n,this.hp=this.maxHp,this.armor=0,this.money=0,this.weapons={fists:{owned:!0},bat:{owned:!0},pistol:{owned:!1,mag:0,reserve:0},smg:{owned:!1,mag:0,reserve:0}},this.currentWeapon="fists",this.reloadT=0,this.fireCd=0,this.attacking=!1,this.attackT=0,this.attackDur=.4,this.attackKind="punchR",this.attackHit=!1,this.attackHitT=.17,this.attackCd=0,this._swingWeapon="fists",this.inVehicle=null,this.state="alive",this.speed=0,this.vy=0,this.onGround=!0,this.swimming=!1,this.knockX=0,this.knockZ=0,this.invulnT=0,this.vehicleHitCd=0,this.hurtT=0,this.emptyToastT=0,Ei(this.rig,"fists"),this._setWaterTint(!1);const s=this.rig.root;s.rotation.set(0,n,0),s.visible=!0,this.syncRig()}_setWaterTint(e){this._waterEl&&this._waterEl.classList.toggle("on",!!e)}syncRig(){const e=this.rig.root;e.parent===this.game.scene&&(e.position.set(this.x,this.y,this.z),e.rotation.y=this.heading,e.visible=!0)}setWeapon(e){!e||!Jt[e]||!this.weapons[e]||!this.weapons[e].owned||this.currentWeapon!==e&&(this.currentWeapon=e,this.reloadT=0,this.attacking=!1,this.attackT=0,Ei(this.rig,e),this.game.audio.ui())}cycleWeapon(e=1){const t=ji.indexOf(this.currentWeapon);for(let n=1;n<=ji.length;n++){const s=ji[(t+e*n+ji.length*4)%ji.length];if(this.weapons[s]&&this.weapons[s].owned){this.setWeapon(s);return}}}startReload(){const e=Jt[this.currentWeapon],t=this.weapons[this.currentWeapon];!e||e.kind!=="gun"||!t||this.reloadT>0||t.mag>=e.magSize||t.reserve<=0||(this.reloadT=e.reload,this.attacking=!1,this.attackT=0,this.game.audio.reload())}enterVehicle(e){const t=this.game;!e||e.dead||e.removed||this.inVehicle||(this.inVehicle=e,e.kind="player",e.isPlayer=!0,e.driver="player",e.ai=null,e.lockPlayer=!0,this.rig.root.visible=!1,t.vehicles.seatRig(e,this.rig),this.x=e.x,this.z=e.z,this.y=e.y,this.heading=e.heading,this.speed=0,this.attacking=!1,this.reloadT=0,this.swimming=!1,this.onGround=!0,this.vy=0,this.knockX=0,this.knockZ=0,this._setWaterTint(!1),t.audio.door(),t.audio.engineSet(!0),document.body.classList.add("mode-vehicle"),t.cam.resetBehind(e.heading))}exitVehicle(e=!1){const t=this.game,n=this.inVehicle;if(!n)return;this.inVehicle=null,t.audio.engineSet(!1),e||t.audio.door();const s=n.cfg.halfW+1.15,r=Math.cos(n.heading)*s,a=-Math.sin(n.heading)*s;let o=n.x+r,c=n.z+a,l=t.world.colliders.resolveCircle(o,c,.42,$a);o=l.x,c=l.z,(!yt(o,c)||Math.hypot(o-n.x,c-n.z)>s+3)&&(o=n.x-r,c=n.z-a,l=t.world.colliders.resolveCircle(o,c,.42,$a),o=l.x,c=l.z),this.x=o,this.z=c,this.y=Math.max(xt(o,c),yt(o,c)?xt(o,c):-1.04),this.heading=n.heading,this.speed=0,this.vy=0,this.onGround=yt(o,c),t.vehicles.unseatRig(n,this.rig),this.rig.root.parent!==t.scene&&t.scene.add(this.rig.root),this.rig.root.visible=!0,n.driver=null,n.isPlayer=!1,n.rig=null,n.lockPlayer=!1,n.kind="parked",n.speed=0,n.vx=0,n.vz=0,n.steer=0,document.body.classList.remove("mode-vehicle"),this.syncRig()}update(e){const t=this.game,n=t.controls,s=n.state;if(this.invulnT=Math.max(0,this.invulnT-e),this.vehicleHitCd=Math.max(0,this.vehicleHitCd-e),this.hurtT=Math.max(0,this.hurtT-e),this.fireCd=Math.max(0,this.fireCd-e),this.attackCd=Math.max(0,this.attackCd-e),this.emptyToastT=Math.max(0,this.emptyToastT-e),this.state==="dead"){this._animate(e),this.syncRig();return}if(s.weaponIndex>=0&&this.setWeapon(ji[s.weaponIndex]||null),s.switchPressed&&this.cycleWeapon(1),s.reloadPressed&&this.startReload(),this.reloadT>0&&(this.reloadT-=e,this.reloadT<=0)){this.reloadT=0;const r=Jt[this.currentWeapon],a=this.weapons[this.currentWeapon];if(r&&r.kind==="gun"&&a){const o=Math.min(r.magSize-a.mag,a.reserve);a.mag+=o,a.reserve-=o}}if(this.inVehicle){if(s.enterPressed){this.exitVehicle();return}this._drive(e);return}if(s.enterPressed){const r=t.vehicles.nearestEnterable(this.x,this.z,4.5);if(r){this.enterVehicle(r),this._drive(e);return}}this._onFoot(e)}updateDown(e){this.invulnT=Math.max(0,this.invulnT-e),this.hurtT=Math.max(0,this.hurtT-e),this.attacking=!1,this._animate(e),this.syncRig()}_drive(e){const t=this.game,n=this.inVehicle,s=t.controls;if(!n||n.removed){this.inVehicle=null,document.body.classList.remove("mode-vehicle"),t.audio.engineSet(!1);return}const r=s.getThrottle(),a=s.getSteer(),o=s.isHandbrake();t.vehicles.drivePlayer(n,e,{throttle:r,steer:a,handbrake:o});const c=de(n.x,Xe.minX+8,Xe.maxX-8),l=de(n.z,Xe.minZ+8,Xe.maxZ-8);c!==n.x&&(n.x=c,n.vx=0,n.speed*=.4),l!==n.z&&(n.z=l,n.vz=0,n.speed*=.4),this.x=n.x,this.z=n.z,this.y=n.y,this.heading=n.heading,this.speed=Math.abs(n.speed),this.swimming=!1,s.state.hornPressed&&t.audio.horn(),t.audio.engineUpdate(de(Math.abs(n.speed)/n.cfg.maxSpeed,0,1)+(r>0?.12:0),Math.abs(r),!0),n.cfg.isBike?(this.rig.root.parent!==n.vis.group&&t.vehicles.seatRig(n,this.rig),Gs(this.rig,{mode:"seated",weaponType:"fists"},e,t.time),this.rig.shadow&&(this.rig.shadow.visible=!1)):this.rig.root.visible&&(this.rig.root.visible=!1)}_onFoot(e){const t=this.game,n=t.controls,s=t.cam,r=n.state,a=n.getMove(),o=s.getForward(),c=-o.z,l=o.x;let h=o.x*a.y+c*a.x,d=o.z*a.y+l*a.x;const f=Math.hypot(h,d);f>1&&(h/=f,d/=f);const u=f>.1,g=this.swimming,x=!yt(this.x,this.z),m=n.isSprinting()&&a.y>.15&&!x,p=x?3.4:m?7.2:4.55;this.x+=(h*p+this.knockX)*e,this.z+=(d*p+this.knockZ)*e;const _=Math.exp(-6.5*e);this.knockX*=_,this.knockZ*=_,this.x=de(this.x,Xe.minX+6,Xe.maxX-6),this.z=de(this.z,Xe.minZ+6,Xe.maxZ-6);const v=t.world.colliders.resolveCircle(this.x,this.z,.4,$a);v.hit&&(this.x=v.x,this.z=v.z),this.speed=Mt(this.speed,u?p:0,12,e);const y=Jt[this.currentWeapon],R=r.attackPressed||n.isAttackHeld()&&y.auto;u&&!x&&!R?this.heading=Bn(this.heading,Math.atan2(h,d),11,e):R&&!x&&y.kind==="gun"&&!this.attacking?this.heading=Math.atan2(o.x,o.z):u&&!x&&(this.heading=Bn(this.heading,Math.atan2(h,d),11,e));const A=xt(this.x,this.z),w=!yt(this.x,this.z);if(w!==g&&(w?(t.audio.splashIn(),t.effects.burst(this.x,.2,this.z,{count:10,color:12577010,speed:3.2,life:.55,size:.7,gravity:8})):t.effects.burst(this.x,Math.max(.25,A+.2),this.z,{count:6,color:12577010,speed:2.6,life:.45,size:.6,gravity:8}),this._setWaterTint(w)),this.swimming=w,w){const P=-1.04+Math.sin(t.time*2.1)*.05;this.y=Mt(this.y,P,6,e),this.vy=0,this.onGround=!1}else this.onGround&&(this.y=A,r.jumpPressed&&(this.vy=6.4,this.onGround=!1)),this.onGround||(this.vy-=21*e,this.y+=this.vy*e,this.y<=A&&this.vy<=0&&(this.y=A,this.vy=0,this.onGround=!0));this.swimming?(this.attacking=!1,this.attackT=0):this._handleAttack(e,R,o),this._animate(e),this.syncRig()}_handleAttack(e,t,n){const s=this.game,r=Jt[this.currentWeapon],a=this.weapons[this.currentWeapon];if(this.attacking&&(this.attackT+=e,r.kind==="melee"&&!this.attackHit&&this.attackT>=this.attackHitT&&(this.attackHit=!0,this._applyMelee(Jt[this._swingWeapon]||r)),this.attackT>=this.attackDur&&(this.attacking=!1,this.attackT=0)),r.kind==="melee"){t&&this.attackCd<=0&&!this.attacking&&this._swing(r,n);return}if(!(this.reloadT>0||this.fireCd>0)&&t){if(a.mag<=0){a.reserve>0?this.startReload():(s.audio.empty(),this.emptyToastT<=0&&(this.emptyToastT=1.6,s.ui.toast("Out of ammo — visit AmmoNation","bad",1800)));return}this._shoot(r,a,n)}}_swing(e,t){const n=this.game;t&&(this.heading=Math.atan2(t.x,t.z)),this._swingWeapon=e.id,this.attackDur=e.rate,this.attackHitT=e.rate*.42,this.attackT=0,this.attackHit=!1,this.attacking=!0,this.attackCd=e.rate*1.04,this.attackKind=e.id==="bat"?"swing":["punchR","punchL","kick"][this._swingN=(this._swingN+1)%3],n.audio.swing()}_applyMelee(e){const t=this.game,n=t.actors.melee(this.x,this.z,this.heading,e.range,e.arc);let s=!1;for(const r of n.slice(0,3))t.actors.damage(r,e.damage,{type:"player",x:this.x,z:this.z,knock:e.id==="bat"?5:3}),t.effects.burst(r.x,1.1,r.z,{count:5,color:16765562,speed:3,life:.28,size:.5}),s=!0;s&&(t.audio.punch(e.id==="bat"),t.cam.addShake(e.id==="bat"?.16:.07),t.ui.burstText?.(this.x,1.7,this.z,"HIT"))}_shoot(e,t,n){const s=this.game;let r=n.x,a=n.z;const o=s.actors.findAimTarget(this.x,this.z,r,a,e.range,e.cone);let c=null;if(o){const m=o.x-this.x,p=o.z-this.z,_=Math.hypot(m,p)||1;s.world.colliders.rayBoxes(this.x,this.z,m/_,p/_,_)>=_-.5&&(r=m/_,a=p/_,c=o,this.heading=Math.atan2(r,a))}if(c||(this.heading=Math.atan2(n.x,n.z)),e.spread){const m=(Math.random()-.5)*2*e.spread,p=Math.cos(m),_=Math.sin(m),v=r*p-a*_,y=r*_+a*p;r=v,a=y}const l=s.world.colliders.rayBoxes(this.x,this.z,r,a,e.range);let h=l,d=null;if(c){const m=c.x-this.x,p=c.z-this.z,_=m*r+p*a,v=Math.abs(m*a-p*r);_>0&&_<h&&v<1.15+_*.03&&(h=_,d=c)}if(!d){const m=s.actors.raycast(this.x,this.z,r,a,h);m&&(d=m.actor,h=m.t)}this.rig.root.updateMatrixWorld(!0);const f=Bh(this.rig,jx),u=this.x+r*h,g=this.z+a*h,x=d?1.15:1.05;s.effects.tracer(f.x,f.y,f.z,u,x,g,16769696,.06),s.effects.muzzle(f.x,f.y,f.z,r,a),s.audio.shot(e.id),s.audio.shell(),s.cam.addShake(e.id==="smg"?.06:.13),t.mag--,this.fireCd=e.rate,this.attackKind="shoot",this.attackT=0,this.attackDur=Math.min(.15,e.rate*.9),this.attackHit=!0,this.attacking=!0,d?(s.actors.damage(d,e.damage,{type:"player",x:this.x,z:this.z,knock:e.id==="smg"?2:4}),s.effects.burst(u,x,g,{count:5,color:16739162,speed:2.6,life:.3,size:.5})):l<e.range&&s.effects.sparks(u,1.2,g,16765562),s.scare(this.x+r*6,this.z+a*6,18)}_animate(e){const t=this.game;let n="idle";this.state==="dead"?n="dead":this.swimming?n="swim":this.onGround?this.speed>5.4?n="run":this.speed>.35&&(n="walk"):n=this.vy>.4?"jump":"fall",Gs(this.rig,{mode:n,speed:this.speed,weaponType:this.currentWeapon,attacking:this.attacking,attackT:this.attackT,attackDur:this.attackDur,attackKind:this.attackKind,hurtT:this.hurtT},e,t.time)}}const St=i=>document.getElementById(i),gi=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));class Jx{constructor(){this.state="loading",this.mode="free",this.time=0,this.clockMin=1e3,this.wanted=0,this.wantedDecayT=0,this.copSpawnT=0,this.copCarSpawnT=0,this.downState=null,this.downT=0,this.mpAllowWorld=!1,this.touchOn=!1,this.panel="main",this.settingsReturn="main",this.mapReturn="pause",this._shop=null,this._nearSafehouse=!1,this._lastTime=0,this._flashTimer=0,this._interactT=0,this.settings=fg(),this.player=null}async init(){const e=new Lx(this);this.ui=e,e.setLoading(6,"Waking the renderer…");const t=St("game-canvas");let n;try{n=new jm({canvas:t,antialias:this.settings.quality!=="low",powerPreference:"high-performance"})}catch(s){this._fatal("WebGL could not start on this device.",s);return}this.renderer=n,n.setClearColor(9419224,1),n.outputColorSpace=Ot,n.toneMapping=Jc,n.toneMappingExposure=1.08,this.scene=new Km,this.scene.background=new Pe(9419224),this.scene.fog=new tl(11127002,170,640),this.camera=new an(62,window.innerWidth/Math.max(1,window.innerHeight),.1,1100),this.cam=new Dx(this.camera),this.audio=new Cx(this.settings),this.controls=new Ix(t),this.effects=null,this._addLights(),await gi(),e.setLoading(18,"Painting textures…"),this.tex=Eg(n),Rg(this.tex),Wg(this.tex),await gi(),e.setLoading(36,"Building Brickhaven and Briar County…"),await gi(),this.world=Rx(this.scene,this.tex),e.setLoading(68,"Starting traffic and pedestrians…"),await gi(),this.effects=new Ux(this.scene,this.tex),this.pickups=new Fx(this,this.tex),this.vehicles=new Bx(this),this.vehicles.spawnParked(this.world.parked),this.actors=new Vx(this),this.missions=new Wx(this),this.mp=new Zx(this),await gi(),e.setLoading(84,"Waking up Marco Vega…"),await gi(),this.player=new Kx(this),this.player.rig.root.visible=!1,this._bindUI(),this._applyQuality(),this._applyTouchMode(),this._initSettingsUI(),this._bindAudioUnlock(),this._bindResize(),this.refreshMenu(),this.cam.orbit=0,this.camera.position.set(70,62,285),this.camera.lookAt(55,24,-8),e.setLoading(100,"Ready."),await gi(),this.state="menu",this.ui.showHUD(!1),this.ui.showTouchUI(!1),this.ui.showMenuPanel("main"),this.ui.hideLoading(),this._lastTime=performance.now(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_fatal(e,t){console.error("[Brickhaven]",t||e);const n=St("fatal"),s=St("fatal-text");s&&(s.textContent=e||"Your browser may not support WebGL."),n&&n.classList.remove("hidden");const r=St("loading");r&&r.classList.add("hidden")}_addLights(){const e=new ng(16774109,4869957,1.15);this.scene.add(e);const t=new wc(16773330,1.85);t.position.set(140,210,90),this.scene.add(t);const n=new wc(10275071,.4);n.position.set(-120,80,-140),this.scene.add(n),this.scene.add(new rg(16777215,.22))}_bindAudioUnlock(){const e=()=>{this.audio.unlock(),this.state==="menu"&&this.audio.ready&&(this.audio.musicStart(),this.audio.musicSetIntensity(0))};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e)}_bindResize(){const e=()=>{const t=window.innerWidth,n=Math.max(1,window.innerHeight);this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this._updateRotateHint()};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120)),e()}_applyQuality(){const e=this.settings.quality,t=e==="low"?1:e==="high"?2:1.5,n=Math.min(window.devicePixelRatio||1,t);this.renderer&&this.renderer.setPixelRatio(n),this.actors?.setQuality(e),this.vehicles?.setQuality(e),this.scene?.fog&&(this.scene.fog.far=e==="low"?460:e==="high"?760:640)}_applyTouchMode(){const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0,t=this.settings.touch==="on"||this.settings.touch==="auto"&&e;this.touchOn=t,document.body.classList.toggle("touch-on",t),this._updateTouchVisibility(),this._updateRotateHint()}_updateTouchVisibility(){const e=this.touchOn&&(this.state==="playing"||this.state==="down");this.ui?.showTouchUI(e)}_updateRotateHint(){const e=St("rotate-hint");if(!e)return;const t=window.innerHeight>window.innerWidth&&window.innerWidth<=700,n=this.touchOn&&t&&(this.state==="playing"||this.state==="paused");document.body.classList.toggle("force-rotate",n),e.classList.toggle("hidden",!n)}_initSettingsUI(){const e=this.settings,t=(a,o,c,l,h)=>{const d=St(a),f=St(o);d&&(d.value=String(c()),f&&(f.textContent=h(c())),d.addEventListener("input",()=>{l(Number(d.value)),f&&(f.textContent=h(c())),this._settingsChanged()}))};t("set-master","out-master",()=>Math.round(e.master*100),a=>{e.master=a/100},a=>a+"%"),t("set-music","out-music",()=>Math.round(e.music*100),a=>{e.music=a/100},a=>a+"%"),t("set-sfx","out-sfx",()=>Math.round(e.sfx*100),a=>{e.sfx=a/100},a=>a+"%"),t("set-sens","out-sens",()=>Math.round(de(e.sens*100,30,220)),a=>{e.sens=a/100},a=>a+"%");const n=(a,o,c)=>{const l=St(a);if(!l)return;const h=()=>l.querySelectorAll("button").forEach(d=>d.classList.toggle("on",d.dataset.v===e[o]));h(),l.querySelectorAll("button").forEach(d=>d.addEventListener("click",()=>{e[o]=d.dataset.v,h(),this.audio.ui(),c?.(),this._settingsChanged()}))};n("set-quality","quality",()=>this._applyQuality()),n("set-touch","touch",()=>this._applyTouchMode());const s=St("set-invert");s&&(s.checked=!!e.invertY,s.addEventListener("change",()=>{e.invertY=s.checked,this._settingsChanged()}));const r=St("set-fps");r&&(r.checked=!!e.showFps,r.addEventListener("change",()=>{e.showFps=r.checked,this._settingsChanged()}))}_settingsChanged(){ug(this.settings),this.audio.applySettings(this.settings)}persistSettings(){this._settingsChanged()}_bindUI(){const e=(t,n)=>{const s=St(t);s&&s.addEventListener("click",r=>{r.preventDefault(),n(r)})};e("btn-story",()=>{this.audio.ui(),this.startGame("story")}),e("btn-continue",()=>{this.audio.ui(),this.loadAndStart()}),e("btn-free",()=>{this.audio.ui(),this.startGame("free")}),e("btn-multi",()=>{this.audio.ui(),this.showPanel("mp")}),e("btn-settings",()=>{this.audio.ui(),this.settingsReturn="main",this.showPanel("settings")}),e("btn-help",()=>{this.audio.ui(),this.showPanel("help")}),document.querySelectorAll("[data-back]").forEach(t=>t.addEventListener("click",n=>{n.preventDefault(),this.audio.uiBack();const s=t.dataset.back;this.state==="paused"&&this.settingsReturn==="pause"&&this.panel==="settings"&&(this.settingsReturn="pause"),this.panel==="settings"&&this.settingsReturn==="pause"?this.showPanel("pause"):this.showPanel(s||"main")})),e("btn-pause",()=>this.pauseGame()),e("btn-map",()=>this.openMap("game")),e("btn-resume",()=>{this.audio.ui(),this.resumeGame()}),e("btn-pause-map",()=>{this.audio.ui(),this.openMap("pause")}),e("btn-save",()=>this.saveGame(!1)),e("btn-load",()=>{this.audio.ui(),this.loadAndStart()}),e("btn-pause-settings",()=>{this.audio.ui(),this.settingsReturn="pause",this.showPanel("settings")}),e("btn-quit",()=>{this.audio.uiBack(),this.quitToMenu()}),e("map-close",()=>{this.audio.uiBack(),this.closeMap()}),this.mp.onSessionStart=t=>this._onMpSessionStart(t),this.mp.onSessionEnd=t=>this._onMpSessionEnd(t)}showPanel(e){this.panel=e,this.ui.showMenuPanel(e),e==="mp"&&this.mp&&this.mp.panelOpened()}refreshMenu(){const e=Rc(),t=St("btn-continue"),n=St("continue-sub"),s=St("menu-save-note");if(t&&(t.disabled=!e),n)if(!e)n.textContent="No saved game yet";else if(e.mode==="story"){const r=de(e.storyIndex||0,0,ut.length-1);n.textContent=`Story ${r+1}/${ut.length} · ${Kt(e.money||0)}`}else n.textContent=`Free Roam · ${Kt(e.money||0)}`;if(s)if(!e||!e.savedAt)s.textContent="";else{const r=new Date(e.savedAt);s.textContent="Last save: "+r.toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}}weaponDef(){return Jt[this.player?.currentWeapon]||Jt.fists}scare(e,t,n){this.actors?.scare(e,t,n)}_cleanupWorld(){const e=this.player;e?.inVehicle&&e.exitVehicle(!0),this.audio.engineSet(!1),this.audio.sirenSet(!1),this.effects&&this.effects.setMarker(null),this.actors&&(this.actors.clearMissionActors(),this.actors.clearFaction("thug"),this.actors.clearFaction("cop")),this.vehicles?.clearTransient(),this.pickups?.clearDrops(),this.pickups?.resetStatic(),this.setWanted(0,!0),this.missions&&(this.missions.abort(!0),this.missions.pending=null,this.missions.cooldown=0),document.body.classList.remove("mode-vehicle")}startGame(e="story",t={}){const n=t.save||null;this.audio.unlock(),t.keepMp||(this.mp?.session||this.mp?.ws)&&this.mp.leave(!0),this._cleanupWorld(),this.ui.hideMenu(),this.ui.hideBigtext(),this.ui.setTimer(null),this.ui.prompt("");const s=St("toasts");s&&(s.innerHTML="");const r=this.player;this.mode=e,this.mpAllowWorld=e==="multiplayer",this.downState=null,this.downT=0,this.clockMin=1e3,this.wanted=0,this.wantedDecayT=0;const a=e==="story"?og:e==="multiplayer"?cg:lg;if(r.reset(a),n&&this._applySave(n),this.missions.reset(n?de(n.storyIndex||0,0,ut.length):0,e==="story"),e==="story")if(n){const o=this.missions.contact?.def?.title||ut[Math.min(this.missions.storyIndex,ut.length-1)].title;this.ui.banner("CONTINUE STORY",o,`Mission ${Math.min(this.missions.storyIndex+1,ut.length)} of ${ut.length}`,"gold",2800)}else this.ui.banner("THE VEGA LEDGER","BRICKHAVEN","Follow the yellow marker to meet Rosa at the Rusty Anchor Diner","gold",4200);else e==="free"&&this.ui.toast(n?"Save loaded — Free Roam":"Free Roam — explore Brickhaven at your own pace","gold",3200);this.state="playing",this.ui.showHUD(!0),this._updateTouchVisibility(),this._updateRotateHint(),this.ui.setMP(e==="multiplayer"&&this.mp.session?`LAN CO-OP · ${this.mp.peers.size+1} players`:""),this.audio.musicSetIntensity(1),this.cam.pitch=.26,this.cam.zoom=6.2,this.cam.curDist=6.2,this.cam.manualT=0,this.cam.resetBehind(r.heading),this.cam.snap(r.x,r.y,r.z),this.controls.endFrame()}_applySave(e){const t=this.player,n=de(Number(e.x)||0,Xe.minX+7,Xe.maxX-7),s=de(Number(e.z)||0,Xe.minZ+7,Xe.maxZ-7),r=this.world.colliders.resolveCircle(n,s,.42,[]);if(t.x=r.x,t.z=r.z,t.y=yt(t.x,t.z)?xt(t.x,t.z):-1.04,t.onGround=yt(t.x,t.z),t.heading=Number.isFinite(e.heading)?e.heading:Math.PI,t.hp=de(Number(e.hp)||t.maxHp,1,t.maxHp),t.armor=de(Number(e.armor)||0,0,t.maxArmor),t.money=Math.max(0,Number(e.money)||0),t.state="alive",t.swimming=!yt(t.x,t.z),e.weapons&&typeof e.weapons=="object")for(const o of["fists","bat","pistol","smg"]){const c=e.weapons[o];if(!(!c||!t.weapons[o])){if(o==="fists"||o==="bat"){t.weapons[o].owned=!0;continue}t.weapons[o].owned=!!c.owned,t.weapons[o].mag=de(Number(c.mag)||0,0,Jt[o].magSize),t.weapons[o].reserve=Math.max(0,Number(c.reserve)||0)}}const a=Jt[e.currentWeapon]&&t.weapons[e.currentWeapon]?.owned?e.currentWeapon:"fists";t.currentWeapon=a,Ei(t.rig,a),this.clockMin=Number.isFinite(e.clockMin)?e.clockMin:this.clockMin,this.wanted=de(Math.round(Number(e.wanted)||0),0,5),this.wantedDecayT=this.wanted>0?22:0,t.syncRig()}saveGame(e=!1){if(this.state!=="playing"&&this.state!=="paused")return!1;if(this.mode==="multiplayer")return e||this.ui.toast("Saving is disabled during LAN co-op","bad"),!1;const t=this.player,n={mode:this.mode==="story"?"story":"free",x:+t.x.toFixed(2),z:+t.z.toFixed(2),heading:+t.heading.toFixed(3),hp:Math.round(t.hp),armor:Math.round(t.armor),money:Math.floor(t.money),weapons:{fists:{owned:!0},bat:{owned:!0},pistol:{owned:!!t.weapons.pistol.owned,mag:t.weapons.pistol.mag,reserve:t.weapons.pistol.reserve},smg:{owned:!!t.weapons.smg.owned,mag:t.weapons.smg.mag,reserve:t.weapons.smg.reserve}},currentWeapon:t.currentWeapon,wanted:this.wanted,clockMin:this.clockMin,storyIndex:this.mode==="story"&&this.missions?this.missions.storyIndex:0},s=pg(n);if(s){const r=St("save-sub");r&&(r.textContent="Saved just now"),this.refreshMenu(),e||this.ui.toast("Game saved","good",2e3)}else e||this.ui.toast("Could not save — device storage is unavailable","bad");return s}loadAndStart(){if(this.mp?.session){this.ui.toast("Leave LAN co-op before loading a save","bad");return}const e=Rc();if(!e){this.ui.toast("No saved game found","bad");return}this.audio.ui(),this.startGame(e.mode==="story"?"story":"free",{save:e})}pauseGame(){if(this.state!=="playing")return;this.state="paused",this.settingsReturn="main",this.ui.prompt(""),this.ui.setTimer(null),this._updateTouchVisibility(),this._fillPauseStats(),this.audio.musicSetIntensity(0),this.audio.engineSet(!1),this.showPanel("pause");const e=St("save-sub");e&&(e.textContent=this.mode==="multiplayer"?"Unavailable in LAN co-op":"Progress is stored on this device"),this._updateRotateHint()}_fillPauseStats(){const e=St("pause-stats");if(!e)return;const t=this.player,n=this.mode==="story"?"Story":this.mode==="multiplayer"?"LAN Co-op":"Free Roam",s=this.wanted>0?"★".repeat(this.wanted):"Clear",r=this.missions;let a="—";this.mode==="story"&&(r.active?a=`${r.active.def.title} (${Math.min(r.storyIndex+1,ut.length)}/${ut.length})`:a=r.storyIndex>=ut.length?"Complete":`${Math.min(r.storyIndex+1,ut.length)}/${ut.length}`);const o=[["MODE",n],["CASH",Kt(t.money)],["HEALTH",Math.round(t.hp)+"%"],["WANTED",s],["MISSION",a]];e.innerHTML=o.map(([c,l])=>`<span class="stat-chip">${c}<b>${String(l).replace(/</g,"&lt;")}</b></span>`).join("")}resumeGame(){this.state==="paused"&&(this.state="playing",this.ui.hideMenu(),this.ui.showHUD(!0),this._updateTouchVisibility(),this._updateRotateHint(),this.audio.musicSetIntensity(1),this.cam.resetBehind(this.player.heading),this.controls.endFrame())}openMap(e="game"){this.state!=="playing"&&this.state!=="paused"||(this.mapReturn=e,this.state==="playing"&&(this.state="paused",this.ui.prompt(""),this.ui.setTimer(null),this._updateTouchVisibility(),this.audio.musicSetIntensity(0),this.audio.engineSet(!1)),this.showPanel("map"),this.ui.drawFullMap(),this._updateRotateHint())}closeMap(){this.panel==="map"&&(this.mapReturn==="pause"?(this._fillPauseStats(),this.showPanel("pause")):this.resumeGame())}quitToMenu(e=!1){!e&&this.mp&&this.mp.leave(!0),this._cleanupWorld(),this.mp&&this.mp._setLobbyVisible?.(!1),this.state="menu",this.mode="free",this.mpAllowWorld=!1,this.downState=null,this.wanted=0,this.player.rig.root.visible=!1,document.body.classList.remove("mode-vehicle"),this.ui.hideBigtext(),this.ui.setTimer(null),this.ui.prompt(""),this.ui.setMP(""),this.ui.showHUD(!1),this.ui.showTouchUI(!1),this.audio.musicSetIntensity(0),this.audio.engineSet(!1),this.audio.sirenSet(!1),this.cam.pitch=.26,this.cam.zoom=6.2,this.cam.curDist=6.2,this.showPanel("main"),this.refreshMenu(),this._updateRotateHint()}_onMpSessionStart(e){const t=(this.mp?.lobby||[]).find(s=>s.id===this.mp.selfId)||(e||[]).find(s=>s.id===this.mp?.selfId);t&&(this.mp.name=t.name,this.mp.color=t.color),this.startGame("multiplayer",{keepMp:!0});const n=this.mp?.peers?.size+1||e?.length||1;this.ui.banner("LAN CO-OP","BRICKHAVEN",`${n} player${n===1?"":"s"} connected · Free roam together`,"gold",3400)}_onMpSessionEnd(e){(this.state==="playing"||this.state==="paused"||this.state==="down")&&(this.quitToMenu(!0),e&&e!=="left"&&this.ui.toast(e,"bad",3600),this.showPanel("mp"))}addWanted(e,t=!1){if(this.mode==="multiplayer"||this.state!=="playing"&&this.state!=="down")return;const n=de((this.wanted||0)+e,0,5);n>this.wanted&&(this.wanted=n,this.wantedDecayT=20+n*5,t||this.audio.star())}setWanted(e,t=!1){const n=de(Math.round(e)||0,0,5),s=this.wanted;if(this.wanted=n,n<=0){this.wantedDecayT=0;for(const r of this.vehicles?.list||[])r.kind==="police"&&r.ai&&r.ai.mode==="chase"&&r.driver==="cop"&&(r.ai.mode="patrol",r.ai.ix=0,r.ai.iz=0,r.ai.chaseT=0,r.sirenOn=!1)}else this.wantedDecayT<=0&&(this.wantedDecayT=20+n*5),!t&&n>s&&this.audio.star()}updateWanted(e){if(this.wanted<=0||this.mode==="multiplayer")return;const t=this.player;let n=!1;for(const s of this.actors.list)if(s.faction==="cop"&&!s.dead&&!s.removed&&Math.hypot(s.x-t.x,s.z-t.z)<42){n=!0;break}if(!n){for(const s of this.vehicles.list)if(s.kind==="police"&&s.driver==="cop"&&!s.dead&&Math.hypot(s.x-t.x,s.z-t.z)<55){n=!0;break}}if(n?this.wantedDecayT=Math.max(this.wantedDecayT,9+this.wanted*2):this.wantedDecayT-=e,this.wantedDecayT<=0){const s=this.wanted-1;this.setWanted(s,!0),s<=0?this.ui.toast("You lost the cops","good",2600):(this.wantedDecayT=12+s*3,this.ui.toast("Heat is cooling down…","",1800))}if(this.copSpawnT-=e,this.copSpawnT<=0){this.copSpawnT=Math.max(1.6,3.4-this.wanted*.3);const s=this.actors.count("cop"),r=Math.min(7,1+this.wanted);s<r&&this._spawnCopNearPlayer()}if(this.copCarSpawnT-=e,this.copCarSpawnT<=0){this.copCarSpawnT=4.2;let s=0;for(const a of this.vehicles.list)a.kind==="police"&&!a.remote&&a.ai&&s++;const r=Math.min(4,Math.ceil(this.wanted*.8));s<r&&this.vehicles.spawnCop(t.x,t.z,62,128)}}_spawnCopNearPlayer(){const e=this.player;for(let t=0;t<14;t++){const n=Math.random()*Math.PI*2,s=24+Math.random()*22,r=de(e.x+Math.cos(n)*s,Xe.minX+10,Xe.maxX-10),a=de(e.z+Math.sin(n)*s,Xe.minZ+10,Xe.maxZ-10);if(!yt(r,a))continue;const o=this.world.colliders.resolveCircle(r,a,.5,[]);if(o.hit&&Math.hypot(o.x-r,o.z-a)>1.2||!yt(o.x,o.z))continue;let c=!1;for(const l of this.vehicles.list)if((l.x-o.x)**2+(l.z-o.z)**2<5){c=!0;break}if(!c)return this.actors.spawnCop(o.x,o.z,{gun:!0}),!0}return!1}hurtPlayer(e,t=""){if(this.state!=="playing")return;const n=this.player;if(n.state==="dead"||n.invulnT>0)return;let s=Math.max(0,e);if(n.inVehicle){const r=n.inVehicle;r&&!r.dead&&typeof this.vehicles._damage=="function"&&this.vehicles._damage(r,s*.9),s*=.45}if(!(s<=0)){if(n.armor>0){const r=Math.min(n.armor,s);n.armor-=r,s-=r,n.armor<=0&&(n.armor=0,this.ui.toast("Armor broken","bad",1400))}n.hp-=s,n.hurtT=.32,n.invulnT=.18,this.audio.hurt(),this.cam.addShake(de(s*.012,.06,.4)),this._flashDamage(),n.hp<=0&&(n.hp=0,this.wasted())}}_flashDamage(){const e=St("damage-flash");e&&(e.classList.add("on"),clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>e.classList.remove("on"),90))}wasted(){if(this.state!=="playing")return;const e=this.player;e.inVehicle&&e.exitVehicle(!0),e.state="dead",e.hp=0,e.attacking=!1,e.reloadT=0,this.downState="wasted",this.downT=3.3,this.state="down",this.audio.engineSet(!1),this.audio.sirenSet(!1),this.audio.musicSetIntensity(0),this.ui.prompt(""),this.ui.setTimer(null),this._updateTouchVisibility(),this._updateRotateHint(),this.missions.active&&this.missions.onPlayerDeath(),this._clearPolice();let t=0;this.mode!=="multiplayer"&&(t=Math.min(Math.floor(e.money),Math.max(50,Math.floor(e.money*.1))),t=Math.min(t,Math.floor(e.money)),e.money-=t),e.armor=0;const n=t>0?`Hospital bill ${Kt(t)} · Brickhaven General`:"Brickhaven General will patch you up";this.ui.bigtext("wasted","WASTED",n,3.2)}busted(){if(this.state!=="playing")return;const e=this.player;if(e.state==="dead")return;e.inVehicle&&e.exitVehicle(!0),e.state="dead",e.attacking=!1,e.reloadT=0,this.downState="busted",this.downT=3.1,this.state="down";const t=Math.max(1,this.wanted);this.audio.engineSet(!1),this.audio.sirenSet(!1),this.audio.musicSetIntensity(0),this.ui.prompt(""),this.ui.setTimer(null),this._updateTouchVisibility(),this._updateRotateHint(),this.missions.active&&this.missions.onPlayerDeath(),this._clearPolice();let n=0;this.mode!=="multiplayer"&&(n=Math.min(Math.floor(e.money),100+t*40),e.money-=n);for(const r of["pistol","smg"]){const a=e.weapons[r];a&&(a.owned=!1,a.mag=0,a.reserve=0)}Jt[e.currentWeapon]?.kind==="gun"&&(e.currentWeapon="fists",Ei(e.rig,"fists"));const s=`${n>0?`Bail ${Kt(n)} · `:""}Firearms confiscated`;this.ui.bigtext("busted","BUSTED",s,3)}_clearPolice(){this.setWanted(0,!0),this.actors.clearFaction("cop"),this.actors.clearFaction("thug")}_finishDown(){const e=this.player,t=this.downState;let n;if(t==="busted"){const o=this.world.points.police||{x:42,z:100};n={x:o.x+6,z:o.z+6,heading:Math.PI}}else n=this.world.points.respawn||{x:-120,z:0,heading:Math.PI};let s=de(n.x,Xe.minX+8,Xe.maxX-8),r=de(n.z,Xe.minZ+8,Xe.maxZ-8);yt(s,r)||(s=-120,r=20);const a=this.world.colliders.resolveCircle(s,r,.45,[]);s=a.x,r=a.z,e.x=s,e.z=r,e.y=yt(s,r)?xt(s,r):-1.04,e.heading=n.heading??Math.PI,e.hp=e.maxHp,e.armor=0,e.state="alive",e.swimming=!yt(s,r),e.vy=0,e.onGround=yt(s,r),e.knockX=0,e.knockZ=0,e.speed=0,e.attacking=!1,e.reloadT=0,e.invulnT=2.6,e.hurtT=0,e._setWaterTint(e.swimming),e.rig.root.visible=!0,e.rig.root.rotation.set(0,e.heading,0),e.syncRig(),this.downState=null,this.state="playing",this.ui.hideBigtext(),this.ui.showHUD(!0),this._updateTouchVisibility(),this._updateRotateHint(),this.audio.musicSetIntensity(1),this.cam.pitch=.26,this.cam.resetBehind(e.heading),this.cam.snap(e.x,e.y,e.z),this.ui.toast(t==="busted"?"Released from Brickhaven PD":"Discharged from Brickhaven General","",2400)}onPlayerVehicleWrecked(e){const t=this.player;if(t.inVehicle===e&&this.state==="playing"){const n=!!e.cfg.isBike;t.exitVehicle(!0),this.ui.toast("Your vehicle is wrecked!","bad",2200),this.hurtPlayer(n?34:18,"vehicle")}}onVehicleExploded(e){const{x:t,z:n,y:s}=e;for(const o of[...this.actors.list]){if(o.dead||o.removed)continue;const c=Math.hypot(o.x-t,o.z-n);c<8.5&&this.actors.damage(o,de(150-c*12,25,150),{type:"vehicle",x:t,z:n,knock:9})}for(const o of[...this.vehicles.list]){if(o===e||o.dead||o.removed)continue;const c=Math.hypot(o.x-t,o.z-n);c<7&&this.vehicles._damage(o,Math.max(25,95-c*10))}const r=this.player,a=Math.hypot(r.x-t,r.z-n);if(a<8&&this.state==="playing"&&this.hurtPlayer(de(75-a*8,12,70),"explosion"),e.kind!=="police"&&Math.random()<.55){const o=Math.random()<.5?"cash":"health";this.pickups.add(o,t+(Math.random()-.5)*2,n+(Math.random()-.5)*2,{value:55,ttl:40})}this.scare(t,n,26)}onActorKilled(e,t={}){this.pickups&&e.faction!=="ped"?this.pickups.dropLoot(e.x,e.z,e.faction):this.pickups&&this.pickups.dropLoot(e.x,e.z,"ped"),t&&(t.type==="player"||t.type==="vehicle")&&(e.faction==="ped"?this.addWanted(1):e.faction==="cop"&&this.addWanted(2))}addMoney(e,t="",n=!1){const s=this.player,r=Math.round(e);if(s.money=Math.max(0,s.money+r),!n){const a=r>=0?"gold":"";this.ui.toast(`${r>=0?"+":"−"}${Kt(Math.abs(r))}${t?" · "+t:""}`,a,2200)}}onStoryProgress(e){this.storyIndex=e,this.refreshMenu()}_shopAction(e){const t=this.player;let n=e.price||0,s=e.name,r=!0;if(e.type==="health"){if(t.hp>=t.maxHp-.5)return{text:"Health is full",price:0,disabled:!0};s=`Eat at ${e.name}`}else if(e.type==="ammo"){if(!t.weapons.pistol.owned)n=60,s="Buy 9MM Pistol";else if(!t.weapons.smg.owned)n=180,s="Buy VK SMG";else if(n=e.price||60,s="Refill ammo",t.weapons.pistol.reserve>=96&&t.weapons.smg.reserve>=180)return{text:"Ammo is full",price:0,disabled:!0}}else if(e.type==="repair"){const a=t.inVehicle||this._nearestRepairVehicle();if(!a)return{text:"Auto Fix · bring a vehicle",price:0,disabled:!0};if(a.hp>=a.maxHp-.5)return{text:"Vehicle already repaired",price:0,disabled:!0};s="Repair vehicle",n=e.price||50}return r=t.money>=n,{text:s,price:n,disabled:!1,canAfford:r}}_nearestRepairVehicle(){const e=this.player;let t=null,n=14;for(const s of this.vehicles.list){if(s.remote||s.dead||s.removed)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);r<n&&(n=r,t=s)}return t}_useShop(e){const t=this.player,n=this._shopAction(e);if(n.disabled){this.ui.toast(n.text,"",1600);return}if(!n.canAfford){this.audio.empty(),this.ui.toast(`Not enough cash — need ${Kt(n.price)}`,"bad",1800);return}if(e.type==="health")this.addMoney(-n.price,null,!0),t.hp=t.maxHp,this.audio.heal(),this.effects.burst(t.x,t.y+1.1,t.z,{count:10,color:5230987,speed:2.6,life:.55,size:.7}),this.ui.toast(`${e.name}: patched up (−${Kt(n.price)})`,"good",2e3);else if(e.type==="ammo")if(this.addMoney(-n.price,null,!0),!t.weapons.pistol.owned)t.weapons.pistol.owned=!0,t.weapons.pistol.mag=Jt.pistol.magSize,t.weapons.pistol.reserve=36,this.audio.pickup("weapon"),this.ui.toast("Bought 9MM Pistol — press Q to equip","good",2600);else if(!t.weapons.smg.owned)t.weapons.smg.owned=!0,t.weapons.smg.mag=Jt.smg.magSize,t.weapons.smg.reserve=90,this.audio.pickup("weapon"),this.ui.toast("Bought VK SMG — press Q to cycle weapons","good",2600);else{const s=t.weapons.pistol,r=t.weapons.smg;s.reserve=Math.min(96,s.reserve+24),r.reserve=Math.min(180,r.reserve+45),this.audio.pickup("ammo"),this.ui.toast("Ammo refilled","good",1800)}else if(e.type==="repair"){const s=t.inVehicle||this._nearestRepairVehicle();if(!s)return;this.addMoney(-n.price,null,!0),s.hp=s.maxHp,this.audio.pickup("chime"),this.effects.burst(s.x,s.y+1.1,s.z,{count:10,color:16765530,speed:2.6,life:.5,size:.7}),this.ui.toast(`Auto Fix: vehicle repaired (−${Kt(n.price)})`,"good",2e3)}}_updateInteraction(e){const t=this.player,n=this.controls;let s=null,r=1/0;for(const l of this.world.shops){const h=Math.hypot(t.x-l.pos[0],t.z-l.pos[1]);let d=(l.radius||3)+.9;if(t.inVehicle){if(l.type!=="repair")continue;d+=3.2}h<d&&h<r&&(r=h,s=l)}const a=this.world.points.safehouse,o=!t.inVehicle&&a&&Math.hypot(t.x-a.x,t.z-a.z)<3.4;this._shop=s,this._nearSafehouse=!!o;let c="";if(s){const l=this._shopAction(s),h=this.touchOn?"<kbd>CAR</kbd>":"<kbd>E</kbd>";l.disabled?c=`<span class="muted-inline">${l.text}</span>`:l.canAfford?c=`${h} ${l.text} <span class="cost">${Kt(l.price)}</span>`:c=`${h} ${l.text} <span class="no">${Kt(l.price)}</span>`}else if(o)c=`${this.touchOn,"<kbd>E</kbd>"} Save at the Vega safehouse`;else if(!t.inVehicle){const l=this.vehicles.nearestEnterable(t.x,t.z,4.5);l?c=`<kbd>${this.touchOn?"CAR":"F"}</kbd> Get in ${l.name||l.cfg.label}`:t.swimming&&(c="Swim back to shore")}this.ui.prompt(c),n.state.interactPressed&&(s?this._useShop(s):o&&(this.saveGame(!0)?(this.ui.toast("Game saved at the Vega safehouse","good",2200),this.audio.pickup("chime")):this.mode==="multiplayer"&&this.ui.toast("Saving is disabled during LAN co-op","bad")))}_loop(e){requestAnimationFrame(this._loop);const t=(e-this._lastTime)/1e3;this._lastTime=e;const n=de(Number.isFinite(t)?t:.016,1e-4,.05);this.time+=n;try{this._update(n)}catch(s){console.error("[Brickhaven] update error",s)}this.controls.endFrame(),this.renderer.render(this.scene,this.camera)}_update(e){const t=this.controls,n=t.state;if(n.pausePressed&&(this.state==="playing"?this.pauseGame():this.state==="paused"?this.panel==="map"?this.closeMap():this.panel==="settings"?this.settingsReturn==="pause"?this.showPanel("pause"):this.showPanel("main"):this.panel==="pause"&&this.resumeGame():this.state==="menu"&&this.panel!=="main"&&this.showPanel("main")),n.mapPressed&&this.state==="playing"&&this.openMap("game"),this.state==="menu"||this.state==="loading"){this.cam.menu(e),this.world?.update(e),this.audio.update();return}if(this.state==="paused"){this.ui.update(e,this),this.audio.update();return}const s=this.player;if(this.state==="playing"){this.clockMin+=e*.6;const[r,a,o]=t.consumeLook();let c=r,l=a;s.inVehicle||(t.keys.has("ArrowLeft")&&(c+=300*e),t.keys.has("ArrowRight")&&(c-=300*e),t.keys.has("ArrowUp")&&(l-=170*e),t.keys.has("ArrowDown")&&(l+=170*e));const h=s.inVehicle;if(s.state!=="dead"?s.update(e):s.updateDown(e),!h&&s.inVehicle){const d=s.inVehicle;d&&!d.missionVehicle&&!d._stolen&&this.mode!=="multiplayer"&&(d._stolen=!0,this.addWanted(d.type==="police"?2:1))}this.world.update(e),this.vehicles.update(e,this.time),this.mp.session&&this.vehicles.updateRemote(e),this.actors.update(e,this.time),this.pickups.update(e,this.time),this.effects.update(e),this.missions.update(e),this.updateWanted(e),this._updateInteraction(e),this.mp.update(e,this.time),this.audio.update(),this.mode==="multiplayer"&&this.mp.session&&this.ui.setMP(`LAN CO-OP · ${this.mp.peers.size+1} players`),this.ui.update(e,this),this.cam.update(e,{x:s.x,y:s.y,z:s.z,heading:s.heading,speed:s.inVehicle?Math.abs(s.inVehicle.speed):s.speed,inVehicle:!!s.inVehicle,follow:!0,sens:this.settings.sens,invertY:this.settings.invertY,colliders:this.world.colliders,groundAt:xt},c,l,o);return}this.state==="down"&&(t.consumeLook(),s.updateDown(e),this.world.update(e),this.vehicles.update(e,this.time),this.mp.session&&this.vehicles.updateRemote(e),this.actors.update(e,this.time),this.pickups.update(e,this.time),this.effects.update(e),this.mp.update(e,this.time),this.ui.update(e,this),this.downT-=e,this.downT<=0&&this._finishDown(),this.cam.update(e,{x:s.x,y:s.y,z:s.z,heading:s.heading,speed:0,inVehicle:!1,follow:!0,sens:this.settings.sens,invertY:this.settings.invertY,colliders:this.world.colliders,groundAt:xt},0,0,0))}}const Go=new Jx;window.__brickhaven=Go;Go.init().catch(i=>Go._fatal("Brickhaven could not start: "+(i?.message||i),i));
