(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="175",jm=0,tu=1,Km=2,cf=1,Zm=2,gi=3,Yi=0,ln=1,ei=2,Gi=0,Ys=1,Vi=2,eu=3,nu=4,$m=5,os=100,Jm=101,Qm=102,t0=103,e0=104,n0=200,i0=201,s0=202,r0=203,Uc=204,Fc=205,o0=206,a0=207,c0=208,l0=209,h0=210,u0=211,d0=212,f0=213,p0=214,Nc=0,Oc=1,Bc=2,Zs=3,kc=4,zc=5,Vc=6,Hc=7,lf=0,m0=1,g0=2,Wi=0,_0=1,v0=2,x0=3,M0=4,y0=5,S0=6,E0=7,hf=300,$s=301,Js=302,Gc=303,Wc=304,Ma=306,Xc=1e3,cs=1001,Yc=1002,Yn=1003,b0=1004,go=1005,Gn=1006,ja=1007,Hi=1008,bi=1009,uf=1010,df=1011,Yr=1012,Vl=1013,_s=1014,Mi=1015,eo=1016,Hl=1017,Gl=1018,qr=1020,ff=35902,pf=1021,mf=1022,Wn=1023,gf=1024,_f=1025,jr=1026,Kr=1027,vf=1028,Wl=1029,xf=1030,Xl=1031,Yl=1033,Ko=33776,Zo=33777,$o=33778,Jo=33779,qc=35840,jc=35841,Kc=35842,Zc=35843,$c=36196,Jc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,dl=37820,fl=37821,Qo=36492,pl=36494,ml=36495,Mf=36283,gl=36284,_l=36285,vl=36286,T0=3200,A0=3201,w0=0,R0=1,ki="",an="srgb",Qs="srgb-linear",aa="linear",re="srgb",As=7680,iu=519,C0=512,P0=513,L0=514,yf=515,I0=516,D0=517,U0=518,F0=519,su=35044,ru="300 es",yi=2e3,ca=2001;class fr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ou=1234567;const Vr=Math.PI/180,Zr=180/Math.PI;function pr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[e&255]+Ye[e>>8&255]+Ye[e>>16&255]+Ye[e>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[n&63|128]+Ye[n>>8&255]+"-"+Ye[n>>16&255]+Ye[n>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function zt(e,t,n){return Math.max(t,Math.min(n,e))}function ql(e,t){return(e%t+t)%t}function N0(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function O0(e,t,n){return e!==t?(n-e)/(t-e):0}function Hr(e,t,n){return(1-n)*e+n*t}function B0(e,t,n,i){return Hr(e,t,1-Math.exp(-n*i))}function k0(e,t=1){return t-Math.abs(ql(e,t*2)-t)}function z0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function V0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function H0(e,t){return e+Math.floor(Math.random()*(t-e+1))}function G0(e,t){return e+Math.random()*(t-e)}function W0(e){return e*(.5-Math.random())}function X0(e){e!==void 0&&(ou=e);let t=ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y0(e){return e*Vr}function q0(e){return e*Zr}function j0(e){return(e&e-1)===0&&e!==0}function K0(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Z0(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function $0(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*h,c*u,c*d,a*l);break;case"YZY":e.set(c*d,a*h,c*u,a*l);break;case"ZXZ":e.set(c*u,c*d,a*h,a*l);break;case"XZX":e.set(a*h,c*g,c*p,a*l);break;case"YXY":e.set(c*p,a*h,c*g,a*l);break;case"ZYZ":e.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hs(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Qe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const _n={DEG2RAD:Vr,RAD2DEG:Zr,generateUUID:pr,clamp:zt,euclideanModulo:ql,mapLinear:N0,inverseLerp:O0,lerp:Hr,damp:B0,pingpong:k0,smoothstep:z0,smootherstep:V0,randInt:H0,randFloat:G0,randFloatSpread:W0,seededRandom:X0,degToRad:Y0,radToDeg:q0,isPowerOfTwo:j0,ceilPowerOfTwo:K0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:$0,normalize:Qe,denormalize:Hs};class ce{constructor(t=0,n=0){ce.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=zt(this.x,t.x,n.x),this.y=zt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=zt(this.x,t,n),this.y=zt(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,n,i,s,r,o,a,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],b=s[4],S=s[7],P=s[2],w=s[5],A=s[8];return r[0]=o*_+a*y+c*P,r[3]=o*m+a*b+c*w,r[6]=o*f+a*S+c*A,r[1]=l*_+h*y+u*P,r[4]=l*m+h*b+u*w,r[7]=l*f+h*S+u*A,r[2]=d*_+p*y+g*P,r[5]=d*m+p*b+g*w,r[8]=d*f+p*S+g*A,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*n-s*c)*_,t[5]=(s*r-a*n)*_,t[6]=p*_,t[7]=(i*c-l*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Ka.makeScale(t,n)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ka.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Ot;function Sf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function la(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function J0(){const e=la("canvas");return e.style.display="block",e}const au={};function ta(e){e in au||(au[e]=!0,console.warn(e))}function Q0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function tg(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function eg(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const cu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){const e={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Qs]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:re,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}const $t=ng();function Si(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function qs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let ws;class ig{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=la("canvas")),ws.width=t.width,ws.height=t.height;const s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=la("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Si(n[i]/255)*255):n[i]=Si(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sg=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function Za(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ig.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rg=0;class nn extends fr{constructor(t=nn.DEFAULT_IMAGE,n=nn.DEFAULT_MAPPING,i=cs,s=cs,r=Gn,o=Hi,a=Wn,c=bi,l=nn.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=pr(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=hf;nn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,n=0,i=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(l+1)/2,S=(p+1)/2,P=(f+1)/2,w=(h+d)/4,A=(u+_)/4,L=(g+m)/4;return b>S&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=A/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=L/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=A/r,s=L/r),this.set(i,s,r,n),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=zt(this.x,t.x,n.x),this.y=zt(this.y,t.y,n.y),this.z=zt(this.z,t.z,n.z),this.w=zt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=zt(this.x,t,n),this.y=zt(this.y,t,n),this.z=zt(this.z,t,n),this.w=zt(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class og extends fr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Re(0,0,t,n),this.scissorTest=!1,this.viewport=new Re(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new jl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends og{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Ef extends nn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ag extends nn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mr{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=p,t[n+2]=g,t[n+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a;const f=c*d+l*p+h*g+u*_,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const P=Math.sqrt(b),w=Math.atan2(P,f*y);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}const S=a*y;if(c=c*m+d*S,l=l*m+p*S,h=h*m+g*S,u=u*m+_*S,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[n]=a*g+h*u+c*p-l*d,t[n+1]=c*g+h*d+l*u-a*p,t[n+2]=l*g+h*p+a*d-c*u,t[n+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,d=Math.sin(n*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,n=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(hu.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=zt(this.x,t.x,n.x),this.y=zt(this.y,t.y,n.y),this.z=zt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=zt(this.x,t,n),this.y=zt(this.y,t,n),this.z=zt(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new F,hu=new mr;class no{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(kn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(kn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=kn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),vo.subVectors(this.max,Lr),Rs.subVectors(t.a,Lr),Cs.subVectors(t.b,Lr),Ps.subVectors(t.c,Lr),Ci.subVectors(Cs,Rs),Pi.subVectors(Ps,Cs),Ji.subVectors(Rs,Ps);let n=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Ji.y,Ji.x,0];return!Ja(n,Rs,Cs,Ps,vo)||(n=[1,0,0,0,1,0,0,0,1],!Ja(n,Rs,Cs,Ps,vo))?!1:(xo.crossVectors(Ci,Pi),n=[xo.x,xo.y,xo.z],Ja(n,Rs,Cs,Ps,vo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new F,new F,new F,new F,new F,new F,new F,new F],kn=new F,_o=new no,Rs=new F,Cs=new F,Ps=new F,Ci=new F,Pi=new F,Ji=new F,Lr=new F,vo=new F,xo=new F,Qi=new F;function Ja(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Qi.fromArray(e,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=n.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cg=new no,Ir=new F,Qa=new F;class io{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):cg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const n=Ir.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Qa)),this.expandByPoint(Ir.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new F,tc=new F,Mo=new F,Li=new F,ec=new F,yo=new F,nc=new F;class ya{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=di.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,n),di.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){tc.copy(t).add(n).multiplyScalar(.5),Mo.copy(n).sub(t).normalize(),Li.copy(this.origin).sub(tc);const r=t.distanceTo(n)*.5,o=-this.direction.dot(Mo),a=Li.dot(this.direction),c=-Li.dot(Mo),l=Li.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(Mo,d),p}intersectSphere(t,n){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,n,i,s,r){ec.subVectors(n,t),yo.subVectors(i,t),nc.crossVectors(ec,yo);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);const c=a*this.direction.dot(yo.crossVectors(Li,yo));if(c<0)return null;const l=a*this.direction.dot(ec.cross(Li));if(l<0||c+l>o)return null;const h=-a*Li.dot(nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,n,i,s,r,o,a,c,l,h,u,d,p,g,_,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,_=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=p+g*l,n[5]=d-_*l,n[9]=-a*c,n[2]=_-d*l,n[6]=g+p*l,n[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;n[0]=d+_*a,n[4]=g*a-p,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=_+d*a,n[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;n[0]=d-_*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,_=a*u;n[0]=c*h,n[4]=g*l-p,n[8]=d*l+_,n[1]=c*u,n[5]=_*l+d,n[9]=p*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;n[0]=c*h,n[4]=_-d*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=p*u+g,n[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+_,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lg,t,hg)}lookAt(t,n,i){const s=this.elements;return dn.subVectors(t,n),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ii.crossVectors(i,dn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ii.crossVectors(i,dn)),Ii.normalize(),So.crossVectors(dn,Ii),s[0]=Ii.x,s[4]=So.x,s[8]=dn.x,s[1]=Ii.y,s[5]=So.y,s[9]=dn.y,s[2]=Ii.z,s[6]=So.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],b=i[7],S=i[11],P=i[15],w=s[0],A=s[4],L=s[8],E=s[12],M=s[1],C=s[5],Y=s[9],N=s[13],H=s[2],z=s[6],X=s[10],Z=s[14],V=s[3],nt=s[7],lt=s[11],gt=s[15];return r[0]=o*w+a*M+c*H+l*V,r[4]=o*A+a*C+c*z+l*nt,r[8]=o*L+a*Y+c*X+l*lt,r[12]=o*E+a*N+c*Z+l*gt,r[1]=h*w+u*M+d*H+p*V,r[5]=h*A+u*C+d*z+p*nt,r[9]=h*L+u*Y+d*X+p*lt,r[13]=h*E+u*N+d*Z+p*gt,r[2]=g*w+_*M+m*H+f*V,r[6]=g*A+_*C+m*z+f*nt,r[10]=g*L+_*Y+m*X+f*lt,r[14]=g*E+_*N+m*Z+f*gt,r[3]=y*w+b*M+S*H+P*V,r[7]=y*A+b*C+S*z+P*nt,r[11]=y*L+b*Y+S*X+P*lt,r[15]=y*E+b*N+S*Z+P*gt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+_*(+n*c*p-n*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+n*l*u-n*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-n*c*u+n*a*d+s*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,b=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,S=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,P=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,w=n*y+i*b+s*S+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*A,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*f+i*c*f)*A,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*A,t[4]=b*A,t[5]=(h*m*r-g*d*r+g*s*p-n*m*p-h*s*f+n*d*f)*A,t[6]=(g*c*r-o*m*r-g*s*l+n*m*l+o*s*f-n*c*f)*A,t[7]=(o*d*r-h*c*r+h*s*l-n*d*l-o*s*p+n*c*p)*A,t[8]=S*A,t[9]=(g*u*r-h*_*r-g*i*p+n*_*p+h*i*f-n*u*f)*A,t[10]=(o*_*r-g*a*r+g*i*l-n*_*l-o*i*f+n*a*f)*A,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*p-n*a*p)*A,t[12]=P*A,t[13]=(h*_*s-g*u*s+g*i*d-n*_*d-h*i*m+n*u*m)*A,t[14]=(g*a*s-o*_*s-g*i*c+n*_*c+o*i*m-n*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*d+n*a*d)*A,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,y=c*l,b=c*h,S=c*u,P=i.x,w=i.y,A=i.z;return s[0]=(1-(_+f))*P,s[1]=(p+S)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(d+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+b)*A,s[9]=(m-y)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,n.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=yi){const c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let p,g;if(a===yi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ca)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=yi){const c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*l,p=(i+s)*h;let g,_;if(a===yi)g=(o+r)*u,_=-2*u;else if(a===ca)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Ls=new F,zn=new Me,lg=new F(0,0,0),hg=new F(1,1,1),Ii=new F,So=new F,dn=new F,uu=new Me,du=new mr;class jn{constructor(t=0,n=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ug=0;const fu=new F,Is=new mr,fi=new Me,Eo=new F,Dr=new F,dg=new F,fg=new mr,pu=new F(1,0,0),mu=new F(0,1,0),gu=new F(0,0,1),_u={type:"added"},pg={type:"removed"},Ds={type:"childadded",child:null},ic={type:"childremoved",child:null};class sn extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const t=new F,n=new jn,i=new mr,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ot}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Is.setFromAxisAngle(t,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,n){return Is.setFromAxisAngle(t,n),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,n){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Eo.copy(t):Eo.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Dr,Eo,this.up):fi.lookAt(Eo,Dr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(fi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(pg),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,fg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}sn.DEFAULT_UP=new F(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new F,pi=new F,sc=new F,mi=new F,Us=new F,Fs=new F,vu=new F,rc=new F,oc=new F,ac=new F,cc=new Re,lc=new Re,hc=new Re;class Hn{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Vn.subVectors(t,n),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Vn.subVectors(s,n),pi.subVectors(i,n),sc.subVectors(t,n);const o=Vn.dot(Vn),a=Vn.dot(pi),c=Vn.dot(sc),l=pi.dot(pi),h=pi.dot(sc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return cc.setScalar(0),lc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,i),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,n,i,s){return Vn.subVectors(i,n),pi.subVectors(t,n),Vn.cross(pi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Hn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),Fs.subVectors(r,i),rc.subVectors(t,i);const c=Us.dot(rc),l=Fs.dot(rc);if(c<=0&&l<=0)return n.copy(i);oc.subVectors(t,s);const h=Us.dot(oc),u=Fs.dot(oc);if(h>=0&&u<=h)return n.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(Us,o);ac.subVectors(t,r);const p=Us.dot(ac),g=Fs.dot(ac);if(g>=0&&p<=g)return n.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(Fs,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return vu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(vu,a);const f=1/(m+_+d);return o=_*f,a=d*f,n.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},bo={h:0,s:0,l:0};function uc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Tt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=$t.workingColorSpace){return this.r=t,this.g=n,this.b=i,$t.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=$t.workingColorSpace){if(t=ql(t,1),n=zt(n,0,1),i=zt(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=an){const i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return $t.fromWorkingColorSpace(qe.copy(this),t),Math.round(zt(qe.r*255,0,255))*65536+Math.round(zt(qe.g*255,0,255))*256+Math.round(zt(qe.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=$t.workingColorSpace){$t.fromWorkingColorSpace(qe.copy(this),n);const i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=$t.workingColorSpace){return $t.fromWorkingColorSpace(qe.copy(this),n),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=an){$t.fromWorkingColorSpace(qe.copy(this),t);const n=qe.r,i=qe.g,s=qe.b;return t!==an?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+n,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Di),t.getHSL(bo);const i=Hr(Di.h,bo.h,n),s=Hr(Di.s,bo.s,n),r=Hr(Di.l,bo.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Tt;Tt.NAMES=bf;let mg=0;class gr extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Ys,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Fc&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ha extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new F,To=new ce;let gg=0;class jt{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)To.fromBufferAttribute(this,n),To.applyMatrix3(t),this.setXY(n,To.x,To.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyMatrix3(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyMatrix4(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyNormalMatrix(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.transformDirection(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Hs(n,this.array)),n}setX(t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Hs(n,this.array)),n}setY(t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Hs(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Hs(n,this.array)),n}setW(t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Qe(n,this.array),i=Qe(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Qe(n,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Qe(n,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==su&&(t.usage=this.usage),t}}class Tf extends jt{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class Af extends jt{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class Ei extends jt{constructor(t,n,i){super(new Float32Array(t),n,i)}}let _g=0;const Cn=new Me,dc=new sn,Ns=new F,fn=new no,Ur=new no,ze=new F;class cn extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Af:Tf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,n,i){return Cn.makeTranslation(t,n,i),this.applyMatrix4(Cn),this}scale(t,n,i){return Cn.makeScale(t,n,i),this.applyMatrix4(Cn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ei(i,3))}else{const i=Math.min(t.length,n.count);for(let s=0;s<i;s++){const r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(fn.min,Ur.min),fn.expandByPoint(ze),ze.addVectors(fn.max,Ur.max),fn.expandByPoint(ze)):(fn.expandByPoint(Ur.min),fn.expandByPoint(Ur.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),ze.add(Ns)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new F,c[L]=new F;const l=new F,h=new F,u=new F,d=new ce,p=new ce,g=new ce,_=new F,m=new F;function f(L,E,M){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[L].add(_),a[E].add(_),a[M].add(_),c[L].add(m),c[E].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,E=y.length;L<E;++L){const M=y[L],C=M.start,Y=M.count;for(let N=C,H=C+Y;N<H;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new F,S=new F,P=new F,w=new F;function A(L){P.fromBufferAttribute(s,L),w.copy(P);const E=a[L];b.copy(E),b.sub(P.multiplyScalar(P.dot(E))).normalize(),S.crossVectors(w,E);const C=S.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,C)}for(let L=0,E=y.length;L<E;++L){const M=y[L],C=M.start,Y=M.count;for(let N=C,H=C+Y;N<H;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ze.fromBufferAttribute(t,n),ze.normalize(),t.setXYZ(n,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new cn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);n.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(n))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xu=new Me,ts=new ya,Ao=new io,Mu=new F,wo=new F,Ro=new F,Co=new F,fc=new F,Po=new F,yu=new F,Lo=new F;class Xn extends sn{constructor(t=new cn,n=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(fc.fromBufferAttribute(u,t),o?Po.addScaledVector(fc,h):Po.addScaledVector(fc.sub(n),h))}n.add(Po)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Ao.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ao,Mu)===null||ts.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(xu.copy(r).invert(),ts.copy(t.ray).applyMatrix4(xu),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ts)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,P=b;S<P;S+=3){const w=a.getX(S),A=a.getX(S+1),L=a.getX(S+2);s=Io(this,f,t,i,l,h,u,w,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=Io(this,o,t,i,l,h,u,y,b,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,P=b;S<P;S+=3){const w=S,A=S+1,L=S+2;s=Io(this,f,t,i,l,h,u,w,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,b=m+1,S=m+2;s=Io(this,o,t,i,l,h,u,y,b,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function vg(e,t,n,i,s,r,o,a){let c;if(t.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(e.matrixWorld);const l=n.ray.origin.distanceTo(Lo);return l<n.near||l>n.far?null:{distance:l,point:Lo.clone(),object:e}}function Io(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,wo),e.getVertexPosition(c,Ro),e.getVertexPosition(l,Co);const h=vg(e,t,n,i,wo,Ro,Co,yu);if(h){const u=new F;Hn.getBarycoord(yu,wo,Ro,Co,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,a,c,l,u,new ce)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,c,l,u,new ce)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new F,materialIndex:0};Hn.getNormal(wo,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}class so extends cn{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ei(l,3)),this.setAttribute("normal",new Ei(h,3)),this.setAttribute("uv",new Ei(u,2));function g(_,m,f,y,b,S,P,w,A,L,E){const M=S/A,C=P/L,Y=S/2,N=P/2,H=w/2,z=A+1,X=L+1;let Z=0,V=0;const nt=new F;for(let lt=0;lt<X;lt++){const gt=lt*C-N;for(let Ft=0;Ft<z;Ft++){const ee=Ft*M-Y;nt[_]=ee*y,nt[m]=gt*b,nt[f]=H,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[f]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ft/A),u.push(1-lt/L),Z+=1}}for(let lt=0;lt<L;lt++)for(let gt=0;gt<A;gt++){const Ft=d+gt+z*lt,ee=d+gt+z*(lt+1),W=d+(gt+1)+z*(lt+1),tt=d+(gt+1)+z*lt;c.push(Ft,ee,tt),c.push(ee,W,tt),V+=6}a.addGroup(p,V,E),p+=V,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function tn(e){const t={};for(let n=0;n<e.length;n++){const i=tr(e[n]);for(const s in i)t[s]=i[s]}return t}function xg(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wf(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Mg={clone:tr,merge:tn};var yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=xg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Rf extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=yi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new F,Su=new ce,Eu=new ce;class Dn extends Rf{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,n){return this.getViewBounds(t,Su,Eu),n.subVectors(Eu,Su)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Os=-90,Bs=1;class Eg extends sn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(Os,Bs,t,n);s.layers=this.layers,this.add(s);const r=new Dn(Os,Bs,t,n);r.layers=this.layers,this.add(r);const o=new Dn(Os,Bs,t,n);o.layers=this.layers,this.add(o);const a=new Dn(Os,Bs,t,n);a.layers=this.layers,this.add(a);const c=new Dn(Os,Bs,t,n);c.layers=this.layers,this.add(c);const l=new Dn(Os,Bs,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(const l of n)this.remove(l);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Cf extends nn{constructor(t=[],n=$s,i,s,r,o,a,c,l,h){super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bg extends vs{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cf(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Gn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new so(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Gi});r.uniforms.tEquirect.value=n;const o=new Xn(s,r),a=n.minFilter;return n.minFilter===Hi&&(n.minFilter=Gn),new Eg(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}class ls extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tg={type:"move"};class pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=n.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new ls;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class Zl{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=n}clone(){return new Zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ag extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const mc=new F,wg=new F,Rg=new Ot;class Oi{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=mc.subVectors(i,n).cross(wg.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Rg.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new io,Do=new F;class Pf{constructor(t=new Oi,n=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=yi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],b=s[14],S=s[15];if(i[0].setComponents(c-r,d-l,m-p,S-f).normalize(),i[1].setComponents(c+r,d+l,m+p,S+f).normalize(),i[2].setComponents(c+o,d+h,m+g,S+y).normalize(),i[3].setComponents(c-o,d-h,m-g,S-y).normalize(),i[4].setComponents(c-a,d-u,m-_,S-b).normalize(),n===yi)i[5].setComponents(c+a,d+u,m+_,S+b).normalize();else if(n===ca)i[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cg extends gr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ua=new F,da=new F,bu=new Me,Fr=new ya,Uo=new io,gc=new F,Tu=new F;class Pg extends sn{constructor(t=new cn,n=new Cg){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)ua.fromBufferAttribute(n,s-1),da.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=ua.distanceTo(da);t.setAttribute("lineDistance",new Ei(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;bu.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(bu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),y=h.getX(_+1),b=Fo(this,t,Fr,c,f,y,_);b&&n.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Fo(this,t,Fr,c,_,m,g-1);f&&n.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=Fo(this,t,Fr,c,_,_+1,_);f&&n.push(f)}if(this.isLineLoop){const _=Fo(this,t,Fr,c,g-1,p,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fo(e,t,n,i,s,r,o){const a=e.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),n.distanceSqToSegment(ua,da,gc,Tu)>i)return;gc.applyMatrix4(e.matrixWorld);const l=t.ray.origin.distanceTo(gc);if(!(l<t.near||l>t.far))return{distance:l,point:Tu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}const Au=new F,wu=new F;class Lg extends Pg{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Au.fromBufferAttribute(n,s),wu.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Au.distanceTo(wu);t.setAttribute("lineDistance",new Ei(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ig extends gr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ru=new Me,xl=new ya,No=new io,Oo=new F;class ea extends sn{constructor(t=new cn,n=new Ig){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Ru.copy(s).invert(),xl.copy(t.ray).applyMatrix4(Ru);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=l.getX(g);Oo.fromBufferAttribute(u,m),Cu(Oo,m,c,s,t,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Oo.fromBufferAttribute(u,g),Cu(Oo,g,c,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Cu(e,t,n,i,s,r,o){const a=xl.distanceSqToPoint(e);if(a<n){const c=new F;xl.closestPointToPoint(e,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Lf extends nn{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class If extends nn{constructor(t,n,i=_s,s,r,o,a=Yn,c=Yn,l,h=jr){if(h!==jr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class er extends cn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=n/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const y=f*d-o;for(let b=0;b<l;b++){const S=b*u-r;g.push(S,-y,0),_.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){const b=y+l*f,S=y+l*(f+1),P=y+1+l*(f+1),w=y+1+l*f;p.push(b,S,w),p.push(S,P,w)}this.setIndex(p),this.setAttribute("position",new Ei(g,3)),this.setAttribute("normal",new Ei(_,3)),this.setAttribute("uv",new Ei(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.width,t.height,t.widthSegments,t.heightSegments)}}class Dg extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ug extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fg extends Rf{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Ng extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Pu=new Me;class Df{constructor(t,n,i=0,s=1/0){this.ray=new ya(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,n=!0,i=[]){return Ml(t,this,i,n),i.sort(Lu),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ml(t[s],this,i,n);return i.sort(Lu),i}}function Lu(e,t){return e.distance-t.distance}function Ml(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)Ml(r[o],t,n,!0)}}function Iu(e,t,n,i){const s=Og(i);switch(n){case pf:return e*t;case gf:return e*t;case _f:return e*t*2;case vf:return e*t/s.components*s.byteLength;case Wl:return e*t/s.components*s.byteLength;case xf:return e*t*2/s.components*s.byteLength;case Xl:return e*t*2/s.components*s.byteLength;case mf:return e*t*3/s.components*s.byteLength;case Wn:return e*t*4/s.components*s.byteLength;case Yl:return e*t*4/s.components*s.byteLength;case Ko:case Zo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $o:case Jo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jc:case Zc:return Math.max(e,16)*Math.max(t,8)/4;case qc:case Kc:return Math.max(e,8)*Math.max(t,8)/2;case $c:case Jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qo:case pl:case ml:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Mf:case gl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Og(e){switch(e){case bi:case uf:return{byteLength:1,components:1};case Yr:case df:case eo:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case _s:case Vl:case Mi:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uf(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Bg(e){const t=new WeakMap;function n(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(e.bindBuffer(l,a),u.length===0)e.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];e.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,l_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P_=`uniform bool receiveShadow;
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
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N_=`PhysicalMaterial material;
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
#endif`,O_=`struct PhysicalMaterial {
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
}`,B_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,K_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
}`,t2=`#define LAMBERT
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
}`,e2=`#define LAMBERT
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
}`,n2=`#define MATCAP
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
}`,i2=`#define MATCAP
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
}`,s2=`#define NORMAL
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
}`,r2=`#define NORMAL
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
}`,o2=`#define PHONG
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
}`,a2=`#define PHONG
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
}`,c2=`#define STANDARD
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
}`,l2=`#define STANDARD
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
}`,h2=`#define TOON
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
}`,u2=`#define TOON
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
}`,d2=`uniform float size;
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
}`,f2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 color;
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
}`,g2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Vg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:Yg,batching_pars_vertex:qg,batching_vertex:jg,begin_vertex:Kg,beginnormal_vertex:Zg,bsdfs:$g,iridescence_fragment:Jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:t_,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:r_,color_pars_vertex:o_,color_vertex:a_,common:c_,cube_uv_reflection_fragment:l_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:__,envmap_common_pars_fragment:v_,envmap_pars_fragment:x_,envmap_pars_vertex:M_,envmap_physical_pars_fragment:L_,envmap_vertex:y_,fog_vertex:S_,fog_pars_vertex:E_,fog_fragment:b_,fog_pars_fragment:T_,gradientmap_pars_fragment:A_,lightmap_pars_fragment:w_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:P_,lights_toon_fragment:I_,lights_toon_pars_fragment:D_,lights_phong_fragment:U_,lights_phong_pars_fragment:F_,lights_physical_fragment:N_,lights_physical_pars_fragment:O_,lights_fragment_begin:B_,lights_fragment_maps:k_,lights_fragment_end:z_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:H_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:W_,map_fragment:X_,map_pars_fragment:Y_,map_particle_fragment:q_,map_particle_pars_fragment:j_,metalnessmap_fragment:K_,metalnessmap_pars_fragment:Z_,morphinstance_vertex:$_,morphcolor_vertex:J_,morphnormal_vertex:Q_,morphtarget_pars_vertex:t1,morphtarget_vertex:e1,normal_fragment_begin:n1,normal_fragment_maps:i1,normal_pars_fragment:s1,normal_pars_vertex:r1,normal_vertex:o1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:u1,opaque_fragment:d1,packing:f1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:g1,dithering_pars_fragment:_1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:y1,shadowmap_vertex:S1,shadowmask_pars_fragment:E1,skinbase_vertex:b1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:w1,specularmap_fragment:R1,specularmap_pars_fragment:C1,tonemapping_fragment:P1,tonemapping_pars_fragment:L1,transmission_fragment:I1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:N1,worldpos_vertex:O1,background_vert:B1,background_frag:k1,backgroundCube_vert:z1,backgroundCube_frag:V1,cube_vert:H1,cube_frag:G1,depth_vert:W1,depth_frag:X1,distanceRGBA_vert:Y1,distanceRGBA_frag:q1,equirect_vert:j1,equirect_frag:K1,linedashed_vert:Z1,linedashed_frag:$1,meshbasic_vert:J1,meshbasic_frag:Q1,meshlambert_vert:t2,meshlambert_frag:e2,meshmatcap_vert:n2,meshmatcap_frag:i2,meshnormal_vert:s2,meshnormal_frag:r2,meshphong_vert:o2,meshphong_frag:a2,meshphysical_vert:c2,meshphysical_frag:l2,meshtoon_vert:h2,meshtoon_frag:u2,points_vert:d2,points_frag:f2,shadow_vert:p2,shadow_frag:m2,sprite_vert:g2,sprite_frag:_2},et={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ti={basic:{uniforms:tn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:tn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:tn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:tn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:tn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:tn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:tn([et.points,et.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:tn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:tn([et.common,et.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:tn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:tn([et.sprite,et.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:tn([et.common,et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:tn([et.lights,et.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ti.physical={uniforms:tn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Bo={r:0,b:0,g:0},ns=new jn,v2=new Me;function x2(e,t,n,i,s,r,o){const a=new Tt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?n:t).get(S)),S}function _(b){let S=!1;const P=g(b);P===null?f(a,c):P&&P.isColor&&(f(P,1),S=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(b,S){const P=g(S);P&&(P.isCubeTexture||P.mapping===Ma)?(h===void 0&&(h=new Xn(new so(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:tr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(S.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v2.makeRotationFromEuler(ns)),h.material.toneMapped=$t.getTransfer(P.colorSpace)!==re,(u!==P||d!==P.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,p=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Xn(new er(2,2),new vn({name:"BackgroundMaterial",uniforms:tr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$t.getTransfer(P.colorSpace)!==re,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,p=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,S){b.getRGB(Bo,wf(e)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,S,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:_,addToRenderList:m,dispose:y}}function M2(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(M,C,Y,N,H){let z=!1;const X=u(N,Y,C);r!==X&&(r=X,l(r.object)),z=p(M,N,Y,H),z&&g(M,N,Y,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(M,C,Y,N),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return e.createVertexArray()}function l(M){return e.bindVertexArray(M)}function h(M){return e.deleteVertexArray(M)}function u(M,C,Y){const N=Y.wireframe===!0;let H=i[M.id];H===void 0&&(H={},i[M.id]=H);let z=H[C.id];z===void 0&&(z={},H[C.id]=z);let X=z[N];return X===void 0&&(X=d(c()),z[N]=X),X}function d(M){const C=[],Y=[],N=[];for(let H=0;H<n;H++)C[H]=0,Y[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:Y,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,C,Y,N){const H=r.attributes,z=C.attributes;let X=0;const Z=Y.getAttributes();for(const V in Z)if(Z[V].location>=0){const lt=H[V];let gt=z[V];if(gt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),lt===void 0||lt.attribute!==gt||gt&&lt.data!==gt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(M,C,Y,N){const H={},z=C.attributes;let X=0;const Z=Y.getAttributes();for(const V in Z)if(Z[V].location>=0){let lt=z[V];lt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));const gt={};gt.attribute=lt,lt&&lt.data&&(gt.data=lt.data),H[V]=gt,X++}r.attributes=H,r.attributesNum=X,r.index=N}function _(){const M=r.newAttributes;for(let C=0,Y=M.length;C<Y;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const Y=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;Y[M]=1,N[M]===0&&(e.enableVertexAttribArray(M),N[M]=1),H[M]!==C&&(e.vertexAttribDivisor(M,C),H[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let Y=0,N=C.length;Y<N;Y++)C[Y]!==M[Y]&&(e.disableVertexAttribArray(Y),C[Y]=0)}function b(M,C,Y,N,H,z,X){X===!0?e.vertexAttribIPointer(M,C,Y,H,z):e.vertexAttribPointer(M,C,Y,N,H,z)}function S(M,C,Y,N){_();const H=N.attributes,z=Y.getAttributes(),X=C.defaultAttributeValues;for(const Z in z){const V=z[Z];if(V.location>=0){let nt=H[Z];if(nt===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){const lt=nt.normalized,gt=nt.itemSize,Ft=t.get(nt);if(Ft===void 0)continue;const ee=Ft.buffer,W=Ft.type,tt=Ft.bytesPerElement,_t=W===e.INT||W===e.UNSIGNED_INT||nt.gpuType===Vl;if(nt.isInterleavedBufferAttribute){const st=nt.data,Ct=st.stride,Qt=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)f(V.location+Lt,st.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Lt=0;Lt<V.locationSize;Lt++)b(V.location+Lt,gt/V.locationSize,W,lt,Ct*tt,(Qt+gt/V.locationSize*Lt)*tt,_t)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)f(V.location+st,nt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<V.locationSize;st++)m(V.location+st);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let st=0;st<V.locationSize;st++)b(V.location+st,gt/V.locationSize,W,lt,gt*tt,gt/V.locationSize*st*tt,_t)}}else if(X!==void 0){const lt=X[Z];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(V.location,lt);break;case 3:e.vertexAttrib3fv(V.location,lt);break;case 4:e.vertexAttrib4fv(V.location,lt);break;default:e.vertexAttrib1fv(V.location,lt)}}}}y()}function P(){L();for(const M in i){const C=i[M];for(const Y in C){const N=C[Y];for(const H in N)h(N[H].object),delete N[H];delete C[Y]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const Y in C){const N=C[Y];for(const H in N)h(N[H].object),delete N[H];delete C[Y]}delete i[M.id]}function A(M){for(const C in i){const Y=i[C];if(Y[M.id]===void 0)continue;const N=Y[M.id];for(const H in N)h(N[H].object),delete N[H];delete Y[M.id]}}function L(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function y2(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S2(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Wn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==bi&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mi&&!L)}function c(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:w}}function E2(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new Oi,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:i,b=y*4;let S=f.clippingState||null;c.value=S,S=h(g,d,b,p);for(let P=0;P!==b;++P)S[P]=n[P];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,S=p;b!==_;++b,S+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function b2(e){let t=new WeakMap;function n(o,a){return a===Gc?o.mapping=$s:a===Wc&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gc||a===Wc)if(t.has(o)){const c=t.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new bg(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ws=4,Du=[.125,.215,.35,.446,.526,.582],as=20,_c=new Fg,Uu=new Tt;let vc=null,xc=0,Mc=0,yc=!1;const rs=(1+Math.sqrt(5))/2,ks=1/rs,Fu=[new F(-rs,ks,0),new F(rs,ks,0),new F(-ks,0,rs),new F(ks,0,rs),new F(0,rs,-ks),new F(0,rs,ks),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],T2=new F;class Nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=T2}=r;vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,xc,Mc),this._renderer.xr.enabled=yc,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===$s||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:eo,format:Wn,colorSpace:Qs,depthBuffer:!1},s=Ou(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A2(r)),this._blurMaterial=w2(r,t,n)}return s}_compileMaterial(t){const n=new Xn(this._lodPlanes[0],t);this._renderer.compile(n,_c)}_sceneToCubeUV(t,n,i,s,r){const c=new Dn(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Uu),u.toneMapping=Wi,u.autoClear=!1;const g=new ha({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),_=new Xn(new so,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Uu),m=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const S=this._cubeSize;ko(s,b*S,y>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===$s||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ko(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,_c)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fu[(s-r-1)%Fu.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xn(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);const f=[];let y=0;for(let A=0;A<as;++A){const L=A/_,E=Math.exp(-L*L/2);f.push(E),A===0?y+=E:A<m&&(y+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const S=this._sizeLods[s],P=3*S*(s>b-Ws?s-b+Ws:0),w=4*(this._cubeSize-S);ko(n,P,w,3*S,2*S),c.setRenderTarget(n),c.render(u,_c)}}function A2(e){const t=[],n=[],i=[];let s=e;const r=e-Ws+1+Du.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Ws?c=Du[o-e+Ws-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),b=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,L=w>2?0:-1,E=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(E,_*g*w),b.set(d,m*g*w);const M=[w,w,w,w,w,w];S.set(M,f*g*w)}const P=new cn;P.setAttribute("position",new jt(y,_)),P.setAttribute("uv",new jt(b,m)),P.setAttribute("faceIndex",new jt(S,f)),t.push(P),s>Ws&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ou(e,t,n){const i=new vs(e,t,n);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ko(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function w2(e,t,n){const i=new Float32Array(as),s=new F(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Bu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ku(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function R2(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Gc||c===Wc,h=c===$s||c===Js;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Nu(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Nu(e)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function C2(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&ta("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P2(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],e.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let b=0,S=y.length;b<S;b+=3){const P=y[b+0],w=y[b+1],A=y[b+2];d.push(P,w,w,A,A,P)}}else if(g!==void 0){const y=g.array;_=g.version;for(let b=0,S=y.length/3-1;b<S;b+=3){const P=b+0,w=b+1,A=b+2;d.push(P,w,w,A,A,P)}}else return;const m=new(Sf(d)?Af:Tf)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function L2(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){e.drawElements(i,p,r,d*o),n.update(p,i,1)}function l(d,p,g){g!==0&&(e.drawElementsInstanced(i,p,r,d*o,g),n.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];n.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*_[y];n.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I2(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function D2(e,t,n){const i=new WeakMap,s=new Re;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let M=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let P=a.attributes.position.count*S,w=1;P>t.maxTextureSize&&(w=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*w*4*u),L=new Ef(A,P,w,u);L.type=Mi,L.needsUpdate=!0;const E=S*4;for(let C=0;C<u;C++){const Y=f[C],N=y[C],H=b[C],z=P*w*4*C;for(let X=0;X<Y.count;X++){const Z=X*E;g===!0&&(s.fromBufferAttribute(Y,X),A[z+Z+0]=s.x,A[z+Z+1]=s.y,A[z+Z+2]=s.z,A[z+Z+3]=0),_===!0&&(s.fromBufferAttribute(N,X),A[z+Z+4]=s.x,A[z+Z+5]=s.y,A[z+Z+6]=s.z,A[z+Z+7]=0),m===!0&&(s.fromBufferAttribute(H,X),A[z+Z+8]=s.x,A[z+Z+9]=s.y,A[z+Z+10]=s.z,A[z+Z+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new ce(P,w)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(e,"morphTargetBaseInfluence",_),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function U2(e,t,n,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}const Ff=new nn,zu=new If(1,1),Nf=new Ef,Of=new ag,Bf=new Cf,Vu=[],Hu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function _r(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Oe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Be(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Sa(e,t){let n=Hu[t];n===void 0&&(n=new Int32Array(t),Hu[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function F2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function N2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2fv(this.addr,t),Be(n,t)}}function O2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oe(n,t))return;e.uniform3fv(this.addr,t),Be(n,t)}}function B2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4fv(this.addr,t),Be(n,t)}}function k2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Xu.set(i),e.uniformMatrix2fv(this.addr,!1,Xu),Be(n,i)}}function z2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Wu.set(i),e.uniformMatrix3fv(this.addr,!1,Wu),Be(n,i)}}function V2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Be(n,t)}else{if(Oe(n,i))return;Gu.set(i),e.uniformMatrix4fv(this.addr,!1,Gu),Be(n,i)}}function H2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function G2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2iv(this.addr,t),Be(n,t)}}function W2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3iv(this.addr,t),Be(n,t)}}function X2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4iv(this.addr,t),Be(n,t)}}function Y2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function q2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2uiv(this.addr,t),Be(n,t)}}function j2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3uiv(this.addr,t),Be(n,t)}}function K2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4uiv(this.addr,t),Be(n,t)}}function Z2(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(zu.compareFunction=yf,r=zu):r=Ff,n.setTexture2D(t||r,s)}function $2(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Of,s)}function J2(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Bf,s)}function Q2(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Nf,s)}function tv(e){switch(e){case 5126:return F2;case 35664:return N2;case 35665:return O2;case 35666:return B2;case 35674:return k2;case 35675:return z2;case 35676:return V2;case 5124:case 35670:return H2;case 35667:case 35671:return G2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return Y2;case 36294:return q2;case 36295:return j2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}function ev(e,t){e.uniform1fv(this.addr,t)}function nv(e,t){const n=_r(t,this.size,2);e.uniform2fv(this.addr,n)}function iv(e,t){const n=_r(t,this.size,3);e.uniform3fv(this.addr,n)}function sv(e,t){const n=_r(t,this.size,4);e.uniform4fv(this.addr,n)}function rv(e,t){const n=_r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ov(e,t){const n=_r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function av(e,t){const n=_r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cv(e,t){e.uniform1iv(this.addr,t)}function lv(e,t){e.uniform2iv(this.addr,t)}function hv(e,t){e.uniform3iv(this.addr,t)}function uv(e,t){e.uniform4iv(this.addr,t)}function dv(e,t){e.uniform1uiv(this.addr,t)}function fv(e,t){e.uniform2uiv(this.addr,t)}function pv(e,t){e.uniform3uiv(this.addr,t)}function mv(e,t){e.uniform4uiv(this.addr,t)}function gv(e,t,n){const i=this.cache,s=t.length,r=Sa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Ff,r[o])}function _v(e,t,n){const i=this.cache,s=t.length,r=Sa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Of,r[o])}function vv(e,t,n){const i=this.cache,s=t.length,r=Sa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Bf,r[o])}function xv(e,t,n){const i=this.cache,s=t.length,r=Sa(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Nf,r[o])}function Mv(e){switch(e){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}class yv{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=tv(n.type)}}class Sv{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Mv(n.type)}}class Ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const Sc=/(\w+)(\])?(\[|\.)?/g;function Yu(e,t){e.seq.push(t),e.map[t.id]=t}function bv(e,t,n){const i=e.name,s=i.length;for(Sc.lastIndex=0;;){const r=Sc.exec(i),o=Sc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yu(n,l===void 0?new yv(a,e,t):new Sv(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Ev(a),Yu(n,u)),n=u}}}class na{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);bv(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function qu(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const Tv=37297;let Av=0;function wv(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const ju=new Ot;function Rv(e){$t._getMatrix(ju,$t.workingColorSpace,e);const t=`mat3( ${ju.elements.map(n=>n.toFixed(4))} )`;switch($t.getTransfer(e)){case aa:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ku(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+wv(e.getShaderSource(t),o)}else return s}function Cv(e,t){const n=Rv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Pv(e,t){let n;switch(t){case _0:n="Linear";break;case v0:n="Reinhard";break;case x0:n="Cineon";break;case M0:n="ACESFilmic";break;case S0:n="AgX";break;case E0:n="Neutral";break;case y0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const zo=new F;function Lv(){$t.getLuminanceCoefficients(zo);const e=zo.x.toFixed(4),t=zo.y.toFixed(4),n=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Dv(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Uv(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Br(e){return e!==""}function Zu(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(e){return e.replace(Fv,Ov)}const Nv=new Map;function Ov(e,t){let n=kt[t];if(n===void 0){const i=Nv.get(t);if(i!==void 0)n=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(n)}const Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(e){return e.replace(Bv,kv)}function kv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zv(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Zm?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Vv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case $s:case Js:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function Gv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function Wv(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Xv(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=zv(n),l=Vv(n),h=Hv(n),u=Gv(n),d=Wv(n),p=Iv(n),g=Dv(r),_=s.createProgram();let m,f,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Br).join(`
`),f.length>0&&(f+=`
`)):(m=[Qu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),f=[Qu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wi?"#define TONE_MAPPING":"",n.toneMapping!==Wi?kt.tonemapping_pars_fragment:"",n.toneMapping!==Wi?Pv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Cv("linearToOutputTexel",n.outputColorSpace),Lv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Br).join(`
`)),o=yl(o),o=Zu(o,n),o=$u(o,n),a=yl(a),a=Zu(a,n),a=$u(a,n),o=Ju(o),a=Ju(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",n.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=y+m+o,S=y+f+a,P=qu(s,s.VERTEX_SHADER,b),w=qu(s,s.FRAGMENT_SHADER,S);s.attachShader(_,P),s.attachShader(_,w),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(e.debug.checkShaderErrors){const Y=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(P).trim(),H=s.getShaderInfoLog(w).trim();let z=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,P,w);else{const Z=Ku(s,P,"vertex"),V=Ku(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+Z+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(N===""||H==="")&&(X=!1);X&&(C.diagnostics={runnable:z,programLog:Y,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(P),s.deleteShader(w),L=new na(s,_),E=Uv(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Tv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=w,this}let Yv=0;class qv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new jv(t),n.set(t,i)),i}}class jv{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}}function Kv(e,t,n,i,s,r,o){const a=new Kl,c=new qv,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,C,Y,N){const H=Y.fog,z=N.geometry,X=E.isMeshStandardMaterial?Y.environment:null,Z=(E.isMeshStandardMaterial?n:t).get(E.envMap||X),V=Z&&Z.mapping===Ma?Z.image.height:null,nt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=lt!==void 0?lt.length:0;let Ft=0;z.morphAttributes.position!==void 0&&(Ft=1),z.morphAttributes.normal!==void 0&&(Ft=2),z.morphAttributes.color!==void 0&&(Ft=3);let ee,W,tt,_t;if(nt){const se=ti[nt];ee=se.vertexShader,W=se.fragmentShader}else ee=E.vertexShader,W=E.fragmentShader,c.update(E),tt=c.getVertexShaderID(E),_t=c.getFragmentShaderID(E);const st=e.getRenderTarget(),Ct=e.state.buffers.depth.getReversed(),Qt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,Ae=!!E.map,me=!!E.matcap,Vt=!!Z,R=!!E.aoMap,An=!!E.lightMap,Xt=!!E.bumpMap,Ht=!!E.normalMap,bt=!!E.displacementMap,he=!!E.emissiveMap,Et=!!E.metalnessMap,T=!!E.roughnessMap,v=E.anisotropy>0,O=E.clearcoat>0,j=E.dispersion>0,$=E.iridescence>0,q=E.sheen>0,yt=E.transmission>0,rt=v&&!!E.anisotropyMap,ut=O&&!!E.clearcoatMap,Yt=O&&!!E.clearcoatNormalMap,Q=O&&!!E.clearcoatRoughnessMap,ft=$&&!!E.iridescenceMap,Pt=$&&!!E.iridescenceThicknessMap,Dt=q&&!!E.sheenColorMap,pt=q&&!!E.sheenRoughnessMap,Gt=!!E.specularMap,Bt=!!E.specularColorMap,le=!!E.specularIntensityMap,I=yt&&!!E.transmissionMap,ot=yt&&!!E.thicknessMap,G=!!E.gradientMap,K=!!E.alphaMap,ct=E.alphaTest>0,at=!!E.alphaHash,Nt=!!E.extensions;let Se=Wi;E.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=e.toneMapping);const Xe={shaderID:nt,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:W,defines:E.defines,customVertexShaderID:tt,customFragmentShaderID:_t,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&N.instanceColor!==null,instancingMorph:Qt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Qs,alphaToCoverage:!!E.alphaToCoverage,map:Ae,matcap:me,envMap:Vt,envMapMode:Vt&&Z.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:An,bumpMap:Xt,normalMap:Ht,displacementMap:d&&bt,emissiveMap:he,normalMapObjectSpace:Ht&&E.normalMapType===R0,normalMapTangentSpace:Ht&&E.normalMapType===w0,metalnessMap:Et,roughnessMap:T,anisotropy:v,anisotropyMap:rt,clearcoat:O,clearcoatMap:ut,clearcoatNormalMap:Yt,clearcoatRoughnessMap:Q,dispersion:j,iridescence:$,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:pt,specularMap:Gt,specularColorMap:Bt,specularIntensityMap:le,transmission:yt,transmissionMap:I,thicknessMap:ot,gradientMap:G,opaque:E.transparent===!1&&E.blending===Ys&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:at,combine:E.combine,mapUv:Ae&&_(E.map.channel),aoMapUv:R&&_(E.aoMap.channel),lightMapUv:An&&_(E.lightMap.channel),bumpMapUv:Xt&&_(E.bumpMap.channel),normalMapUv:Ht&&_(E.normalMap.channel),displacementMapUv:bt&&_(E.displacementMap.channel),emissiveMapUv:he&&_(E.emissiveMap.channel),metalnessMapUv:Et&&_(E.metalnessMap.channel),roughnessMapUv:T&&_(E.roughnessMap.channel),anisotropyMapUv:rt&&_(E.anisotropyMap.channel),clearcoatMapUv:ut&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(E.sheenRoughnessMap.channel),specularMapUv:Gt&&_(E.specularMap.channel),specularColorMapUv:Bt&&_(E.specularColorMap.channel),specularIntensityMapUv:le&&_(E.specularIntensityMap.channel),transmissionMapUv:I&&_(E.transmissionMap.channel),thicknessMapUv:ot&&_(E.thicknessMap.channel),alphaMapUv:K&&_(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ht||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ae||K),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&$t.getTransfer(E.map.colorSpace)===re,decodeVideoTextureEmissive:he&&E.emissiveMap.isVideoTexture===!0&&$t.getTransfer(E.emissiveMap.colorSpace)===re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ei,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function f(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)M.push(C),M.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(y(M,E),b(M,E),M.push(e.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function b(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){const M=g[E.type];let C;if(M){const Y=ti[M];C=Mg.clone(Y.uniforms)}else C=E.uniforms;return C}function P(E,M){let C;for(let Y=0,N=h.length;Y<N;Y++){const H=h[Y];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Xv(e,M,E,r),h.push(C)),C}function w(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function A(E){c.remove(E)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:P,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:L}}function Zv(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function $v(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function td(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ed(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,p,g,_,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):n.push(f)}function c(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):n.unshift(f)}function l(u,d){n.length>1&&n.sort(u||$v),i.length>1&&i.sort(d||td),s.length>1&&s.sort(d||td)}function h(){for(let u=t,d=e.length;u<d;u++){const p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Jv(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new ed,e.set(i,[o])):s>=r.length?(o=new ed,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qv(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new Tt};break;case"SpotLight":n={position:new F,direction:new F,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":n={color:new Tt,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function tx(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let ex=0;function nx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ix(e){const t=new Qv,n=tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,r=new Me,o=new Me;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,b=0,S=0,P=0,w=0,A=0;l.sort(nx);for(let E=0,M=l.length;E<M;E++){const C=l[E],Y=C.color,N=C.intensity,H=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=Y.r*N,u+=Y.g*N,d+=Y.b*N;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],N);A++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,V=n.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=X,p++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(Y).multiplyScalar(N),X.distance=H,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[_]=X;const Z=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,Z.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[_]=Z.matrix,C.castShadow){const V=n.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=z,S++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(Y).multiplyScalar(N),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const Z=C.shadow,V=n.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(N),X.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[f]=X,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==y||L.numPointShadows!==b||L.numSpotShadows!==S||L.numSpotMaps!==P||L.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=y,L.numPointShadows=b,L.numSpotShadows=S,L.numSpotMaps=P,L.numLightProbes=A,i.version=ex++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const b=l[f];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function nd(e){const t=new ix(e),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function c(h){t.setupView(n,h)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sx(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new nd(e),t.set(s,[a])):r>=o.length?(a=new nd(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function ax(e,t,n){let i=new Pf;const s=new ce,r=new ce,o=new Re,a=new Dg({depthPacking:A0}),c=new Ug,l={},h=n.maxTextureSize,u={[Yi]:ln,[ln]:Yi,[ei]:ei},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new cn;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let f=this.type;this.render=function(w,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=e.getRenderTarget(),M=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Gi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const N=f!==gi&&this.type===gi,H=f===gi&&this.type!==gi;for(let z=0,X=w.length;z<X;z++){const Z=w[z],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const nt=V.getFrameExtents();if(s.multiply(nt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y)),V.map===null||N===!0||H===!0){const gt=this.type!==gi?{minFilter:Yn,magFilter:Yn}:{};V.map!==null&&V.map.dispose(),V.map=new vs(s.x,s.y,gt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();const lt=V.getViewportCount();for(let gt=0;gt<lt;gt++){const Ft=V.getViewport(gt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),Y.viewport(o),V.updateMatrices(Z,gt),i=V.getFrustum(),S(A,L,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===gi&&y(V,L),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(E,M,C)};function y(w,A){const L=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vs(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(A,null,L,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(A,null,L,p,_,null)}function b(w,A,L,E){let M=null;const C=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?c:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const Y=M.uuid,N=A.uuid;let H=l[Y];H===void 0&&(H={},l[Y]=H);let z=H[N];z===void 0&&(z=M.clone(),H[N]=z,A.addEventListener("dispose",P)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,E===gi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const Y=e.properties.get(M);Y.light=L}return M}function S(w,A,L,E,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===gi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const N=t.update(w),H=w.material;if(Array.isArray(H)){const z=N.groups;for(let X=0,Z=z.length;X<Z;X++){const V=z[X],nt=H[V.materialIndex];if(nt&&nt.visible){const lt=b(w,nt,E,M);w.onBeforeShadow(e,w,A,L,N,lt,V),e.renderBufferDirect(L,null,N,lt,w,V),w.onAfterShadow(e,w,A,L,N,lt,V)}}}else if(H.visible){const z=b(w,H,E,M);w.onBeforeShadow(e,w,A,L,N,z,null),e.renderBufferDirect(L,null,N,z,w,null),w.onAfterShadow(e,w,A,L,N,z,null)}}const Y=w.children;for(let N=0,H=Y.length;N<H;N++)S(Y[N],A,L,E,M)}function P(w){w.target.removeEventListener("dispose",P);for(const L in l){const E=l[L],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const cx={[Nc]:Oc,[Bc]:Vc,[kc]:Hc,[Zs]:zc,[Oc]:Nc,[Vc]:Bc,[Hc]:kc,[zc]:Zs};function lx(e,t){function n(){let I=!1;const ot=new Re;let G=null;const K=new Re(0,0,0,0);return{setMask:function(ct){G!==ct&&!I&&(e.colorMask(ct,ct,ct,ct),G=ct)},setLocked:function(ct){I=ct},setClear:function(ct,at,Nt,Se,Xe){Xe===!0&&(ct*=Se,at*=Se,Nt*=Se),ot.set(ct,at,Nt,Se),K.equals(ot)===!1&&(e.clearColor(ct,at,Nt,Se),K.copy(ot))},reset:function(){I=!1,G=null,K.set(-1,0,0,0)}}}function i(){let I=!1,ot=!1,G=null,K=null,ct=null;return{setReversed:function(at){if(ot!==at){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),ot=at;const Se=ct;ct=null,this.setClear(Se)}},getReversed:function(){return ot},setTest:function(at){at?st(e.DEPTH_TEST):Ct(e.DEPTH_TEST)},setMask:function(at){G!==at&&!I&&(e.depthMask(at),G=at)},setFunc:function(at){if(ot&&(at=cx[at]),K!==at){switch(at){case Nc:e.depthFunc(e.NEVER);break;case Oc:e.depthFunc(e.ALWAYS);break;case Bc:e.depthFunc(e.LESS);break;case Zs:e.depthFunc(e.LEQUAL);break;case kc:e.depthFunc(e.EQUAL);break;case zc:e.depthFunc(e.GEQUAL);break;case Vc:e.depthFunc(e.GREATER);break;case Hc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}K=at}},setLocked:function(at){I=at},setClear:function(at){ct!==at&&(ot&&(at=1-at),e.clearDepth(at),ct=at)},reset:function(){I=!1,G=null,K=null,ct=null,ot=!1}}}function s(){let I=!1,ot=null,G=null,K=null,ct=null,at=null,Nt=null,Se=null,Xe=null;return{setTest:function(se){I||(se?st(e.STENCIL_TEST):Ct(e.STENCIL_TEST))},setMask:function(se){ot!==se&&!I&&(e.stencilMask(se),ot=se)},setFunc:function(se,On,hi){(G!==se||K!==On||ct!==hi)&&(e.stencilFunc(se,On,hi),G=se,K=On,ct=hi)},setOp:function(se,On,hi){(at!==se||Nt!==On||Se!==hi)&&(e.stencilOp(se,On,hi),at=se,Nt=On,Se=hi)},setLocked:function(se){I=se},setClear:function(se){Xe!==se&&(e.clearStencil(se),Xe=se)},reset:function(){I=!1,ot=null,G=null,K=null,ct=null,at=null,Nt=null,Se=null,Xe=null}}}const r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,b=null,S=null,P=null,w=null,A=new Tt(0,0,0),L=0,E=!1,M=null,C=null,Y=null,N=null,H=null;const z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=Z>=2);let nt=null,lt={};const gt=e.getParameter(e.SCISSOR_BOX),Ft=e.getParameter(e.VIEWPORT),ee=new Re().fromArray(gt),W=new Re().fromArray(Ft);function tt(I,ot,G,K){const ct=new Uint8Array(4),at=e.createTexture();e.bindTexture(I,at),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Nt=0;Nt<G;Nt++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(ot,0,e.RGBA,1,1,K,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(ot+Nt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return at}const _t={};_t[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),_t[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),_t[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(e.DEPTH_TEST),o.setFunc(Zs),Xt(!1),Ht(tu),st(e.CULL_FACE),R(Gi);function st(I){h[I]!==!0&&(e.enable(I),h[I]=!0)}function Ct(I){h[I]!==!1&&(e.disable(I),h[I]=!1)}function Qt(I,ot){return u[I]!==ot?(e.bindFramebuffer(I,ot),u[I]=ot,I===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ot),I===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ot),!0):!1}function Lt(I,ot){let G=p,K=!1;if(I){G=d.get(ot),G===void 0&&(G=[],d.set(ot,G));const ct=I.textures;if(G.length!==ct.length||G[0]!==e.COLOR_ATTACHMENT0){for(let at=0,Nt=ct.length;at<Nt;at++)G[at]=e.COLOR_ATTACHMENT0+at;G.length=ct.length,K=!0}}else G[0]!==e.BACK&&(G[0]=e.BACK,K=!0);K&&e.drawBuffers(G)}function Ae(I){return g!==I?(e.useProgram(I),g=I,!0):!1}const me={[os]:e.FUNC_ADD,[Jm]:e.FUNC_SUBTRACT,[Qm]:e.FUNC_REVERSE_SUBTRACT};me[t0]=e.MIN,me[e0]=e.MAX;const Vt={[n0]:e.ZERO,[i0]:e.ONE,[s0]:e.SRC_COLOR,[Uc]:e.SRC_ALPHA,[h0]:e.SRC_ALPHA_SATURATE,[c0]:e.DST_COLOR,[o0]:e.DST_ALPHA,[r0]:e.ONE_MINUS_SRC_COLOR,[Fc]:e.ONE_MINUS_SRC_ALPHA,[l0]:e.ONE_MINUS_DST_COLOR,[a0]:e.ONE_MINUS_DST_ALPHA,[u0]:e.CONSTANT_COLOR,[d0]:e.ONE_MINUS_CONSTANT_COLOR,[f0]:e.CONSTANT_ALPHA,[p0]:e.ONE_MINUS_CONSTANT_ALPHA};function R(I,ot,G,K,ct,at,Nt,Se,Xe,se){if(I===Gi){_===!0&&(Ct(e.BLEND),_=!1);return}if(_===!1&&(st(e.BLEND),_=!0),I!==$m){if(I!==m||se!==E){if((f!==os||S!==os)&&(e.blendEquation(e.FUNC_ADD),f=os,S=os),se)switch(I){case Ys:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vi:e.blendFunc(e.ONE,e.ONE);break;case eu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case nu:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case eu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case nu:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,b=null,P=null,w=null,A.set(0,0,0),L=0,m=I,E=se}return}ct=ct||ot,at=at||G,Nt=Nt||K,(ot!==f||ct!==S)&&(e.blendEquationSeparate(me[ot],me[ct]),f=ot,S=ct),(G!==y||K!==b||at!==P||Nt!==w)&&(e.blendFuncSeparate(Vt[G],Vt[K],Vt[at],Vt[Nt]),y=G,b=K,P=at,w=Nt),(Se.equals(A)===!1||Xe!==L)&&(e.blendColor(Se.r,Se.g,Se.b,Xe),A.copy(Se),L=Xe),m=I,E=!1}function An(I,ot){I.side===ei?Ct(e.CULL_FACE):st(e.CULL_FACE);let G=I.side===ln;ot&&(G=!G),Xt(G),I.blending===Ys&&I.transparent===!1?R(Gi):R(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;a.setTest(K),K&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(e.SAMPLE_ALPHA_TO_COVERAGE):Ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){M!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),M=I)}function Ht(I){I!==jm?(st(e.CULL_FACE),I!==C&&(I===tu?e.cullFace(e.BACK):I===Km?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ct(e.CULL_FACE),C=I}function bt(I){I!==Y&&(X&&e.lineWidth(I),Y=I)}function he(I,ot,G){I?(st(e.POLYGON_OFFSET_FILL),(N!==ot||H!==G)&&(e.polygonOffset(ot,G),N=ot,H=G)):Ct(e.POLYGON_OFFSET_FILL)}function Et(I){I?st(e.SCISSOR_TEST):Ct(e.SCISSOR_TEST)}function T(I){I===void 0&&(I=e.TEXTURE0+z-1),nt!==I&&(e.activeTexture(I),nt=I)}function v(I,ot,G){G===void 0&&(nt===null?G=e.TEXTURE0+z-1:G=nt);let K=lt[G];K===void 0&&(K={type:void 0,texture:void 0},lt[G]=K),(K.type!==I||K.texture!==ot)&&(nt!==G&&(e.activeTexture(G),nt=G),e.bindTexture(I,ot||_t[I]),K.type=I,K.texture=ot)}function O(){const I=lt[nt];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(I){ee.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function pt(I){W.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),W.copy(I))}function Gt(I,ot){let G=l.get(ot);G===void 0&&(G=new WeakMap,l.set(ot,G));let K=G.get(I);K===void 0&&(K=e.getUniformBlockIndex(ot,I.name),G.set(I,K))}function Bt(I,ot){const K=l.get(ot).get(I);c.get(ot)!==K&&(e.uniformBlockBinding(ot,K,I.__bindingPointIndex),c.set(ot,K))}function le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},nt=null,lt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,b=null,S=null,P=null,w=null,A=new Tt(0,0,0),L=0,E=!1,M=null,C=null,Y=null,N=null,H=null,ee.set(0,0,e.canvas.width,e.canvas.height),W.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Ct,bindFramebuffer:Qt,drawBuffers:Lt,useProgram:Ae,setBlending:R,setMaterial:An,setFlipSided:Xt,setCullFace:Ht,setLineWidth:bt,setPolygonOffset:he,setScissorTest:Et,activeTexture:T,bindTexture:v,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:$,texImage2D:ft,texImage3D:Pt,updateUBOMapping:Gt,uniformBlockBinding:Bt,texStorage2D:Yt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ut,scissor:Dt,viewport:pt,reset:le}}function hx(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):la("canvas")}function _(T,v,O){let j=1;const $=Et(T);if(($.width>O||$.height>O)&&(j=O/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor(j*$.width),yt=Math.floor(j*$.height);u===void 0&&(u=g(q,yt));const rt=v?g(q,yt):u;return rt.width=q,rt.height=yt,rt.getContext("2d").drawImage(T,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+yt+")."),rt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){e.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(T,v,O,j,$=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=v;if(v===e.RED&&(O===e.FLOAT&&(q=e.R32F),O===e.HALF_FLOAT&&(q=e.R16F),O===e.UNSIGNED_BYTE&&(q=e.R8)),v===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.R8UI),O===e.UNSIGNED_SHORT&&(q=e.R16UI),O===e.UNSIGNED_INT&&(q=e.R32UI),O===e.BYTE&&(q=e.R8I),O===e.SHORT&&(q=e.R16I),O===e.INT&&(q=e.R32I)),v===e.RG&&(O===e.FLOAT&&(q=e.RG32F),O===e.HALF_FLOAT&&(q=e.RG16F),O===e.UNSIGNED_BYTE&&(q=e.RG8)),v===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RG8UI),O===e.UNSIGNED_SHORT&&(q=e.RG16UI),O===e.UNSIGNED_INT&&(q=e.RG32UI),O===e.BYTE&&(q=e.RG8I),O===e.SHORT&&(q=e.RG16I),O===e.INT&&(q=e.RG32I)),v===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGB8UI),O===e.UNSIGNED_SHORT&&(q=e.RGB16UI),O===e.UNSIGNED_INT&&(q=e.RGB32UI),O===e.BYTE&&(q=e.RGB8I),O===e.SHORT&&(q=e.RGB16I),O===e.INT&&(q=e.RGB32I)),v===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),O===e.UNSIGNED_INT&&(q=e.RGBA32UI),O===e.BYTE&&(q=e.RGBA8I),O===e.SHORT&&(q=e.RGBA16I),O===e.INT&&(q=e.RGBA32I)),v===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),v===e.RGBA){const yt=$?aa:$t.getTransfer(j);O===e.FLOAT&&(q=e.RGBA32F),O===e.HALF_FLOAT&&(q=e.RGBA16F),O===e.UNSIGNED_BYTE&&(q=yt===re?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function S(T,v){let O;return T?v===null||v===_s||v===qr?O=e.DEPTH24_STENCIL8:v===Mi?O=e.DEPTH32F_STENCIL8:v===Yr&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_s||v===qr?O=e.DEPTH_COMPONENT24:v===Mi?O=e.DEPTH_COMPONENT32F:v===Yr&&(O=e.DEPTH_COMPONENT16),O}function P(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Yn&&T.minFilter!==Gn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function w(T){const v=T.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&h.delete(v)}function A(T){const v=T.target;v.removeEventListener("dispose",A),M(v)}function L(T){const v=i.get(T);if(v.__webglInit===void 0)return;const O=T.source,j=d.get(O);if(j){const $=j[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(T),Object.keys(j).length===0&&d.delete(O)}i.remove(T)}function E(T){const v=i.get(T);e.deleteTexture(v.__webglTexture);const O=T.source,j=d.get(O);delete j[v.__cacheKey],o.memory.textures--}function M(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let $=0;$<v.__webglFramebuffer[j].length;$++)e.deleteFramebuffer(v.__webglFramebuffer[j][$]);else e.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)e.deleteFramebuffer(v.__webglFramebuffer[j]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,$=O.length;j<$;j++){const q=i.get(O[j]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(O[j])}i.remove(T)}let C=0;function Y(){C=0}function N(){const T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function H(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function z(T,v){const O=i.get(T);if(T.isVideoTexture&&bt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,T,v);return}}n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+v)}function X(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){W(O,T,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+v)}function Z(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){W(O,T,v);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+v)}function V(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){tt(O,T,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+v)}const nt={[Xc]:e.REPEAT,[cs]:e.CLAMP_TO_EDGE,[Yc]:e.MIRRORED_REPEAT},lt={[Yn]:e.NEAREST,[b0]:e.NEAREST_MIPMAP_NEAREST,[go]:e.NEAREST_MIPMAP_LINEAR,[Gn]:e.LINEAR,[ja]:e.LINEAR_MIPMAP_NEAREST,[Hi]:e.LINEAR_MIPMAP_LINEAR},gt={[C0]:e.NEVER,[F0]:e.ALWAYS,[P0]:e.LESS,[yf]:e.LEQUAL,[L0]:e.EQUAL,[U0]:e.GEQUAL,[I0]:e.GREATER,[D0]:e.NOTEQUAL};function Ft(T,v){if(v.type===Mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Gn||v.magFilter===ja||v.magFilter===go||v.magFilter===Hi||v.minFilter===Gn||v.minFilter===ja||v.minFilter===go||v.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,nt[v.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,nt[v.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,nt[v.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,lt[v.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,lt[v.minFilter]),v.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yn||v.minFilter!==go&&v.minFilter!==Hi||v.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ee(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",w));const j=v.source;let $=d.get(j);$===void 0&&($={},d.set(j,$));const q=H(v);if(q!==T.__cacheKey){$[q]===void 0&&($[q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[q].usedTimes++;const yt=$[T.__cacheKey];yt!==void 0&&($[T.__cacheKey].usedTimes--,yt.usedTimes===0&&E(v)),T.__cacheKey=q,T.__webglTexture=$[q].texture}return O}function W(T,v,O){let j=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=e.TEXTURE_3D);const $=ee(T,v),q=v.source;n.bindTexture(j,T.__webglTexture,e.TEXTURE0+O);const yt=i.get(q);if(q.version!==yt.__version||$===!0){n.activeTexture(e.TEXTURE0+O);const rt=$t.getPrimaries($t.workingColorSpace),ut=v.colorSpace===ki?null:$t.getPrimaries(v.colorSpace),Yt=v.colorSpace===ki||rt===ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Q=_(v.image,!1,s.maxTextureSize);Q=he(v,Q);const ft=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type);let Dt=b(v.internalFormat,ft,Pt,v.colorSpace,v.isVideoTexture);Ft(j,v);let pt;const Gt=v.mipmaps,Bt=v.isVideoTexture!==!0,le=yt.__version===void 0||$===!0,I=q.dataReady,ot=P(v,Q);if(v.isDepthTexture)Dt=S(v.format===Kr,v.type),le&&(Bt?n.texStorage2D(e.TEXTURE_2D,1,Dt,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,Dt,Q.width,Q.height,0,ft,Pt,null));else if(v.isDataTexture)if(Gt.length>0){Bt&&le&&n.texStorage2D(e.TEXTURE_2D,ot,Dt,Gt[0].width,Gt[0].height);for(let G=0,K=Gt.length;G<K;G++)pt=Gt[G],Bt?I&&n.texSubImage2D(e.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,Pt,pt.data):n.texImage2D(e.TEXTURE_2D,G,Dt,pt.width,pt.height,0,ft,Pt,pt.data);v.generateMipmaps=!1}else Bt?(le&&n.texStorage2D(e.TEXTURE_2D,ot,Dt,Q.width,Q.height),I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,Pt,Q.data)):n.texImage2D(e.TEXTURE_2D,0,Dt,Q.width,Q.height,0,ft,Pt,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Bt&&le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,Dt,Gt[0].width,Gt[0].height,Q.depth);for(let G=0,K=Gt.length;G<K;G++)if(pt=Gt[G],v.format!==Wn)if(ft!==null)if(Bt){if(I)if(v.layerUpdates.size>0){const ct=Iu(pt.width,pt.height,v.format,v.type);for(const at of v.layerUpdates){const Nt=pt.data.subarray(at*ct/pt.data.BYTES_PER_ELEMENT,(at+1)*ct/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,G,0,0,at,pt.width,pt.height,1,ft,Nt)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,G,Dt,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,Pt,pt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,G,Dt,pt.width,pt.height,Q.depth,0,ft,Pt,pt.data)}else{Bt&&le&&n.texStorage2D(e.TEXTURE_2D,ot,Dt,Gt[0].width,Gt[0].height);for(let G=0,K=Gt.length;G<K;G++)pt=Gt[G],v.format!==Wn?ft!==null?Bt?I&&n.compressedTexSubImage2D(e.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,pt.data):n.compressedTexImage2D(e.TEXTURE_2D,G,Dt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&n.texSubImage2D(e.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,Pt,pt.data):n.texImage2D(e.TEXTURE_2D,G,Dt,pt.width,pt.height,0,ft,Pt,pt.data)}else if(v.isDataArrayTexture)if(Bt){if(le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,Dt,Q.width,Q.height,Q.depth),I)if(v.layerUpdates.size>0){const G=Iu(Q.width,Q.height,v.format,v.type);for(const K of v.layerUpdates){const ct=Q.data.subarray(K*G/Q.data.BYTES_PER_ELEMENT,(K+1)*G/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,ft,Pt,ct)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Pt,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Dt,Q.width,Q.height,Q.depth,0,ft,Pt,Q.data);else if(v.isData3DTexture)Bt?(le&&n.texStorage3D(e.TEXTURE_3D,ot,Dt,Q.width,Q.height,Q.depth),I&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Pt,Q.data)):n.texImage3D(e.TEXTURE_3D,0,Dt,Q.width,Q.height,Q.depth,0,ft,Pt,Q.data);else if(v.isFramebufferTexture){if(le)if(Bt)n.texStorage2D(e.TEXTURE_2D,ot,Dt,Q.width,Q.height);else{let G=Q.width,K=Q.height;for(let ct=0;ct<ot;ct++)n.texImage2D(e.TEXTURE_2D,ct,Dt,G,K,0,ft,Pt,null),G>>=1,K>>=1}}else if(Gt.length>0){if(Bt&&le){const G=Et(Gt[0]);n.texStorage2D(e.TEXTURE_2D,ot,Dt,G.width,G.height)}for(let G=0,K=Gt.length;G<K;G++)pt=Gt[G],Bt?I&&n.texSubImage2D(e.TEXTURE_2D,G,0,0,ft,Pt,pt):n.texImage2D(e.TEXTURE_2D,G,Dt,ft,Pt,pt);v.generateMipmaps=!1}else if(Bt){if(le){const G=Et(Q);n.texStorage2D(e.TEXTURE_2D,ot,Dt,G.width,G.height)}I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ft,Pt,Q)}else n.texImage2D(e.TEXTURE_2D,0,Dt,ft,Pt,Q);m(v)&&f(j),yt.__version=q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,O){if(v.image.length!==6)return;const j=ee(T,v),$=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+O);const q=i.get($);if($.version!==q.__version||j===!0){n.activeTexture(e.TEXTURE0+O);const yt=$t.getPrimaries($t.workingColorSpace),rt=v.colorSpace===ki?null:$t.getPrimaries(v.colorSpace),ut=v.colorSpace===ki||yt===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Yt=v.isCompressedTexture||v.image[0].isCompressedTexture,Q=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!Yt&&!Q?ft[K]=_(v.image[K],!0,s.maxCubemapSize):ft[K]=Q?v.image[K].image:v.image[K],ft[K]=he(v,ft[K]);const Pt=ft[0],Dt=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),Gt=b(v.internalFormat,Dt,pt,v.colorSpace),Bt=v.isVideoTexture!==!0,le=q.__version===void 0||j===!0,I=$.dataReady;let ot=P(v,Pt);Ft(e.TEXTURE_CUBE_MAP,v);let G;if(Yt){Bt&&le&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ot,Gt,Pt.width,Pt.height);for(let K=0;K<6;K++){G=ft[K].mipmaps;for(let ct=0;ct<G.length;ct++){const at=G[ct];v.format!==Wn?Dt!==null?Bt?I&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,at.width,at.height,Dt,at.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,at.width,at.height,Dt,pt,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,at.width,at.height,0,Dt,pt,at.data)}}}else{if(G=v.mipmaps,Bt&&le){G.length>0&&ot++;const K=Et(ft[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ot,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Bt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Dt,pt,ft[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,ft[K].width,ft[K].height,0,Dt,pt,ft[K].data);for(let ct=0;ct<G.length;ct++){const Nt=G[ct].image[K].image;Bt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Nt.width,Nt.height,Dt,pt,Nt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,Nt.width,Nt.height,0,Dt,pt,Nt.data)}}else{Bt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,pt,ft[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,Dt,pt,ft[K]);for(let ct=0;ct<G.length;ct++){const at=G[ct];Bt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Dt,pt,at.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,Dt,pt,at.image[K])}}}m(v)&&f(e.TEXTURE_CUBE_MAP),q.__version=$.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function _t(T,v,O,j,$,q){const yt=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),ut=b(O.internalFormat,yt,rt,O.colorSpace),Yt=i.get(v),Q=i.get(O);if(Q.__renderTarget=v,!Yt.__hasExternalTextures){const ft=Math.max(1,v.width>>q),Pt=Math.max(1,v.height>>q);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,q,ut,ft,Pt,v.depth,0,yt,rt,null):n.texImage2D($,q,ut,ft,Pt,0,yt,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),Ht(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,$,Q.__webglTexture,0,Xt(v)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,$,Q.__webglTexture,q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function st(T,v,O){if(e.bindRenderbuffer(e.RENDERBUFFER,T),v.depthBuffer){const j=v.depthTexture,$=j&&j.isDepthTexture?j.type:null,q=S(v.stencilBuffer,$),yt=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=Xt(v);Ht(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt,q,v.width,v.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,q,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,q,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,yt,e.RENDERBUFFER,T)}else{const j=v.textures;for(let $=0;$<j.length;$++){const q=j[$],yt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),ut=b(q.internalFormat,yt,rt,q.colorSpace),Yt=Xt(v);O&&Ht(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Yt,ut,v.width,v.height):Ht(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Yt,ut,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,ut,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ct(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),z(v.depthTexture,0);const $=j.__webglTexture,q=Xt(v);if(v.depthTexture.format===jr)Ht(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(v.depthTexture.format===Kr)Ht(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Qt(T){const v=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=j}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ct(v.__webglFramebuffer,T)}else if(O){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=e.createRenderbuffer(),st(v.__webglDepthbuffer[j],T,!1);else{const $=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,q)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),st(v.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,$)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Lt(T,v,O){const j=i.get(T);v!==void 0&&_t(j.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Qt(T)}function Ae(T){const v=T.texture,O=i.get(T),j=i.get(v);T.addEventListener("dispose",A);const $=T.textures,q=T.isWebGLCubeRenderTarget===!0,yt=$.length>1;if(yt||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=v.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let ut=0;ut<v.mipmaps.length;ut++)O.__webglFramebuffer[rt][ut]=e.createFramebuffer()}else O.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)O.__webglFramebuffer[rt]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(yt)for(let rt=0,ut=$.length;rt<ut;rt++){const Yt=i.get($[rt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&Ht(T)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){const ut=$[rt];O.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);const Yt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),ft=b(ut.internalFormat,Yt,Q,ut.colorSpace,T.isXRRenderTarget===!0),Pt=Xt(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pt,ft,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),st(O.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(e.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)_t(O.__webglFramebuffer[rt][ut],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ut);else _t(O.__webglFramebuffer[rt],T,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(v)&&f(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(yt){for(let rt=0,ut=$.length;rt<ut;rt++){const Yt=$[rt],Q=i.get(Yt);n.bindTexture(e.TEXTURE_2D,Q.__webglTexture),Ft(e.TEXTURE_2D,Yt),_t(O.__webglFramebuffer,T,Yt,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,0),m(Yt)&&f(e.TEXTURE_2D)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(rt=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,j.__webglTexture),Ft(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)_t(O.__webglFramebuffer[ut],T,v,e.COLOR_ATTACHMENT0,rt,ut);else _t(O.__webglFramebuffer,T,v,e.COLOR_ATTACHMENT0,rt,0);m(v)&&f(rt),n.unbindTexture()}T.depthBuffer&&Qt(T)}function me(T){const v=T.textures;for(let O=0,j=v.length;O<j;O++){const $=v[O];if(m($)){const q=y(T),yt=i.get($).__webglTexture;n.bindTexture(q,yt),f(q),n.unbindTexture()}}}const Vt=[],R=[];function An(T){if(T.samples>0){if(Ht(T)===!1){const v=T.textures,O=T.width,j=T.height;let $=e.COLOR_BUFFER_BIT;const q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=i.get(T),rt=v.length>1;if(rt)for(let ut=0;ut<v.length;ut++)n.bindFramebuffer(e.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,yt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ut=0;ut<v.length;ut++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Yt=i.get(v[ut]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Yt,0)}e.blitFramebuffer(0,0,O,j,0,0,O,j,$,e.NEAREST),c===!0&&(Vt.length=0,R.length=0,Vt.push(e.COLOR_ATTACHMENT0+ut),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Vt.push(q),R.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,R)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Vt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let ut=0;ut<v.length;ut++){n.bindFramebuffer(e.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Yt=i.get(v[ut]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,yt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,Yt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function Xt(T){return Math.min(s.maxSamples,T.samples)}function Ht(T){const v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function he(T,v){const O=T.colorSpace,j=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Qs&&O!==ki&&($t.getTransfer(O)===re?(j!==Wn||$!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Et(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=Y,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Lt,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ht}function ux(e,t){function n(i,s=ki){let r;const o=$t.getTransfer(s);if(i===bi)return e.UNSIGNED_BYTE;if(i===Hl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return e.BYTE;if(i===df)return e.SHORT;if(i===Yr)return e.UNSIGNED_SHORT;if(i===Vl)return e.INT;if(i===_s)return e.UNSIGNED_INT;if(i===Mi)return e.FLOAT;if(i===eo)return e.HALF_FLOAT;if(i===pf)return e.ALPHA;if(i===mf)return e.RGB;if(i===Wn)return e.RGBA;if(i===gf)return e.LUMINANCE;if(i===_f)return e.LUMINANCE_ALPHA;if(i===jr)return e.DEPTH_COMPONENT;if(i===Kr)return e.DEPTH_STENCIL;if(i===vf)return e.RED;if(i===Wl)return e.RED_INTEGER;if(i===xf)return e.RG;if(i===Xl)return e.RG_INTEGER;if(i===Yl)return e.RGBA_INTEGER;if(i===Ko||i===Zo||i===$o||i===Jo)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===jc||i===Kc||i===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Jc)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===dl||i===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===al)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qo||i===pl||i===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qo)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mf||i===gl||i===_l||i===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new nn,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new vn({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xn(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends fr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=new px,m=n.getContextAttributes();let f=null,y=null;const b=[],S=[],P=new ce;let w=null;const A=new Dn;A.viewport=new Re;const L=new Dn;L.viewport=new Re;const E=[A,L],M=new Ng;let C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=b[W];return tt===void 0&&(tt=new pc,b[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=b[W];return tt===void 0&&(tt=new pc,b[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=b[W];return tt===void 0&&(tt=new pc,b[W]=tt),tt.getHandSpace()};function N(W){const tt=S.indexOf(W.inputSource);if(tt===-1)return;const _t=b[tt];_t!==void 0&&(_t.update(W.inputSource,W.frame,l||o),_t.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",z);for(let W=0;W<b.length;W++){const tt=S[W];tt!==null&&(S[W]=null,b[W].disconnect(tt))}C=null,Y=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,st=null,Ct=null;m.depth&&(Ct=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_t=m.stencil?Kr:jr,st=m.stencil?qr:_s);const Qt={colorFormat:n.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new vs(d.textureWidth,d.textureHeight,{format:Wn,type:bi,depthTexture:new If(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new vs(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(W){for(let tt=0;tt<W.removed.length;tt++){const _t=W.removed[tt],st=S.indexOf(_t);st>=0&&(S[st]=null,b[st].disconnect(_t))}for(let tt=0;tt<W.added.length;tt++){const _t=W.added[tt];let st=S.indexOf(_t);if(st===-1){for(let Qt=0;Qt<b.length;Qt++)if(Qt>=S.length){S.push(_t),st=Qt;break}else if(S[Qt]===null){S[Qt]=_t,st=Qt;break}if(st===-1)break}const Ct=b[st];Ct&&Ct.connect(_t)}}const X=new F,Z=new F;function V(W,tt,_t){X.setFromMatrixPosition(tt.matrixWorld),Z.setFromMatrixPosition(_t.matrixWorld);const st=X.distanceTo(Z),Ct=tt.projectionMatrix.elements,Qt=_t.projectionMatrix.elements,Lt=Ct[14]/(Ct[10]-1),Ae=Ct[14]/(Ct[10]+1),me=(Ct[9]+1)/Ct[5],Vt=(Ct[9]-1)/Ct[5],R=(Ct[8]-1)/Ct[0],An=(Qt[8]+1)/Qt[0],Xt=Lt*R,Ht=Lt*An,bt=st/(-R+An),he=bt*-R;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(he),W.translateZ(bt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ct[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Et=Lt+bt,T=Ae+bt,v=Xt-he,O=Ht+(st-he),j=me*Ae/T*Et,$=Vt*Ae/T*Et;W.projectionMatrix.makePerspective(v,O,j,$,Et,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function nt(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,_t=W.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),M.near=L.near=A.near=tt,M.far=L.far=A.far=_t,(C!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,Y=M.far),A.layers.mask=W.layers.mask|2,L.layers.mask=W.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const st=W.parent,Ct=M.cameras;nt(M,st);for(let Qt=0;Qt<Ct.length;Qt++)nt(Ct[Qt],st);Ct.length===2?V(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),lt(W,M,st)};function lt(W,tt,_t){_t===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(_t.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let gt=null;function Ft(W,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let st=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let Lt=0;Lt<_t.length;Lt++){const Ae=_t[Lt];let me=null;if(p!==null)me=p.getViewport(Ae);else{const R=u.getViewSubImage(d,Ae);me=R.viewport,Lt===0&&(t.setRenderTargetTextures(y,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(y))}let Vt=E[Lt];Vt===void 0&&(Vt=new Dn,Vt.layers.enable(Lt),Vt.viewport=new Re,E[Lt]=Vt),Vt.matrix.fromArray(Ae.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ae.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(me.x,me.y,me.width,me.height),Lt===0&&(M.matrix.copy(Vt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Vt)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Lt=u.getDepthInformation(_t[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let _t=0;_t<b.length;_t++){const st=S[_t],Ct=b[_t];st!==null&&Ct!==void 0&&Ct.update(st,tt,l||o)}gt&&gt(W,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const ee=new Uf;ee.setAnimationLoop(Ft),this.setAnimationLoop=function(W){gt=W},this.dispose=function(){}}}const is=new jn,gx=new Me;function _x(e,t){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,wf(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,b,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),b=y.envMap,S=y.envMapRotation;b&&(m.envMap.value=b,is.copy(S),is.x*=-1,is.y*=-1,is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(is)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vx(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const S=b.program;i.uniformBlockBinding(y,S)}function l(y,b){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(y,P);const w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const b=u();y.__bindingPointIndex=b;const S=e.createBuffer(),P=y.__size,w=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,P,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,S),S}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=s[y.id],S=y.uniforms,P=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,A=S.length;w<A;w++){const L=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,M=L.length;E<M;E++){const C=L[E];if(p(C,w,E,P)===!0){const Y=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let z=0;z<N.length;z++){const X=N[z],Z=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,Y+H,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,b,S,P){const w=y.value,A=b+"_"+S;if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:P[A]=w.clone(),!0;{const L=P[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const b=y.uniforms;let S=0;const P=16;for(let A=0,L=b.length;A<L;A++){const E=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,C=E.length;M<C;M++){const Y=E[M],N=Array.isArray(Y.value)?Y.value:[Y.value];for(let H=0,z=N.length;H<z;H++){const X=N[H],Z=_(X),V=S%P,nt=V%Z.boundary,lt=V+nt;S+=nt,lt!==0&&P-lt<Z.storage&&(S+=P-lt),Y.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=Z.storage}}}const w=S%P;return w>0&&(S+=P-w),y.__size=S,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const y in s)e.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class xx{constructor(t={}){const{canvas:n=J0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const y=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let P=!1;this._outputColorSpace=an;let w=0,A=0,L=null,E=-1,M=null;const C=new Re,Y=new Re;let N=null;const H=new Tt(0);let z=0,X=n.width,Z=n.height,V=1,nt=null,lt=null;const gt=new Re(0,0,X,Z),Ft=new Re(0,0,X,Z);let ee=!1;const W=new Pf;let tt=!1,_t=!1;const st=new Me,Ct=new Me,Qt=new F,Lt=new Re,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Vt(){return L===null?V:1}let R=i;function An(x,D){return n.getContext(x,D)}try{const x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zl}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",ct,!1),n.addEventListener("webglcontextcreationerror",at,!1),R===null){const D="webgl2";if(R=An(D,x),R===null)throw An(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Xt,Ht,bt,he,Et,T,v,O,j,$,q,yt,rt,ut,Yt,Q,ft,Pt,Dt,pt,Gt,Bt,le,I;function ot(){Xt=new C2(R),Xt.init(),Bt=new ux(R,Xt),Ht=new S2(R,Xt,t,Bt),bt=new lx(R,Xt),Ht.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),he=new I2(R),Et=new Zv,T=new hx(R,Xt,bt,Et,Ht,Bt,he),v=new b2(S),O=new R2(S),j=new Bg(R),le=new M2(R,j),$=new P2(R,j,he,le),q=new U2(R,$,j,he),Dt=new D2(R,Ht,T),Q=new E2(Et),yt=new Kv(S,v,O,Xt,Ht,le,Q),rt=new _x(S,Et),ut=new Jv,Yt=new sx(Xt),Pt=new x2(S,v,O,bt,q,p,c),ft=new ax(S,q,Ht),I=new vx(R,he,Ht,bt),pt=new y2(R,Xt,he),Gt=new L2(R,Xt,he),he.programs=yt.programs,S.capabilities=Ht,S.extensions=Xt,S.properties=Et,S.renderLists=ut,S.shadowMap=ft,S.state=bt,S.info=he}ot();const G=new mx(S,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const x=Xt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Xt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(X,Z,!1))},this.getSize=function(x){return x.set(X,Z)},this.setSize=function(x,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,Z=D,n.width=Math.floor(x*V),n.height=Math.floor(D*V),B===!0&&(n.style.width=x+"px",n.style.height=D+"px"),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(X*V,Z*V).floor()},this.setDrawingBufferSize=function(x,D,B){X=x,Z=D,V=B,n.width=Math.floor(x*B),n.height=Math.floor(D*B),this.setViewport(0,0,x,D)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(gt)},this.setViewport=function(x,D,B,k){x.isVector4?gt.set(x.x,x.y,x.z,x.w):gt.set(x,D,B,k),bt.viewport(C.copy(gt).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Ft)},this.setScissor=function(x,D,B,k){x.isVector4?Ft.set(x.x,x.y,x.z,x.w):Ft.set(x,D,B,k),bt.scissor(Y.copy(Ft).multiplyScalar(V).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(x){bt.setScissorTest(ee=x)},this.setOpaqueSort=function(x){nt=x},this.setTransparentSort=function(x){lt=x},this.getClearColor=function(x){return x.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,B=!0){let k=0;if(x){let U=!1;if(L!==null){const J=L.texture.format;U=J===Yl||J===Xl||J===Wl}if(U){const J=L.texture.type,it=J===bi||J===_s||J===Yr||J===qr||J===Hl||J===Gl,ht=Pt.getClearColor(),mt=Pt.getClearAlpha(),Ut=ht.r,It=ht.g,At=ht.b;it?(g[0]=Ut,g[1]=It,g[2]=At,g[3]=mt,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Ut,_[1]=It,_[2]=At,_[3]=mt,R.clearBufferiv(R.COLOR,0,_))}else k|=R.COLOR_BUFFER_BIT}D&&(k|=R.DEPTH_BUFFER_BIT),B&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",ct,!1),n.removeEventListener("webglcontextcreationerror",at,!1),Pt.dispose(),ut.dispose(),Yt.dispose(),Et.dispose(),v.dispose(),O.dispose(),q.dispose(),le.dispose(),I.dispose(),yt.dispose(),G.dispose(),G.removeEventListener("sessionstart",qh),G.removeEventListener("sessionend",jh),Zi.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const x=he.autoReset,D=ft.enabled,B=ft.autoUpdate,k=ft.needsUpdate,U=ft.type;ot(),he.autoReset=x,ft.enabled=D,ft.autoUpdate=B,ft.needsUpdate=k,ft.type=U}function at(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Nt(x){const D=x.target;D.removeEventListener("dispose",Nt),Se(D)}function Se(x){Xe(x),Et.remove(x)}function Xe(x){const D=Et.get(x).programs;D!==void 0&&(D.forEach(function(B){yt.releaseProgram(B)}),x.isShaderMaterial&&yt.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,B,k,U,J){D===null&&(D=Ae);const it=U.isMesh&&U.matrixWorld.determinant()<0,ht=Hm(x,D,B,k,U);bt.setMaterial(k,it);let mt=B.index,Ut=1;if(k.wireframe===!0){if(mt=$.getWireframeAttribute(B),mt===void 0)return;Ut=2}const It=B.drawRange,At=B.attributes.position;let qt=It.start*Ut,ne=(It.start+It.count)*Ut;J!==null&&(qt=Math.max(qt,J.start*Ut),ne=Math.min(ne,(J.start+J.count)*Ut)),mt!==null?(qt=Math.max(qt,0),ne=Math.min(ne,mt.count)):At!=null&&(qt=Math.max(qt,0),ne=Math.min(ne,At.count));const Ce=ne-qt;if(Ce<0||Ce===1/0)return;le.setup(U,k,ht,B,mt);let Ee,Zt=pt;if(mt!==null&&(Ee=j.get(mt),Zt=Gt,Zt.setIndex(Ee)),U.isMesh)k.wireframe===!0?(bt.setLineWidth(k.wireframeLinewidth*Vt()),Zt.setMode(R.LINES)):Zt.setMode(R.TRIANGLES);else if(U.isLine){let wt=k.linewidth;wt===void 0&&(wt=1),bt.setLineWidth(wt*Vt()),U.isLineSegments?Zt.setMode(R.LINES):U.isLineLoop?Zt.setMode(R.LINE_LOOP):Zt.setMode(R.LINE_STRIP)}else U.isPoints?Zt.setMode(R.POINTS):U.isSprite&&Zt.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const wt=U._multiDrawStarts,Ge=U._multiDrawCounts,ie=U._multiDrawCount,Bn=mt?j.get(mt).bytesPerElement:1,Ts=Et.get(k).currentProgram.getUniforms();for(let un=0;un<ie;un++)Ts.setValue(R,"_gl_DrawID",un),Zt.render(wt[un]/Bn,Ge[un])}else if(U.isInstancedMesh)Zt.renderInstances(qt,Ce,U.count);else if(B.isInstancedBufferGeometry){const wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ge=Math.min(B.instanceCount,wt);Zt.renderInstances(qt,Ce,Ge)}else Zt.render(qt,Ce)};function se(x,D,B){x.transparent===!0&&x.side===ei&&x.forceSinglePass===!1?(x.side=ln,x.needsUpdate=!0,mo(x,D,B),x.side=Yi,x.needsUpdate=!0,mo(x,D,B),x.side=ei):mo(x,D,B)}this.compile=function(x,D,B=null){B===null&&(B=x),f=Yt.get(B),f.init(D),b.push(f),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),x!==B&&x.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const k=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const J=U.material;if(J)if(Array.isArray(J))for(let it=0;it<J.length;it++){const ht=J[it];se(ht,B,U),k.add(ht)}else se(J,B,U),k.add(J)}),f=b.pop(),k},this.compileAsync=function(x,D,B=null){const k=this.compile(x,D,B);return new Promise(U=>{function J(){if(k.forEach(function(it){Et.get(it).currentProgram.isReady()&&k.delete(it)}),k.size===0){U(x);return}setTimeout(J,10)}Xt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let On=null;function hi(x){On&&On(x)}function qh(){Zi.stop()}function jh(){Zi.start()}const Zi=new Uf;Zi.setAnimationLoop(hi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(x){On=x,G.setAnimationLoop(x),x===null?Zi.stop():Zi.start()},G.addEventListener("sessionstart",qh),G.addEventListener("sessionend",jh),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,D,L),f=Yt.get(x,b.length),f.init(D),b.push(f),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),W.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,_t),m=ut.get(x,y.length),m.init(),y.push(m),G.enabled===!0&&G.isPresenting===!0){const J=S.xr.getDepthSensingMesh();J!==null&&Ya(J,D,-1/0,S.sortObjects)}Ya(x,D,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(nt,lt),me=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,me&&Pt.addToRenderList(m,x),this.info.render.frame++,tt===!0&&Q.beginShadows();const B=f.state.shadowsArray;ft.render(B,x,D),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,U=m.transmissive;if(f.setupLights(),D.isArrayCamera){const J=D.cameras;if(U.length>0)for(let it=0,ht=J.length;it<ht;it++){const mt=J[it];Zh(k,U,x,mt)}me&&Pt.render(x);for(let it=0,ht=J.length;it<ht;it++){const mt=J[it];Kh(m,x,mt,mt.viewport)}}else U.length>0&&Zh(k,U,x,D),me&&Pt.render(x),Kh(m,x,D);L!==null&&A===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(S,x,D),le.resetDefaultState(),E=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],tt===!0&&Q.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ya(x,D,B,k){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||W.intersectsSprite(x)){k&&Lt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ct);const it=q.update(x),ht=x.material;ht.visible&&m.push(x,it,ht,B,Lt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||W.intersectsObject(x))){const it=q.update(x),ht=x.material;if(k&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Lt.copy(x.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Lt.copy(it.boundingSphere.center)),Lt.applyMatrix4(x.matrixWorld).applyMatrix4(Ct)),Array.isArray(ht)){const mt=it.groups;for(let Ut=0,It=mt.length;Ut<It;Ut++){const At=mt[Ut],qt=ht[At.materialIndex];qt&&qt.visible&&m.push(x,it,qt,B,Lt.z,At)}}else ht.visible&&m.push(x,it,ht,B,Lt.z,null)}}const J=x.children;for(let it=0,ht=J.length;it<ht;it++)Ya(J[it],D,B,k)}function Kh(x,D,B,k){const U=x.opaque,J=x.transmissive,it=x.transparent;f.setupLightsView(B),tt===!0&&Q.setGlobalState(S.clippingPlanes,B),k&&bt.viewport(C.copy(k)),U.length>0&&po(U,D,B),J.length>0&&po(J,D,B),it.length>0&&po(it,D,B),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Zh(x,D,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new vs(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?eo:bi,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const J=f.state.transmissionRenderTarget[k.id],it=k.viewport||C;J.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);const ht=S.getRenderTarget();S.setRenderTarget(J),S.getClearColor(H),z=S.getClearAlpha(),z<1&&S.setClearColor(16777215,.5),S.clear(),me&&Pt.render(B);const mt=S.toneMapping;S.toneMapping=Wi;const Ut=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),tt===!0&&Q.setGlobalState(S.clippingPlanes,k),po(x,B,k),T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let At=0,qt=D.length;At<qt;At++){const ne=D[At],Ce=ne.object,Ee=ne.geometry,Zt=ne.material,wt=ne.group;if(Zt.side===ei&&Ce.layers.test(k.layers)){const Ge=Zt.side;Zt.side=ln,Zt.needsUpdate=!0,$h(Ce,B,k,Ee,Zt,wt),Zt.side=Ge,Zt.needsUpdate=!0,It=!0}}It===!0&&(T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J))}S.setRenderTarget(ht),S.setClearColor(H,z),Ut!==void 0&&(k.viewport=Ut),S.toneMapping=mt}function po(x,D,B){const k=D.isScene===!0?D.overrideMaterial:null;for(let U=0,J=x.length;U<J;U++){const it=x[U],ht=it.object,mt=it.geometry,Ut=it.group;let It=it.material;It.allowOverride===!0&&k!==null&&(It=k),ht.layers.test(B.layers)&&$h(ht,D,B,mt,It,Ut)}}function $h(x,D,B,k,U,J){x.onBeforeRender(S,D,B,k,U,J),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(S,D,B,k,x,J),U.transparent===!0&&U.side===ei&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,S.renderBufferDirect(B,D,k,U,x,J),U.side=Yi,U.needsUpdate=!0,S.renderBufferDirect(B,D,k,U,x,J),U.side=ei):S.renderBufferDirect(B,D,k,U,x,J),x.onAfterRender(S,D,B,k,U,J)}function mo(x,D,B){D.isScene!==!0&&(D=Ae);const k=Et.get(x),U=f.state.lights,J=f.state.shadowsArray,it=U.state.version,ht=yt.getParameters(x,U.state,J,D,B),mt=yt.getProgramCacheKey(ht);let Ut=k.programs;k.environment=x.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(x.isMeshStandardMaterial?O:v).get(x.envMap||k.environment),k.envMapRotation=k.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,Ut===void 0&&(x.addEventListener("dispose",Nt),Ut=new Map,k.programs=Ut);let It=Ut.get(mt);if(It!==void 0){if(k.currentProgram===It&&k.lightsStateVersion===it)return Qh(x,ht),It}else ht.uniforms=yt.getUniforms(x),x.onBeforeCompile(ht,S),It=yt.acquireProgram(ht,mt),Ut.set(mt,It),k.uniforms=ht.uniforms;const At=k.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(At.clippingPlanes=Q.uniform),Qh(x,ht),k.needsLights=Wm(x),k.lightsStateVersion=it,k.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=It,k.uniformsList=null,It}function Jh(x){if(x.uniformsList===null){const D=x.currentProgram.getUniforms();x.uniformsList=na.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function Qh(x,D){const B=Et.get(x);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Hm(x,D,B,k,U){D.isScene!==!0&&(D=Ae),T.resetTextureUnits();const J=D.fog,it=k.isMeshStandardMaterial?D.environment:null,ht=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qs,mt=(k.isMeshStandardMaterial?O:v).get(k.envMap||it),Ut=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,It=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!B.morphAttributes.position,qt=!!B.morphAttributes.normal,ne=!!B.morphAttributes.color;let Ce=Wi;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=S.toneMapping);const Ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Zt=Ee!==void 0?Ee.length:0,wt=Et.get(k),Ge=f.state.lights;if(tt===!0&&(_t===!0||x!==M)){const Je=x===M&&k.id===E;Q.setState(k,x,Je)}let ie=!1;k.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ge.state.version||wt.outputColorSpace!==ht||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==mt||k.fog===!0&&wt.fog!==J||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==It||wt.morphTargets!==At||wt.morphNormals!==qt||wt.morphColors!==ne||wt.toneMapping!==Ce||wt.morphTargetsCount!==Zt)&&(ie=!0):(ie=!0,wt.__version=k.version);let Bn=wt.currentProgram;ie===!0&&(Bn=mo(k,D,U));let Ts=!1,un=!1,Pr=!1;const ue=Bn.getUniforms(),wn=wt.uniforms;if(bt.useProgram(Bn.program)&&(Ts=!0,un=!0,Pr=!0),k.id!==E&&(E=k.id,un=!0),Ts||M!==x){bt.buffers.depth.getReversed()?(st.copy(x.projectionMatrix),tg(st),eg(st),ue.setValue(R,"projectionMatrix",st)):ue.setValue(R,"projectionMatrix",x.projectionMatrix),ue.setValue(R,"viewMatrix",x.matrixWorldInverse);const rn=ue.map.cameraPosition;rn!==void 0&&rn.setValue(R,Qt.setFromMatrixPosition(x.matrixWorld)),Ht.logarithmicDepthBuffer&&ue.setValue(R,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ue.setValue(R,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,un=!0,Pr=!0)}if(U.isSkinnedMesh){ue.setOptional(R,U,"bindMatrix"),ue.setOptional(R,U,"bindMatrixInverse");const Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ue.setValue(R,"boneTexture",Je.boneTexture,T))}U.isBatchedMesh&&(ue.setOptional(R,U,"batchingTexture"),ue.setValue(R,"batchingTexture",U._matricesTexture,T),ue.setOptional(R,U,"batchingIdTexture"),ue.setValue(R,"batchingIdTexture",U._indirectTexture,T),ue.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&ue.setValue(R,"batchingColorTexture",U._colorsTexture,T));const Rn=B.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Dt.update(U,B,Bn),(un||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,ue.setValue(R,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(wn.envMap.value=mt,wn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(wn.envMapIntensity.value=D.environmentIntensity),un&&(ue.setValue(R,"toneMappingExposure",S.toneMappingExposure),wt.needsLights&&Gm(wn,Pr),J&&k.fog===!0&&rt.refreshFogUniforms(wn,J),rt.refreshMaterialUniforms(wn,k,V,Z,f.state.transmissionRenderTarget[x.id]),na.upload(R,Jh(wt),wn,T)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(na.upload(R,Jh(wt),wn,T),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ue.setValue(R,"center",U.center),ue.setValue(R,"modelViewMatrix",U.modelViewMatrix),ue.setValue(R,"normalMatrix",U.normalMatrix),ue.setValue(R,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Je=k.uniformsGroups;for(let rn=0,qa=Je.length;rn<qa;rn++){const $i=Je[rn];I.update($i,Bn),I.bind($i,Bn)}}return Bn}function Gm(x,D){x.ambientLightColor.needsUpdate=D,x.lightProbe.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function Wm(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,D,B){const k=Et.get(x);k.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Et.get(x.texture).__webglTexture=D,Et.get(x.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){const B=Et.get(x);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};const Xm=R.createFramebuffer();this.setRenderTarget=function(x,D=0,B=0){L=x,w=D,A=B;let k=!0,U=null,J=!1,it=!1;if(x){const mt=Et.get(x);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(R.FRAMEBUFFER,null),k=!1;else if(mt.__webglFramebuffer===void 0)T.setupRenderTarget(x);else if(mt.__hasExternalTextures)T.rebindTextures(x,Et.get(x.texture).__webglTexture,Et.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const At=x.depthTexture;if(mt.__boundDepthTexture!==At){if(At!==null&&Et.has(At)&&(x.width!==At.image.width||x.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(x)}}const Ut=x.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(it=!0);const It=Et.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(It[D])?U=It[D][B]:U=It[D],J=!0):x.samples>0&&T.useMultisampledRTT(x)===!1?U=Et.get(x).__webglMultisampledFramebuffer:Array.isArray(It)?U=It[B]:U=It,C.copy(x.viewport),Y.copy(x.scissor),N=x.scissorTest}else C.copy(gt).multiplyScalar(V).floor(),Y.copy(Ft).multiplyScalar(V).floor(),N=ee;if(B!==0&&(U=Xm),bt.bindFramebuffer(R.FRAMEBUFFER,U)&&k&&bt.drawBuffers(x,U),bt.viewport(C),bt.scissor(Y),bt.setScissorTest(N),J){const mt=Et.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,B)}else if(it){const mt=Et.get(x.texture),Ut=D;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.__webglTexture,B,Ut)}else if(x!==null&&B!==0){const mt=Et.get(x.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mt.__webglTexture,B)}E=-1},this.readRenderTargetPixels=function(x,D,B,k,U,J,it){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Et.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&it!==void 0&&(ht=ht[it]),ht){bt.bindFramebuffer(R.FRAMEBUFFER,ht);try{const mt=x.texture,Ut=mt.format,It=mt.type;if(!Ht.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-k&&B>=0&&B<=x.height-U&&R.readPixels(D,B,k,U,Bt.convert(Ut),Bt.convert(It),J)}finally{const mt=L!==null?Et.get(L).__webglFramebuffer:null;bt.bindFramebuffer(R.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(x,D,B,k,U,J,it){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Et.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&it!==void 0&&(ht=ht[it]),ht)if(D>=0&&D<=x.width-k&&B>=0&&B<=x.height-U){bt.bindFramebuffer(R.FRAMEBUFFER,ht);const mt=x.texture,Ut=mt.format,It=mt.type;if(!Ht.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const At=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,At),R.bufferData(R.PIXEL_PACK_BUFFER,J.byteLength,R.STREAM_READ),R.readPixels(D,B,k,U,Bt.convert(Ut),Bt.convert(It),0);const qt=L!==null?Et.get(L).__webglFramebuffer:null;bt.bindFramebuffer(R.FRAMEBUFFER,qt);const ne=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Q0(R,ne,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,At),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,J),R.deleteBuffer(At),R.deleteSync(ne),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,B=0){const k=Math.pow(2,-B),U=Math.floor(x.image.width*k),J=Math.floor(x.image.height*k),it=D!==null?D.x:0,ht=D!==null?D.y:0;T.setTexture2D(x,0),R.copyTexSubImage2D(R.TEXTURE_2D,B,0,0,it,ht,U,J),bt.unbindTexture()};const Ym=R.createFramebuffer(),qm=R.createFramebuffer();this.copyTextureToTexture=function(x,D,B=null,k=null,U=0,J=null){J===null&&(U!==0?(ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=U,U=0):J=0);let it,ht,mt,Ut,It,At,qt,ne,Ce;const Ee=x.isCompressedTexture?x.mipmaps[J]:x.image;if(B!==null)it=B.max.x-B.min.x,ht=B.max.y-B.min.y,mt=B.isBox3?B.max.z-B.min.z:1,Ut=B.min.x,It=B.min.y,At=B.isBox3?B.min.z:0;else{const Rn=Math.pow(2,-U);it=Math.floor(Ee.width*Rn),ht=Math.floor(Ee.height*Rn),x.isDataArrayTexture?mt=Ee.depth:x.isData3DTexture?mt=Math.floor(Ee.depth*Rn):mt=1,Ut=0,It=0,At=0}k!==null?(qt=k.x,ne=k.y,Ce=k.z):(qt=0,ne=0,Ce=0);const Zt=Bt.convert(D.format),wt=Bt.convert(D.type);let Ge;D.isData3DTexture?(T.setTexture3D(D,0),Ge=R.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),Ge=R.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),Ge=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,D.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,D.unpackAlignment);const ie=R.getParameter(R.UNPACK_ROW_LENGTH),Bn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ts=R.getParameter(R.UNPACK_SKIP_PIXELS),un=R.getParameter(R.UNPACK_SKIP_ROWS),Pr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ut),R.pixelStorei(R.UNPACK_SKIP_ROWS,It),R.pixelStorei(R.UNPACK_SKIP_IMAGES,At);const ue=x.isDataArrayTexture||x.isData3DTexture,wn=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){const Rn=Et.get(x),Je=Et.get(D),rn=Et.get(Rn.__renderTarget),qa=Et.get(Je.__renderTarget);bt.bindFramebuffer(R.READ_FRAMEBUFFER,rn.__webglFramebuffer),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let $i=0;$i<mt;$i++)ue&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(x).__webglTexture,U,At+$i),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(D).__webglTexture,J,Ce+$i)),R.blitFramebuffer(Ut,It,it,ht,qt,ne,it,ht,R.DEPTH_BUFFER_BIT,R.NEAREST);bt.bindFramebuffer(R.READ_FRAMEBUFFER,null),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||Et.has(x)){const Rn=Et.get(x),Je=Et.get(D);bt.bindFramebuffer(R.READ_FRAMEBUFFER,Ym),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,qm);for(let rn=0;rn<mt;rn++)ue?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rn.__webglTexture,U,At+rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Rn.__webglTexture,U),wn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,J,Ce+rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,J),U!==0?R.blitFramebuffer(Ut,It,it,ht,qt,ne,it,ht,R.COLOR_BUFFER_BIT,R.NEAREST):wn?R.copyTexSubImage3D(Ge,J,qt,ne,Ce+rn,Ut,It,it,ht):R.copyTexSubImage2D(Ge,J,qt,ne,Ut,It,it,ht);bt.bindFramebuffer(R.READ_FRAMEBUFFER,null),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else wn?x.isDataTexture||x.isData3DTexture?R.texSubImage3D(Ge,J,qt,ne,Ce,it,ht,mt,Zt,wt,Ee.data):D.isCompressedArrayTexture?R.compressedTexSubImage3D(Ge,J,qt,ne,Ce,it,ht,mt,Zt,Ee.data):R.texSubImage3D(Ge,J,qt,ne,Ce,it,ht,mt,Zt,wt,Ee):x.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,J,qt,ne,it,ht,Zt,wt,Ee.data):x.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,J,qt,ne,Ee.width,Ee.height,Zt,Ee.data):R.texSubImage2D(R.TEXTURE_2D,J,qt,ne,it,ht,Zt,wt,Ee);R.pixelStorei(R.UNPACK_ROW_LENGTH,ie),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ts),R.pixelStorei(R.UNPACK_SKIP_ROWS,un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Pr),J===0&&D.generateMipmaps&&R.generateMipmap(Ge),bt.unbindTexture()},this.copyTextureToTexture3D=function(x,D,B=null,k=null,U=0){return ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,D,B,k,U)},this.initRenderTarget=function(x){Et.get(x).__webglFramebuffer===void 0&&T.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?T.setTextureCube(x,0):x.isData3DTexture?T.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?T.setTexture2DArray(x,0):T.setTexture2D(x,0),bt.unbindTexture()},this.resetState=function(){w=0,A=0,L=null,bt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),n.unpackColorSpace=$t._getUnpackColorSpace()}}const kf=[{index:0,short:"JAN",full:"January",color:"#7dd3fc"},{index:1,short:"FEB",full:"February",color:"#a5b4fc"},{index:2,short:"MAR",full:"March",color:"#6ee7b7"},{index:3,short:"APR",full:"April",color:"#f9a8d4"},{index:4,short:"MAY",full:"May",color:"#86efac"},{index:5,short:"JUN",full:"June",color:"#fde047"},{index:6,short:"JUL",full:"July",color:"#38bdf8"},{index:7,short:"AUG",full:"August",color:"#fbbf24"},{index:8,short:"SEP",full:"September",color:"#fb923c"},{index:9,short:"OCT",full:"October",color:"#f472b6"},{index:10,short:"NOV",full:"November",color:"#c084fc"},{index:11,short:"DEC",full:"December",color:"#facc15"}],ge=[{id:"jan-01",src:"./photos/jan-01.jpeg",w:1141,h:1600,monthIndex:0,slotInMonth:0,monthTotal:3,tag:"JAN · 1/3",title:"January Memory",subtitle:"First chapters of 2026",accent:"#7dd3fc",fit:"cover"},{id:"jan-02",src:"./photos/jan-02.jpeg",w:1040,h:780,monthIndex:0,slotInMonth:1,monthTotal:3,tag:"JAN · 2/3",title:"January Moment",subtitle:"Starting the year strong",accent:"#7dd3fc",fit:"cover"},{id:"jan-03",src:"./photos/jan-03.jpeg",w:1600,h:900,monthIndex:0,slotInMonth:2,monthTotal:3,tag:"JAN · 3/3",title:"January Snapshot",subtitle:"Winter skies & fresh plans",accent:"#7dd3fc",fit:"cover"},{id:"feb-01",src:"./photos/feb-01.jpeg",w:722,h:1600,monthIndex:1,slotInMonth:0,monthTotal:1,tag:"FEB · APP",title:"Amigosss on Google Play",subtitle:"Early access launch milestone · Feb 2026",accent:"#a5b4fc",fit:"contain"},{id:"mar-01",src:"./photos/mar-01.jpeg",w:1600,h:1204,monthIndex:2,slotInMonth:0,monthTotal:1,tag:"MAR",title:"March Moment",subtitle:"Spring energy rising",accent:"#6ee7b7",fit:"cover"},{id:"apr-01",src:"./photos/apr-01.jpeg",w:963,h:1280,monthIndex:3,slotInMonth:0,monthTotal:2,tag:"APR · 1/2",title:"April Memory",subtitle:"Bright days & good company",accent:"#f9a8d4",fit:"cover"},{id:"apr-02",src:"./photos/apr-02.jpeg",w:1600,h:900,monthIndex:3,slotInMonth:1,monthTotal:2,tag:"APR · 2/2",title:"April Frame",subtitle:"Stories worth keeping",accent:"#f9a8d4",fit:"cover"},{id:"may-01",src:"./photos/may-01.jpeg",w:900,h:1600,monthIndex:4,slotInMonth:0,monthTotal:3,tag:"MAY · 1/3",title:"May Memory",subtitle:"Sunlit moments",accent:"#86efac",fit:"cover"},{id:"may-02",src:"./photos/may-02.jpeg",w:900,h:1600,monthIndex:4,slotInMonth:1,monthTotal:3,tag:"MAY · 2/3",title:"May Moment",subtitle:"Mid-spring highlights",accent:"#86efac",fit:"cover"},{id:"may-03",src:"./photos/may-03.jpeg",w:901,h:1600,monthIndex:4,slotInMonth:2,monthTotal:3,tag:"MAY · 3/3",title:"May Snapshot",subtitle:"Warm days ahead",accent:"#86efac",fit:"cover"},{id:"jun-01",src:"./photos/jun-01.jpeg",w:900,h:1600,monthIndex:5,slotInMonth:0,monthTotal:3,tag:"JUN · 1/3",title:"June Memory",subtitle:"Halfway through 2026",accent:"#fde047",fit:"cover"},{id:"jun-02",src:"./photos/jun-02.jpeg",w:900,h:1600,monthIndex:5,slotInMonth:1,monthTotal:3,tag:"JUN · 2/3",title:"June Moment",subtitle:"Golden summer vibes",accent:"#fde047",fit:"cover"},{id:"jun-03",src:"./photos/jun-03.jpeg",w:900,h:1600,monthIndex:5,slotInMonth:2,monthTotal:3,tag:"JUN · 3/3",title:"June Snapshot",subtitle:"Unforgettable days",accent:"#fde047",fit:"cover"},{id:"jul-01",src:"./photos/jul-01.jpeg",w:1600,h:901,monthIndex:6,slotInMonth:0,monthTotal:3,tag:"JUL · 1/3",title:"July Memory",subtitle:"Monsoon horizons",accent:"#38bdf8",fit:"cover"},{id:"jul-02",src:"./photos/jul-02.jpeg",w:1086,h:1448,monthIndex:6,slotInMonth:1,monthTotal:3,tag:"JUL · 2/3",title:"July Moment",subtitle:"Cool breeze & big dreams",accent:"#38bdf8",fit:"cover"},{id:"jul-03",src:"./photos/jul-03.jpeg",w:901,h:1600,monthIndex:6,slotInMonth:2,monthTotal:3,tag:"JUL · 3/3",title:"July Snapshot",subtitle:"Keeping the momentum",accent:"#38bdf8",fit:"cover"},{id:"aug-01",src:"./photos/aug-01.jpeg",w:1200,h:1600,monthIndex:7,slotInMonth:0,monthTotal:1,tag:"AUG",title:"August Highlight",subtitle:"Standing tall in late summer",accent:"#fbbf24",fit:"cover"},{id:"sep-01",src:"./photos/sep-01.jpeg",w:901,h:1600,monthIndex:8,slotInMonth:0,monthTotal:4,tag:"SEP · 1/4",title:"September Memory",subtitle:"Season of celebrations",accent:"#fb923c",fit:"cover"},{id:"sep-02",src:"./photos/sep-02.jpeg",w:1200,h:1600,monthIndex:8,slotInMonth:1,monthTotal:4,tag:"SEP · 2/4",title:"September Moment",subtitle:"Vibrant nights",accent:"#fb923c",fit:"cover"},{id:"sep-03",src:"./photos/sep-03.jpeg",w:722,h:1600,monthIndex:8,slotInMonth:2,monthTotal:4,tag:"SEP · 3/4",title:"On Stage · September",subtitle:"Lights, mic & festival spirit",accent:"#fb923c",fit:"cover"},{id:"sep-04",src:"./photos/sep-04.jpeg",w:1254,h:1254,monthIndex:8,slotInMonth:3,monthTotal:4,tag:"SEP · 4/4",title:"September Square",subtitle:"One of the best frames",accent:"#fb923c",fit:"cover"},{id:"oct-01",src:"./photos/oct-01.jpeg",w:1200,h:1600,monthIndex:9,slotInMonth:0,monthTotal:2,tag:"OCT · 1/2",title:"October Memory",subtitle:"Festive glow & warmth",accent:"#f472b6",fit:"cover"},{id:"oct-02",src:"./photos/oct-02.jpeg",w:900,h:1600,monthIndex:9,slotInMonth:1,monthTotal:2,tag:"OCT · 2/2",title:"October Moment",subtitle:"Autumn lights",accent:"#f472b6",fit:"cover"},{id:"nov-01",src:"./photos/nov-01.jpeg",w:900,h:1600,monthIndex:10,slotInMonth:0,monthTotal:3,tag:"NOV · 1/3",title:"November Memory",subtitle:"Approaching the finish line",accent:"#c084fc",fit:"cover"},{id:"nov-02",src:"./photos/nov-02.jpeg",w:1600,h:901,monthIndex:10,slotInMonth:1,monthTotal:3,tag:"NOV · 2/3",title:"November Frame",subtitle:"Wide horizons",accent:"#c084fc",fit:"cover"},{id:"nov-03",src:"./photos/nov-03.jpeg",w:1600,h:901,monthIndex:10,slotInMonth:2,monthTotal:3,tag:"NOV · 3/3",title:"November Snapshot",subtitle:"Evening calm",accent:"#c084fc",fit:"cover"},{id:"dec-01",src:"./photos/dec-01.jpeg",w:1199,h:1312,monthIndex:11,slotInMonth:0,monthTotal:4,tag:"DEC · 1/4",title:"December Memory",subtitle:"Closing 2026 with gratitude",accent:"#facc15",fit:"cover"},{id:"dec-02",src:"./photos/dec-02.jpeg",w:1200,h:1600,monthIndex:11,slotInMonth:1,monthTotal:4,tag:"DEC · 2/4",title:"December Moment",subtitle:"Year-end reflections",accent:"#facc15",fit:"cover"},{id:"dec-03",src:"./photos/dec-03.jpeg",w:1200,h:1599,monthIndex:11,slotInMonth:2,monthTotal:4,tag:"DEC · 3/4",title:"December Night",subtitle:"Countdown to 2027",accent:"#facc15",fit:"cover"},{id:"dec-04",src:"./photos/dec-04.jpeg",w:901,h:1600,monthIndex:11,slotInMonth:3,monthTotal:4,tag:"DEC · 4/4",title:"Final Chapter · Dec",subtitle:"Stepping boldly into 2027",accent:"#facc15",fit:"cover"}],_i=[{id:"wrapped-leetcode",src:"./photos/wrapped-leetcode.jpg",w:1080,h:2392,tag:"LEETCODE",title:"LeetCode Rewind 2026",subtitle:"36 Solved (18 Easy · 18 Med) · 100.0% Acceptance",accent:"#f59e0b",fit:"contain",isWrapped:!0,wrappedSlot:0},{id:"wrapped-jobs",src:"./photos/wrapped-jobs.jpg",w:864,h:1152,tag:"JOB HUNT · OFFER",title:"My 2026 Job Hunt",subtitle:"330+ Apps · 9 Assessments · 4 Interviews · 1 Offer Letter!",accent:"#34d399",fit:"contain",isWrapped:!0,isHeroOffer:!0,wrappedSlot:1},{id:"wrapped-spotify",src:"./photos/wrapped-spotify.jpeg",w:722,h:1600,tag:"SPOTIFY",title:"Top Songs of 2026",subtitle:"Merisi Poye · A Thousand Years · Nuvve Nuvve",accent:"#22c55e",fit:"contain",isWrapped:!0,wrappedSlot:2},{id:"wrapped-youtube",src:"./photos/wrapped-youtube.jpeg",w:750,h:1333,tag:"YOUTUBE",title:"YouTube 2026 Recap",subtitle:"FilmyMoji · Sun Gemini Comedy · Telugu Badi",accent:"#f43f5e",fit:"contain",isWrapped:!0,wrappedSlot:3}],vi=[...ge,..._i],Ec=kf.map(e=>({...e,items:ge.filter(t=>t.monthIndex===e.index)}));class Mx{constructor(){this.ctx=null,this.master=null,this.enabled=!1,this.padTimer=null,this.chordIdx=0,this.chords=[[261.63,329.63,392,493.88,587.33],[220,261.63,329.63,392,493.88],[174.61,220,261.63,329.63,392],[196,246.94,293.66,329.63,392]],this.noiseBuffer=null}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination);const n=this.ctx.sampleRate,i=n*1.5;this.noiseBuffer=this.ctx.createBuffer(1,i,n);const s=this.noiseBuffer.getChannelData(0);for(let r=0;r<i;r++)s[r]=Math.random()*2-1}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}toggle(){return this.enabled?(this.disable(),!1):this.enable()}enable(){if(!this.ensureContext())return!1;this.enabled=!0;const t=this.ctx.currentTime;return this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(.42,t,.35),this.playPadChord(),this.padTimer||(this.padTimer=window.setInterval(()=>{this.enabled&&this.playPadChord()},4800)),!0}disable(){if(this.enabled=!1,this.ctx&&this.master){const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(0,t,.25)}}playPadChord(){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,n=this.chords[this.chordIdx%this.chords.length];this.chordIdx++;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=680,i.Q.value=.7,i.connect(this.master),n.forEach((r,o)=>{const a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=o%2===0?"sine":"triangle",a.frequency.value=r*(o===0?.5:1),a.detune.value=(Math.random()-.5)*9;const l=o===0?.08:.032;c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(l,t+1.4),c.gain.exponentialRampToValueAtTime(1e-4,t+5.6),a.connect(c),c.connect(i),a.start(t),a.stop(t+5.9)});const s=n[Math.floor(Math.random()*n.length)]*2;this.playChime(s,.025,1.8,.4+Math.random()*1.4)}playChime(t=880,n=.04,i=1.2,s=0){if(!this.ctx||!this.enabled)return;const r=this.ctx.currentTime+s,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(t,r),a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(n,r+.015),a.gain.exponentialRampToValueAtTime(1e-4,r+i),o.connect(a),a.connect(this.master),o.start(r),o.stop(r+i+.05)}playBurst(t=1){if(!this.ctx||!this.enabled||!this.noiseBuffer)return;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(115*(.85+Math.random()*.25),n),i.frequency.exponentialRampToValueAtTime(34,n+.45),s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.18*t,n+.015),s.gain.exponentialRampToValueAtTime(1e-4,n+.55),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.6);const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1400+Math.random()*900,n),o.frequency.exponentialRampToValueAtTime(420,n+.9),o.Q.value=.85;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.12*t,n+.02),a.gain.exponentialRampToValueAtTime(1e-4,n+1.05),r.connect(o),o.connect(a),a.connect(this.master),r.start(n),r.stop(n+1.15);const c=[1046.5,1174.66,1318.5,1567.98];this.playChime(c[Math.floor(Math.random()*c.length)],.022*t,.9,.02)}playCountdownTick(t=!1){!this.ctx||!this.enabled||this.playChime(t?1046.5:523.25,t?.09:.055,t?1.8:.55,0)}playMorphCelebration(){if(!this.ctx||!this.enabled)return;[523.25,659.25,783.99,987.77,1046.5,1318.5,1567.98].forEach((n,i)=>{this.playChime(n,.055,2.1,i*.085)}),this.playBurst(1.15),window.setTimeout(()=>this.playBurst(.95),320),window.setTimeout(()=>this.playBurst(.85),680)}playFocusChime(){!this.ctx||!this.enabled||(this.playChime(783.99,.032,.7,0),this.playChime(1174.66,.025,.9,.06))}}const ia=`
  attribute float aSize;
  attribute float aPhase;
  attribute float aAlpha;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    float twinkle = 0.78 + 0.22 * sin(uTime * 2.8 + aPhase * 6.28318);
    vAlpha = aAlpha * twinkle;

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPos.z, 1.5);
    gl_PointSize = clamp(aSize * uPixelRatio * (270.0 / dist), 1.0, 44.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,sa=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.05, d);
    float hot = pow(smoothstep(0.32, 0.0, d), 2.1);
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), hot * 0.65);
    float alpha = (core * 0.56 + hot * 0.88) * vAlpha;
    gl_FragColor = vec4(col, alpha);
  }
`,yx=`
  attribute vec3 aColor;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Sx=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
  }
`;function bc(e){return 1-Math.pow(1-e,3)}function Ex(e){return e*e*e}function bx(e){return 1+2.45*Math.pow(e-1,3)+1.45*Math.pow(e-1,2)}function Vo({cw:e,ch:t,font:n,text:i,drawX:s,drawY:r,strokeWidth:o,align:a="left",quota:c,worldW:l,worldH:h,jitter:u=.032}){const d=document.createElement("canvas");d.width=e,d.height=t;const p=d.getContext("2d");p.clearRect(0,0,e,t),p.save(),p.font=n,p.textAlign=a,p.textBaseline="middle",p.fillStyle="#ffffff",o&&(p.strokeStyle="#ffffff",p.lineWidth=o,p.lineJoin="round",p.strokeText(i,s,r)),p.fillText(i,s,r),p.restore();const g=p.getImageData(0,0,e,t).data,_=[],m=2;for(let y=0;y<t;y+=m)for(let b=0;b<e;b+=m)g[(y*e+b)*4+3]>140&&_.push({nx:(b/e-.5)*l,ny:(.5-y/t)*h});for(let y=_.length-1;y>0;y--){const b=Math.floor(Math.random()*(y+1)),S=_[y];_[y]=_[b],_[b]=S}const f=new Float32Array(c*3);for(let y=0;y<c;y++){const b=y*3,S=_[y%Math.max(1,_.length)]||{nx:0,ny:0};f[b]=S.nx+(Math.random()-.5)*u,f[b+1]=S.ny+(Math.random()-.5)*u,f[b+2]=(Math.random()-.5)*.24}return f}function Nr(e,t,n,i=.13,s=.16,r=1){const o=e.length/3,a=new Float32Array(e),c=new Float32Array(o*3),l=new Float32Array(o*3),h=new Float32Array(o*3),u=new Float32Array(o),d=new Float32Array(o),p=new Float32Array(o),g=new Float32Array(o*3);for(let f=0;f<o;f++){const y=f*3,b=e[y],S=e[y+1],P=t(b,S),w=n(b,S);c[y]=P.r,c[y+1]=P.g,c[y+2]=P.b,l[y]=w.r,l[y+1]=w.g,l[y+2]=w.b,h[y]=P.r,h[y+1]=P.g,h[y+2]=P.b,u[f]=i+Math.random()*s,d[f]=Math.random(),p[f]=.85+Math.random()*.15,g[y]=(Math.random()-.5)*1.9,g[y+1]=Math.random()*2.1,g[y+2]=(Math.random()-.5)*1.6}const _=new cn;_.setAttribute("position",new jt(a,3)),_.setAttribute("aColor",new jt(h,3)),_.setAttribute("aSize",new jt(u,1)),_.setAttribute("aPhase",new jt(d,1)),_.setAttribute("aAlpha",new jt(p,1));const m=new vn({vertexShader:ia,fragmentShader:sa,uniforms:{uTime:{value:0},uPixelRatio:{value:r}},transparent:!0,depthWrite:!1,blending:Vi});return{points:new ea(_,m),geo:_,mat:m,basePos:e,coolCol:c,warmCol:l,scatter:g,count:o}}class Tx{constructor(t,n=1){this.scene=t,this.pixelRatio=Math.min(n,2),this.group=new ls,this.scene.add(this.group),this.time=0,this.morphTarget=0,this.flipProgress=0,this.chargeFactor=0,this.visibilityScale=1,this.targetVisibilityScale=1,this.targetCenterY=.2,this.targetSculptureScale=1,this.pointerActive=!1,this.pointerWorld=new F(0,0,1.5),this.smoothedPointer=new F(0,0,1.5),this.prevPointer=new F(0,0,1.5),this.initStarfield(),this.initYearSculpture(),this.initCometRibbon(),this.initStarbursts(),this.initFireworks()}initStarfield(){const n=new Float32Array(7200),i=new Float32Array(2400*3),s=new Float32Array(2400),r=new Float32Array(2400),o=new Float32Array(2400);for(let c=0;c<2400;c++){const l=18+Math.random()*58,h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);n[c*3]=l*Math.sin(u)*Math.cos(h),n[c*3+1]=l*Math.sin(u)*Math.sin(h)*.78,n[c*3+2]=l*Math.cos(u)-10;const d=Math.random(),p=d>.72?new Tt("#ffe8b6"):d>.35?new Tt("#c7ebff"):new Tt("#9db7f5");i[c*3]=p.r,i[c*3+1]=p.g,i[c*3+2]=p.b,s[c]=.08+Math.random()*.28,r[c]=Math.random(),o[c]=.25+Math.random()*.65}const a=new cn;a.setAttribute("position",new jt(n,3)),a.setAttribute("aColor",new jt(i,3)),a.setAttribute("aSize",new jt(s,1)),a.setAttribute("aPhase",new jt(r,1)),a.setAttribute("aAlpha",new jt(o,1)),this.starMat=new vn({vertexShader:ia,fragmentShader:sa,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio}},transparent:!0,depthWrite:!1,blending:Vi}),this.stars=new ea(a,this.starMat),this.group.add(this.stars)}initYearSculpture(){this.sculptureGroup=new ls,this.sculptureGroup.position.set(0,.2,.45),this.group.add(this.sculptureGroup);const t=1280,n=560,i=11.4,s=5,r='700 325px "Cormorant Garamond", Georgia, serif',o=n*.58,c=document.createElement("canvas").getContext("2d");c.font=r;const l=c.measureText("2026").width,h=c.measureText("202").width,u=(t-l)/2,d=u+h,p=w=>{const A=(Math.sin(w*.55)+1)*.5;return new Tt("#f7fcff").lerp(new Tt("#74d4ff"),.18+A*.36)},g=w=>{const A=(Math.sin(w*.55)+1)*.5;return new Tt("#fff0b8").lerp(new Tt("#f5a524"),.24+A*.44)},_=w=>{const A=(Math.sin(w*.5)+1)*.5;return new Tt("#fff8df").lerp(new Tt("#ffd15c"),.22+A*.38)},m=Vo({cw:t,ch:n,font:r,text:"202",drawX:u,drawY:o,strokeWidth:4.5,align:"left",quota:8400,worldW:i,worldH:s,jitter:.032}),f=Vo({cw:t,ch:n,font:r,text:"6",drawX:d,drawY:o,strokeWidth:4.5,align:"left",quota:3400,worldW:i,worldH:s,jitter:.032}),y=Vo({cw:t,ch:n,font:r,text:"7",drawX:d,drawY:o,strokeWidth:4.5,align:"left",quota:3400,worldW:i,worldH:s,jitter:.032}),b=Vo({cw:t,ch:n,font:'italic 700 132px "Cormorant Garamond", Georgia, serif',text:"Happy New Year",drawX:t/2,drawY:n*.2,strokeWidth:3.2,align:"center",quota:5400,worldW:11.8,worldH:s,jitter:.024});this.layer202=Nr(m,p,g,.14,.17,this.pixelRatio),this.layer6=Nr(f,p,g,.14,.17,this.pixelRatio),this.layer7=Nr(y,g,g,.14,.17,this.pixelRatio),this.layerHappy=Nr(b,_,_,.155,.17,this.pixelRatio);const S=1400,P=new Float32Array(S*3);for(let w=0;w<S;w++){const A=Math.random()*Math.PI*2,L=4.6+Math.random()*4.4,E=2+Math.random()*2.3;P[w*3]=Math.cos(A)*L,P[w*3+1]=Math.sin(A)*E,P[w*3+2]=-1.2+(Math.random()-.5)*2.6}this.layerDust=Nr(P,()=>new Tt("#7cc8ff"),()=>Math.random()>.35?new Tt("#ffd366"):new Tt("#ff8fab"),.11,.18,this.pixelRatio),[this.layer202,this.layer6,this.layer7,this.layerHappy,this.layerDust].forEach(w=>{this.sculptureGroup.add(w.points)})}initCometRibbon(){this.cometCount=2200,this.cometPos=new Float32Array(2200*3),this.cometVel=new Float32Array(2200*3),this.cometCol=new Float32Array(2200*3),this.cometSize=new Float32Array(2200),this.cometPhase=new Float32Array(2200),this.cometAlpha=new Float32Array(2200),this.cometAge=new Float32Array(2200),this.cometLife=new Float32Array(2200),this.cometCursor=0;for(let i=0;i<2200;i++)this.cometAge[i]=10+Math.random()*5,this.cometLife[i]=1.4+Math.random()*1.4,this.cometSize[i]=.08+Math.random()*.22,this.cometPhase[i]=Math.random(),this.cometAlpha[i]=0;const n=new cn;n.setAttribute("position",new jt(this.cometPos,3)),n.setAttribute("aColor",new jt(this.cometCol,3)),n.setAttribute("aSize",new jt(this.cometSize,1)),n.setAttribute("aPhase",new jt(this.cometPhase,1)),n.setAttribute("aAlpha",new jt(this.cometAlpha,1)),this.cometGeo=n,this.cometMat=new vn({vertexShader:ia,fragmentShader:sa,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio}},transparent:!0,depthWrite:!1,blending:Vi}),this.cometPoints=new ea(n,this.cometMat),this.group.add(this.cometPoints)}initStarbursts(){this.starbursts=[],this.rayMat=new vn({vertexShader:yx,fragmentShader:Sx,transparent:!0,depthWrite:!1,blending:Vi})}spawnStarburst(t,n=!1,i=1){const r=new Float32Array(384),o=new Float32Array(384),a=new Float32Array(128),c=[],l=[],h=n?new Tt("#fff4cc"):new Tt("#f4fbff"),u=n?new Tt("#ffb838"):new Tt("#73d8ff");for(let g=0;g<64;g++){const _=g/64*Math.PI*2+(Math.random()-.5)*.06;c.push(_),l.push((4.6+Math.random()*5.2)*i);const m=g*6;o[m]=h.r,o[m+1]=h.g,o[m+2]=h.b,o[m+3]=u.r,o[m+4]=u.g,o[m+5]=u.b}const d=new cn;d.setAttribute("position",new jt(r,3)),d.setAttribute("aColor",new jt(o,3)),d.setAttribute("aAlpha",new jt(a,1));const p=new Lg(d,this.rayMat);p.position.copy(t),this.group.add(p),this.starbursts.push({mesh:p,geo:d,angles:c,speeds:l,age:0,life:.92+Math.random()*.25,scale:i})}initFireworks(){this.fwMax=4200,this.fwPos=new Float32Array(4200*3),this.fwVel=new Float32Array(4200*3),this.fwCol=new Float32Array(4200*3),this.fwSize=new Float32Array(4200),this.fwPhase=new Float32Array(4200),this.fwAlpha=new Float32Array(4200),this.fwAge=new Float32Array(4200),this.fwLife=new Float32Array(4200),this.fwCursor=0;for(let i=0;i<4200;i++)this.fwAge[i]=99,this.fwLife[i]=1,this.fwPhase[i]=Math.random();const n=new cn;n.setAttribute("position",new jt(this.fwPos,3)),n.setAttribute("aColor",new jt(this.fwCol,3)),n.setAttribute("aSize",new jt(this.fwSize,1)),n.setAttribute("aPhase",new jt(this.fwPhase,1)),n.setAttribute("aAlpha",new jt(this.fwAlpha,1)),this.fwGeo=n,this.fwMat=new vn({vertexShader:ia,fragmentShader:sa,uniforms:{uTime:{value:0},uPixelRatio:{value:this.pixelRatio}},transparent:!0,depthWrite:!1,blending:Vi}),this.fireworks=new ea(n,this.fwMat),this.group.add(this.fireworks)}spawnFirework(t,n="random"){const i=[["#ffe999","#f6b93b","#fff8e0"],["#93e7ff","#ffffff","#63b3ff"],["#ffa8c5","#ffd8a8","#ff6b9d"],["#72f2c3","#c8ffe8","#fde047"],["#d6a4ff","#ffd666","#ffffff"]],r=(n==="gold"?i[0]:i[Math.floor(Math.random()*i.length)]).map(l=>new Tt(l)),o=150+Math.floor(Math.random()*80),a=Math.random()>.65,c=4.2+Math.random()*3.4;for(let l=0;l<o;l++){const h=this.fwCursor;this.fwCursor=(this.fwCursor+1)%this.fwMax;const u=h*3;this.fwPos[u]=t.x,this.fwPos[u+1]=t.y,this.fwPos[u+2]=t.z;let d,p,g;if(a){const m=l/o*Math.PI*2,f=c*(.85+Math.random()*.25);d=Math.cos(m)*f,p=Math.sin(m)*f,g=(Math.random()-.5)*1.1}else{const m=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1),y=c*(.35+Math.pow(Math.random(),.45)*.85);d=Math.sin(f)*Math.cos(m)*y,p=Math.sin(f)*Math.sin(m)*y,g=Math.cos(f)*y*.7}this.fwVel[u]=d,this.fwVel[u+1]=p,this.fwVel[u+2]=g;const _=r[l%r.length];this.fwCol[u]=_.r,this.fwCol[u+1]=_.g,this.fwCol[u+2]=_.b,this.fwSize[h]=.14+Math.random()*.22,this.fwAge[h]=0,this.fwLife[h]=1.25+Math.random()*1.15}this.spawnStarburst(t,n==="gold"||this.morphTarget>.5,.72)}setMorphState(t,n=!1){this.morphTarget=t?1:0,n&&(this.flipProgress=this.morphTarget)}setFlipProgress(t){this.flipProgress=_n.clamp(t,0,1)}setVisibilityScale(t){this.targetVisibilityScale=t}setCenterY(t){this.targetCenterY=t}setSculptureScale(t){this.targetSculptureScale=t}setPointerWorld(t,n){this.pointerActive=n,t&&this.pointerWorld.copy(t)}setCharge(t){this.chargeFactor=t}resize(t){this.pixelRatio=Math.min(t,2),this.starMat.uniforms.uPixelRatio.value=this.pixelRatio,this.cometMat.uniforms.uPixelRatio.value=this.pixelRatio,this.fwMat.uniforms.uPixelRatio.value=this.pixelRatio,[this.layer202,this.layer6,this.layer7,this.layerHappy,this.layerDust].forEach(n=>{n.mat.uniforms.uPixelRatio.value=this.pixelRatio})}updateLayer(t,{offsetX:n=0,offsetY:i=0,offsetZ:s=0,colorMix:r=0,globalAlpha:o=1,disperse:a=0,breathe:c=.035}){t.mat.uniforms.uTime.value=this.time;const l=t.geo.attributes.position.array,h=t.geo.attributes.aColor.array,u=t.geo.attributes.aAlpha.array,d=t.basePos,p=t.coolCol,g=t.warmCol,_=t.scatter,m=this.time;for(let f=0;f<t.count;f++){const y=f*3,b=Math.sin(m*1.45+f*.019)*c;l[y]=d[y]+n+_[y]*a,l[y+1]=d[y+1]+i+b+_[y+1]*a,l[y+2]=d[y+2]+s+_[y+2]*a,h[y]=p[y]+(g[y]-p[y])*r,h[y+1]=p[y+1]+(g[y+1]-p[y+1])*r,h[y+2]=p[y+2]+(g[y+2]-p[y+2])*r,u[f]=o*(.86+.14*Math.sin(m*2.2+f*.37))}t.geo.attributes.position.needsUpdate=!0,t.geo.attributes.aColor.needsUpdate=!0,t.geo.attributes.aAlpha.needsUpdate=!0}update(t,n=!1){const i=Math.min(t,.05);this.time+=i,this.starMat.uniforms.uTime.value=this.time,this.cometMat.uniforms.uTime.value=this.time,this.fwMat.uniforms.uTime.value=this.time,this.visibilityScale+=(this.targetVisibilityScale-this.visibilityScale)*Math.min(1,i*9),this.targetVisibilityScale===0&&this.visibilityScale<.04&&(this.visibilityScale=0),this.sculptureGroup.position.y+=(this.targetCenterY-this.sculptureGroup.position.y)*Math.min(1,i*4.5);const s=this.sculptureGroup.scale.x+(this.targetSculptureScale-this.sculptureGroup.scale.x)*Math.min(1,i*4.5);this.sculptureGroup.scale.setScalar(s),this.sculptureGroup.visible=this.visibilityScale>.01,n||(this.flipProgress<this.morphTarget?this.flipProgress=Math.min(this.morphTarget,this.flipProgress+i*.72):this.flipProgress>this.morphTarget&&(this.flipProgress=Math.max(this.morphTarget,this.flipProgress-i*.72)));const r=this.flipProgress,o=this.chargeFactor>.02?Math.sin(this.time*42)*.06*this.chargeFactor:0,a=Math.min(1,Math.max(0,(r-.12)/.68));this.updateLayer(this.layer202,{offsetX:o,colorMix:a,globalAlpha:this.visibilityScale});const c=_n.clamp(r/.58,0,1),l=Ex(c);this.updateLayer(this.layer6,{offsetX:o*1.4,offsetY:l*3.85,offsetZ:l*.9,colorMix:Math.min(1,c*1.3),disperse:l*1.15,globalAlpha:this.visibilityScale*Math.pow(1-c,1.4)});const h=_n.clamp((r-.3)/.62,0,1),u=h>0?bx(h):0,d=h<=0?0:Math.min(1,h*2.1);this.updateLayer(this.layer7,{offsetY:(1-u)*-3.9,offsetZ:(1-bc(h))*.85,colorMix:1,disperse:(1-bc(h))*.55,globalAlpha:this.visibilityScale*d});const p=_n.clamp((r-.48)/.52,0,1),g=bc(p);this.updateLayer(this.layerHappy,{offsetY:(1-g)*-.95,colorMix:1,disperse:(1-g)*.45,globalAlpha:this.visibilityScale*g}),this.updateLayer(this.layerDust,{colorMix:a,globalAlpha:this.visibilityScale*.34,breathe:.16}),this.stars.rotation.y+=i*.012,this.stars.rotation.x=Math.sin(this.time*.08)*.04,this.prevPointer.copy(this.smoothedPointer);const _=this.pointerActive?this.pointerWorld:new F(Math.sin(this.time*.55)*6.2,Math.sin(this.time*1.1)*2.2+.3,1.4+Math.cos(this.time*.55)*1.5);this.smoothedPointer.lerp(_,Math.min(1,i*(this.pointerActive?12:4.2)));const m=this.smoothedPointer.distanceTo(this.prevPointer),f=Math.min(34,Math.max(8,Math.floor(8+m*36))),y=this.morphTarget>.5||r>.45,b=y?new Tt("#fff4cf"):new Tt("#f4fbff"),S=y?new Tt("#f6b742"):new Tt("#6dd3ff");for(let N=0;N<f;N++){const H=this.cometCursor;this.cometCursor=(this.cometCursor+1)%this.cometCount;const z=H*3,X=N/f;this.cometPos[z]=_n.lerp(this.prevPointer.x,this.smoothedPointer.x,X)+(Math.random()-.5)*.22,this.cometPos[z+1]=_n.lerp(this.prevPointer.y,this.smoothedPointer.y,X)+(Math.random()-.5)*.22,this.cometPos[z+2]=_n.lerp(this.prevPointer.z,this.smoothedPointer.z,X)+(Math.random()-.5)*.22,this.cometVel[z]=(Math.random()-.5)*.85,this.cometVel[z+1]=(Math.random()-.5)*.85-.15,this.cometVel[z+2]=(Math.random()-.5)*.55;const Z=b.clone().lerp(S,Math.random());this.cometCol[z]=Z.r,this.cometCol[z+1]=Z.g,this.cometCol[z+2]=Z.b,this.cometAge[H]=0,this.cometLife[H]=.85+Math.random()*1.1}const P=this.cometGeo.attributes.position,w=this.cometGeo.attributes.aColor,A=this.cometGeo.attributes.aAlpha;for(let N=0;N<this.cometCount;N++){this.cometAge[N]+=i;const H=this.cometAge[N]/this.cometLife[N];if(H>=1){A.array[N]=0;continue}const z=N*3;this.cometPos[z]+=this.cometVel[z]*i,this.cometPos[z+1]+=this.cometVel[z+1]*i,this.cometPos[z+2]+=this.cometVel[z+2]*i,this.cometVel[z]*=.985,this.cometVel[z+1]*=.985,A.array[N]=(1-H)*(1-H)*.88}P.needsUpdate=!0,w.needsUpdate=!0,A.needsUpdate=!0;for(let N=this.starbursts.length-1;N>=0;N--){const H=this.starbursts[N];H.age+=i;const z=H.age/H.life;if(z>=1){this.group.remove(H.mesh),H.geo.dispose(),this.starbursts.splice(N,1);continue}const X=1-Math.pow(1-z,2.8),Z=X*1.85*H.scale,V=H.geo.attributes.position.array,nt=H.geo.attributes.aAlpha.array,lt=Math.pow(1-z,1.45);for(let gt=0;gt<H.angles.length;gt++){const Ft=H.angles[gt],ee=Z+H.speeds[gt]*X*.58,W=gt*6;V[W]=Math.cos(Ft)*Z,V[W+1]=Math.sin(Ft)*Z,V[W+2]=0,V[W+3]=Math.cos(Ft)*ee,V[W+4]=Math.sin(Ft)*ee,V[W+5]=0,nt[gt*2]=lt*.25,nt[gt*2+1]=lt*.95}H.geo.attributes.position.needsUpdate=!0,H.geo.attributes.aAlpha.needsUpdate=!0}const L=this.fwGeo.attributes.position,E=this.fwGeo.attributes.aColor,M=this.fwGeo.attributes.aSize,C=this.fwGeo.attributes.aAlpha,Y=Math.exp(-i*1.65);for(let N=0;N<this.fwMax;N++){this.fwAge[N]+=i;const H=this.fwAge[N]/this.fwLife[N];if(H>=1){C.array[N]=0;continue}const z=N*3;this.fwVel[z]*=Y,this.fwVel[z+1]=(this.fwVel[z+1]-2.35*i)*Y,this.fwVel[z+2]*=Y,this.fwPos[z]+=this.fwVel[z]*i,this.fwPos[z+1]+=this.fwVel[z+1]*i,this.fwPos[z+2]+=this.fwVel[z+2]*i;const X=H>.55?Math.sin(this.time*42+N*7.3)>0?1:.35:1;C.array[N]=Math.pow(1-H,1.35)*X}L.needsUpdate=!0,E.needsUpdate=!0,M.needsUpdate=!0,C.needsUpdate=!0}}function Ho(e,t,n,i,s,r){e.beginPath(),e.moveTo(t+r,n),e.lineTo(t+i-r,n),e.quadraticCurveTo(t+i,n,t+i,n+r),e.lineTo(t+i,n+s-r),e.quadraticCurveTo(t+i,n+s,t+i-r,n+s),e.lineTo(t+r,n+s),e.quadraticCurveTo(t,n+s,t,n+s-r),e.lineTo(t,n+r),e.quadraticCurveTo(t,n,t+r,n),e.closePath()}function Ax(e,t,n){const i=e.w/e.h,s=!!e.isWrapped,r=s?Math.max(.5,Math.min(.82,i)):Math.max(.6,Math.min(1.52,i)),o=s?1080:900,a=Math.round(o*r),c=o,l=Math.round(Math.min(a,c)*.032),h=s?88:74,u=a+l*2,d=c+l*2+h,p=document.createElement("canvas");p.width=u,p.height=d;const g=p.getContext("2d");g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high";const _=s?38:34;Ho(g,2,2,u-4,d-4,_);const m=g.createLinearGradient(0,0,0,d);if(m.addColorStop(0,"rgba(18, 25, 42, 0.96)"),m.addColorStop(1,"rgba(7, 11, 20, 0.98)"),g.fillStyle=m,g.fill(),g.save(),Ho(g,l,l,a,c,Math.max(14,_-8)),g.clip(),g.fillStyle="#070b14",g.fillRect(l,l,a,c),t){const S=t.width/t.height,P=a/c;let w=l,A=l,L=a,E=c;if(e.fit==="contain"){if(g.save(),g.globalAlpha=.25,g.filter="blur(18px)",S>P){const M=c,C=c*S;g.drawImage(t,l-(C-a)/2,l,C,M)}else{const M=a,C=a/S;g.drawImage(t,l,l-(C-c)/2,M,C)}g.restore(),S>P?(L=a,E=a/S,A=l+(c-E)/2):(E=c,L=c*S,w=l+(a-L)/2),g.drawImage(t,w,A,L,E)}else S>P?(E=c,L=c*S,w=l-(L-a)/2):(L=a,E=a/S,A=l-(E-c)*.22),g.drawImage(t,w,A,L,E)}g.restore(),Ho(g,l,l,a,c,Math.max(14,_-8)),g.strokeStyle="rgba(255,255,255,0.16)",g.lineWidth=2,g.stroke(),Ho(g,2,2,u-4,d-4,_);const f=g.createLinearGradient(0,0,u,d);f.addColorStop(0,e.accent),f.addColorStop(.5,"rgba(255,255,255,0.34)"),f.addColorStop(1,e.isHeroOffer?"#facc15":e.accent),g.strokeStyle=f,g.lineWidth=e.isHeroOffer?6:3.5,g.stroke();const y=l+c+h*.5+3;g.save(),g.beginPath(),g.arc(l+22,y-2,s?9:8,0,Math.PI*2),g.fillStyle=e.accent,g.shadowColor=e.accent,g.shadowBlur=14,g.fill(),g.restore(),g.save(),g.textBaseline="middle",g.textAlign="left",g.font=`700 ${s?33:32}px "JetBrains Mono", "Inter", monospace`,g.fillStyle="#f8fbff",g.fillText(e.tag,l+(s?44:42),y),g.textAlign="right",g.font=`600 ${s?25:23}px "Inter", Arial, sans-serif`,g.fillStyle=e.isHeroOffer?"#fde047":"rgba(218, 229, 248, 0.72)",g.fillText(e.isHeroOffer?"READY 2027 →":s?"2026 WRAPPED":"2026",u-l-14,y),g.restore();const b=new Lf(p);return b.colorSpace=an,b.anisotropy=Math.min(n,16),b.minFilter=Hi,b.magFilter=Gn,b.needsUpdate=!0,{texture:b,worldAspect:u/d}}function wx(e){return new Promise(t=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}function Rx(){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d"),i=n.createRadialGradient(256/2,256/2,256*.14,256/2,256/2,256*.5);return i.addColorStop(0,"rgba(255,255,255,0.85)"),i.addColorStop(.55,"rgba(255,255,255,0.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),new Lf(t)}class Cx{constructor(t,n,i){this.scene=t,this.renderer=n,this.onProgress=i,this.group=new ls,this.scene.add(this.group),this.softGlowTex=Rx(),this.cards=[],this.mode="orbit",this.orbitAngle=0,this.orbitVelocity=0,this.autoSpinSpeed=.085,this.parallaxX=0,this.parallaxY=0,this.hoveredCard=null,this.time=0,this.monthCycleTimer=0,this.monthActiveOffsets=new Array(12).fill(0),this.focusedMonth=-1,this.tmpPos=new F,this.tmpQuat=new mr,this.tmpEuler=new jn,this.tmpScale=new F,this.raycaster=new Df}async loadAll(){const t=this.renderer.capabilities.getMaxAnisotropy();let n=0;const i=vi.length;(await Promise.all(vi.map(async(r,o)=>{const a=await wx(r.src),c=Ax(r,a,t);return n++,this.onProgress&&this.onProgress(n,i),{item:r,index:o,...c}}))).forEach(({item:r,index:o,texture:a,worldAspect:c})=>{const l=r.isWrapped?2.55:2.1,h=l*c,u=new er(h,l),d=new ha({map:a,transparent:!0,opacity:.96,side:ei,depthWrite:!0}),p=new Xn(u,d);p.userData.cardIndex=o,p.userData.itemId=r.id;const g=new er(h*1.48,l*1.42),_=new ha({map:this.softGlowTex,color:new Tt(r.accent),transparent:!0,opacity:0,blending:Vi,depthWrite:!1}),m=new Xn(g,_);m.position.z=-.06,p.add(m);const f=o/vi.length*Math.PI*2;p.position.set(Math.cos(f)*18,(Math.random()-.5)*6,Math.sin(f)*14-8),p.scale.setScalar(.15),this.group.add(p),this.cards.push({item:r,index:o,mesh:p,mat:d,glow:m,glowMat:_,baseW:h,baseH:l,targetPos:new F,targetRot:new jn,targetScale:1,targetOpacity:1,targetGlow:0,hoverAmt:0,floatPhase:o*.63})}),this.computeTargets()}setMode(t){this.mode=t,this.focusedMonth=-1,this.computeTargets()}focusMonth(t){this.focusedMonth=t;const n=ge.findIndex(i=>i.monthIndex===t);if(n>=0&&(this.mode==="orbit"||this.mode==="finale")){const i=ge.length,s=Math.ceil(i/2),o=Math.floor(n/2)/s*Math.PI*2;this.orbitAngle=-o,this.orbitVelocity=0}this.computeTargets()}spinBy(t){this.orbitAngle+=t}addVelocity(t){this.orbitVelocity=_n.clamp(this.orbitVelocity+t,-3.5,3.5)}setParallax(t,n){this.parallaxX=t,this.parallaxY=n}hitTest(t,n,i){this.raycaster.setFromCamera({x:t,y:n},i);const s=this.cards.filter(o=>o.targetOpacity>.25).map(o=>o.mesh),r=this.raycaster.intersectObjects(s,!1);if(r.length>0){const o=r[0].object.userData.cardIndex;return this.hoveredCard=this.cards[o],this.hoveredCard}return this.hoveredCard=null,null}computeTargets(){const t=this.time,n=window.innerWidth/window.innerHeight<.85,i=this.mode==="orbit",s=this.mode==="months",r=this.mode==="wrapped",o=this.mode==="finale";if(n){this.computePortraitTargets(t,i,s,r,o);return}if(i){const l=ge.length;ge.forEach((u,d)=>{const p=this.cards[d],g=d%2,_=Math.floor(d/2),m=Math.ceil(l/2),f=_/m*Math.PI*2+this.orbitAngle+(g?Math.PI/m:0),y=Math.sin(f),b=Math.cos(f),S=y*12.6,P=b*4.2-2.6,w=(b+1)*.5,A=Math.exp(-Math.pow(S/5.4,2)),E=(g===0?3.55:-3.1)+(g===0?1:-1)*A*1.25+Math.sin(f*2+t*.55)*.25;p.targetPos.set(S,E,P),p.targetRot.set(0,-y*.24,y*(g===0?-.035:.035)),p.targetScale=.54+w*.28,p.targetOpacity=Math.max(.28,(.36+w*.64)*(1-A*(b<0?.35:.05))),p.targetGlow=w>.72?.22:.04});const h=[{x:-10.2,y:.25,z:.7,ry:.22,s:.72,op:.9},{x:9.8,y:.25,z:.95,ry:-.22,s:.8,op:.98},{x:-12.4,y:.1,z:-2.9,ry:.28,s:.56,op:.48},{x:11.8,y:.1,z:-2.9,ry:-.28,s:.56,op:.48}];_i.forEach((u,d)=>{const p=this.cards[ge.length+d],g=h[d];p.targetPos.set(g.x,g.y+Math.sin(t*.8+d)*.16,g.z),p.targetRot.set(0,g.ry,0),p.targetScale=g.s,p.targetOpacity=g.op,p.targetGlow=u.isHeroOffer?.34:.16})}else if(s){const h=-6.5249999999999995,u=3.45;Ec.forEach((d,p)=>{const g=p%4,_=Math.floor(p/4),m=h+g*4.35,f=u-_*3.05,y=-Math.pow(m*.13,2)*1.4+1.8,b=-m*.032,S=this.monthActiveOffsets[p]%d.items.length;d.items.forEach((P,w)=>{const A=vi.findIndex(C=>C.id===P.id),L=this.cards[A],E=(w-S+d.items.length)%d.items.length,M=E===0;L.targetPos.set(m+E*.16,f+E*.09,y-E*.32),L.targetRot.set(0,b,E===0?0:E%2?.065:-.055),L.targetScale=M?1.05:.88,L.targetOpacity=M?1:Math.max(.26,.58-E*.14),L.targetGlow=M?.2:0})}),_i.forEach((d,p)=>{const g=this.cards[ge.length+p],_=p/4*Math.PI*2+t*.05;g.targetPos.set(Math.cos(_)*16,Math.sin(_)*8,-14),g.targetRot.set(0,0,0),g.targetScale=.55,g.targetOpacity=0,g.targetGlow=0})}else if(r){const a=[{x:-6.9,y:.25,z:2,s:1.5,ry:.14},{x:-2,y:.55,z:3.15,s:1.68,ry:.04},{x:2.95,y:.25,z:2.35,s:1.5,ry:-.06},{x:7.2,y:.25,z:1.85,s:1.46,ry:-.16}];_i.forEach((c,l)=>{const h=this.cards[ge.length+l],u=a[l];h.targetPos.set(u.x,u.y+Math.sin(t*.9+l*1.1)*.14,u.z),h.targetRot.set(0,u.ry,0),h.targetScale=u.s,h.targetOpacity=1,h.targetGlow=c.isHeroOffer?.52:.26}),ge.forEach((c,l)=>{const h=this.cards[l],u=l/ge.length*Math.PI*2+this.orbitAngle*.45;h.targetPos.set(Math.sin(u)*16.5,Math.cos(u)*6.5,-9.5),h.targetRot.set(0,-u*.15,0),h.targetScale=.58,h.targetOpacity=.2,h.targetGlow=0})}else if(o){const a=ge.length;ge.forEach((l,h)=>{const u=this.cards[h],d=h%2,p=Math.floor(h/2),g=Math.ceil(a/2),_=p/(g-1),m=_n.lerp(-Math.PI*.62,Math.PI*.62,_)+Math.sin(this.orbitAngle*.55)*.06,f=d===0?14.3:11.4,y=d===0?6.1:5.35,b=Math.sin(m)*f,S=Math.cos(m)*y+1.1,P=d===0?-3.4:-5.4;u.targetPos.set(b,S,P),u.targetRot.set(0,-Math.sin(m)*.22,-Math.sin(m)*.035),u.targetScale=d===0?.56:.46,u.targetOpacity=d===0?.9:.58,u.targetGlow=d===0?.16:.06});const c=[{x:-3.1,y:-2.4,z:2.35,s:.66,ry:.08},{x:0,y:-2.15,z:2.95,s:.8,ry:0},{x:3.1,y:-2.4,z:2.35,s:.66,ry:-.08},{x:-6.2,y:-2.6,z:1.9,s:.62,ry:.14}];_i.forEach((l,h)=>{const u=this.cards[ge.length+h],p=[-2.9,0,2.9,5.75][h]-1.42,g=c[h];u.targetPos.set(p,g.y+Math.sin(t*.95+h)*.08,g.z),u.targetRot.set(0,-p*.032,0),u.targetScale=g.s,u.targetOpacity=.98,u.targetGlow=l.isHeroOffer?.54:.24})}}computePortraitTargets(t,n,i,s,r){if(n){const c=ge.length;ge.forEach((h,u)=>{const d=this.cards[u],p=u%2,g=Math.floor(u/2),_=Math.ceil(c/2),m=g/_*Math.PI*2+this.orbitAngle+(p?Math.PI/_:0),f=Math.sin(m),y=Math.cos(m),b=f*5.4,S=y*4.6-1.8,P=(y+1)*.5,A=(p===0?5.65:-4.45)+Math.sin(m*2+t*.55)*.42;d.targetPos.set(b,A,S),d.targetRot.set(0,-f*.2,0),d.targetScale=.72+P*.42,d.targetOpacity=.48+P*.52,d.targetGlow=P>.7?.22:.04});const l=[{x:-4.2,y:8.1,z:-2,s:.72,op:.86},{x:0,y:-7.1,z:.8,s:.86,op:.96},{x:4.2,y:8.1,z:-2,s:.72,op:.86},{x:-4,y:-7.4,z:-2.2,s:.66,op:.74}];_i.forEach((h,u)=>{const d=this.cards[ge.length+u],p=l[u];d.targetPos.set(p.x,p.y+Math.sin(t*.8+u)*.14,p.z),d.targetRot.set(0,0,0),d.targetScale=p.s,d.targetOpacity=p.op,d.targetGlow=h.isHeroOffer?.4:.16})}else if(i)Ec.forEach((u,d)=>{const p=d%3,g=Math.floor(d/3),_=-3.55+p*3.55,m=5.95-g*3.55,f=this.monthActiveOffsets[d]%u.items.length;u.items.forEach((y,b)=>{const S=vi.findIndex(L=>L.id===y.id),P=this.cards[S],w=(b-f+u.items.length)%u.items.length,A=w===0;P.targetPos.set(_+w*.12,m+w*.08,1.4-w*.28),P.targetRot.set(0,0,w===0?0:w%2?.055:-.05),P.targetScale=A?1.24:1,P.targetOpacity=A?1:Math.max(.24,.56-w*.14),P.targetGlow=A?.22:0})}),_i.forEach((u,d)=>{const p=this.cards[ge.length+d];p.targetPos.set(0,0,-18),p.targetScale=.2,p.targetOpacity=0,p.targetGlow=0});else if(s){const o=[{x:-2.45,y:3.45,z:1.8,s:1.82},{x:2.35,y:3.45,z:2.25,s:1.88},{x:-2.45,y:-2.9,z:1.8,s:1.82},{x:2.45,y:-2.9,z:1.8,s:1.82}];_i.forEach((a,c)=>{const l=this.cards[ge.length+c],h=o[c];l.targetPos.set(h.x,h.y+Math.sin(t*.85+c)*.12,h.z),l.targetRot.set(0,0,0),l.targetScale=h.s,l.targetOpacity=1,l.targetGlow=a.isHeroOffer?.48:.26}),ge.forEach((a,c)=>{const l=this.cards[c],h=c/ge.length*Math.PI*2+this.orbitAngle*.35;l.targetPos.set(Math.sin(h)*7.5,Math.cos(h)*11.5,-10.5),l.targetRot.set(0,0,0),l.targetScale=.65,l.targetOpacity=.14,l.targetGlow=0})}else if(r){ge.forEach((a,c)=>{const l=this.cards[c];if(c<18){const u=c%2,g=Math.floor(c/2)/(9-1),_=_n.lerp(-5.1,5.1,g),m=Math.cos((g-.5)*Math.PI)*1.45,f=(u===0?6.8:4.55)+m+Math.sin(t*.8+c)*.12,y=u===0?-1.8:-3.4;l.targetPos.set(_,f,y),l.targetRot.set(0,-_*.04,0),l.targetScale=u===0?.68:.58,l.targetOpacity=u===0?.94:.68,l.targetGlow=.16}else{const u=c-18,d=u%2,_=Math.floor(u/2)/(6-1),m=_n.lerp(-4.9,4.9,_),f=(d===0?-6.75:-8.2)+Math.cos((_-.5)*Math.PI)*-.45,y=d===0?-2.2:-3.8;l.targetPos.set(m,f,y),l.targetRot.set(0,-m*.04,0),l.targetScale=.56,l.targetOpacity=.65,l.targetGlow=.08}});const o=[{x:-3.55,y:-3.55,z:1.5,s:.92},{x:-1.1,y:-3.3,z:2.25,s:1.06},{x:1.45,y:-3.55,z:1.5,s:.92},{x:3.7,y:-3.55,z:1.3,s:.88}];_i.forEach((a,c)=>{const l=this.cards[ge.length+c],h=o[c];l.targetPos.set(h.x,h.y+Math.sin(t*.9+c)*.1,h.z),l.targetRot.set(0,-h.x*.03,0),l.targetScale=h.s,l.targetOpacity=.98,l.targetGlow=a.isHeroOffer?.54:.24})}}update(t,n=!1){const i=Math.min(t,.05);if(this.time+=i,!n){const a=this.hoveredCard?.12:1,c=this.mode==="orbit"?this.autoSpinSpeed:this.mode==="finale"?.055:.03;this.orbitAngle+=(c*a+this.orbitVelocity)*i,this.orbitVelocity*=Math.exp(-i*2.8)}if(this.mode==="months"&&(this.monthCycleTimer+=i,this.monthCycleTimer>3.4)){this.monthCycleTimer=0;for(let a=0;a<12;a++)Ec[a].items.length>1&&this.monthActiveOffsets[a]++}this.computeTargets();const s=this.parallaxX*.12,r=-this.parallaxY*.08;this.group.rotation.y+=(s-this.group.rotation.y)*Math.min(1,i*3.5),this.group.rotation.x+=(r-this.group.rotation.x)*Math.min(1,i*3.5);const o=Math.min(1,i*4.4);this.cards.forEach(a=>{const c=this.hoveredCard===a;a.hoverAmt+=((c?1:0)-a.hoverAmt)*Math.min(1,i*9);const l=Math.sin(this.time*1.1+a.floatPhase)*.07;this.tmpPos.copy(a.targetPos),this.tmpPos.y+=l,this.tmpPos.z+=a.hoverAmt*1.15,a.mesh.position.lerp(this.tmpPos,o),this.tmpEuler.copy(a.targetRot),this.tmpQuat.setFromEuler(this.tmpEuler),a.mesh.quaternion.slerp(this.tmpQuat,o);const h=a.targetScale*(1+a.hoverAmt*.16);this.tmpScale.setScalar(h),a.mesh.scale.lerp(this.tmpScale,o);const u=Math.min(1,a.targetOpacity+a.hoverAmt*.35);a.mat.opacity+=(u-a.mat.opacity)*o,a.mesh.visible=a.mat.opacity>.02;const d=a.targetGlow+a.hoverAmt*.32;a.glowMat.opacity+=(d-a.glowMat.opacity)*o})}}var nr=typeof self<"u"?self:{};function zf(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=nr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function ss(){throw Error("Invalid UTF8")}function id(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let Go,Tc;const Px=typeof TextDecoder<"u";let Lx;const Ix=typeof TextEncoder<"u";function Vf(e){if(Ix)e=(Lx||(Lx=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Hf(e){nr.setTimeout((()=>{throw e}),0)}var Sl,Dx=zf(610401301,!1),sd=zf(748402147,!0);function rd(){var e=nr.navigator;return e&&(e=e.userAgent)?e:""}const od=nr.navigator;function Ea(e){return Ea[" "](e),e}Sl=od&&od.userAgentData||null,Ea[" "]=function(){};const Gf={};let kr=null;function Ux(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(l){for(;c<r.length;){const h=r.charAt(c++),u=kr[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Wf();let c=0;for(;;){const l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Wf(){if(!kr){kr={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Gf[n]=i;for(let s=0;s<i.length;s++){const r=i[s];kr[r]===void 0&&(kr[r]=s)}}}}var Fx=typeof Uint8Array<"u",Xf=!(!(Dx&&Sl&&Sl.brands.length>0)&&(rd().indexOf("Trident")!=-1||rd().indexOf("MSIE")!=-1))&&typeof btoa=="function";const ad=/[-_.]/g,Nx={"-":"+",_:"/",".":"="};function Ox(e){return Nx[e]||""}function Yf(e){if(!Xf)return Ux(e);e=ad.test(e)?e.replace(ad,Ox):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Jl(e){return Fx&&e!=null&&e instanceof Uint8Array}var ir={};function xs(){return Bx||(Bx=new ii(null,ir))}function Ql(e){qf(ir);var t=e.g;return(t=t==null||Jl(t)?t:typeof t=="string"?Yf(t):null)==null?t:e.g=t}var ii=class{h(){return new Uint8Array(Ql(this)||0)}constructor(e,t){if(qf(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let Bx,kx;function qf(e){if(e!==ir)throw Error("illegal external caller")}function jf(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function El(e){return jf(e=Error(e),"warning"),e}function sr(e,t){if(e!=null){var n=kx??(kx={}),i=n[e]||0;i>=t||(n[e]=i+1,jf(e=Error(),"incident"),Hf(e))}}function vr(){return typeof BigInt=="function"}var xr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function ri(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var zx=ri("jas",void 0,!0),cd=ri(void 0,"0di"),Or=ri(void 0,"1oa"),xn=ri(void 0,Symbol()),Vx=ri(void 0,"0ub"),Hx=ri(void 0,"0ubs"),bl=ri(void 0,"0ubsb"),Gx=ri(void 0,"0actk"),rr=ri("m_m","Pa",!0),ld=ri();const Kf={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Zf=Object.defineProperties,vt=xr?zx:"Ga";var Ss;const hd=[];function ro(e,t){xr||vt in e||Zf(e,Kf),e[vt]|=t}function ke(e,t){xr||vt in e||Zf(e,Kf),e[vt]=t}function oo(e){return ro(e,34),e}function $r(e){return ro(e,8192),e}ke(hd,7),Ss=Object.freeze(hd);var or={};function yn(e,t){return t===void 0?e.h!==Ms&&!!(2&(0|e.v[vt])):!!(2&t)&&e.h!==Ms}const Ms={};function th(e,t){if(e!=null){if(typeof e=="string")e=e?new ii(e,ir):xs();else if(e.constructor!==ii)if(Jl(e))e=e.length?new ii(new Uint8Array(e),ir):xs();else{if(!t)throw Error();e=void 0}}return e}class ud{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var Wx=Object.freeze({});function $f(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var Jf={};function Mr(e){return 128&e?Jf:void 0}function ba(e){return e.Na=!0,e}var Xx=ba((e=>typeof e=="number")),dd=ba((e=>typeof e=="string")),Yx=ba((e=>typeof e=="boolean")),Ta=typeof nr.BigInt=="function"&&typeof nr.BigInt(0)=="bigint";function Mn(e){var t=e;if(dd(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Xx(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Ta?BigInt(e):e=Yx(e)?e?"1":"0":dd(e)?e.trim()||"0":String(e)}var Tl=ba((e=>Ta?e>=jx&&e<=Zx:e[0]==="-"?fd(e,qx):fd(e,Kx)));const qx=Number.MIN_SAFE_INTEGER.toString(),jx=Ta?BigInt(Number.MIN_SAFE_INTEGER):void 0,Kx=Number.MAX_SAFE_INTEGER.toString(),Zx=Ta?BigInt(Number.MAX_SAFE_INTEGER):void 0;function fd(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const $x=typeof Uint8Array.prototype.slice=="function";let Jx,_e=0,Le=0;function pd(e){const t=e>>>0;_e=t,Le=(e-t)/4294967296>>>0}function ar(e){if(e<0){pd(-e);const[t,n]=ih(_e,Le);_e=t>>>0,Le=n>>>0}else pd(e)}function eh(e){const t=Jx||(Jx=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Le=0,_e=t.getUint32(0,!0)}function Qf(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Jr(e,t)}function Qx(e,t){return Mn(vr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Jr(e,t))}function tp(e,t){return vr()?Mn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Mn(nh(e,t))}function Jr(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else vr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+md(n)+md(e));return n}function md(e){return e=String(e),"0000000".slice(e.length)+e}function nh(e,t){if(2147483648&t)if(vr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=ih(e,t);e="-"+Jr(n,i)}else e=Jr(e,t);return e}function Aa(e){if(e.length<16)ar(Number(e));else if(vr())e=BigInt(e),_e=Number(e&BigInt(4294967295))>>>0,Le=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Le=_e=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Le*=1e6,_e=1e6*_e+r,_e>=4294967296&&(Le+=Math.trunc(_e/4294967296),Le>>>=0,_e>>>=0)}if(t){const[i,s]=ih(_e,Le);_e=i,Le=s}}}function ih(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function qn(e){return Array.prototype.slice.call(e)}const ao=typeof BigInt=="function"?BigInt.asIntN:void 0,t3=typeof BigInt=="function"?BigInt.asUintN:void 0,ys=Number.isSafeInteger,wa=Number.isFinite,cr=Math.trunc,e3=Mn(0);function zr(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function ni(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Qr(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function ep(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const n3=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function co(e){switch(typeof e){case"bigint":return!0;case"number":return wa(e);case"string":return n3.test(e);default:return!1}}function yr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return wa(e)?0|e:void 0}function np(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return wa(e)?e>>>0:void 0}function ip(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Aa(e),nh(_e,Le))}function sh(e){if(e=cr(e),!ys(e)){ar(e);var t=_e,n=Le;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=Qf(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function sp(e){var t=cr(Number(e));return ys(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),ip(e))}function rp(e){var t=cr(Number(e));return ys(t)?Mn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),vr()?Mn(ao(64,BigInt(e))):Mn(ip(e)))}function op(e){return ys(e)?e=Mn(sh(e)):(e=cr(e),ys(e)?e=String(e):(ar(e),e=nh(_e,Le)),e=Mn(e)),e}function fa(e){const t=typeof e;return e==null?e:t==="bigint"?Mn(ao(64,e)):co(e)?t==="string"?rp(e):op(e):void 0}function ap(e){if(typeof e!="string")throw Error();return e}function lo(e){if(e!=null&&typeof e!="string")throw Error();return e}function We(e){return e==null||typeof e=="string"?e:void 0}function rh(e,t,n,i){return e!=null&&e[rr]===or?e:Array.isArray(e)?((i=(n=0|e[vt])|32&i|2&i)!==n&&ke(e,i),new t(e)):(n?2&i?((e=t[cd])||(oo((e=new t).v),e=t[cd]=e),t=e):t=new t:t=void 0,t)}function i3(e,t,n){if(t)t:{if(!co(t=e))throw El("int64");switch(typeof t){case"string":t=rp(t);break t;case"bigint":t=Mn(ao(64,t));break t;default:t=op(t)}}else t=fa(e);return(e=t)==null?n?e3:void 0:e}const s3={};let r3=(function(){try{return Ea(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Ac{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const o3=r3?(Object.setPrototypeOf(Ac.prototype,Map.prototype),Object.defineProperties(Ac.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ac):class extends Map{constructor(){super()}};function gd(e){return e}function wc(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Ti=class extends o3{constructor(e,t,n=gd,i=gd){super(),this.J=0|e[vt],this.K=t,this.S=n,this.fa=this.K?a3:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return $r(Array.from(super.entries(),e))}clear(){wc(this),super.clear()}delete(e){return wc(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new ud(e,c3,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new ud(e,Ti.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return wc(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function a3(e,t,n,i,s,r){return e=rh(e,i,n,r),s&&(e=ah(e)),e}function c3(e){return[e,this.get(e)]}let l3;function _d(){return l3||(l3=new Ti(oo([]),void 0,void 0,void 0,s3))}function Ra(e){return xn?e[xn]:void 0}function pa(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Ti.prototype.toJSON=void 0;var Al=class{};const h3={Ka:!0};function u3(e,t){t<100||sr(Hx,1)}function Ca(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=xn;!s&&xr&&o&&(r=e[o])&&pa(r,u3),o=[];var a=e.length;let c;r=4294967295;let l=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(c=a&&e[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!h||128&t||s||(l=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let p=e[d];if(p!=null&&(p=n(p,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=p}else o[d]=p}if(c)for(let p in c){if((a=c[p])==null||(a=n(a,i))==null)continue;let g;d=+p,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[p]=a}return t&&(l?o.push(t):o[r]=t),s&&xn&&(e=Ra(e))&&e instanceof Al&&(o[xn]=(function(p){const g=new Al;return pa(p,((_,m,f)=>{g[m]=qn(f)})),g.da=p.da,g})(e)),o}function d3(e){return e[0]=to(e[0]),e[1]=to(e[1]),e}function to(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return Tl(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[vt];return e.length===0&&1&t?void 0:Ca(e,t,to)}if(e!=null&&e[rr]===or)return cp(e);if(e instanceof ii){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Xf){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Wf(),n=Gf[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let l=0,h=0;for(;l<t.length-2;l+=3){var r=t[l],o=t[l+1],a=t[l+2],c=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=c+r+o+a}switch(c=0,a=s,t.length-l){case 2:a=n[(15&(c=t[l+1]))<<2]||s;case 1:t=t[l],i[h]=n[t>>2]+n[(3&t)<<4|c>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Ti?e=e.size!==0?e.V(d3):void 0:void 0}return e}let f3,p3;function cp(e){return Ca(e=e.v,0|e[vt],to)}function ds(e,t){return lp(e,t[0],t[1])}function lp(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[vt],sd&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(sd)throw Error("carr");sr(Gx,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&ke(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const c=n[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(n[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return ke(e,64|s|i),e}function m3(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[vt];return e.length===0&&1&n?void 0:vd(e,n,t)}if(e!=null&&e[rr]===or)return xd(e);if(e instanceof Ti){if(2&(t=e.J))return e;if(!e.size)return;if(n=oo(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[rr]===or?xd(s):Array.isArray(s)?vd(s,0|s[vt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof ii?e:void 0}function vd(e,t,n){return 2&t||(!n||4096&t||16&t?e=Sr(e,t,!1,n&&!(16&t)):(ro(e,34),4&t&&Object.freeze(e))),e}function oh(e,t,n){return e=new e.constructor(t),n&&(e.h=Ms),e.m=Ms,e}function xd(e){const t=e.v,n=0|t[vt];return yn(e,n)?e:ch(e,t,n)?oh(e,t):Sr(t,n)}function Sr(e,t,n,i){return i??(i=!!(34&t)),e=Ca(e,t,m3,i),i=32,n&&(i|=2),ke(e,t=16769217&t|i),e}function ah(e){const t=e.v,n=0|t[vt];return yn(e,n)?ch(e,t,n)?oh(e,t,!0):new e.constructor(Sr(t,n,!1)):e}function Er(e){if(e.h!==Ms)return!1;var t=e.v;return ro(t=Sr(t,0|t[vt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function br(e){if(!Er(e)&&yn(e,0|e.v[vt]))throw Error()}function Es(e,t){t===void 0&&(t=0|e[vt]),32&t&&!(4096&t)&&ke(e,4096|t)}function ch(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(ke(t,2|n),e.h=Ms,!0)}const hp=Mn(0),Fi={};function ve(e,t,n,i,s){if((t=Ai(e.v,t,n,s))!==null||i&&e.m!==Ms)return t}function Ai(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function oe(e,t,n,i){br(e),Fe(e=e.v,0|e[vt],t,n,i)}function Fe(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[vt]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function hs(){return Wx===void 0?2:4}function us(e,t,n,i,s){let r=e.v,o=0|r[vt];i=yn(e,o)?1:i,s=!!s||i===3,i===2&&Er(e)&&(r=e.v,o=0|r[vt]);let a=(e=lh(r,t))===Ss?7:0|e[vt],c=hh(a,o);var l=!(4&c);if(l){4&c&&(e=qn(e),a=0,c=ps(c,o),o=Fe(r,o,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|c),c=n&=-1025,c&=-4097}return c!==a&&(ke(e,c),2&c&&Object.freeze(e)),up(e,c,r,o,t,i,l,s)}function up(e,t,n,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?fs(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&ke(e,t),Object.freeze(e)):(r===2&&fs(t)&&(e=qn(e),c=0,t=ps(t,i),i=Fe(n,i,s,e)),fs(t)||(a||(t|=16),t!==c&&ke(e,t))),2&t||!(4096&t||16&t)||Es(n,i),e}function lh(e,t,n){return e=Ai(e,t,n),Array.isArray(e)?e:Ss}function hh(e,t){return 2&t&&(e|=2),1|e}function fs(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function dp(e){return th(e,!0)}function fp(e){e=qn(e);for(let t=0;t<e.length;t++){const n=e[t]=qn(e[t]);Array.isArray(n[1])&&(n[1]=oo(n[1]))}return $r(e)}function Bi(e,t,n,i){br(e),Fe(e=e.v,0|e[vt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Tr(e,t,n){if(2&t)throw Error();const i=Mr(t);let s=lh(e,n,i),r=s===Ss?7:0|s[vt],o=hh(r,t);return(2&o||fs(o)||16&o)&&(o===r||fs(o)||ke(s,o),s=qn(s),r=0,o=ps(o,t),Fe(e,t,n,s,i)),o&=-13,o!==r&&ke(s,o),s}function Rc(e,t){var n=sm;return dh(uh(e=e.v),e,void 0,n)===t?t:-1}function uh(e){if(xr)return e[Or]??(e[Or]=new Map);if(Or in e)return e[Or];const t=new Map;return Object.defineProperty(e,Or,{value:t}),t}function pp(e,t,n,i,s){const r=uh(e),o=dh(r,e,t,n,s);return o!==i&&(o&&(t=Fe(e,t,o,void 0,s)),r.set(n,i)),t}function dh(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Ai(t,a,s)!=null&&(r!==0&&(n=Fe(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function fh(e,t,n){let i=0|e[vt];const s=Mr(i),r=Ai(e,n,s);let o;if(r!=null&&r[rr]===or){if(!yn(r))return Er(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[vt];2&a&&(o=Sr(o,a))}return o=ds(o,t),o!==r&&Fe(e,i,n,o,s),o}function mp(e,t,n,i,s){let r=!1;if((i=Ai(e,i,s,(o=>{const a=rh(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!yn(i)&&Es(e,t),i}function Jt(e,t,n,i){let s=e.v,r=0|s[vt];if((t=mp(s,r,t,n,i))==null)return t;if(r=0|s[vt],!yn(e,r)){const o=ah(t);o!==t&&(Er(e)&&(s=e.v,r=0|s[vt]),r=Fe(s,r,n,t=o,i),Es(s,r))}return t}function gp(e,t,n,i,s,r,o,a){var c=yn(e,n);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&Er(e)&&(n=0|(t=e.v)[vt]);var l=(e=lh(t,s))===Ss?7:0|e[vt],h=hh(l,n);if(a=!(4&h)){var u=e,d=n;const p=!!(2&h);p&&(d|=2);let g=!p,_=!0,m=0,f=0;for(;m<u.length;m++){const y=rh(u[m],i,!1,d);if(y instanceof i){if(!p){const b=yn(y);g&&(g=!b),_&&(_=b)}u[f++]=y}}f<m&&(u.length=f),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==l&&(ke(e,h),2&h&&Object.freeze(e)),c&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(fs(h)&&(e=qn(e),h=ps(h,n),n=Fe(t,n,s,e)),i=e,c=h,l=0;l<i.length;l++)(u=i[l])!==(h=ah(u))&&(i[l]=h);c|=8,ke(e,h=c=i.length?4096|c:-4097&c)}return up(e,h,t,n,s,r,a,o)}function wi(e,t,n){const i=e.v;return gp(e,i,0|i[vt],t,n,hs(),!1,!0)}function _p(e){return e==null&&(e=void 0),e}function Rt(e,t,n,i,s){return oe(e,n,i=_p(i),s),i&&!yn(i)&&Es(e.v),e}function Gr(e,t,n,i){t:{var s=i=_p(i);br(e);const r=e.v;let o=0|r[vt];if(s==null){const a=uh(r);if(dh(a,r,o,n)!==t)break t;a.set(n,0)}else o=pp(r,o,n,t);Fe(r,o,t,s)}i&&!yn(i)&&Es(e.v)}function ps(e,t){return-273&(2&t?2|e:-3&e)}function ph(e,t,n,i){var s=i;br(e),e=gp(e,i=e.v,0|i[vt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Ss?7:0|e[vt],(s=yn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&ke(e,n),s||Es(i)}function Un(e,t,n){return yr(ve(e,t,void 0,n))}function we(e,t){return ve(e,t,void 0,void 0,ni)??0}function Ri(e,t,n){if(n!=null){if(typeof n!="number"||!wa(n))throw El("int32");n|=0}oe(e,t,n)}function St(e,t,n){oe(e,t,zr(n))}function Sn(e,t,n){Bi(e,t,lo(n),"")}function ma(e,t,n){{br(e);const o=e.v;let a=0|o[vt];if(n==null)Fe(o,a,t);else{var i=e=n===Ss?7:0|n[vt],s=fs(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=qn(n),i=0,e=ps(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const c=n[s],l=ap(c);Object.is(c,l)||(r&&(n=qn(n),i=0,e=ps(e,a),r=!1),n[s]=l)}e!==i&&(r&&(n=qn(n),e=ps(e,a)),ke(n,e)),Fe(o,a,t,n)}}}function Pa(e,t,n){br(e),us(e,t,We,2,!0).push(ap(n))}var zs=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function mh(e,t){if(typeof e=="string")return new zs(Yf(e),t);if(Array.isArray(e))return new zs(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new zs(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new zs(e,!1);if(e.constructor===ii)return t=Ql(e)||new Uint8Array(0),new zs(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new zs(e,!1);throw Error()}function gh(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(ms(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function _h(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return ms(e,n),!!(127&t)}throw Error()}function qi(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return ms(e,n),s}function si(e){return qi(e)>>>0}function ga(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],ms(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function g3(e){return qi(e)}function ms(e,t){if(e.g=t,t>e.l)throw Error()}function vp(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function xp(e,t){if(t==0)return xs();var n=vp(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):$x?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?xs():new ii(n,ir)}var Md=[];function Mp(e,t,n,i){if(_a.length){const s=_a.pop();return s.o(i),s.g.init(e,t,n,i),s}return new _3(e,t,n,i)}function yp(e){e.g.clear(),e.l=-1,e.h=-1,_a.length<100&&_a.push(e)}function Sp(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=si(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function ra(e){switch(e.h){case 0:e.h!=0?ra(e):_h(e.g);break;case 1:ms(e=e.g,e.g+8);break;case 2:if(e.h!=2)ra(e);else{var t=si(e.g);ms(e=e.g,e.g+t)}break;case 5:ms(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!Sp(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}ra(e)}break;default:throw Error()}}function ho(e,t,n){const i=e.g.l;var s=si(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function vh(e){var t=si(e.g),n=vp(e=e.g,t);if(e=e.h,Px){var i,s=e;(i=Tc)||(i=Tc=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Go===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Go=!0}catch{Go=!1}}throw!Go&&(Tc=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?ss():(a=e[r++],o<194||(192&a)!=128?(r--,ss()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?ss():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,ss()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?ss():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,ss()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):ss(),n.length>=8192&&(c=id(c,n),n.length=0)}r=id(c,n)}return r}function Ep(e){const t=si(e.g);return xp(e.g,t)}function La(e,t,n){var i=si(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var _3=class{constructor(e,t,n,i){if(Md.length){const s=Md.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=mh(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},_a=[];function yd(e){return e?/^\d+$/.test(e)?(Aa(e),new wl(_e,Le)):null:v3||(v3=new wl(0,0))}var wl=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let v3;function Sd(e){return e?/^-?\d+$/.test(e)?(Aa(e),new Rl(_e,Le)):null:x3||(x3=new Rl(0,0))}var Rl=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let x3;function js(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Ar(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Ia(e,t){if(t>=0)Ar(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function xh(e){var t=_e;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function lr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Fn(e,t,n){Ar(e.g,8*t+n)}function Mh(e,t){return Fn(e,t,2),t=e.g.end(),lr(e,t),t.push(e.h),t}function yh(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Da(e,t,n){Fn(e,t,2),Ar(e.g,n.length),lr(e,e.g.end()),lr(e,n)}function va(e,t,n,i){n!=null&&(t=Mh(e,t),i(n,e),yh(e,t))}function oi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var Sh=oi(),bp=oi(),Eh=oi(),bh=oi(),Th=oi(),Tp=oi(),M3=oi(),Ua=oi(),Ap=oi(),wp=oi();function ai(e,t,n){var i=e.v;xn&&xn in i&&(i=i[xn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var xt=class{constructor(e,t){this.v=lp(e,t,void 0,2048)}toJSON(){return cp(this)}j(){var e=eM,t=this.v,n=e.g,i=xn;if(xr&&i&&t[i]?.[n]!=null&&sr(Vx,3),t=e.g,ld&&xn&&ld===void 0&&(i=(n=this.v)[xn])&&(i=i.da))try{i(n,t,h3)}catch(s){Hf(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[vt];return ch(this,e,t)?oh(this,e,!0):new this.constructor(Sr(e,t,!1))}};xt.prototype[rr]=or,xt.prototype.toString=function(){return this.v.toString()};var wr=class{constructor(e,t,n){this.g=e,this.h=t,e=Sh,this.l=!!e&&n===e||!1}};function Fa(e,t){return new wr(e,t,Sh)}function Rp(e,t,n,i,s){va(e,n,Ip(t,i),s)}const y3=Fa((function(e,t,n,i,s){return e.h===2&&(ho(e,fh(t,i,n),s),!0)}),Rp),S3=Fa((function(e,t,n,i,s){return e.h===2&&(ho(e,fh(t,i,n),s),!0)}),Rp);var Na=Symbol(),Oa=Symbol(),Cl=Symbol(),Ed=Symbol(),bd=Symbol();let Cp,Pp;function bs(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return f3||(f3=[0,void 0,!0]);case"number":return u>0?void 0:u===0?p3||(p3=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,Cp??(Cp=r),Pp??(Pp=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof wr?u=r:(u=y3,o--),u?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){const d=a[c];l?n(s,c,u,l,d):t(s,c,u,d)}}return i[e]=s}function Lp(e){return Array.isArray(e)?e[0]instanceof wr?e:[S3,e]:[e,void 0]}function Ip(e,t){return e instanceof xt?e.v:Array.isArray(e)?ds(e,t):void 0}function Ah(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function wh(e,t,n,i,s){const r=n.g;let o,a;e[t]=(c,l,h)=>r(c,l,h,a||(a=bs(Oa,Ah,wh,i).T),o||(o=Rh(i)),s)}function Rh(e){let t=e[Cl];if(t!=null)return t;const n=bs(Oa,Ah,wh,e);return t=n.ma?(i,s)=>Cp(i,s,n):(i,s)=>{for(;Sp(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=b3(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,ra(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=xp(a.g,c);o=void 0,a=i,c&&((o=a[xn]??(a[xn]=new Al))[r]??(o[r]=[])).push(c)}}return(i=Ra(i))&&(i.da=n.qa[bd]),!0},e[Cl]=t,e[bd]=E3.bind(e),t}function E3(e,t,n,i){var s=this[Oa];const r=this[Cl],o=ds(void 0,s.T),a=Ra(e);if(a){var c=!1,l=s.ba;if(l){if(s=(h,u,d)=>{if(d.length!==0)if(l[u])for(const p of d){h=Mp(p);try{c=!0,r(o,h)}finally{yp(h)}}else i?.(e,u,d)},t==null)pa(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(c){let h=0|e[vt];if(2&h&&2048&h&&!n?.Ka)throw Error();const u=Mr(h),d=(p,g)=>{if(Ai(e,p,u)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(h=Fe(e,h,p,g,u)),delete a[p]};t==null?$f(o,0|o[vt],((p,g)=>{d(p,g)})):d(t,Ai(o,t,u))}}}}function b3(e){const t=(e=Lp(e))[0].g;if(e=e[1]){const n=Rh(e),i=bs(Oa,Ah,wh,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function Ba(e,t,n){e[t]=n.h}function ka(e,t,n,i){let s,r;const o=n.h;e[t]=(a,c,l)=>o(a,c,l,r||(r=bs(Na,Ba,ka,i).T),s||(s=Dp(i)))}function Dp(e){let t=e[Ed];if(!t){const n=bs(Na,Ba,ka,e);t=(i,s)=>Up(i,s,n),e[Ed]=t}return t}function Up(e,t,n){$f(e,0|e[vt],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var l=(c=Lp(c))[0].h;if(c=c[1]){const h=Dp(c),u=bs(Na,Ba,ka,c).T;c=o.ma?Pp(u,h):(d,p,g)=>l(d,p,g,u,h)}else c=l;return o[a]=c}})(n,i);r?r(t,s,i):i<500||sr(bl,3)}})),(e=Ra(e))&&pa(e,((i,s,r)=>{for(lr(t,t.g.end()),i=0;i<r.length;i++)lr(t,Ql(r[i])||new Uint8Array(0))}))}const T3=Mn(0);function Rr(e,t){if(Array.isArray(t)){var n=0|t[vt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&ke(t,e),2&e&&Object.freeze(t),t}}function Ze(e,t,n){return new wr(e,t,n)}function Cr(e,t,n){return new wr(e,t,n)}function $e(e,t,n){Fe(e,0|e[vt],t,n,Mr(0|e[vt]))}var A3=Fa((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=qn(e=ho(e,ds([void 0,void 0],i),s)),s=Mr(i=0|t[vt]),2&i)throw Error();let r=Ai(t,n,s);if(r instanceof Ti)(2&r.J)!=0?(r=r.V(),r.push(e),Fe(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[vt];8192&o||ke(r,o|=8192),2&o&&(r=fp(r),Fe(t,i,n,r,s)),r.push(e)}else Fe(t,i,n,$r([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Ti)t.forEach(((r,o)=>{va(e,n,ds([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&va(e,n,ds(o,i),s)}$r(t)}}));function Fp(e,t,n){(t=ni(t))!=null&&(Fn(e,n,5),e=e.g,eh(t),xh(e))}function Np(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(ao(64,i));if(co(i)){if(s==="string")return sp(i);if(s==="number")return sh(i)}})(t),t!=null&&(typeof t=="string"&&Sd(t),t!=null))switch(Fn(e,n,0),typeof t){case"number":e=e.g,ar(t),js(e,_e,Le);break;case"bigint":n=BigInt.asUintN(64,t),n=new Rl(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),js(e.g,n.h,n.g);break;default:n=Sd(t),js(e.g,n.h,n.g)}}function Op(e,t,n){(t=yr(t))!=null&&t!=null&&(Fn(e,n,0),Ia(e.g,t))}function Bp(e,t,n){(t=ep(t))!=null&&(Fn(e,n,0),e.g.g.push(t?1:0))}function kp(e,t,n){(t=We(t))!=null&&Da(e,n,Vf(t))}function zp(e,t,n,i,s){va(e,n,Ip(t,i),s)}function Vp(e,t,n){(t=t==null||typeof t=="string"||t instanceof ii?t:void 0)!=null&&Da(e,n,mh(t,!0).buffer)}function Hp(e,t,n){(t=np(t))!=null&&t!=null&&(Fn(e,n,0),Ar(e.g,t))}function Gp(e,t,n){return(e.h===5||e.h===2)&&(t=Tr(t,0|t[vt],n),e.h==2?La(e,ga,t):t.push(ga(e.g)),!0)}var Ie=Ze((function(e,t,n){return e.h===5&&($e(t,n,ga(e.g)),!0)}),Fp,Ua),w3=Cr(Gp,(function(e,t,n){if((t=Rr(ni,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Fn(i,s,5),i=i.g,eh(r),xh(i))}}),Ua),Ch=Cr(Gp,(function(e,t,n){if((t=Rr(ni,t))!=null&&t.length){Fn(e,n,2),Ar(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,eh(t[i]),xh(n)}}),Ua),R3=Ze((function(e,t,n){return e.h===5&&($e(t,n,(e=ga(e.g))===0?void 0:e),!0)}),Fp,Ua),ji=Ze((function(e,t,n){return e.h!==0?e=!1:($e(t,n,gh(e.g,tp)),e=!0),e}),Np,Tp),Cc=Ze((function(e,t,n){return e.h!==0?t=!1:($e(t,n,(e=gh(e.g,tp))===T3?void 0:e),t=!0),t}),Np,Tp),C3=Ze((function(e,t,n){return e.h!==0?e=!1:($e(t,n,gh(e.g,Qx)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(t3(64,i));if(co(i)){if(s==="string")return s=cr(Number(i)),ys(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Aa(i),i=Jr(_e,Le))),i;if(s==="number")return(i=cr(i))>=0&&ys(i)||(ar(i),i=Qf(_e,Le)),i}})(t),t!=null&&(typeof t=="string"&&yd(t),t!=null))switch(Fn(e,n,0),typeof t){case"number":e=e.g,ar(t),js(e,_e,Le);break;case"bigint":n=BigInt.asUintN(64,t),n=new wl(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),js(e.g,n.h,n.g);break;default:n=yd(t),js(e.g,n.h,n.g)}}),M3),Ue=Ze((function(e,t,n){return e.h===0&&($e(t,n,qi(e.g)),!0)}),Op,bh),uo=Cr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Tr(t,0|t[vt],n),e.h==2?La(e,qi,t):t.push(qi(e.g)),!0)}),(function(e,t,n){if((t=Rr(yr,t))!=null&&t.length){n=Mh(e,n);for(let i=0;i<t.length;i++)Ia(e.g,t[i]);yh(e,n)}}),bh),Xs=Ze((function(e,t,n){return e.h===0&&($e(t,n,(e=qi(e.g))===0?void 0:e),!0)}),Op,bh),xe=Ze((function(e,t,n){return e.h===0&&($e(t,n,_h(e.g)),!0)}),Bp,bp),gs=Ze((function(e,t,n){return e.h===0&&($e(t,n,(e=_h(e.g))===!1?void 0:e),!0)}),Bp,bp),je=Cr((function(e,t,n){return e.h===2&&(e=vh(e),Tr(t,0|t[vt],n).push(e),!0)}),(function(e,t,n){if((t=Rr(We,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&Da(i,s,Vf(r))}}),Eh),zi=Ze((function(e,t,n){return e.h===2&&($e(t,n,(e=vh(e))===""?void 0:e),!0)}),kp,Eh),ae=Ze((function(e,t,n){return e.h===2&&($e(t,n,vh(e)),!0)}),kp,Eh),He=(function(e,t,n=Sh){return new wr(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=ds(void 0,i),Tr(t,0|t[vt],n).push(i),ho(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)zp(e,t[r],n,i,s);1&(e=0|t[vt])||ke(t,1|e)}})),fe=Fa((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[vt];return pp(t,o,r,n,Mr(o)),ho(e,t=fh(t,i,n),s),!0}),zp),Wp=Ze((function(e,t,n){return e.h===2&&($e(t,n,Ep(e)),!0)}),Vp,Ap),P3=Cr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Tr(t,0|t[vt],n),e.h==2?La(e,si,t):t.push(si(e.g)),!0)}),(function(e,t,n){if((t=Rr(np,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Fn(i,s,0),Ar(i.g,r))}}),Th),L3=Ze((function(e,t,n){return e.h===0&&($e(t,n,(e=si(e.g))===0?void 0:e),!0)}),Hp,Th),Ke=Ze((function(e,t,n){return e.h===0&&($e(t,n,qi(e.g)),!0)}),(function(e,t,n){(t=yr(t))!=null&&(t=parseInt(t,10),Fn(e,n,0),Ia(e.g,t))}),wp);class I3{constructor(t,n){var i=bn;this.g=t,this.h=n,this.m=Jt,this.j=Rt,this.defaultValue=void 0,this.l=i.Oa!=null?Jf:void 0}register(){Ea(this)}}function ci(e,t){return new I3(e,t)}function Ki(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=Mp(n,void 0,void 0,r);try{const o=new e,a=o.v;Rh(t)(a,n);var s=o}finally{yp(n)}}return s}}function za(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Up(this.v,t,bs(Na,Ba,ka,e)),lr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Td=class extends xt{constructor(e){super(e)}},Ad=[0,zi,Ze((function(e,t,n){return e.h===2&&($e(t,n,(e=Ep(e))===xs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof xt){const i=t.Ra;return void(i?(t=i(t),t!=null&&Da(e,n,mh(t,!0).buffer)):sr(bl,3))}if(Array.isArray(t))return void sr(bl,3)}Vp(e,t,n)}),Ap)];let Pc,wd=globalThis.trustedTypes;function Rd(e){var t;return Pc===void 0&&(Pc=(function(){let n=null;if(!wd)return n;try{const i=s=>s;n=wd.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=Pc)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Wo(e,...t){if(t.length===0)return Rd(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Rd(n)}var Xp=[0,Ue,Ke,xe,-1,uo,Ke,-1,xe],D3=class extends xt{constructor(e){super(e)}},Yp=[0,xe,ae,xe,Ke,-1,Cr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Tr(t,0|t[vt],n),e.h==2?La(e,g3,t):t.push(qi(e.g)),!0)}),(function(e,t,n){if((t=Rr(yr,t))!=null&&t.length){n=Mh(e,n);for(let i=0;i<t.length;i++)Ia(e.g,t[i]);yh(e,n)}}),wp),ae,-1,[0,xe,-1],Ke,xe,-1],qp=[0,3,xe,-1,2,[0,[2],Ue,fe,[0,Ze((function(e,t,n){return e.h===0&&($e(t,n,si(e.g)),!0)}),Hp,Th)]],[0,Ke,xe,Ke,xe,Ke,xe,ae,-1],[0,[3,4],ae,-1,fe,[0,Ue],fe,[0,Ke]],[0]],jp=[0,ae,-2],Cd=class extends xt{constructor(e){super(e)}},Kp=[0],Zp=[0,Ue,xe,1,xe,-4],bn=class extends xt{constructor(e){super(e,2)}},Ne={};Ne[336783863]=[0,ae,xe,-1,Ue,[0,[1,2,3,4,5,6,7,8,9],fe,Kp,fe,Yp,fe,jp,fe,Zp,fe,Xp,fe,[0,ae,-2],fe,[0,ae,Ke],fe,qp,fe,[0,Ke,-1,xe]],[0,ae],xe,[0,[1,3],[2,4],fe,[0,uo],-1,fe,[0,je],-1,He,[0,ae,-1]],ae];var Pd=[0,Cc,-1,gs,-3,Cc,uo,zi,Xs,Cc,-1,gs,Xs,gs,-2,zi];function pe(e,t){Pa(e,3,t)}function Wt(e,t){Pa(e,4,t)}var hn=class extends xt{constructor(e){super(e,500)}o(e){return Rt(this,0,7,e)}},Wr=[-1,{}],Ld=[0,ae,1,Wr],Id=[0,ae,je,Wr];function Nn(e,t){ph(e,1,hn,t)}function ye(e,t){Pa(e,10,t)}function te(e,t){Pa(e,15,t)}var Tn=class extends xt{constructor(e){super(e,500)}o(e){return Rt(this,0,1001,e)}},$p=[-500,He,[-500,zi,-1,je,-3,[-2,Ne,xe],He,Ad,Xs,-1,Ld,Id,He,[0,zi,gs],zi,Pd,Xs,je,987,je],4,He,[-500,ae,-1,[-1,{}],998,ae],He,[-500,ae,je,-1,[-2,{},xe],997,je,-1],Xs,He,[-500,ae,je,Wr,998,je],je,Xs,Ld,Id,He,[0,zi,-1,Wr],je,-2,Pd,zi,-1,gs,[0,gs,L3],978,Wr,He,Ad];Tn.prototype.g=za($p);var U3=Ki(Tn,$p),F3=class extends xt{constructor(e){super(e)}},Jp=class extends xt{constructor(e){super(e)}g(){return wi(this,F3,1)}},Qp=[0,He,[0,Ue,Ie,ae,-1]],Va=Ki(Jp,Qp),N3=class extends xt{constructor(e){super(e)}},O3=class extends xt{constructor(e){super(e)}},Lc=class extends xt{constructor(e){super(e)}l(){return Jt(this,N3,2)}g(){return wi(this,O3,5)}},tm=Ki(class extends xt{constructor(e){super(e)}},[0,je,uo,Ch,[0,Ke,[0,Ue,-3],[0,Ie,-3],[0,Ue,-1,[0,He,[0,Ue,-2]]],He,[0,Ie,-1,ae,Ie]],ae,-1,ji,He,[0,Ue,Ie],je,ji]),em=class extends xt{constructor(e){super(e)}},Ks=Ki(class extends xt{constructor(e){super(e)}},[0,He,[0,Ie,-4]]),nm=class extends xt{constructor(e){super(e)}},fo=Ki(class extends xt{constructor(e){super(e)}},[0,He,[0,Ie,-4]]),B3=class extends xt{constructor(e){super(e)}},k3=[0,Ue,-1,Ch,Ke],im=class extends xt{constructor(e){super(e)}};im.prototype.g=za([0,Ie,-4,ji]);var z3=class extends xt{constructor(e){super(e)}},V3=Ki(class extends xt{constructor(e){super(e)}},[0,He,[0,1,Ue,ae,Qp],ji]),Dd=class extends xt{constructor(e){super(e)}},H3=class extends xt{constructor(e){super(e)}na(){const e=ve(this,1,void 0,void 0,dp);return e??xs()}},G3=class extends xt{constructor(e){super(e)}},sm=[1,2],W3=Ki(class extends xt{constructor(e){super(e)}},[0,He,[0,sm,fe,[0,Ch],fe,[0,Wp],Ue,ae],ji]),Ph=class extends xt{constructor(e){super(e)}},rm=[0,ae,Ue,Ie,je,-1],Ud=class extends xt{constructor(e){super(e)}},X3=[0,xe,-1],Fd=class extends xt{constructor(e){super(e)}},oa=[1,2,3,4,5,6],xa=class extends xt{constructor(e){super(e)}g(){return ve(this,1,void 0,void 0,dp)!=null}l(){return We(ve(this,2))!=null}},Te=class extends xt{constructor(e){super(e)}g(){return ep(ve(this,2))??!1}},om=[0,Wp,ae,[0,Ue,ji,-1],[0,C3,ji]],De=[0,om,xe,[0,oa,fe,Zp,fe,Yp,fe,Xp,fe,Kp,fe,jp,fe,qp],Ke],Ha=class extends xt{constructor(e){super(e)}},Lh=[0,De,Ie,-1,Ue],Y3=ci(502141897,Ha);Ne[502141897]=Lh;var q3=Ki(class extends xt{constructor(e){super(e)}},[0,[0,Ke,-1,w3,P3],k3]),am=class extends xt{constructor(e){super(e)}},cm=class extends xt{constructor(e){super(e)}},Pl=[0,De,Ie,[0,De],xe],j3=ci(508968150,cm);Ne[508968150]=[0,De,Lh,Pl,Ie,[0,[0,om]]],Ne[508968149]=Pl;var Vs=class extends xt{constructor(e){super(e)}l(){return Jt(this,Ph,2)}g(){oe(this,2)}},lm=[0,De,rm];Ne[478825465]=lm;var K3=class extends xt{constructor(e){super(e)}},hm=class extends xt{constructor(e){super(e)}},Ih=class extends xt{constructor(e){super(e)}},Dh=class extends xt{constructor(e){super(e)}},um=class extends xt{constructor(e){super(e)}},Nd=[0,De,[0,De],lm,-1],dm=[0,De,Ie,Ue],Uh=[0,De,Ie],fm=[0,De,dm,Uh,Ie],Z3=ci(479097054,um);Ne[479097054]=[0,De,fm,Nd],Ne[463370452]=Nd,Ne[464864288]=dm;var $3=ci(462713202,Dh);Ne[462713202]=fm,Ne[474472470]=Uh;var J3=class extends xt{constructor(e){super(e)}},pm=class extends xt{constructor(e){super(e)}},mm=class extends xt{constructor(e){super(e)}},gm=class extends xt{constructor(e){super(e)}},Fh=[0,De,Ie,-1,Ue],Ll=[0,De,Ie,xe];gm.prototype.g=za([0,De,Uh,[0,De],Lh,Pl,Fh,Ll]);var _m=class extends xt{constructor(e){super(e)}},Q3=ci(456383383,_m);Ne[456383383]=[0,De,rm];var vm=class extends xt{constructor(e){super(e)}},tM=ci(476348187,vm);Ne[476348187]=[0,De,X3];var xm=class extends xt{constructor(e){super(e)}},Od=class extends xt{constructor(e){super(e)}},Mm=[0,Ke,-1],eM=ci(458105876,class extends xt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[vt];return e=yn(this,n),t=(function(i,s,r,o){var a=Od;!o&&Er(i)&&(r=0|(s=i.v)[vt]);var c=Ai(s,2);if(i=!1,c==null){if(o)return _d();c=[]}else if(c.constructor===Ti){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[vt])):c=[];if(o){if(!c.length)return _d();i||(i=!0,oo(c))}else i&&(i=!1,$r(c),c=fp(c));return!i&&32&r&&ro(c,32),r=Fe(s,r,2,o=new Ti(c,a,i3,void 0)),i||Es(s,r),o})(this,t,n,e),!e&&Od&&(t.ra=!0),t}});Ne[458105876]=[0,Mm,A3,[!0,ji,[0,ae,-1,je]],[0,uo,xe,Ke]];var Nh=class extends xt{constructor(e){super(e)}},ym=ci(458105758,Nh);Ne[458105758]=[0,De,ae,Mm];var Ic=class extends xt{constructor(e){super(e)}},Bd=[0,R3,-1,gs],nM=class extends xt{constructor(e){super(e)}},Sm=class extends xt{constructor(e){super(e)}},Il=[1,2];Sm.prototype.g=za([0,Il,fe,Bd,fe,[0,He,Bd]]);var Em=class extends xt{constructor(e){super(e)}},iM=ci(443442058,Em);Ne[443442058]=[0,De,ae,Ue,Ie,je,-1,xe,Ie],Ne[514774813]=Fh;var bm=class extends xt{constructor(e){super(e)}},sM=ci(516587230,bm);function Dl(e,t){return t=t?t.clone():new Ph,e.displayNamesLocale!==void 0?oe(t,1,lo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&oe(t,1),e.maxResults!==void 0?Ri(t,2,e.maxResults):"maxResults"in e&&oe(t,2),e.scoreThreshold!==void 0?St(t,3,e.scoreThreshold):"scoreThreshold"in e&&oe(t,3),e.categoryAllowlist!==void 0?ma(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&oe(t,4),e.categoryDenylist!==void 0?ma(t,5,e.categoryDenylist):"categoryDenylist"in e&&oe(t,5),t}function Tm(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Oh(e,t=-1,n=""){return{categories:e.map((i=>({index:Un(i,1)??0??-1,score:we(i,2)??0,categoryName:We(ve(i,3))??""??"",displayName:We(ve(i,4))??""??""}))),headIndex:t,headName:n}}function rM(e){const t={classifications:wi(e,z3,1).map((n=>Oh(Jt(n,Jp,4)?.g()??[],Un(n,2)??0,We(ve(n,3))??"")))};return(function(n){return n==null?n:typeof n=="bigint"?(Tl(n)?n=Number(n):(n=ao(64,n),n=Tl(n)?Number(n):String(n)),n):co(n)?typeof n=="number"?sh(n):sp(n):void 0})(ve(e,2,void 0,void 0,fa))!=null&&(t.timestampMs=Tm(ve(e,2,void 0,void 0,fa)??hp)),t}function Am(e){var t=us(e,3,ni,hs()),n=us(e,2,yr,hs()),i=us(e,1,We,hs()),s=us(e,9,We,hs());const r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=Jt(e,Lc,4)?.l())&&(r.boundingBox={originX:Un(t,1,Fi)??0,originY:Un(t,2,Fi)??0,width:Un(t,3,Fi)??0,height:Un(t,4,Fi)??0,angle:0}),Jt(e,Lc,4)?.g().length)for(const o of Jt(e,Lc,4).g())r.keypoints.push({x:ve(o,1,void 0,Fi,ni)??0,y:ve(o,2,void 0,Fi,ni)??0,score:ve(o,4,void 0,Fi,ni)??0,label:We(ve(o,3,void 0,Fi))??""});return r}function Ga(e){const t=[];for(const n of wi(e,nm,1))t.push({x:we(n,1)??0,y:we(n,2)??0,z:we(n,3)??0,visibility:we(n,4)??0});return t}function Xr(e){const t=[];for(const n of wi(e,em,1))t.push({x:we(n,1)??0,y:we(n,2)??0,z:we(n,3)??0,visibility:we(n,4)??0});return t}function kd(e){return Array.from(e,(t=>t>127?t-256:t))}function zd(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Xo;Ne[516587230]=[0,De,Fh,Ll,Ie],Ne[518928384]=Ll;const oM=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function wm(e){if(e)return!0;if(Xo===void 0)try{await WebAssembly.instantiate(oM),Xo=!0}catch{Xo=!1}return Xo}async function Yo(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await wm(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Gs=class{};function Rm(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Vd(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function Cm(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Mt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Hd(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=Cm(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Gd(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function Jn(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ni(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}Gs.forVisionTasks=function(e,t=!1){return Yo("vision",e??Wo``,t)},Gs.forTextTasks=function(e,t=!1){return Yo("text",e??Wo``,t)},Gs.forGenAiTasks=function(e,t=!1){return Yo("genai",e??Wo``,t)},Gs.forAudioTasks=function(e,t=!1){return Yo("audio",e??Wo``,t)},Gs.isSimdSupported=function(e=!1){return wm(e)};async function aM(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await Vd(r),!self.ModuleFactory||o&&(await Vd(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Dc(e,t){const n=Jt(e.baseOptions,xa,1)||new xa;typeof t=="string"?(oe(n,2,lo(t)),oe(n,1)):t instanceof Uint8Array&&(oe(n,1,th(t,!1)),oe(n,2)),Rt(e.baseOptions,0,1,n)}function Wd(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function dt(e,t){e.C=Math.max(e.C,t)}function Wa(e,t){e.B=new hn,Sn(e.B,2,"PassThroughCalculator"),pe(e.B,"free_memory"),Wt(e.B,"free_memory_unused_out"),ye(t,"free_memory"),Nn(t,e.B)}function hr(e,t){pe(e.B,t),Wt(e.B,t+"_unused_out")}function Xa(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var Ul=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Jt(this.baseOptions,xa,1)?.g()||Jt(this.baseOptions,xa,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Jt(i.baseOptions,Fd,3);if(!r){var o=r=new Fd,a=new Cd;Gr(o,4,oa,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new D3,Gr(s,2,oa,o)):(s=r,o=new Cd,Gr(s,4,oa,o))),Rt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Dc(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Dc(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{Dc(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=U3(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Wd(this)}finishProcessing(){this.g.finishProcessing(),Wd(this)}close(){this.B=void 0,this.g.closeGraph()}};function Xi(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Ul.prototype.close=Ul.prototype.close;class cM{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Xd(e,t,n){const i=e.g;if(n=Xi(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Yd(e,t){const n=e.g,i=Xi(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=Xi(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=Xi(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new cM(n,i,s,r)}function Bh(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function lM(e,t,n,i){return Bh(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Yd(e,!0)),n=e.u):(e.A||(e.A=Yd(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Pm(e,t,n){return Bh(e,t),e=Xi(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Lm(e,t,n){Bh(e,t),e.B||(e.B=Xi(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function hM(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Im=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=Xi(e.createProgram(),"Failed to create WebGL program"),this.X=Xd(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Xd(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Fl(e){var t=xi(e,1);if(!t){if(t=xi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=ur(e);var n=kh(e);if(Lm(n,i,Dm(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Dm(e){let t=xi(e,2);if(!t){const n=ur(e);t=Fm(e);const i=Fl(e),s=Um(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Nl(e)}return t}function ur(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Xi(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Um(e){if(e=ur(e),!qo)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))qo=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");qo=e.R16F}return qo}function kh(e){return e.l||(e.l=new Im),e.l}function Fm(e){const t=ur(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=xi(e,2);return n||(n=Pm(kh(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Nl(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var qo,Ve=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--qd===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!xi(this,0)}ka(){return!!xi(this,1)}R(){return!!xi(this,2)}ja(){return(t=xi(e=this,0))||(t=Fl(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return Fl(this)}N(){return Dm(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=ur(this),s=kh(this);i.activeTexture(i.TEXTURE1),n=Pm(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=Um(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Lm(s,i,n),lM(s,i,!1,(()=>{Fm(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Nl(this)})),hM(s),Nl(this)}}e.push(n)}return new Ve(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&ur(this).deleteTexture(xi(this,2)),qd=-1}};Ve.prototype.close=Ve.prototype.close,Ve.prototype.clone=Ve.prototype.clone,Ve.prototype.getAsWebGLTexture=Ve.prototype.N,Ve.prototype.getAsFloat32Array=Ve.prototype.ia,Ve.prototype.getAsUint8Array=Ve.prototype.ja,Ve.prototype.hasWebGLTexture=Ve.prototype.R,Ve.prototype.hasFloat32Array=Ve.prototype.ka,Ve.prototype.hasUint8Array=Ve.prototype.Fa;var qd=250;function Kn(...e){return e.map((([t,n])=>({start:t,end:n})))}const uM=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((jd=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Rm()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Mt(this,i||"input_audio",(r=>{Mt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Jn(this,"__graph_config__",(t=>{e(t)})),Mt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Mt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Mt(this,t,(i=>{const[s,r]=Hd(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Mt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Mt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Mt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Mt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Mt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Mt(this,t,(i=>{Mt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Mt(this,t,(i=>{Gd(this,Object.keys(e),(s=>{Gd(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Mt(this,n,(s=>{Mt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Mt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Mt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Mt(this,t,(n=>{Mt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Mt(this,n,(i=>{Mt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Mt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Jn(this,e,t),Mt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ni(this,e,t),Mt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Jn(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Mt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends jd{get ga(){return this.i}pa(e,t,n){Mt(this,t,(i=>{const[s,r]=Hd(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Jn(this,e,t),Mt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Ni(this,e,t),Mt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var jd,Zn=class extends uM{};async function Kt(e,t,n){return(async function(i,s,r,o){return aM(i,s,r,o)})(e,n.canvas??(Rm()?void 0:document.createElement("canvas")),t,n)}function Nm(e,t,n,i){if(e.U){const r=new im;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");St(r,1,(s.left+s.right)/2),St(r,2,(s.top+s.bottom)/2),St(r,4,s.right-s.left),St(r,3,s.bottom-s.top)}else St(r,1,.5),St(r,2,.5),St(r,4,1),St(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(St(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=Cm(t);n=we(r,3)*a/o,s=we(r,4)*o/a,St(r,4,n),St(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function $n(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Nm(e,t,n,e.C+1)}function li(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Nm(e,t,n,i)}function dr(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ve([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var En=class extends Ul{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Im}l(e,t=!0){if("runningMode"in e&&oe(this.baseOptions,2,Qr(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};En.prototype.close=En.prototype.close;var Pn=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Rt(e=this.h=new Ha,0,1,t=new Te),St(this.h,2,.5),St(this.h,3,.3)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&St(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&St(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},$n(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},li(this,e,n,t),this.j}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect_in"),te(e,"detections");const t=new bn;ai(t,Y3,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect_in"),Wt(n,"DETECTIONS:detections"),n.o(t),Nn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=tm(r),this.j.detections.push(Am(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Pn.prototype.detectForVideo=Pn.prototype.G,Pn.prototype.detect=Pn.prototype.F,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=async function(e,t){return Kt(Pn,e,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(e,t){return Kt(Pn,e,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(e,t){return Kt(Pn,e,t)};var zh=Kn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Vh=Kn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Hh=Kn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Om=Kn([474,475],[475,476],[476,477],[477,474]),Gh=Kn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Wh=Kn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Bm=Kn([469,470],[470,471],[471,472],[472,469]),Xh=Kn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),km=[...zh,...Vh,...Hh,...Gh,...Wh,...Xh],zm=Kn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Kd(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var be=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Rt(e=this.h=new cm,0,1,t=new Te),this.A=new am,Rt(this.h,0,3,this.A),this.u=new Ha,Rt(this.h,0,2,this.u),Ri(this.u,4,1),St(this.u,2,.5),St(this.A,2,.5),St(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"numFaces"in e&&Ri(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&St(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&St(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&St(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Kd(this),$n(this,e,t),this.j}G(e,t,n){return Kd(this),li(this,e,n,t),this.j}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect"),te(e,"face_landmarks");const t=new bn;ai(t,j3,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Nn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=fo(r),this.j.faceLandmarks.push(Ga(i));dt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{dt(this,i)})),this.outputFaceBlendshapes&&(te(e,"blendshapes"),Wt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Va(r),this.j.faceBlendshapes.push(Oh(i.g()??[]));dt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{dt(this,i)}))),this.outputFacialTransformationMatrixes&&(te(e,"face_geometry"),Wt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Jt(i=q3(r),B3,2))&&this.j.facialTransformationMatrixes.push({rows:Un(i,1)??0??0,columns:Un(i,2)??0??0,data:us(i,3,ni,hs()).slice()??[]});dt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};be.prototype.detectForVideo=be.prototype.G,be.prototype.detect=be.prototype.F,be.prototype.setOptions=be.prototype.o,be.createFromModelPath=function(e,t){return Kt(be,e,{baseOptions:{modelAssetPath:t}})},be.createFromModelBuffer=function(e,t){return Kt(be,e,{baseOptions:{modelAssetBuffer:t}})},be.createFromOptions=function(e,t){return Kt(be,e,t)},be.FACE_LANDMARKS_LIPS=zh,be.FACE_LANDMARKS_LEFT_EYE=Vh,be.FACE_LANDMARKS_LEFT_EYEBROW=Hh,be.FACE_LANDMARKS_LEFT_IRIS=Om,be.FACE_LANDMARKS_RIGHT_EYE=Gh,be.FACE_LANDMARKS_RIGHT_EYEBROW=Wh,be.FACE_LANDMARKS_RIGHT_IRIS=Bm,be.FACE_LANDMARKS_FACE_OVAL=Xh,be.FACE_LANDMARKS_CONTOURS=km,be.FACE_LANDMARKS_TESSELATION=zm;var Yh=Kn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Zd(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function $d(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Jd(e,t=!0){const n=[];for(const s of e){var i=Va(s);e=[];for(const r of i.g())i=t&&Un(r,1)!=null?Un(r,1)??0:-1,e.push({score:we(r,2)??0,index:i,categoryName:We(ve(r,3))??""??"",displayName:We(ve(r,4))??""??""});n.push(e)}return n}var pn=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(e=this.j=new um,0,1,t=new Te),this.u=new Dh,Rt(this.j,0,2,this.u),this.D=new Ih,Rt(this.u,0,3,this.D),this.A=new hm,Rt(this.u,0,2,this.A),this.h=new K3,Rt(this.j,0,3,this.h),St(this.A,2,.5),St(this.u,4,.5),St(this.D,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){Rt(this.j,0,1,e)}o(e){if(Ri(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&St(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&St(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&St(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Vs,n=t,i=Dl(e.cannedGesturesClassifierOptions,Jt(this.h,Vs,3)?.l());Rt(n,0,2,i),Rt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Jt(this.h,Vs,3)?.g();return e.customGesturesClassifierOptions?(Rt(n=t=new Vs,0,2,i=Dl(e.customGesturesClassifierOptions,Jt(this.h,Vs,4)?.l())),Rt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&Jt(this.h,Vs,4)?.g(),this.l(e)}Ha(e,t){return Zd(this),$n(this,e,t),$d(this)}Ia(e,t,n){return Zd(this),li(this,e,n,t),$d(this)}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect"),te(e,"hand_gestures"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new bn;ai(t,Z3,this.j);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"HAND_GESTURES:hand_gestures"),Wt(n,"LANDMARKS:hand_landmarks"),Wt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Wt(n,"HANDEDNESS:handedness"),n.o(t),Nn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=fo(r);const o=[];for(const a of wi(i,nm,1))o.push({x:we(a,1)??0,y:we(a,2)??0,z:we(a,3)??0,visibility:we(a,4)??0});this.landmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Ks(r);const o=[];for(const a of wi(i,em,1))o.push({x:we(a,1)??0,y:we(a,2)??0,z:we(a,3)??0,visibility:we(a,4)??0});this.worldLandmarks.push(o)}dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Jd(i,!1)),dt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Jd(i)),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Qd(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}pn.prototype.recognizeForVideo=pn.prototype.Ia,pn.prototype.recognize=pn.prototype.Ha,pn.prototype.setOptions=pn.prototype.o,pn.createFromModelPath=function(e,t){return Kt(pn,e,{baseOptions:{modelAssetPath:t}})},pn.createFromModelBuffer=function(e,t){return Kt(pn,e,{baseOptions:{modelAssetBuffer:t}})},pn.createFromOptions=function(e,t){return Kt(pn,e,t)},pn.HAND_CONNECTIONS=Yh;var en=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(e=this.h=new Dh,0,1,t=new Te),this.u=new Ih,Rt(this.h,0,3,this.u),this.j=new hm,Rt(this.h,0,2,this.j),Ri(this.j,3,1),St(this.j,2,.5),St(this.u,2,.5),St(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"numHands"in e&&Ri(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&St(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&St(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&St(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$n(this,e,t),Qd(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],li(this,e,n,t),Qd(this)}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new bn;ai(t,$3,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"LANDMARKS:hand_landmarks"),Wt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Wt(n,"HANDEDNESS:handedness"),n.o(t),Nn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=fo(r),this.landmarks.push(Ga(i));dt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Ks(r),this.worldLandmarks.push(Xr(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{dt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const c of i){i=Va(c);const l=[];for(const h of i.g())l.push({score:we(h,2)??0,index:Un(h,1)??0??-1,categoryName:We(ve(h,3))??""??"",displayName:We(ve(h,4))??""??""});a.push(l)}o.call(r,...a),dt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};en.prototype.detectForVideo=en.prototype.G,en.prototype.detect=en.prototype.F,en.prototype.setOptions=en.prototype.o,en.createFromModelPath=function(e,t){return Kt(en,e,{baseOptions:{modelAssetPath:t}})},en.createFromModelBuffer=function(e,t){return Kt(en,e,{baseOptions:{modelAssetBuffer:t}})},en.createFromOptions=function(e,t){return Kt(en,e,t)},en.HAND_CONNECTIONS=Yh;var Vm=Kn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function tf(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function ef(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Xa(e)}}function jo(e,t){e=fo(e),t.push(Ga(e))}var de=class extends En{constructor(e,t){super(new Zn(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Rt(e=this.j=new gm,0,1,t=new Te),this.I=new Ih,Rt(this.j,0,2,this.I),this.W=new J3,Rt(this.j,0,3,this.W),this.u=new Ha,Rt(this.j,0,4,this.u),this.O=new am,Rt(this.j,0,5,this.O),this.A=new pm,Rt(this.j,0,6,this.A),this.M=new mm,Rt(this.j,0,7,this.M),St(this.u,2,.5),St(this.u,3,.3),St(this.O,2,.5),St(this.A,2,.5),St(this.A,3,.3),St(this.M,2,.5),St(this.I,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){Rt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&St(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&St(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&St(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&St(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&St(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&St(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&St(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,tf(this),$n(this,e,i),ef(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,tf(this),li(this,e,s,t),ef(this)}m(){var e=new Tn;ye(e,"input_frames_image"),te(e,"pose_landmarks"),te(e,"pose_world_landmarks"),te(e,"face_landmarks"),te(e,"left_hand_landmarks"),te(e,"left_hand_world_landmarks"),te(e,"right_hand_landmarks"),te(e,"right_hand_world_landmarks");const t=new bn,n=new Td;Sn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))oe(s,2,Ca(r,0,to));else{if(!(typeof r=="string"||r instanceof ii||Jl(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Bi(s,2,th(r,!1),xs())}})(n,this.j.g());const i=new hn;Sn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),ph(i,8,Td,n),pe(i,"IMAGE:input_frames_image"),Wt(i,"POSE_LANDMARKS:pose_landmarks"),Wt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Wt(i,"FACE_LANDMARKS:face_landmarks"),Wt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Wt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Wt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Wt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Nn(e,i),Wa(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{jo(s,this.h.poseLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Ks(s),o.push(Xr(s)),dt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{dt(this,s)})),this.outputPoseSegmentationMasks&&(Wt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),hr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[dr(this,s,!0,!this.D)],dt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],dt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{jo(s,this.h.faceLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{dt(this,s)})),this.outputFaceBlendshapes&&(te(e,"extra_blendshapes"),Wt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Va(s),o.push(Oh(s.g()??[]))),dt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{dt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{jo(s,this.h.leftHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Ks(s),o.push(Xr(s)),dt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{jo(s,this.h.rightHandLandmarks),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{dt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Ks(s),o.push(Xr(s)),dt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{dt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};de.prototype.detectForVideo=de.prototype.G,de.prototype.detect=de.prototype.F,de.prototype.setOptions=de.prototype.o,de.createFromModelPath=function(e,t){return Kt(de,e,{baseOptions:{modelAssetPath:t}})},de.createFromModelBuffer=function(e,t){return Kt(de,e,{baseOptions:{modelAssetBuffer:t}})},de.createFromOptions=function(e,t){return Kt(de,e,t)},de.HAND_CONNECTIONS=Yh,de.POSE_CONNECTIONS=Vm,de.FACE_LANDMARKS_LIPS=zh,de.FACE_LANDMARKS_LEFT_EYE=Vh,de.FACE_LANDMARKS_LEFT_EYEBROW=Hh,de.FACE_LANDMARKS_LEFT_IRIS=Om,de.FACE_LANDMARKS_RIGHT_EYE=Gh,de.FACE_LANDMARKS_RIGHT_EYEBROW=Wh,de.FACE_LANDMARKS_RIGHT_IRIS=Bm,de.FACE_LANDMARKS_FACE_OVAL=Xh,de.FACE_LANDMARKS_CONTOURS=km,de.FACE_LANDMARKS_TESSELATION=zm;var Ln=class extends En{constructor(e,t){super(new Zn(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Rt(e=this.h=new _m,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return Rt(this.h,0,2,Dl(e,Jt(this.h,Ph,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},$n(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},li(this,e,n,t),this.j}m(){var e=new Tn;ye(e,"input_image"),ye(e,"norm_rect"),te(e,"classifications");const t=new bn;ai(t,Q3,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),pe(n,"IMAGE:input_image"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"CLASSIFICATIONS:classifications"),n.o(t),Nn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=rM(V3(i)),dt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ln.prototype.classifyForVideo=Ln.prototype.ta,Ln.prototype.classify=Ln.prototype.sa,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return Kt(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return Kt(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return Kt(Ln,e,t)};var mn=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!0),this.h=new vm,this.embeddings={embeddings:[]},Rt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){var t=this.h,n=Jt(this.h,Ud,2);return n=n?n.clone():new Ud,e.l2Normalize!==void 0?oe(n,1,Qr(e.l2Normalize)):"l2Normalize"in e&&oe(n,1),e.quantize!==void 0?oe(n,2,Qr(e.quantize)):"quantize"in e&&oe(n,2),Rt(t,0,2,n),this.l(e)}za(e,t){return $n(this,e,t),this.embeddings}Aa(e,t,n){return li(this,e,n,t),this.embeddings}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect"),te(e,"embeddings_out");const t=new bn;ai(t,tM,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Nn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=W3(i),this.embeddings=(function(r){return{embeddings:wi(r,G3,1).map((o=>{const a={headIndex:Un(o,3)??0??-1,headName:We(ve(o,4))??""??""};var c=o.v;return mp(c,0|c[vt],Dd,Rc(o,1))!==void 0?(o=us(o=Jt(o,Dd,Rc(o,1),void 0),1,ni,hs()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=Jt(o,H3,Rc(o,2),void 0)?.na()?.h()??c),a})),timestampMs:Tm(ve(r,2,void 0,void 0,fa)??hp)}})(i),dt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};mn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=zd(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=zd(kd(e.quantizedEmbedding),kd(t.quantizedEmbedding))}return e},mn.prototype.embedForVideo=mn.prototype.Aa,mn.prototype.embed=mn.prototype.za,mn.prototype.setOptions=mn.prototype.o,mn.createFromModelPath=function(e,t){return Kt(mn,e,{baseOptions:{modelAssetPath:t}})},mn.createFromModelBuffer=function(e,t){return Kt(mn,e,{baseOptions:{modelAssetBuffer:t}})},mn.createFromOptions=function(e,t){return Kt(mn,e,t)};var Ol=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function dM(e){const t=(function(n){return wi(n,hn,1)})(e.ca()).filter((n=>(We(ve(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Jt(t[0],bn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=We(ve(n,1))??""}))}function nf(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function sf(e){try{const t=new Ol(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Xa(e)}}Ol.prototype.close=Ol.prototype.close;var on=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Nh,this.A=new xm,Rt(this.h,0,3,this.A),Rt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,lo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){dM(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,nf(this),$n(this,e,i),sf(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,nf(this),li(this,e,s,t),sf(this)}Da(){return this.u}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect");const t=new bn;ai(t,ym,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),n.o(t),Nn(e,n),Wa(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),Wt(n,"CONFIDENCE_MASKS:confidence_masks"),hr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>dr(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),Wt(n,"CATEGORY_MASK:category_mask"),hr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=dr(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),te(e,"quality_scores"),Wt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};on.prototype.getLabels=on.prototype.Da,on.prototype.segmentForVideo=on.prototype.La,on.prototype.segment=on.prototype.segment,on.prototype.setOptions=on.prototype.o,on.createFromModelPath=function(e,t){return Kt(on,e,{baseOptions:{modelAssetPath:t}})},on.createFromModelBuffer=function(e,t){return Kt(on,e,{baseOptions:{modelAssetBuffer:t}})},on.createFromOptions=function(e,t){return Kt(on,e,t)};var Bl=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Bl.prototype.close=Bl.prototype.close;var Qn=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Nh,this.u=new xm,Rt(this.h,0,3,this.u),Rt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new Sm,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Ic;Bi(r,3,Qr(!0),!1),Bi(r,1,zr(t.keypoint.x),0),Bi(r,2,zr(t.keypoint.y),0),Gr(i,1,Il,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new nM;for(r of t.scribble)Bi(t=new Ic,3,Qr(!0),!1),Bi(t,1,zr(r.x),0),Bi(t,2,zr(r.y),0),ph(a,1,Ic,t);Gr(i,2,Il,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),$n(this,e,s);t:{try{const a=new Bl(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Xa(this)}o=void 0}return o}m(){var e=new Tn;ye(e,"image_in"),ye(e,"roi_in"),ye(e,"norm_rect_in");const t=new bn;ai(t,ym,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),pe(n,"IMAGE:image_in"),pe(n,"ROI:roi_in"),pe(n,"NORM_RECT:norm_rect_in"),n.o(t),Nn(e,n),Wa(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),Wt(n,"CONFIDENCE_MASKS:confidence_masks"),hr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>dr(this,r,!0,!this.j))),dt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],dt(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),Wt(n,"CATEGORY_MASK:category_mask"),hr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=dr(this,i,!1,!this.j),dt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,dt(this,i)}))),te(e,"quality_scores"),Wt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,dt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Qn.prototype.segment=Qn.prototype.segment,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=function(e,t){return Kt(Qn,e,{baseOptions:{modelAssetPath:t}})},Qn.createFromModelBuffer=function(e,t){return Kt(Qn,e,{baseOptions:{modelAssetBuffer:t}})},Qn.createFromOptions=function(e,t){return Kt(Qn,e,t)};var In=class extends En{constructor(e,t){super(new Zn(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Rt(e=this.h=new Em,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,lo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),e.maxResults!==void 0?Ri(this.h,3,e.maxResults):"maxResults"in e&&oe(this.h,3),e.scoreThreshold!==void 0?St(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&oe(this.h,4),e.categoryAllowlist!==void 0?ma(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&oe(this.h,5),e.categoryDenylist!==void 0?ma(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&oe(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},$n(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},li(this,e,n,t),this.j}m(){var e=new Tn;ye(e,"input_frame_gpu"),ye(e,"norm_rect"),te(e,"detections");const t=new bn;ai(t,iM,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),pe(n,"IMAGE:input_frame_gpu"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"DETECTIONS:detections"),n.o(t),Nn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=tm(r),this.j.detections.push(Am(i));dt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{dt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.prototype.detectForVideo=In.prototype.G,In.prototype.detect=In.prototype.F,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=async function(e,t){return Kt(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return Kt(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return Kt(In,e,t)};var kl=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function rf(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function of(e){try{const t=new kl(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Xa(e)}}kl.prototype.close=kl.prototype.close;var gn=class extends En{constructor(e,t){super(new Zn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Rt(e=this.h=new bm,0,1,t=new Te),this.A=new mm,Rt(this.h,0,3,this.A),this.j=new pm,Rt(this.h,0,2,this.j),Ri(this.j,4,1),St(this.j,2,.5),St(this.A,2,.5),St(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){Rt(this.h,0,1,e)}o(e){return"numPoses"in e&&Ri(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&St(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&St(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&St(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,rf(this),$n(this,e,i),of(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,rf(this),li(this,e,s,t),of(this)}m(){var e=new Tn;ye(e,"image_in"),ye(e,"norm_rect"),te(e,"normalized_landmarks"),te(e,"world_landmarks"),te(e,"segmentation_masks");const t=new bn;ai(t,sM,this.h);const n=new hn;Sn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),pe(n,"IMAGE:image_in"),pe(n,"NORM_RECT:norm_rect"),Wt(n,"NORM_LANDMARKS:normalized_landmarks"),Wt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Nn(e,n),Wa(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=fo(r),this.landmarks.push(Ga(i));dt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],dt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Ks(r),this.worldLandmarks.push(Xr(i));dt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],dt(this,i)})),this.outputSegmentationMasks&&(Wt(n,"SEGMENTATION_MASK:segmentation_masks"),hr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>dr(this,r,!0,!this.u))),dt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],dt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};gn.prototype.detectForVideo=gn.prototype.G,gn.prototype.detect=gn.prototype.F,gn.prototype.setOptions=gn.prototype.o,gn.createFromModelPath=function(e,t){return Kt(gn,e,{baseOptions:{modelAssetPath:t}})},gn.createFromModelBuffer=function(e,t){return Kt(gn,e,{baseOptions:{modelAssetBuffer:t}})},gn.createFromOptions=function(e,t){return Kt(gn,e,t)},gn.POSE_CONNECTIONS=Vm;const fM=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class pM{constructor({videoEl:t,overlayEl:n,labelEl:i,cursorEl:s,onEvent:r}){this.video=t,this.overlay=n,this.ctx=n.getContext("2d"),this.labelEl=i,this.cursorEl=s,this.onEvent=r,this.landmarker=null,this.stream=null,this.active=!1,this.rafId=null,this.lastVideoTime=-1,this.smoothX=.5,this.smoothY=.5,this.prevX=.5,this.prevY=.5,this.fistHoldTime=0,this.fistTriggered=!1,this.wasPinching=!1,this.peaceCooldown=0,this.swipeCooldown=0,this.lastTimestamp=0}async ensureModel(){if(this.landmarker)return;this.labelEl.textContent="Loading hand model…";const t=await Gs.forVisionTasks("./vision/wasm"),n=["./vision/hand_landmarker.task","https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"];let i=null;for(const s of n)try{this.landmarker=await en.createFromOptions(t,{baseOptions:{modelAssetPath:s,delegate:"GPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.42,minHandPresenceConfidence:.38,minTrackingConfidence:.38});return}catch(r){i=r}try{this.landmarker=await en.createFromOptions(t,{baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"},runningMode:"VIDEO",numHands:1});return}catch(s){throw i||s}}async start(){if(this.active)return!0;try{return await this.ensureModel(),this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.active=!0,this.lastTimestamp=performance.now(),this.labelEl.textContent="Show your hand ✨",this.cursorEl.classList.remove("hidden"),this.loop(),!0}catch(t){throw console.warn("Hand tracking unavailable:",t),this.stop(),t}}stop(){this.active=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.video.srcObject=null,this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.cursorEl.classList.add("hidden"),this.onEvent({type:"charge",value:0,nx:0,ny:0}),this.onEvent({type:"handLost"})}loop(){if(!this.active)return;this.rafId=requestAnimationFrame(()=>this.loop());const t=performance.now(),n=Math.min((t-this.lastTimestamp)/1e3,.08);if(this.lastTimestamp=t,this.peaceCooldown=Math.max(0,this.peaceCooldown-n),this.swipeCooldown=Math.max(0,this.swipeCooldown-n),this.video.readyState<2||this.video.currentTime===this.lastVideoTime)return;this.lastVideoTime=this.video.currentTime,this.prepCanvas||(this.prepCanvas=document.createElement("canvas"),this.prepCanvas.width=320,this.prepCanvas.height=240,this.prepCtx=this.prepCanvas.getContext("2d",{willReadFrequently:!1})),this.prepCtx.filter="brightness(1.45) contrast(1.22)",this.prepCtx.drawImage(this.video,0,0,320,240);const i=this.landmarker.detectForVideo(this.prepCanvas,t);if(this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),!i.landmarks||i.landmarks.length===0){this.fistHoldTime=Math.max(0,this.fistHoldTime-n*2.5),this.fistTriggered=!1,this.labelEl.textContent="Show your hand…",this.cursorEl.classList.remove("pinch"),this.onEvent({type:"charge",value:0,nx:0,ny:0}),this.onEvent({type:"handLost"});return}const s=i.landmarks[0];this.drawSkeleton(s);const r=1-s[8].x,o=s[8].y;1-s[9].x,this.prevX=this.smoothX,this.prevY=this.smoothY,this.smoothX+=(r-this.smoothX)*.28,this.smoothY+=(o-this.smoothY)*.28;const a=this.smoothX*window.innerWidth,c=this.smoothY*window.innerHeight,l=this.smoothX*2-1,h=-(this.smoothY*2-1);this.cursorEl.style.left=`${a}px`,this.cursorEl.style.top=`${c}px`;const u=s[0],d=(A,L)=>Math.hypot(A.x-L.x,A.y-L.y),p=(A,L)=>d(s[A],u)>d(s[L],u)*1.12,g=p(8,6),_=p(12,10),m=p(16,14),f=p(20,18),y=d(s[4],s[8]),b=!g&&!_&&!m&&!f,S=g&&_&&!m&&!f,P=y<.048&&!b;this.onEvent({type:"move",ndcX:l,ndcY:h,screenX:a,screenY:c});const w=(this.smoothX-this.prevX)/Math.max(n,.016);if(Math.abs(w)>2.35&&this.swipeCooldown<=0&&!b&&(this.swipeCooldown=.55,this.onEvent({type:"swipe",velocity:w>0?1.85:-1.85}),this.labelEl.textContent=w>0?"Swipe →":"← Swipe"),b){this.fistHoldTime+=n;const A=Math.min(1,this.fistHoldTime/.92);this.labelEl.textContent=A<1?`Fist · Morph ${Math.round(A*100)}%`:"2027 ✨",this.onEvent({type:"charge",value:A,screenX:a,screenY:c}),A>=1&&!this.fistTriggered&&(this.fistTriggered=!0,this.onEvent({type:"toggleMorph",ndcX:l,ndcY:h})),this.cursorEl.classList.remove("pinch")}else if(this.fistHoldTime=Math.max(0,this.fistHoldTime-n*3),this.fistHoldTime<.05&&(this.fistTriggered=!1),this.onEvent({type:"charge",value:0,screenX:a,screenY:c}),S&&this.peaceCooldown<=0)this.peaceCooldown=1.1,this.labelEl.textContent="Peace ✌ Fireworks!",this.onEvent({type:"fireworks"});else if(P)this.cursorEl.classList.add("pinch"),this.labelEl.textContent="Pinch · Focus",this.wasPinching||this.onEvent({type:"pinch",ndcX:l,ndcY:h});else{this.cursorEl.classList.remove("pinch");const A=g&&_&&m?"Open Palm · Guide":"Index · Comet";this.swipeCooldown<.25&&(this.labelEl.textContent=A)}this.wasPinching=P}drawSkeleton(t){const n=this.overlay.width,i=this.overlay.height,s=this.ctx;s.lineWidth=1.6,s.strokeStyle="rgba(139, 228, 255, 0.72)",fM.forEach(([r,o])=>{s.beginPath(),s.moveTo((1-t[r].x)*n,t[r].y*i),s.lineTo((1-t[o].x)*n,t[o].y*i),s.stroke()}),t.forEach((r,o)=>{const a=o===4||o===8||o===12||o===16||o===20;s.beginPath(),s.arc((1-r.x)*n,r.y*i,a?3:1.7,0,Math.PI*2),s.fillStyle=a?"#f6cf73":"#d8f1ff",s.fill()})}}const af={orbit:{eyebrow:"JAN — DEC 2026 · 30 MOMENTS + 4 MILESTONES",title:"Drag to glide through the year · Hold sky for 2027"},months:{eyebrow:"12 MONTHS · ONE LIVING FRAME · AUTO-CYCLING STACKS",title:"Click any month card to open full HD memory"},wrapped:{eyebrow:"2026 WRAPPED · LEETCODE · JOB HUNT · SPOTIFY · YOUTUBE",title:"330+ applications, 1 offer letter — ready for 2027"},finale:{eyebrow:"HAPPY NEW YEAR 2027 · MANOJ KAMMINANA",title:"Every lesson, every win — here’s to what comes next"}},mM=2*Math.PI*34;class gM{constructor(){this.canvas=document.getElementById("scene-canvas"),this.loader=document.getElementById("loader"),this.loaderSub=this.loader.querySelector(".loader-sub"),this.appRoot=document.getElementById("app"),this.captionEyebrow=document.getElementById("caption-eyebrow"),this.captionTitle=document.getElementById("caption-title"),this.countdownOverlay=document.getElementById("countdown-overlay"),this.countdownNumber=document.getElementById("countdown-number"),this.chargeRing=document.getElementById("charge-ring"),this.chargeArc=document.getElementById("charge-arc"),this.chargeLabel=document.getElementById("charge-label"),this.dock=document.getElementById("dock"),this.miniBar=document.getElementById("mini-bar"),this.startVeil=document.getElementById("start-veil"),this.btnStart=document.getElementById("btn-start"),this.btnMiniMorph=document.getElementById("btn-mini-morph"),this.btnMiniCycle=document.getElementById("btn-mini-cycle"),this.btnMiniMusic=document.getElementById("btn-mini-music"),this.btnMiniMore=document.getElementById("btn-mini-more"),this.monthStrip=document.getElementById("month-strip"),this.toastEl=document.getElementById("toast"),this.controlsOpen=!1,this.btnAuto=document.getElementById("btn-auto"),this.btnHand=document.getElementById("btn-hand"),this.btnMusic=document.getElementById("btn-music"),this.btnFireworks=document.getElementById("btn-fireworks"),this.btnHelp=document.getElementById("btn-help"),this.btnFullscreen=document.getElementById("btn-fullscreen"),this.helpPopover=document.getElementById("help-popover"),this.helpClose=document.getElementById("help-close"),this.handHud=document.getElementById("hand-hud"),this.lightbox=document.getElementById("lightbox"),this.lightboxImg=document.getElementById("lightbox-img"),this.lightboxPill=document.getElementById("lightbox-pill"),this.lightboxCounter=document.getElementById("lightbox-counter"),this.lightboxTitle=document.getElementById("lightbox-title"),this.lightboxSubtitle=document.getElementById("lightbox-subtitle"),this.mode="orbit",this.is2027=!1,this.zoomZ=18.8,this.targetZoomZ=18.8,this.lightboxIdx=-1,this.pointerDown=!1,this.pointerId=null,this.downX=0,this.downY=0,this.lastX=0,this.lastY=0,this.dragDist=0,this.isDragging=!1,this.downOnCard=null,this.holdTime=0,this.holdTriggered=!1,this.pointerScreenX=window.innerWidth/2,this.pointerScreenY=window.innerHeight/2,this.pointerNdcX=0,this.pointerNdcY=0,this.pointerMovedRecently=!1,this.lastMoveAt=0,this.autoPlaying=!1,this.autoElapsed=0,this.autoBeat=-1,this.finaleFireworkTimer=0,this.countdownTimer=null,this.toastTimer=null,this.idleTimer=null;const t=new URLSearchParams(window.location.search);this.cinemaMode=t.get("cinema")==="1",this.cinemaClock=0,this.cinemaFadeEl=null,this.cinemaMode?(this.appRoot.classList.add("cinema-mode"),this.cinemaFadeEl=document.createElement("div"),this.cinemaFadeEl.style.cssText="position:fixed;inset:0;background:#020409;pointer-events:none;z-index:85;opacity:1;",this.appRoot.appendChild(this.cinemaFadeEl)):this.appRoot.classList.add("ui-clean","awaiting-start"),this.sound=new Mx,this.rayPlane=new Oi(new F(0,0,1),-1),this.raycaster=new Df,this.tmpWorld=new F,this.initScene(),this.buildMonthStrip(),this.bindUI(),this.bindInput(),this.initHandTracker(),this.bootstrap()}initScene(){this.renderer=new xx({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(198156,1),this.renderer.outputColorSpace=an,this.scene=new Ag,this.scene.fog=new Zl(198156,.017);const t=window.innerWidth/window.innerHeight;this.camera=new Dn(46,t,.1,160),this.zoomZ=this.getDefaultZoom(),this.targetZoomZ=this.zoomZ,this.camera.position.set(0,.15,this.zoomZ),this.particles=new Tx(this.scene,window.devicePixelRatio||1),this.particles.setSculptureScale(t<.62?.66:t<.85?.82:1),this.gallery=new Cx(this.scene,this.renderer,(n,i)=>{this.loaderSub.textContent=`Loading memories… ${n} / ${i}`}),this.lastFrame=performance.now()}async bootstrap(){try{await Promise.race([document.fonts.ready,new Promise(t=>setTimeout(t,1400))])}catch{}if(await this.gallery.loadAll(),this.loader.classList.add("done"),this.cinemaMode){this.setMode("orbit"),this.particles.setFlipProgress(0),this.updateCaption("CHAPTER I · 2026 ORBIT","Thirty moments across twelve unforgettable months"),this.particles.spawnStarburst(new F(0,.25,1),!1,1.05);for(let t=0;t<65;t++)this.particles.update(1/30,!0),this.gallery.update(1/30,!1);this.renderer.render(this.scene,this.camera),this.installCinemaDirector();return}this.particles.spawnStarburst(new F(0,.35,1),!1,1.05),this.particles.spawnFirework(new F(-4,3.2,-1.5),"random"),this.particles.spawnFirework(new F(4,2.8,-1.5),"gold"),this.updateCaption(),this.animate()}installCinemaDirector(){this.cinemaBeat=-1,this.cinemaEventsFired=new Set;const t=window.innerWidth/window.innerHeight<.85,n=(s,r)=>{this.cinemaEventsFired.has(s)||(this.cinemaEventsFired.add(s),r())},i=(s,r=1/30)=>{if(this.cinemaClock=s,this.cinemaFadeEl){let l=0;s<.85?l=1-s/.85:s>28.6&&(l=Math.min(1,(s-28.6)/1.35)),this.cinemaFadeEl.style.opacity=String(l)}let o=!0;if(s<6)this.particles.setFlipProgress(0),this.cinemaBeat!==0&&(this.cinemaBeat=0,this.setMode("orbit"),this.updateCaption("CHAPTER I · 2026 ORBIT","30 moments across 12 unforgettable months")),n("orbit-b1",()=>{this.particles.spawnStarburst(new F(t?-2.8:-5.2,2,-1.8),!1,.9)}),s>=3&&n("orbit-b2",()=>{this.particles.spawnFirework(new F(t?3.2:6.8,t?3.4:2.9,-3.5),"gold")}),s>=4.6&&n("orbit-b3",()=>{this.particles.spawnFirework(new F(t?-3.4:-7,t?-2.6:2.6,-3.5),"random")});else if(s<12)this.particles.setFlipProgress(0),this.cinemaBeat!==1&&(this.cinemaBeat=1,this.setMode("months"),this.updateCaption("CHAPTER II · JANUARY — DECEMBER","Every single month in one living frame")),s>=9&&n("months-cycle",()=>{for(let l=0;l<12;l++)this.gallery.monthActiveOffsets[l]++});else if(s<17.5)this.particles.setFlipProgress(0),this.cinemaBeat!==2&&(this.cinemaBeat=2,this.setMode("wrapped"),this.updateCaption("CHAPTER III · 2026 WRAPPED","330+ apps · 1 offer · LeetCode · Spotify · YouTube"));else if(s<20.5){this.particles.setFlipProgress(0),this.cinemaBeat!==3&&(this.cinemaBeat=3,this.setMode("orbit",!0),this.particles.setVisibilityScale(1),this.updateCaption("GET READY","Leaving 2026 with gratitude…"),this.countdownOverlay.classList.remove("hidden"),this.countdownNumber.style.animation="none");const l=s-17.5,h=Math.max(1,3-Math.floor(l)),u=l-Math.floor(l);this.countdownNumber.textContent=String(h);const d=u<.22?.55+u/.22*.52:1.07+(u-.22)*.22,p=u<.14?u/.14:u>.78?Math.max(0,(1-u)/.22):1;this.countdownNumber.style.transform=`scale(${d.toFixed(3)})`,this.countdownNumber.style.opacity=p.toFixed(3),this.particles.setCharge(Math.min(1,l/3))}else{this.cinemaBeat!==6&&(this.cinemaBeat=6,this.hideCountdown(),this.particles.setCharge(0),this.is2027=!0,this.appRoot.classList.add("is-2027"),this.particles.setMorphState(!0,!1),this.setMode("finale",!0),this.updateCaption("HAPPY NEW YEAR 2027 · MANOJ KAMMINANA","Every lesson, every win — ready for 2027"));const l=_n.clamp((s-20.5)/2.3,0,1);this.particles.setFlipProgress(l),(t?[[21.95,-3.6,2.8,"gold"],[22.35,3.6,3.2,"random"],[23.25,-4,5.2,"gold"],[24.35,4,4.8,"gold"],[25.55,-3.8,3,"random"],[26.75,3.8,3.4,"gold"],[27.85,-3.6,4.6,"gold"],[28.55,3.6,4.4,"random"]]:[[21.95,-8.2,3.6,"gold"],[22.35,8.4,3.9,"random"],[23.25,-10,2.5,"gold"],[24.35,9.6,2.9,"gold"],[25.55,-7.8,4.4,"random"],[26.75,8.6,4.2,"gold"],[27.85,-9.2,3.2,"gold"],[28.55,9.1,3.5,"random"]]).forEach(([u,d,p,g],_)=>{s>=u&&n(`fw-${_}`,()=>{this.particles.spawnFirework(new F(d,p,-4),g)})})}const a=Math.max(1,Math.round(r/(1/60))),c=r/a;for(let l=0;l<a;l++)this.zoomZ+=(this.targetZoomZ-this.zoomZ)*Math.min(1,c*4.5),this.camera.position.z=this.zoomZ,this.particles.update(c,o),this.gallery.update(c,!1);this.renderer.render(this.scene,this.camera)};window.__CINEMA__={ready:!0,stepAt:i,setDurationDone:()=>!0}}buildMonthStrip(){kf.forEach(t=>{const n=document.createElement("button");n.className="month-strip-btn",n.textContent=t.short,n.title=`Jump to ${t.full}`,n.addEventListener("click",()=>{this.mode==="wrapped"&&this.setMode("orbit"),this.gallery.focusMonth(t.index),this.monthStrip.querySelectorAll(".month-strip-btn").forEach((i,s)=>{i.classList.toggle("active",s===t.index)}),this.showToast(`${t.full} 2026`),this.sound.playChime(587+t.index*38,.025,.7)}),this.monthStrip.appendChild(n)})}initHandTracker(){this.handTracker=new pM({videoEl:document.getElementById("hand-video"),overlayEl:document.getElementById("hand-overlay"),labelEl:document.getElementById("hand-gesture-label"),cursorEl:document.getElementById("hand-cursor"),onEvent:t=>this.handleHandEvent(t)})}handleHandEvent(t){if(t.type==="move")this.pointerNdcX=t.ndcX,this.pointerNdcY=t.ndcY,this.pointerScreenX=t.screenX,this.pointerScreenY=t.screenY,this.pointerMovedRecently=!0,this.lastMoveAt=performance.now(),this.gallery.setParallax(t.ndcX,t.ndcY),this.projectToWorld(t.ndcX,t.ndcY,this.tmpWorld),this.particles.setPointerWorld(this.tmpWorld,!0),this.lightboxIdx<0&&this.gallery.hitTest(t.ndcX,t.ndcY,this.camera);else if(t.type==="handLost")this.particles.setPointerWorld(null,!1);else if(t.type==="swipe")this.gallery.addVelocity(t.velocity),this.sound.playChime(660,.025,.4);else if(t.type==="charge")this.updateChargeRing(t.value,t.screenX??this.pointerScreenX,t.screenY??this.pointerScreenY);else if(t.type==="toggleMorph")this.toggle2027();else if(t.type==="fireworks")this.launchFireworkVolley(3);else if(t.type==="pinch")if(this.lightboxIdx>=0)this.closeLightbox();else{const n=this.gallery.hitTest(t.ndcX,t.ndcY,this.camera);n?this.openLightbox(n.index):(this.projectToWorld(t.ndcX,t.ndcY,this.tmpWorld),this.particles.spawnStarburst(this.tmpWorld,this.is2027,.95),this.sound.playBurst(.75))}}bindUI(){this.btnStart&&this.btnStart.addEventListener("click",async()=>{this.startVeil.classList.add("hidden"),this.appRoot.classList.remove("awaiting-start"),this.sound.enable(),this.btnMusic.classList.add("toggled"),this.btnMiniMusic?.classList.add("toggled"),this.btnMusic.setAttribute("aria-pressed","true"),this.particles.spawnStarburst(new F(0,.2,1.2),!1,1.15),await this.toggleHandTracking()}),this.btnMiniMorph?.addEventListener("click",()=>{this.stopAutoPlay(),this.toggle2027(),this.btnMiniMorph.textContent=this.is2027?"2026":"2027"});const t=["orbit","months","wrapped","finale"];this.btnMiniCycle?.addEventListener("click",()=>{this.stopAutoPlay();const n=t.indexOf(this.mode),i=t[(n+1)%t.length];this.setMode(i),this.showToast(i==="months"?"12 Months":i==="wrapped"?"2026 Wrapped":i==="finale"?"Happy New Year 2027":"2026 Orbit")}),this.btnMiniMusic?.addEventListener("click",()=>this.toggleMusic()),this.btnMiniMore?.addEventListener("click",()=>{this.controlsOpen=!this.controlsOpen,this.dock.classList.toggle("dock-collapsed",!this.controlsOpen),this.appRoot.classList.toggle("ui-clean",!this.controlsOpen),this.btnMiniMore.setAttribute("aria-expanded",String(this.controlsOpen))}),document.querySelectorAll(".dock-modes .dock-btn").forEach(n=>{n.addEventListener("click",()=>{this.stopAutoPlay(),this.setMode(n.dataset.mode)})}),this.btnAuto.addEventListener("click",()=>this.toggleAutoPlay()),this.btnHand.addEventListener("click",()=>this.toggleHandTracking()),this.btnMusic.addEventListener("click",()=>this.toggleMusic()),this.btnFireworks.addEventListener("click",()=>this.launchFireworkVolley(4)),this.btnHelp.addEventListener("click",()=>{const n=this.helpPopover.classList.toggle("hidden");this.btnHelp.setAttribute("aria-expanded",String(!n))}),this.helpClose.addEventListener("click",()=>{this.helpPopover.classList.add("hidden"),this.btnHelp.setAttribute("aria-expanded","false")}),this.btnFullscreen.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}),document.getElementById("lightbox-backdrop").addEventListener("click",()=>this.closeLightbox()),document.getElementById("lightbox-close").addEventListener("click",()=>this.closeLightbox()),document.getElementById("lightbox-prev").addEventListener("click",()=>this.stepLightbox(-1)),document.getElementById("lightbox-next").addEventListener("click",()=>this.stepLightbox(1)),window.addEventListener("resize",()=>this.onResize())}bindInput(){const t=()=>{this.dock.classList.remove("idle"),window.clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>{this.helpPopover.classList.contains("hidden")&&this.dock.classList.add("idle")},4200)};t(),this.canvas.addEventListener("pointerdown",i=>{i.button!==0&&i.pointerType==="mouse"||(t(),this.pointerDown=!0,this.pointerId=i.pointerId,this.downX=i.clientX,this.downY=i.clientY,this.lastX=i.clientX,this.lastY=i.clientY,this.dragDist=0,this.isDragging=!1,this.holdTime=0,this.holdTriggered=!1,this.pointerScreenX=i.clientX,this.pointerScreenY=i.clientY,this.pointerNdcX=i.clientX/window.innerWidth*2-1,this.pointerNdcY=-(i.clientY/window.innerHeight*2-1),this.pointerMovedRecently=!0,this.lastMoveAt=performance.now(),this.downOnCard=this.gallery.hitTest(this.pointerNdcX,this.pointerNdcY,this.camera),this.canvas.setPointerCapture?.(i.pointerId))}),this.canvas.addEventListener("pointermove",i=>{if(t(),this.pointerScreenX=i.clientX,this.pointerScreenY=i.clientY,this.pointerNdcX=i.clientX/window.innerWidth*2-1,this.pointerNdcY=-(i.clientY/window.innerHeight*2-1),this.pointerMovedRecently=!0,this.lastMoveAt=performance.now(),this.gallery.setParallax(this.pointerNdcX,this.pointerNdcY),this.projectToWorld(this.pointerNdcX,this.pointerNdcY,this.tmpWorld),this.particles.setPointerWorld(this.tmpWorld,!0),this.pointerDown){const s=i.clientX-this.lastX,r=i.clientY-this.lastY;this.dragDist+=Math.hypot(s,r),this.lastX=i.clientX,this.lastY=i.clientY,this.dragDist>12&&(this.isDragging=!0,this.holdTime=0,this.canvas.classList.add("dragging"),this.gallery.spinBy(s*.0052),this.gallery.orbitVelocity=s*.042)}else if(this.lightboxIdx<0){const s=this.gallery.hitTest(this.pointerNdcX,this.pointerNdcY,this.camera);this.canvas.classList.toggle("hovering-card",!!s)}});const n=()=>{this.pointerDown&&(this.pointerDown=!1,this.canvas.classList.remove("dragging"),this.updateChargeRing(0,this.pointerScreenX,this.pointerScreenY),!this.isDragging&&!this.holdTriggered&&(this.downOnCard?this.openLightbox(this.downOnCard.index):(this.projectToWorld(this.pointerNdcX,this.pointerNdcY,this.tmpWorld),this.particles.spawnFirework(this.tmpWorld,this.is2027?"gold":"random"),this.sound.playBurst(.85))),this.downOnCard=null,this.holdTime=0,this.holdTriggered=!1,this.isDragging=!1)};window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n),this.canvas.addEventListener("wheel",i=>{i.preventDefault(),this.targetZoomZ=_n.clamp(this.targetZoomZ+i.deltaY*.011,11.5,29)},{passive:!1}),window.addEventListener("keydown",i=>{if(this.lightboxIdx>=0){i.key==="Escape"&&this.closeLightbox(),i.key==="ArrowRight"&&this.stepLightbox(1),i.key==="ArrowLeft"&&this.stepLightbox(-1);return}const s=i.key.toLowerCase();i.code==="Space"?(i.preventDefault(),this.toggle2027()):s==="1"?(this.stopAutoPlay(),this.setMode("orbit")):s==="2"?(this.stopAutoPlay(),this.setMode("months")):s==="3"?(this.stopAutoPlay(),this.setMode("wrapped")):s==="4"?(this.stopAutoPlay(),this.setMode("finale")):s==="a"?this.toggleAutoPlay():s==="f"?this.launchFireworkVolley(4):s==="h"?this.toggleHandTracking():s==="m"?this.toggleMusic():s==="arrowleft"?this.gallery.addVelocity(-1.4):s==="arrowright"?this.gallery.addVelocity(1.4):s==="escape"?(this.helpPopover.classList.add("hidden"),this.btnHelp.setAttribute("aria-expanded","false")):s==="?"&&this.btnHelp.click()})}projectToWorld(t,n,i){return this.raycaster.setFromCamera({x:t,y:n},this.camera),this.raycaster.ray.intersectPlane(this.rayPlane,i),i}updateChargeRing(t,n,i){if(this.particles.setCharge(t),t<=.02){this.chargeRing.classList.add("hidden");return}this.chargeRing.classList.remove("hidden"),this.chargeRing.style.left=`${n}px`,this.chargeRing.style.top=`${i}px`,this.chargeArc.style.strokeDashoffset=String(mM*(1-t)),this.chargeLabel.textContent=this.is2027?"2026":"2027"}setMode(t,n=!1){this.mode=t,this.gallery.setMode(t),document.querySelectorAll(".dock-modes .dock-btn").forEach(s=>{s.classList.toggle("active",s.dataset.mode===t)});const i=window.innerWidth/window.innerHeight<.85;t==="months"?(this.particles.setVisibilityScale(0),this.particles.setCenterY(.2),this.targetZoomZ=this.getDefaultZoom()*(i?.96:.92),this.monthStrip.classList.remove("hidden")):t==="wrapped"?(this.particles.setVisibilityScale(0),this.particles.setCenterY(.2),this.targetZoomZ=this.getDefaultZoom()*(i?.94:.9),this.monthStrip.classList.add("hidden")):t==="finale"?(this.particles.setVisibilityScale(1),this.particles.setCenterY(i?.55:1.45),this.targetZoomZ=this.getDefaultZoom()*(i?1:1.02),this.monthStrip.classList.add("hidden"),n||this.set2027(!0,!0)):(this.particles.setVisibilityScale(1),this.particles.setCenterY(.2),this.targetZoomZ=this.getDefaultZoom(),this.monthStrip.classList.remove("hidden"),n||this.set2027(!1,!1)),this.updateCaption()}getDefaultZoom(){const t=window.innerWidth/window.innerHeight;return t<.62?29.5:t<.72?27:t<.9?24.5:t<1.2?21.8:18.8}set2027(t,n=!0){this.is2027=t,this.appRoot.classList.toggle("is-2027",t),this.particles.setMorphState(t),this.btnMiniMorph&&(this.btnMiniMorph.textContent=t?"2026":"2027"),t&&n?(this.sound.playMorphCelebration(),this.launchFireworkVolley(5),this.particles.spawnStarburst(new F(0,.35,1.2),!0,1.45)):!t&&n&&(this.particles.spawnStarburst(new F(0,.35,1.2),!1,1.1),this.sound.playChime(523.25,.04,1.2)),this.updateCaption()}toggle2027(){if(!this.is2027){if(this.mode!=="finale"&&this.mode!=="orbit"){this.setMode("finale");return}this.set2027(!0,!0),this.showToast("Happy New Year 2027 ✨")}else this.set2027(!1,!0),this.showToast("Rewinding to 2026")}updateCaption(t,n){if(t&&n){this.captionEyebrow.textContent=t,this.captionTitle.textContent=n;return}const i=af[this.mode]||af.orbit;this.captionEyebrow.textContent=this.is2027&&this.mode==="orbit"?"WELCOME 2027 · ALL 34 MEMORIES IN MOTION":i.eyebrow,this.captionTitle.textContent=this.is2027&&this.mode==="orbit"?"Happy New Year 2027 — drag to spin or click any photo":i.title}launchFireworkVolley(t=3){for(let n=0;n<t;n++)window.setTimeout(()=>{const i=new F((Math.random()-.5)*14,(Math.random()-.15)*6.5,-1.5+Math.random()*2.5);this.particles.spawnFirework(i,n%2===0?"gold":"random"),this.sound.playBurst(.75+Math.random()*.35)},n*240)}toggleAutoPlay(){this.autoPlaying?(this.stopAutoPlay(),this.showToast("Auto-Play paused")):(this.autoPlaying=!0,this.autoElapsed=0,this.autoBeat=-1,this.btnAuto.classList.add("toggled","auto-on"),this.btnAuto.setAttribute("aria-pressed","true"),this.showToast("Auto-Play started · Sit back & enjoy ✨"),this.stepAutoPlay(0))}stopAutoPlay(){this.autoPlaying&&(this.autoPlaying=!1,this.autoBeat=-1,this.btnAuto.classList.remove("toggled","auto-on"),this.btnAuto.setAttribute("aria-pressed","false"),this.hideCountdown())}showCountdownDigit(t){this.countdownOverlay.classList.remove("hidden"),this.countdownNumber.textContent=String(t),this.countdownNumber.style.animation="none",this.countdownNumber.offsetWidth,this.countdownNumber.style.animation="",this.sound.playCountdownTick(t===1)}hideCountdown(){this.countdownOverlay.classList.add("hidden")}stepAutoPlay(t){this.autoElapsed+=t;const i=this.autoElapsed%54;i<11&&this.autoBeat!==0?(this.autoBeat=0,this.hideCountdown(),this.setMode("orbit"),this.updateCaption("CHAPTER I · 2026 ORBIT","Thirty moments across twelve unforgettable months")):i>=11&&i<22&&this.autoBeat!==1?(this.autoBeat=1,this.setMode("months"),this.updateCaption("CHAPTER II · JANUARY — DECEMBER","Every single month in one living frame")):i>=22&&i<33&&this.autoBeat!==2?(this.autoBeat=2,this.setMode("wrapped"),this.updateCaption("CHAPTER III · 2026 WRAPPED","LeetCode · 330+ Job Apps & 1 Offer · Spotify · YouTube"),this.sound.playChime(783.99,.04,1.4)):i>=33&&i<34&&this.autoBeat!==3?(this.autoBeat=3,this.setMode("orbit",!0),this.showCountdownDigit(3)):i>=34&&i<35&&this.autoBeat!==4?(this.autoBeat=4,this.showCountdownDigit(2)):i>=35&&i<36&&this.autoBeat!==5?(this.autoBeat=5,this.showCountdownDigit(1)):i>=36&&this.autoBeat!==6&&(this.autoBeat=6,this.hideCountdown(),this.setMode("finale"),this.updateCaption("HAPPY NEW YEAR 2027 · MANOJ KAMMINANA","Ready for 2027 — bigger wins, brighter memories"))}async toggleHandTracking(){if(this.handTracker.active){this.handTracker.stop(),this.handHud.classList.add("hidden"),this.btnHand.classList.remove("toggled"),this.btnHand.setAttribute("aria-pressed","false"),this.showToast("Hand tracking turned off");return}this.handHud.classList.remove("hidden"),this.btnHand.classList.add("toggled"),this.btnHand.setAttribute("aria-pressed","true"),this.showToast("Starting camera hand tracking…");try{await this.handTracker.start(),this.showToast("Hand ready: Open palm · Fist to morph · Pinch photo · ✌ fireworks")}catch{this.handHud.classList.add("hidden"),this.btnHand.classList.remove("toggled"),this.btnHand.setAttribute("aria-pressed","false"),this.showToast("Camera unavailable — mouse & touch still work seamlessly")}}toggleMusic(){const t=this.sound.toggle();this.btnMusic.classList.toggle("toggled",t),this.btnMiniMusic?.classList.toggle("toggled",t),this.btnMusic.setAttribute("aria-pressed",String(t)),this.showToast(t?"Ambient New Year soundscape ON ♫":"Sound muted")}openLightbox(t){const n=vi[t];n&&(this.lightboxIdx=t,this.lightboxImg.src=n.src,this.lightboxImg.alt=n.title,this.lightboxPill.textContent=n.tag,this.lightboxPill.style.background=n.accent,this.lightboxCounter.textContent=`${t+1} / ${vi.length}`,this.lightboxTitle.textContent=n.title,this.lightboxSubtitle.textContent=n.subtitle||"",this.lightbox.classList.remove("hidden"),this.sound.playFocusChime())}stepLightbox(t){if(this.lightboxIdx<0)return;const n=(this.lightboxIdx+t+vi.length)%vi.length;this.openLightbox(n)}closeLightbox(){this.lightboxIdx=-1,this.lightbox.classList.add("hidden")}showToast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add("hidden")},2800)}onResize(){const t=window.innerWidth,n=window.innerHeight,i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(i),this.renderer.setSize(t,n),this.particles.resize(i);const s=t/n;this.particles.setSculptureScale(s<.62?.66:s<.85?.82:1),this.targetZoomZ=this.getDefaultZoom()}animate(){requestAnimationFrame(()=>this.animate());const t=performance.now(),n=Math.min((t-this.lastFrame)/1e3,.05);if(this.lastFrame=t,this.pointerMovedRecently&&!this.handTracker.active&&t-this.lastMoveAt>3600&&(this.pointerMovedRecently=!1,this.particles.setPointerWorld(null,!1)),this.pointerDown&&!this.isDragging&&!this.downOnCard&&!this.holdTriggered&&(this.holdTime+=n,this.holdTime>.14)){const i=Math.min(1,(this.holdTime-.14)/.92);this.updateChargeRing(i,this.pointerScreenX,this.pointerScreenY),i>=1&&(this.holdTriggered=!0,this.updateChargeRing(0,this.pointerScreenX,this.pointerScreenY),this.toggle2027())}if(this.autoPlaying&&this.stepAutoPlay(n),(this.mode==="finale"||this.is2027&&this.mode==="orbit")&&(this.finaleFireworkTimer-=n,this.finaleFireworkTimer<=0)){this.finaleFireworkTimer=this.mode==="finale"?1.85+Math.random()*1.4:2.9+Math.random()*2.1;const i=Math.random()>.5?1:-1,s=new F(i*(7.2+Math.random()*5.2),2.8+Math.random()*3.4,-4.5+Math.random()*1.5);this.particles.spawnFirework(s,Math.random()>.45?"gold":"random"),this.sound.playBurst(.45)}this.zoomZ+=(this.targetZoomZ-this.zoomZ)*Math.min(1,n*4.2),this.camera.position.z=this.zoomZ,this.particles.update(n),this.gallery.update(n,this.isDragging),this.renderer.render(this.scene,this.camera)}}new gM;
