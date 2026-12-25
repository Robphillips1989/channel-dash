/* The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
console.warn('Scripts "build/three.js" and "build/three.min.js" are deprecated with r150+, and will be removed with r160. Please use ES Modules or alternatives: https://threejs.org/docs/index.html#manual/en/introduction/Installation'),
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="160",n=1,i=2,r=3,s=0,a=1,o=100,l=204,c=205,h=0,u=1,d=2,p=0,m=1,f=2,g=3,_=4,v=5,x=6,y="attached",M="detached",S=300,b=301,T=302,E=303,w=304,A=306,R=1e3,C=1001,L=1002,P=1003,I=1004,U=1005,D=1006,N=1007,O=1008,F=1009,B=1012,z=1013,G=1014,H=1015,V=1016,k=1017,W=1018,X=1020,j=1023,q=1026,Y=1027,Z=1029,J=1031,K=1033,$=33776,Q=33777,tt=33778,et=33779,nt=35840,it=35841,rt=35842,st=35843,at=36196,ot=37492,lt=37496,ct=37808,ht=37809,ut=37810,dt=37811,pt=37812,mt=37813,ft=37814,gt=37815,_t=37816,vt=37817,xt=37818,yt=37819,Mt=37820,St=37821,bt=36492,Tt=36494,Et=36495,wt=36284,At=36285,Rt=36286,Ct=2300,Lt=2301,Pt=2302,It=2400,Ut=2401,Dt=2402,Nt=2500,Ot=2501,Ft=3e3,Bt=3001,zt="",Gt="srgb",Ht="srgb-linear",Vt="display-p3",kt="display-p3-linear",Wt="linear",Xt="srgb",jt="rec709",qt="p3",Yt=7680,Zt=35044,Jt="300 es",Kt=1035,$t=2e3,Qt=2001;class te{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ne=1234567;const ie=Math.PI/180,re=180/Math.PI;function se(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ee[255&t]+ee[t>>8&255]+ee[t>>16&255]+ee[t>>24&255]+"-"+ee[255&e]+ee[e>>8&255]+"-"+ee[e>>16&15|64]+ee[e>>24&255]+"-"+ee[63&n|128]+ee[n>>8&255]+"-"+ee[n>>16&255]+ee[n>>24&255]+ee[255&i]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function oe(t,e){return(t%e+e)%e}function le(t,e,n){return(1-n)*t+n*e}function ce(t){return 0==(t&t-1)&&0!==t}function he(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ue(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function de(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:ie,RAD2DEG:re,generateUUID:se,clamp:ae,euclideanModulo:oe,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:le,damp:function(t,e,n,i){return le(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(oe(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){void 0!==t&&(ne=t);let e=ne+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*ie},radToDeg:function(t){return t*re},isPowerOfTwo:ce,ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:he,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:de,denormalize:ue};class me{constructor(t=0,e=0){me.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,i,r,s,a,o,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l)}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],_=i[1],v=i[4],x=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*m+a*_+o*y,r[3]=s*f+a*v+o*M,r[6]=s*g+a*x+o*S,r[1]=l*m+c*_+h*y,r[4]=l*f+c*v+h*M,r[7]=l*g+c*x+h*S,r[2]=u*m+d*_+p*y,r[5]=u*f+d*v+p*M,r[8]=u*g+d*x+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ge.makeScale(t,e)),this}rotate(t){return this.premultiply(ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}const ge=new fe;function _e(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}const ve={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function xe(t,e){return new ve[t](e)}function ye(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Me(){const t=ye("canvas");return t.style.display="block",t}const Se={};function be(t){t in Se||(Se[t]=!0,console.warn(t))}const Te=(new fe).set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ee=(new fe).set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),we={[Ht]:{transfer:Wt,primaries:jt,toReference:t=>t,fromReference:t=>t},[Gt]:{transfer:Xt,primaries:jt,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[kt]:{transfer:Wt,primaries:qt,toReference:t=>t.applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te)},[Vt]:{transfer:Xt,primaries:qt,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te).convertLinearToSRGB()}},Ae=new Set([Ht,kt]),Re={enabled:!0,_workingColorSpace:Ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Ae.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(!1===this.enabled||e===n||!e||!n)return t;const i=we[e].toReference;return(0,we[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return we[t].primaries},getTransfer:function(t){return t===zt?Wt:we[t].transfer}};function Ce(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Le(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}let Pe;class Ie{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===Pe&&(Pe=ye("canvas")),Pe.width=t.width,Pe.height=t.height;const n=Pe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const e=ye("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let t=0;t<r.length;t++)r[t]=255*Ce(r[t]/255);return n.putImageData(i,0,0),e}if(t.data){const e=t.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(255*Ce(e[t]/255)):e[t]=Ce(e[t]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ue=0;class De{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=se(),this.data=t,this.version=0}set needsUpdate(t){!0===t&&this.version++}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.images[this.uuid])return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(null!==i){let t;if(Array.isArray(i)){t=[];for(let e=0,n=i.length;e<n;e++)i[e].isDataTexture?t.push(Ne(i[e].image)):t.push(Ne(i[e]))}else t=Ne(i);n.url=t}return e||(t.images[this.uuid]=n),n}}function Ne(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?Ie.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oe=0;class Fe extends te{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=Fe.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oe++}),this.uuid=se(),this.name="",this.source=new De(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,"string"==typeof c?this.colorSpace=c:(be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Bt?Gt:zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case R:t.x=t.x-Math.floor(t.x);break;case C:t.x=t.x<0?0:1;break;case L:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case R:t.y=t.y-Math.floor(t.y);break;case C:t.y=t.y<0?0:1;break;case L:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Bt:Ft}set encoding(t){be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bt?Gt:zt}}Fe.DEFAULT_IMAGE=null,Fe.DEFAULT_MAPPING=S,Fe.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,i=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,_=(g+1)/2,v=(c+u)/4,x=(h+m)/4,y=(p+f)/4;return t>o&&t>_?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=v/n,r=x/n):o>_?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=v/i,r=y/i):_<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=x/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(f-p)/_,this.y=(h-m)/_,this.z=(u-c)/_,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ze extends te{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const i={width:t,height:e,depth:1};void 0!==n.encoding&&(be("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bt?Gt:zt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new De(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ge extends ze{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class He extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ve extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!0===e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class We{constructor(t=0,e=0,n=0){We.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(je.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(je.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*n),c=2*(a*e-r*i),h=2*(r*n-s*e);return this.x=e+o*l+s*h-a*c,this.y=n+o*c+a*l-r*h,this.z=i+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xe.copy(this).projectOnVector(t),this.sub(Xe)}reflect(t){return this.sub(Xe.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=2*(Math.random()-.5),e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xe=new We,je=new ke;class qe{constructor(t=new We(1/0,1/0,1/0),e=new We(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(void 0!==n){const i=n.getAttribute("position");if(!0===e&&void 0!==i&&!0!==t.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)!0===t.isMesh?t.getVertexPosition(e,Ze):Ze.fromBufferAttribute(i,e),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else void 0!==t.boundingBox?(null===t.boundingBox&&t.computeBoundingBox(),Je.copy(t.boundingBox)):(null===n.boundingBox&&n.computeBoundingBox(),Je.copy(n.boundingBox)),Je.applyMatrix4(t.matrixWorld),this.union(Je)}const i=t.children;for(let t=0,n=i.length;t<n;t++)this.expandByObject(i[t],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rn),sn.subVectors(this.max,rn),Ke.subVectors(t.a,rn),$e.subVectors(t.b,rn),Qe.subVectors(t.c,rn),tn.subVectors($e,Ke),en.subVectors(Qe,$e),nn.subVectors(Ke,Qe);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-nn.z,nn.y,tn.z,0,-tn.x,en.z,0,-en.x,nn.z,0,-nn.x,-tn.y,tn.x,0,-en.y,en.x,0,-nn.y,nn.x,0];return!!ln(e,Ke,$e,Qe,sn)&&(e=[1,0,0,0,1,0,0,0,1],!!ln(e,Ke,$e,Qe,sn)&&(an.crossVectors(tn,en),e=[an.x,an.y,an.z],ln(e,Ke,$e,Qe,sn)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Ze).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ye=[new We,new We,new We,new We,new We,new We,new We,new We],Ze=new We,Je=new qe,Ke=new We,$e=new We,Qe=new We,tn=new We,en=new We,nn=new We,rn=new We,sn=new We,an=new We,on=new We;function ln(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){on.fromArray(t,s);const a=r.x*Math.abs(on.x)+r.y*Math.abs(on.y)+r.z*Math.abs(on.z),o=e.dot(on),l=n.dot(on),c=i.dot(on);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const cn=new qe,hn=new We,un=new We;class dn{constructor(t=new We,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):cn.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);const e=hn.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.addScaledVector(hn,n/t),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(!0===this.center.equals(t.center)?this.radius=Math.max(this.radius,t.radius):(un.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(un)),this.expandByPoint(hn.copy(t.center).sub(un))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const pn=new We,mn=new We,fn=new We,gn=new We,_n=new We,vn=new We,xn=new We;class yn{constructor(t=new We,e=new We(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mn.copy(t).add(e).multiplyScalar(.5),fn.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(mn);const r=.5*t.distanceTo(e),s=-this.direction.dot(fn),a=gn.dot(this.direction),o=-gn.dot(fn),l=gn.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mn).addScaledVector(fn,u),d}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,pn)}intersectTriangle(t,e,n,i,r){_n.subVectors(e,t),vn.subVectors(n,t),xn.crossVectors(_n,vn);let s,a=this.direction.dot(xn);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}gn.subVectors(this.origin,t);const o=s*this.direction.dot(vn.crossVectors(gn,vn));if(o<0)return null;const l=s*this.direction.dot(_n.cross(gn));if(l<0)return null;if(o+l>a)return null;const c=-s*gn.dot(xn);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class Mn{constructor(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){Mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f)}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new Mn).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Sn.setFromMatrixColumn(t,0).length(),r=1/Sn.setFromMatrixColumn(t,1).length(),s=1/Sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tn,t,En)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),0===Rn.lengthSq()&&(Rn.z=1),Rn.normalize(),wn.crossVectors(n,Rn),0===wn.lengthSq()&&(1===Math.abs(n.z)?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),wn.crossVectors(n,Rn)),wn.normalize(),An.crossVectors(Rn,wn),i[0]=wn.x,i[4]=An.x,i[8]=Rn.x,i[1]=wn.y,i[5]=An.y,i[9]=Rn.y,i[2]=wn.z,i[6]=An.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],_=n[3],v=n[7],x=n[11],y=n[15],M=i[0],S=i[4],b=i[8],T=i[12],E=i[1],w=i[5],A=i[9],R=i[13],C=i[2],L=i[6],P=i[10],I=i[14],U=i[3],D=i[7],N=i[11],O=i[15];return r[0]=s*M+a*E+o*C+l*U,r[4]=s*S+a*w+o*L+l*D,r[8]=s*b+a*A+o*P+l*N,r[12]=s*T+a*R+o*I+l*O,r[1]=c*M+h*E+u*C+d*U,r[5]=c*S+h*w+u*L+d*D,r[9]=c*b+h*A+u*P+d*N,r[13]=c*T+h*R+u*I+d*O,r[2]=p*M+m*E+f*C+g*U,r[6]=p*S+m*w+f*L+g*D,r[10]=p*b+m*A+f*P+g*N,r[14]=p*T+m*R+f*I+g*O,r[3]=_*M+v*E+x*C+y*U,r[7]=_*S+v*w+x*L+y*D,r[11]=_*b+v*A+x*P+y*N,r[15]=_*T+v*R+x*I+y*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],_=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,v=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,y=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,M=e*_+n*v+i*x+r*y;if(0===M)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=_*S,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*S,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*S,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*S,t[4]=v*S,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*S,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*S,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*S,t[8]=x*S,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*S,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*S,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*S,t[12]=y*S,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*S,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*S,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,_=o*l,v=o*c,x=o*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+g))*y,i[1]=(d+x)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(u+g))*M,i[6]=(f+_)*M,i[7]=0,i[8]=(p+v)*S,i[9]=(f-_)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Sn.set(i[0],i[1],i[2]).length();const s=Sn.set(i[4],i[5],i[6]).length(),a=Sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const o=1/r,l=1/s,c=1/a;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=c,bn.elements[9]*=c,bn.elements[10]*=c,e.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=2e3){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(a===$t)d=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(a!==Qt)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-r),p=-s*r/(s-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=2e3){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(s-r),u=(e+t)*l,d=(n+i)*c;let p,m;if(a===$t)p=(s+r)*h,m=-2*h;else{if(a!==Qt)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=r*h,m=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sn=new We,bn=new Mn,Tn=new We(0,0,0),En=new We(1,1,1),wn=new We,An=new We,Rn=new We,Cn=new Mn,Ln=new ke;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!0===n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class In{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}isEnabled(t){return 0!=(this.mask&(1<<t|0))}}let Un=0;const Dn=new We,Nn=new ke,On=new Mn,Fn=new We,Bn=new We,zn=new We,Gn=new ke,Hn=new We(1,0,0),Vn=new We(0,1,0),kn=new We(0,0,1),Wn={type:"added"},Xn={type:"removed"};class jn extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=se(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const t=new We,e=new Pn,n=new ke,i=new We(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new In,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Hn,t)}rotateY(t){return this.rotateOnAxis(Vn,t)}rotateZ(t){return this.rotateOnAxis(kn,t)}translateOnAxis(t,e){return Dn.copy(t).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hn,t)}translateY(t){return this.translateOnAxis(Vn,t)}translateZ(t){return this.translateOnAxis(kn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fn.copy(t):Fn.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bn,Fn,this.up):On.lookAt(Fn,Bn,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Nn.setFromRotationMatrix(On),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wn)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xn)),this}removeFromParent(){const t=this.parent;return null!==t&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,zn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Gn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const i=e[n];!0!==i.matrixWorldAutoUpdate&&!0!==t||i.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++){const n=t[e];!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((t=>({boxInitialized:t.boxInitialized,boxMin:t.box.min.toArray(),boxMax:t.box.max.toArray(),sphereInitialized:t.sphereInitialized,sphereRadius:t.sphere.radius,sphereCenter:t.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),null!==this.boundingSphere&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),null!==this.boundingBox&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations),h=s(t.nodes);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c),h.length>0&&(n.nodes=h)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}jn.DEFAULT_UP=new We(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new We,Yn=new We,Zn=new We,Jn=new We,Kn=new We,$n=new We,Qn=new We,ti=new We,ei=new We,ni=new We;let ii=!1;class ri{constructor(t=new We,e=new We,n=new We){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),Yn.subVectors(n,e),Zn.subVectors(t,e);const s=qn.dot(qn),a=qn.dot(Yn),o=qn.dot(Zn),l=Yn.dot(Yn),c=Yn.dot(Zn),h=s*l-a*a;if(0===h)return r.set(0,0,0),null;const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return null!==this.getBarycoord(t,e,n,i,Jn)&&(Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1)}static getUV(t,e,n,i,r,s,a,o){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),this.getInterpolation(t,e,n,i,r,s,a,o)}static getInterpolation(t,e,n,i,r,s,a,o){return null===this.getBarycoord(t,e,n,i,Jn)?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(s,Jn.y),o.addScaledVector(a,Jn.z),o)}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Yn.subVectors(t,e),qn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),.5*qn.cross(Yn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let s,a;Kn.subVectors(i,n),$n.subVectors(r,n),ti.subVectors(t,n);const o=Kn.dot(ti),l=$n.dot(ti);if(o<=0&&l<=0)return e.copy(n);ei.subVectors(t,i);const c=Kn.dot(ei),h=$n.dot(ei);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(Kn,s);ni.subVectors(t,r);const d=Kn.dot(ni),p=$n.dot(ni);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector($n,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Qn.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Qn,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(Kn,s).addScaledVector($n,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const si={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function li(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}class ci{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(void 0===e&&void 0===n){const e=t;e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=oe(t,1),e=ae(e,0,1),n=ae(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=li(r,i,t+1/3),this.g=li(r,i,t),this.b=li(r,i,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=Gt){function n(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(3===r)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(6===r)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gt){const n=si[t.toLowerCase()];return void 0!==n?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ce(t.r),this.g=Ce(t.g),this.b=Ce(t.b),this}copyLinearToSRGB(t){return this.r=Le(t.r),this.g=Le(t.g),this.b=Le(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gt){return Re.fromWorkingColorSpace(hi.copy(this),t),65536*Math.round(ae(255*hi.r,0,255))+256*Math.round(ae(255*hi.g,0,255))+Math.round(ae(255*hi.b,0,255))}getHexString(t=Gt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(hi.copy(this),e);const n=hi.r,i=hi.g,r=hi.b,s=Math.max(n,i,r),a=Math.min(n,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const t=s-a;switch(l=c<=.5?t/(s+a):t/(2-s-a),s){case n:o=(i-r)/t+(i<r?6:0);break;case i:o=(r-n)/t+2;break;case r:o=(n-i)/t+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Gt){Re.fromWorkingColorSpace(hi.copy(this),t);const e=hi.r,n=hi.g,i=hi.b;return t!==Gt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(oi);const n=le(ai.h,oi.h,e),i=le(ai.s,oi.s,e),r=le(ai.l,oi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new ci;ci.NAMES=si;let ui=0;class di extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=se(),this.name="",this.type="Material",this.blending=1,this.side=s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l,this.blendDst=c,this.blendEquation=o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yt,this.stencilZFail=Yt,this.stencilZPass=Yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),void 0!==this.sheen&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),void 0!==this.iridescence&&(n.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(n.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessRange&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),void 0!==this.anisotropy&&(n.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.transmission&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),void 0!==this.thickness&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),void 0!==this.attenuationDistance&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(n.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),this.side!==s&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==l&&(n.blendSrc=this.blendSrc),this.blendDst!==c&&(n.blendDst=this.blendDst),this.blendEquation!==o&&(n.blendEquation=this.blendEquation),null!==this.blendSrcAlpha&&(n.blendSrcAlpha=this.blendSrcAlpha),null!==this.blendDstAlpha&&(n.blendDstAlpha=this.blendDstAlpha),null!==this.blendEquationAlpha&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),0!==this.blendAlpha&&(n.blendAlpha=this.blendAlpha),3!==this.depthFunc&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),255!==this.stencilWriteMask&&(n.stencilWriteMask=this.stencilWriteMask),519!==this.stencilFunc&&(n.stencilFunc=this.stencilFunc),0!==this.stencilRef&&(n.stencilRef=this.stencilRef),255!==this.stencilFuncMask&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yt&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),void 0!==this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),void 0!==this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n}clone(){return(new this.constructor).copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){!0===t&&this.version++}}class pi extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mi=fi();function fi(){const t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let t=0;t<256;++t){const e=t-127;e<-27?(i[t]=0,i[256|t]=32768,r[t]=24,r[256|t]=24):e<-14?(i[t]=1024>>-e-14,i[256|t]=1024>>-e-14|32768,r[t]=-e-1,r[256|t]=-e-1):e<=15?(i[t]=e+15<<10,i[256|t]=e+15<<10|32768,r[t]=13,r[256|t]=13):e<128?(i[t]=31744,i[256|t]=64512,r[t]=24,r[256|t]=24):(i[t]=31744,i[256|t]=64512,r[t]=13,r[256|t]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let t=1;t<1024;++t){let e=t<<13,n=0;for(;0==(8388608&e);)e<<=1,n-=8388608;e&=-8388609,n+=947912704,s[t]=e|n}for(let t=1024;t<2048;++t)s[t]=939524096+(t-1024<<13);for(let t=1;t<31;++t)a[t]=t<<23;a[31]=1199570944,a[32]=2147483648;for(let t=33;t<63;++t)a[t]=2147483648+(t-32<<23);a[63]=3347054592;for(let t=1;t<64;++t)32!==t&&(o[t]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function gi(t){Math.abs(t)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),t=ae(t,-65504,65504),mi.floatView[0]=t;const e=mi.uint32View[0],n=e>>23&511;return mi.baseTable[n]+((8388607&e)>>mi.shiftTable[n])}function _i(t){const e=t>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(1023&t)]+mi.exponentTable[e],mi.floatView[0]}const vi={toHalfFloat:gi,fromHalfFloat:_i},xi=new We,yi=new me;class Mi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=n,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=H,this.version=0}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXY(e,yi.x,yi.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ue(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==Zt&&(t.usage=this.usage),t}}class Si extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bi extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ti extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ei=0;const wi=new Mn,Ai=new jn,Ri=new We,Ci=new qe,Li=new qe,Pi=new We;class Ii extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=se(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_e(t)?bi:Si)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new fe).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return Ai.lookAt(t),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new Ti(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new We(-1/0,-1/0,-1/0),new We(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new We,1/0);if(t){const n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Li.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Ci.min,Li.min),Ci.expandByPoint(Pi),Pi.addVectors(Ci.max,Li.max),Ci.expandByPoint(Pi)):(Ci.expandByPoint(Li.min),Ci.expandByPoint(Li.max))}Ci.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Pi.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Pi.fromBufferAttribute(s,e),a&&(Ri.fromBufferAttribute(t,e),Pi.add(Ri)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;!1===this.hasAttribute("tangent")&&this.setAttribute("tangent",new Mi(new Float32Array(4*a),4));const o=this.getAttribute("tangent").array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new We,c[t]=new We;const h=new We,u=new We,d=new We,p=new me,m=new me,f=new me,g=new We,_=new We;function v(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(_),c[e].add(_),c[n].add(_))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)v(n[t+0],n[t+1],n[t+2])}const y=new We,M=new We,S=new We,b=new We;function T(t){S.fromArray(r,3*t),b.copy(S);const e=l[t];y.copy(e),y.sub(S.multiplyScalar(S.dot(e))).normalize(),M.crossVectors(b,e);const n=M.dot(c[t])<0?-1:1;o[4*t]=y.x,o[4*t+1]=y.y,o[4*t+2]=y.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)T(n[t+0]),T(n[t+1]),T(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new Mi(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new We,r=new We,s=new We,a=new We,o=new We,l=new We,c=new We,h=new We;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let r=0,l=e.length;r<l;r++){a=t.isInterleavedBufferAttribute?e[r]*t.data.stride+t.offset:e[r]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new Mi(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ii,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new this.constructor).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ui=new Mn,Di=new yn,Ni=new dn,Oi=new We,Fi=new We,Bi=new We,zi=new We,Gi=new We,Hi=new We,Vi=new me,ki=new me,Wi=new me,Xi=new We,ji=new We,qi=new We,Yi=new We,Zi=new We;class Ji extends jn{constructor(t=new Ii,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hi.set(0,0,0);for(let n=0,i=r.length;n<i;n++){const i=a[n],o=r[n];0!==i&&(Gi.fromBufferAttribute(o,t),s?Hi.addScaledVector(Gi,i):Hi.addScaledVector(Gi.sub(e),i))}e.add(Hi)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0!==i){if(null===n.boundingSphere&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!1===Ni.containsPoint(Di.origin)){if(null===Di.intersectSphere(Ni,Oi))return;if(Di.origin.distanceToSquared(Oi)>(t.far-t.near)**2)return}Ui.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Ui),null!==n.boundingBox&&!1===Di.intersectsBox(n.boundingBox)||this._computeIntersections(t,e,Di)}}_computeIntersections(t,e,n){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(null!==a)if(Array.isArray(s))for(let r=0,o=u.length;r<o;r++){const o=u[r],p=s[o.materialIndex];for(let r=Math.max(o.start,d.start),s=Math.min(a.count,Math.min(o.start+o.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=o.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),o=Math.min(a.count,d.start+d.count);r<o;r+=3){i=Ki(this,s,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}else if(void 0!==o)if(Array.isArray(s))for(let r=0,a=u.length;r<a;r++){const a=u[r],p=s[a.materialIndex];for(let r=Math.max(a.start,d.start),s=Math.min(o.count,Math.min(a.start+a.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);r<a;r+=3){i=Ki(this,s,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}}}function Ki(t,e,n,i,r,o,l,c,h,u){t.getVertexPosition(c,Fi),t.getVertexPosition(h,Bi),t.getVertexPosition(u,zi);const d=function(t,e,n,i,r,o,l,c){let h;if(h=e.side===a?i.intersectTriangle(l,o,r,!0,c):i.intersectTriangle(r,o,l,e.side===s,c),null===h)return null;Zi.copy(c),Zi.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zi);return u<n.near||u>n.far?null:{distance:u,point:Zi.clone(),object:t}}(t,e,n,i,Fi,Bi,zi,Yi);if(d){r&&(Vi.fromBufferAttribute(r,c),ki.fromBufferAttribute(r,h),Wi.fromBufferAttribute(r,u),d.uv=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me)),o&&(Vi.fromBufferAttribute(o,c),ki.fromBufferAttribute(o,h),Wi.fromBufferAttribute(o,u),d.uv1=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me),d.uv2=d.uv1),l&&(Xi.fromBufferAttribute(l,c),ji.fromBufferAttribute(l,h),qi.fromBufferAttribute(l,u),d.normal=ri.getInterpolation(Yi,Fi,Bi,zi,Xi,ji,qi,new We),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const t={a:c,b:h,c:u,normal:new We,materialIndex:0};ri.getNormal(Fi,Bi,zi,t.normal),d.face=t}return d}class $i extends Ii{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,_){const v=s/f,x=p/g,y=s/2,M=p/2,S=m/2,b=f+1,T=g+1;let E=0,w=0;const A=new We;for(let s=0;s<T;s++){const a=s*x-M;for(let o=0;o<b;o++){const u=o*v-y;A[t]=u*i,A[e]=a*r,A[n]=S,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),E+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+b*t,i=u+e+b*(t+1),r=u+(e+1)+b*(t+1),s=u+(e+1)+b*t;o.push(n,i,s),o.push(i,r,s),w+=6}a.addGroup(d,w,_),d+=w,u+=E}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ti(l,3)),this.setAttribute("normal",new Ti(c,3)),this.setAttribute("uv",new Ti(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function tr(t){const e={};for(let n=0;n<t.length;n++){const i=Qi(t[n]);for(const t in i)e[t]=i[t]}return e}function er(t){return null===t.getRenderTarget()?t.outputColorSpace:Re.workingColorSpace}const nr={clone:Qi,merge:tr};class ir extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=function(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rr extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=$t}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}class sr extends rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*re*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ie*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*re*Math.atan(Math.tan(.5*ie*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ie*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90;class or extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sr(ar,1,t,e);i.layers=this.layers,this.add(i);const r=new sr(ar,1,t,e);r.layers=this.layers,this.add(r);const s=new sr(ar,1,t,e);s.layers=this.layers,this.add(s);const a=new sr(ar,1,t,e);a.layers=this.layers,this.add(a);const o=new sr(ar,1,t,e);o.layers=this.layers,this.add(o);const l=new sr(ar,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,s,a,o]=e;for(const t of e)this.remove(t);if(t===$t)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==Qt)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const t of e)this.add(t),t.updateMatrixWorld()}update(t,e){null===this.parent&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,s),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lr extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){super(t=void 0!==t?t:[],e=void 0!==e?e:b,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cr extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];void 0!==e.encoding&&(be("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bt?Gt:zt),this.texture=new lr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:D}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new $i(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:a,blending:0});r.uniforms.tEquirect.value=e;const s=new Ji(i,r),o=e.minFilter;e.minFilter===O&&(e.minFilter=D);return new or(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}const hr=new We,ur=new We,dr=new fe;class pr{constructor(t=new We(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hr.subVectors(n,e).cross(ur.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dr.getNormalMatrix(t),i=this.coplanarPoint(hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}const mr=new dn,fr=new We;class gr{constructor(t=new pr,e=new pr,n=new pr,i=new pr,r=new pr,s=new pr){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],f=i[11],g=i[12],_=i[13],v=i[14],x=i[15];if(n[0].setComponents(o-r,u-l,f-d,x-g).normalize(),n[1].setComponents(o+r,u+l,f+d,x+g).normalize(),n[2].setComponents(o+s,u+c,f+p,x+_).normalize(),n[3].setComponents(o-s,u-c,f-p,x-_).normalize(),n[4].setComponents(o-a,u-h,f-m,x-v).normalize(),e===$t)n[5].setComponents(o+a,u+h,f+m,x+v).normalize();else{if(e!==Qt)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,h,m,v).normalize()}return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function _r(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function vr(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);if(void 0===s)i.set(e,function(e,i){const r=e.array,s=e.usage,a=r.byteLength,o=t.createBuffer();let l;if(t.bindBuffer(i,o),t.bufferData(i,r,s),e.onUploadCallback(),r instanceof Float32Array)l=t.FLOAT;else if(r instanceof Uint16Array)if(e.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");l=t.HALF_FLOAT}else l=t.UNSIGNED_SHORT;else if(r instanceof Int16Array)l=t.SHORT;else if(r instanceof Uint32Array)l=t.UNSIGNED_INT;else if(r instanceof Int32Array)l=t.INT;else if(r instanceof Int8Array)l=t.BYTE;else if(r instanceof Uint8Array)l=t.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+r);l=t.UNSIGNED_BYTE}return{buffer:o,type:l,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version,size:a}}(e,r));else if(s.version<e.version){if(s.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");!function(e,i,r){const s=i.array,a=i._updateRange,o=i.updateRanges;if(t.bindBuffer(r,e),-1===a.count&&0===o.length&&t.bufferSubData(r,0,s),0!==o.length){for(let e=0,i=o.length;e<i;e++){const i=o[e];n?t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s,i.start,i.count):t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s.subarray(i.start,i.start+i.count))}i.clearUpdateRanges()}-1!==a.count&&(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1),i.onUploadCallback()}(s.buffer,e,r),s.version=e.version}}}}class xr extends Ii{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.widthSegments,t.heightSegments)}}const yr={alphahash_fragment:"#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",alphahash_pars_fragment:"#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif",alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif",alphatest_pars_fragment:"#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",batching_pars_vertex:"#ifdef USE_BATCHING\n\tattribute float batchId;\n\tuniform highp sampler2D batchingTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",batching_vertex:"#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( batchId );\n#endif",begin_vertex:"vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",iridescence_fragment:"#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:"\nconst mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(\n\tvec3( 0.8224621, 0.177538, 0.0 ),\n\tvec3( 0.0331941, 0.9668058, 0.0 ),\n\tvec3( 0.0170827, 0.0723974, 0.9105199 )\n);\nconst mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.2249401, - 0.2249404, 0.0 ),\n\tvec3( - 0.0420569, 1.0420571, 0.0 ),\n\tvec3( - 0.0196376, - 0.0786361, 1.0982735 )\n);\nvec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );\n}\nvec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );\n}\nvec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn sRGBTransferOETF( value );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_fragment:"LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",lights_lambert_pars_fragment:"varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n\t\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphcolor_vertex:"#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;",normal_fragment_maps:"#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normal_pars_fragment:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_pars_vertex:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_vertex:"#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",iridescence_pars_fragment:"#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",opaque_fragment:"#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor *= toneMappingExposure;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\treturn color;\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmission_fragment:"#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",transmission_pars_fragment:"#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",uv_pars_fragment:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_pars_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",background_frag:"uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",backgroundCube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",backgroundCube_frag:"#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",depth_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",meshbasic_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshnormal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",meshnormal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",shadow_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}"},Mr={common:{diffuse:{value:new ci(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ci(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ci(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Sr={basic:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.fog]),vertexShader:yr.meshbasic_vert,fragmentShader:yr.meshbasic_frag},lambert:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshlambert_vert,fragmentShader:yr.meshlambert_frag},phong:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30}}]),vertexShader:yr.meshphong_vert,fragmentShader:yr.meshphong_frag},standard:{uniforms:tr([Mr.common,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.roughnessmap,Mr.metalnessmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag},toon:{uniforms:tr([Mr.common,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.gradientmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshtoon_vert,fragmentShader:yr.meshtoon_frag},matcap:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,{matcap:{value:null}}]),vertexShader:yr.meshmatcap_vert,fragmentShader:yr.meshmatcap_frag},points:{uniforms:tr([Mr.points,Mr.fog]),vertexShader:yr.points_vert,fragmentShader:yr.points_frag},dashed:{uniforms:tr([Mr.common,Mr.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yr.linedashed_vert,fragmentShader:yr.linedashed_frag},depth:{uniforms:tr([Mr.common,Mr.displacementmap]),vertexShader:yr.depth_vert,fragmentShader:yr.depth_frag},normal:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,{opacity:{value:1}}]),vertexShader:yr.meshnormal_vert,fragmentShader:yr.meshnormal_frag},sprite:{uniforms:tr([Mr.sprite,Mr.fog]),vertexShader:yr.sprite_vert,fragmentShader:yr.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yr.background_vert,fragmentShader:yr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yr.backgroundCube_vert,fragmentShader:yr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yr.cube_vert,fragmentShader:yr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yr.equirect_vert,fragmentShader:yr.equirect_frag},distanceRGBA:{uniforms:tr([Mr.common,Mr.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yr.distanceRGBA_vert,fragmentShader:yr.distanceRGBA_frag},shadow:{uniforms:tr([Mr.lights,Mr.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:yr.shadow_vert,fragmentShader:yr.shadow_frag}};Sr.physical={uniforms:tr([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag};const br={r:0,b:0,g:0};function Tr(t,e,n,i,r,o,l){const c=new ci(0);let h,u,d=!0===o?0:1,p=null,m=0,f=null;function g(e,n){e.getRGB(br,er(t)),i.buffers.color.setClear(br.r,br.g,br.b,n,l)}return{getClearColor:function(){return c},setClearColor:function(t,e=1){c.set(t),d=e,g(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(t){d=t,g(c,d)},render:function(o,_){let v=!1,x=!0===_.isScene?_.background:null;if(x&&x.isTexture){x=(_.backgroundBlurriness>0?n:e).get(x)}null===x?g(c,d):x&&x.isColor&&(g(x,1),v=!0);const y=t.xr.getEnvironmentBlendMode();"additive"===y?i.buffers.color.setClear(0,0,0,1,l):"alpha-blend"===y&&i.buffers.color.setClear(0,0,0,0,l),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===A)?(void 0===u&&(u=new Ji(new $i(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Qi(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:a,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&!1===x.isRenderTargetTexture?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,p===x&&m===x.version&&f===t.toneMapping||(u.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),u.layers.enableAll(),o.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(void 0===h&&(h=new Ji(new xr(2,2),new ir({name:"BackgroundMaterial",uniforms:Qi(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,!0===x.matrixAutoUpdate&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&m===x.version&&f===t.toneMapping||(h.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),h.layers.enableAll(),o.unshift(h,h.geometry,h.material,0,0,null))}}}function Er(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=p(null);let c=l,h=!1;function u(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function d(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function p(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function m(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function f(t){g(t,0)}function g(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function _(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,i,r,s,a,o){!0===o?t.vertexAttribIPointer(e,n,i,s,a):t.vertexAttribPointer(e,n,i,r,s,a)}function x(){y(),h=!0,c!==l&&(c=l,u(c.object))}function y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,d,x,y){let M=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=p(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(x,d,l);c!==e&&(c=e,u(c.object)),M=function(t,e,n,i){const r=c.attributes,s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){const n=r[e];let i=s[e];if(void 0===i&&("instanceMatrix"===e&&t.instanceMatrix&&(i=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(i=t.instanceColor)),void 0===n)return!0;if(n.attribute!==i)return!0;if(i&&n.data!==i.data)return!0;a++}}return c.attributesNum!==a||c.index!==i}(r,x,d,y),M&&function(t,e,n,i){const r={},s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){let n=s[e];void 0===n&&("instanceMatrix"===e&&t.instanceMatrix&&(n=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(n=t.instanceColor));const i={};i.attribute=n,n&&n.data&&(i.data=n.data),r[e]=i,a++}}c.attributes=r,c.attributesNum=a,c.index=i}(r,x,d,y)}else{const t=!0===l.wireframe;c.geometry===x.id&&c.program===d.id&&c.wireframe===t||(c.geometry=x.id,c.program=d.id,c.wireframe=t,M=!0)}null!==y&&n.update(y,t.ELEMENT_ARRAY_BUFFER),(M||h)&&(h=!1,function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;m();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const s=c[e];if(s.location>=0){let a=l[e];if(void 0===a&&("instanceMatrix"===e&&r.instanceMatrix&&(a=r.instanceMatrix),"instanceColor"===e&&r.instanceColor&&(a=r.instanceColor)),void 0!==a){const e=a.normalized,l=a.itemSize,c=n.get(a);if(void 0===c)continue;const h=c.buffer,u=c.type,d=c.bytesPerElement,p=!0===i.isWebGL2&&(u===t.INT||u===t.UNSIGNED_INT||a.gpuType===z);if(a.isInterleavedBufferAttribute){const n=a.data,i=n.stride,c=a.offset;if(n.isInstancedInterleavedBuffer){for(let t=0;t<s.locationSize;t++)g(s.location+t,n.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,i*d,(c+l/s.locationSize*t)*d,p)}else{if(a.isInstancedBufferAttribute){for(let t=0;t<s.locationSize;t++)g(s.location+t,a.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=a.meshPerAttribute*a.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,l*d,l/s.locationSize*t*d,p)}}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(s.location,n);break;case 3:t.vertexAttrib3fv(s.location,n);break;case 4:t.vertexAttrib4fv(s.location,n);break;default:t.vertexAttrib1fv(s.location,n)}}}}_()}(r,l,d,x),null!==y&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(y).buffer))},reset:x,resetDefaultState:y,dispose:function(){x();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)d(i[t].object),delete i[t];delete n[t.id]}},initAttributes:m,enableAttribute:f,disableUnusedAttributes:_}}function wr(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const a=e.get("WEBGL_multi_draw");if(null===a)for(let e=0;e<r;e++)this.render(t[e],i[e]);else{a.multiDrawArraysWEBGL(s,t,0,i,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Ar(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&"WebGL2RenderingContext"===t.constructor.name;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=s||e.has("WEBGL_draw_buffers"),c=!0===n.logarithmicDepthBuffer,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:f,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:v&&x,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function Rr(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new pr,o=new fe,l={value:null,needsUpdate:!1};function c(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e){const n=0!==t.length||e||0!==i||r;return r=e,i=t.length,n},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(t,e){n=c(t,e,0)},this.setState=function(a,o,h){const u=a.clippingPlanes,d=a.clipIntersection,p=a.clipShadows,m=t.get(a);if(!r||null===u||0===u.length||s&&!p)s?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0);e.numPlanes=i,e.numIntersection=0}();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=c(u,o,e,h);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function Cr(t){let e=new WeakMap;function n(t,e){return e===E?t.mapping=b:e===w&&(t.mapping=T),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===E||s===w){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=new cr(s.height/2);return a.fromEquirectangularTexture(t,r),e.set(r,a),r.addEventListener("dispose",i),n(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}class Lr extends rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}const Pr=[.125,.215,.35,.446,.526,.582],Ir=20,Ur=new Lr,Dr=new ci;let Nr=null,Or=0,Fr=0;const Br=(1+Math.sqrt(5))/2,zr=1/Br,Gr=[new We(1,1,1),new We(-1,1,1),new We(1,1,-1),new We(-1,1,-1),new We(0,Br,zr),new We(0,Br,-zr),new We(zr,0,Br),new We(-zr,0,Br),new We(Br,zr,0),new We(-Br,zr,0)];class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=Xr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=Wr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._pingPongRenderTarget&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===b||t.mapping===T?this._setSize(0===t.image.length?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:D,minFilter:D,generateMipmaps:!1,type:V,format:j,colorSpace:Ht,depthBuffer:!1},i=Vr(t,e,n);if(null===this._pingPongRenderTarget||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){null!==this._pingPongRenderTarget&&this._dispose(),this._pingPongRenderTarget=Vr(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(t){const e=[],n=[],i=[];let r=t;const s=t-4+1+Pr.length;for(let a=0;a<s;a++){const s=Math.pow(2,r);n.push(s);let o=1/s;a>t-4?o=Pr[a-t+4-1]:0===a&&(o=0),i.push(o);const l=1/(s-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,p=6,m=3,f=2,g=1,_=new Float32Array(m*p*d),v=new Float32Array(f*p*d),x=new Float32Array(g*p*d);for(let t=0;t<d;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];_.set(i,m*p*t),v.set(u,f*p*t);const r=[t,t,t,t,t,t];x.set(r,g*p*t)}const y=new Ii;y.setAttribute("position",new Mi(_,m)),y.setAttribute("uv",new Mi(v,f)),y.setAttribute("faceIndex",new Mi(x,g)),e.push(y),r>4&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}(i)),this._blurMaterial=function(t,e,n){const i=new Float32Array(Ir),r=new We(0,1,0),s=new ir({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1});return s}(i,t,e)}return i}_compileMaterial(t){const e=new Ji(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i){const r=new sr(90,1,e,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dr),l.toneMapping=p,l.autoClear=!1;const u=new pi({name:"PMREM.Background",side:a,depthWrite:!1,depthTest:!1}),d=new Ji(new $i,u);let m=!1;const f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,m=!0):(u.color.copy(Dr),m=!0);for(let e=0;e<6;e++){const n=e%3;0===n?(r.up.set(0,s[e],0),r.lookAt(o[e],0,0)):1===n?(r.up.set(0,0,s[e]),r.lookAt(0,o[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,o[e]));const a=this._cubeSize;kr(i,n*a,e>2?a:0,a,a),l.setRenderTarget(i),m&&l.render(d,r),l.render(t,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===b||t.mapping===T;i?(null===this._cubemapMaterial&&(this._cubemapMaterial=Xr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===t.isRenderTargetTexture?-1:1):null===this._equirectMaterial&&(this._equirectMaterial=Wr());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ji(this._lodPlanes[0],r);r.uniforms.envMap.value=t;const a=this._cubeSize;kr(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(s,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<this._lodPlanes.length;e++){const n=Math.sqrt(this._sigmas[e]*this._sigmas[e]-this._sigmas[e-1]*this._sigmas[e-1]),i=Gr[(e-1)%Gr.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Ji(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ir;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0===t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-n;const v=this._sizeLods[i];kr(e,3*v*(i>_-4?i-_+4:0),4*(this._cubeSize-v),3*v,2*v),o.setRenderTarget(e),o.render(c,Ur)}}function Vr(t,e,n){const i=new Ge(t,e,n);return i.texture.mapping=A,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Wr(){return new ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function Xr(){return new ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function jr(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function qr(t){let e=new WeakMap,n=null;function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping,a=s===E||s===w,o=s===b||s===T;if(a||o){if(r.isRenderTargetTexture&&!0===r.needsPMREMUpdate){r.needsPMREMUpdate=!1;let i=e.get(r);return null===n&&(n=new Hr(t)),i=a?n.fromEquirectangular(r,i):n.fromCubemap(r,i),e.set(r,i),i.texture}if(e.has(r))return e.get(r).texture;{const s=r.image;if(a&&s&&s.height>0||o&&s&&function(t){let e=0;const n=6;for(let i=0;i<n;i++)void 0!==t[i]&&e++;return e===n}(s)){null===n&&(n=new Hr(t));const s=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,s),r.addEventListener("dispose",i),s.texture}return null}}}return r},dispose:function(){e=new WeakMap,null!==n&&(n.dispose(),n=null)}}}function Yr(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function Zr(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);for(const t in o.morphAttributes){const n=o.morphAttributes[t];for(let t=0,i=n.length;t<i;t++)e.remove(n[t])}o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{if(void 0===r)return;{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}}const o=new(_e(n)?bi:Si)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(n){const i=n.attributes;for(const n in i)e.update(i[n],t.ARRAY_BUFFER);const r=n.morphAttributes;for(const n in r){const i=r[n];for(let n=0,r=i.length;n<r;n++)e.update(i[n],t.ARRAY_BUFFER)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function Jr(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const l=e.get("WEBGL_multi_draw");if(null===l)for(let e=0;e<r;e++)this.render(t[e]/o,i[e]);else{l.multiDrawElementsWEBGL(s,i,0,a,t,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Kr(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $r(t,e){return t[0]-e[0]}function Qr(t,e){return Math.abs(e[1])-Math.abs(t[1])}function ts(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new Be,o=[];for(let t=0;t<8;t++)o[t]=[t,0];return{update:function(l,c,h){const u=l.morphTargetInfluences;if(!0===e.isWebGL2){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=void 0!==d?d.length:0;let m=s.get(c);if(void 0===m||m.count!==p){void 0!==m&&m.texture.dispose();const _=void 0!==c.morphAttributes.position,v=void 0!==c.morphAttributes.normal,x=void 0!==c.morphAttributes.color,y=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let b=0;!0===_&&(b=1),!0===v&&(b=2),!0===x&&(b=3);let T=c.attributes.position.count*b,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*E*4*p),A=new He(w,T,E,p);A.type=H,A.needsUpdate=!0;const R=4*b;for(let L=0;L<p;L++){const P=y[L],I=M[L],U=S[L],D=T*E*4*L;for(let N=0;N<P.count;N++){const O=N*R;!0===_&&(a.fromBufferAttribute(P,N),w[D+O+0]=a.x,w[D+O+1]=a.y,w[D+O+2]=a.z,w[D+O+3]=0),!0===v&&(a.fromBufferAttribute(I,N),w[D+O+4]=a.x,w[D+O+5]=a.y,w[D+O+6]=a.z,w[D+O+7]=0),!0===x&&(a.fromBufferAttribute(U,N),w[D+O+8]=a.x,w[D+O+9]=a.y,w[D+O+10]=a.z,w[D+O+11]=4===U.itemSize?a.w:1)}}function C(){A.dispose(),s.delete(c),c.removeEventListener("dispose",C)}m={count:p,texture:A,size:new me(T,E)},s.set(c,m),c.addEventListener("dispose",C)}let f=0;for(let F=0;F<u.length;F++)f+=u[F];const g=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(t,"morphTargetBaseInfluence",g),h.getUniforms().setValue(t,"morphTargetInfluences",u),h.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const B=void 0===u?0:u.length;let z=i[c.id];if(void 0===z||z.length!==B){z=[];for(let X=0;X<B;X++)z[X]=[X,0];i[c.id]=z}for(let j=0;j<B;j++){const q=z[j];q[0]=j,q[1]=u[j]}z.sort(Qr);for(let Y=0;Y<8;Y++)Y<B&&z[Y][1]?(o[Y][0]=z[Y][0],o[Y][1]=z[Y][1]):(o[Y][0]=Number.MAX_SAFE_INTEGER,o[Y][1]=0);o.sort($r);const G=c.morphAttributes.position,V=c.morphAttributes.normal;let k=0;for(let Z=0;Z<8;Z++){const J=o[Z],K=J[0],$=J[1];K!==Number.MAX_SAFE_INTEGER&&$?(G&&c.getAttribute("morphTarget"+Z)!==G[K]&&c.setAttribute("morphTarget"+Z,G[K]),V&&c.getAttribute("morphNormal"+Z)!==V[K]&&c.setAttribute("morphNormal"+Z,V[K]),r[Z]=$,k+=$):(G&&!0===c.hasAttribute("morphTarget"+Z)&&c.deleteAttribute("morphTarget"+Z),V&&!0===c.hasAttribute("morphNormal"+Z)&&c.deleteAttribute("morphNormal"+Z),r[Z]=0)}const W=c.morphTargetsRelative?1:1-k;h.getUniforms().setValue(t,"morphTargetBaseInfluence",W),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function es(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(a){const o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(!1===a.hasEventListener("dispose",s)&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),null!==a.instanceColor&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){const t=a.skeleton;r.get(t)!==o&&(t.update(),r.set(t,o))}return c},dispose:function(){r=new WeakMap}}}class ns extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:q)!==q&&c!==Y)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===q&&(n=G),void 0===n&&c===Y&&(n=X),super(null,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=void 0!==a?a:P,this.minFilter=void 0!==o?o:P,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return null!==this.compareFunction&&(e.compareFunction=this.compareFunction),e}}const is=new Fe,rs=new ns(1,1);rs.compareFunction=515;const ss=new He,as=new Ve,os=new lr,ls=[],cs=[],hs=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function ps(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ls[r];if(void 0===s&&(s=new Float32Array(r),ls[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function ms(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fs(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function gs(t,e){let n=cs[e];void 0===n&&(n=new Int32Array(e),cs[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function _s(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2fv(this.addr,e),fs(n,e)}}function xs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ms(n,e))return;t.uniform3fv(this.addr,e),fs(n,e)}}function ys(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4fv(this.addr,e),fs(n,e)}}function Ms(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;ds.set(i),t.uniformMatrix2fv(this.addr,!1,ds),fs(n,i)}}function Ss(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;us.set(i),t.uniformMatrix3fv(this.addr,!1,us),fs(n,i)}}function bs(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;hs.set(i),t.uniformMatrix4fv(this.addr,!1,hs),fs(n,i)}}function Ts(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Es(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2iv(this.addr,e),fs(n,e)}}function ws(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3iv(this.addr,e),fs(n,e)}}function As(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4iv(this.addr,e),fs(n,e)}}function Rs(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Cs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2uiv(this.addr,e),fs(n,e)}}function Ls(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3uiv(this.addr,e),fs(n,e)}}function Ps(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4uiv(this.addr,e),fs(n,e)}}function Is(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?rs:is;n.setTexture2D(e||s,r)}function Us(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||as,r)}function Ds(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||os,r)}function Ns(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ss,r)}function Os(t,e){t.uniform1fv(this.addr,e)}function Fs(t,e){const n=ps(e,this.size,2);t.uniform2fv(this.addr,n)}function Bs(t,e){const n=ps(e,this.size,3);t.uniform3fv(this.addr,n)}function zs(t,e){const n=ps(e,this.size,4);t.uniform4fv(this.addr,n)}function Gs(t,e){const n=ps(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Hs(t,e){const n=ps(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Vs(t,e){const n=ps(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ks(t,e){t.uniform1iv(this.addr,e)}function Ws(t,e){t.uniform2iv(this.addr,e)}function Xs(t,e){t.uniform3iv(this.addr,e)}function js(t,e){t.uniform4iv(this.addr,e)}function qs(t,e){t.uniform1uiv(this.addr,e)}function Ys(t,e){t.uniform2uiv(this.addr,e)}function Zs(t,e){t.uniform3uiv(this.addr,e)}function Js(t,e){t.uniform4uiv(this.addr,e)}function Ks(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2D(e[t]||is,s[t])}function $s(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture3D(e[t]||as,s[t])}function Qs(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTextureCube(e[t]||os,s[t])}function ta(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2DArray(e[t]||ss,s[t])}class ea{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(t){switch(t){case 5126:return _s;case 35664:return vs;case 35665:return xs;case 35666:return ys;case 35674:return Ms;case 35675:return Ss;case 35676:return bs;case 5124:case 35670:return Ts;case 35667:case 35671:return Es;case 35668:case 35672:return ws;case 35669:case 35673:return As;case 5125:return Rs;case 36294:return Cs;case 36295:return Ls;case 36296:return Ps;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Us;case 35680:case 36300:case 36308:case 36293:return Ds;case 36289:case 36303:case 36311:case 36292:return Ns}}(e.type)}}class na{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Os;case 35664:return Fs;case 35665:return Bs;case 35666:return zs;case 35674:return Gs;case 35675:return Hs;case 35676:return Vs;case 5124:case 35670:return ks;case 35667:case 35671:return Ws;case 35668:case 35672:return Xs;case 35669:case 35673:return js;case 5125:return qs;case 36294:return Ys;case 36295:return Zs;case 36296:return Js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return Qs;case 36289:case 36303:case 36311:case 36292:return ta}}(e.type)}}class ia{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function sa(t,e){t.seq.push(e),t.map[e.id]=e}function aa(t,e,n){const i=t.name,r=i.length;for(ra.lastIndex=0;;){const s=ra.exec(i),a=ra.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){sa(n,void 0===c?new ea(o,t,e):new na(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new ia(o),sa(n,t)),n=t}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);aa(n,t.getUniformLocation(e,n.name),this)}}setValue(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function la(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const ca=37297;let ha=0;function ua(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const i=parseInt(s[1]);return n.toUpperCase()+"\n\n"+r+"\n\n"+function(t,e){const n=t.split("\n"),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let t=r;t<s;t++){const r=t+1;i.push(`${r===e?">":" "} ${r}: ${n[t]}`)}return i.join("\n")}(t.getShaderSource(e),i)}return r}function da(t,e){const n=function(t){const e=Re.getPrimaries(Re.workingColorSpace),n=Re.getPrimaries(t);let i;switch(e===n?i="":e===qt&&n===jt?i="LinearDisplayP3ToLinearSRGB":e===jt&&n===qt&&(i="LinearSRGBToLinearDisplayP3"),t){case Ht:case kt:return[i,"LinearTransferOETF"];case Gt:case Vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function pa(t,e){let n;switch(e){case m:n="Linear";break;case f:n="Reinhard";break;case g:n="OptimizedCineon";break;case _:n="ACESFilmic";break;case x:n="AgX";break;case v:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function ma(t){return""!==t}function fa(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ga(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _a=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(t){return t.replace(_a,ya)}const xa=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ya(t,e){let n=yr[e];if(void 0===n){const t=xa.get(e);if(void 0===t)throw new Error("Can not resolve #include <"+e+">");n=yr[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t)}return va(n)}const Ma=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sa(t){return t.replace(Ma,ba)}function ba(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Ta(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Ea(t,e,s,a){const o=t.getContext(),l=s.defines;let c=s.vertexShader,m=s.fragmentShader;const f=function(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===n?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===i?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===r&&(e="SHADOWMAP_TYPE_VSM"),e}(s),g=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case b:case T:e="ENVMAP_TYPE_CUBE";break;case A:e="ENVMAP_TYPE_CUBE_UV"}return e}(s),_=function(t){let e="ENVMAP_MODE_REFLECTION";t.envMap&&t.envMapMode===T&&(e="ENVMAP_MODE_REFRACTION");return e}(s),v=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case h:e="ENVMAP_BLENDING_MULTIPLY";break;case u:e="ENVMAP_BLENDING_MIX";break;case d:e="ENVMAP_BLENDING_ADD"}return e}(s),x=function(t){const e=t.envMapCubeUVHeight;if(null===e)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}(s),y=s.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ma).join("\n")}(s),M=function(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ma).join("\n")}(s),S=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(l),E=o.createProgram();let w,R,C=s.glslVersion?"#version "+s.glslVersion+"\n":"";s.isRawShaderMaterial?(w=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),w.length>0&&(w+="\n"),R=[y,"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),R.length>0&&(R+="\n")):(w=[Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+_:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&!1===s.flatShading?"#define USE_MORPHNORMALS":"",s.morphColors&&s.isWebGL2?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(ma).join("\n"),R=[y,Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+g:"",s.envMap?"#define "+_:"",s.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==p?"#define TONE_MAPPING":"",s.toneMapping!==p?yr.tonemapping_pars_fragment:"",s.toneMapping!==p?pa("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",yr.colorspace_pars_fragment,da("linearToOutputTexel",s.outputColorSpace),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"","\n"].filter(ma).join("\n")),c=va(c),c=fa(c,s),c=ga(c,s),m=va(m),m=fa(m,s),m=ga(m,s),c=Sa(c),m=Sa(m),s.isWebGL2&&!0!==s.isRawShaderMaterial&&(C="#version 300 es\n",w=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+w,R=["precision mediump sampler2DArray;","#define varying in",s.glslVersion===Jt?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion===Jt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+R);const L=C+w+c,P=C+R+m,I=la(o,o.VERTEX_SHADER,L),U=la(o,o.FRAGMENT_SHADER,P);function D(e){if(t.debug.checkShaderErrors){const n=o.getProgramInfoLog(E).trim(),i=o.getShaderInfoLog(I).trim(),r=o.getShaderInfoLog(U).trim();let s=!0,a=!0;if(!1===o.getProgramParameter(E,o.LINK_STATUS))if(s=!1,"function"==typeof t.debug.onShaderError)t.debug.onShaderError(o,E,I,U);else{const t=ua(o,I,"vertex"),e=ua(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+"\n\nProgram Info Log: "+n+"\n"+t+"\n"+e)}else""!==n?console.warn("THREE.WebGLProgram: Program Info Log:",n):""!==i&&""!==r||(a=!1);a&&(e.diagnostics={runnable:s,programLog:n,vertexShader:{log:i,prefix:w},fragmentShader:{log:r,prefix:R}})}o.deleteShader(I),o.deleteShader(U),N=new oa(o,E),O=function(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r),s=i.name;let a=1;i.type===t.FLOAT_MAT2&&(a=2),i.type===t.FLOAT_MAT3&&(a=3),i.type===t.FLOAT_MAT4&&(a=4),n[s]={type:i.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}(o,E)}let N,O;o.attachShader(E,I),o.attachShader(E,U),void 0!==s.index0AttributeName?o.bindAttribLocation(E,0,s.index0AttributeName):!0===s.morphTargets&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E),this.getUniforms=function(){return void 0===N&&D(this),N},this.getAttributes=function(){return void 0===O&&D(this),O};let F=!1===s.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===F&&(F=o.getProgramParameter(E,ca)),F},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=ha++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=U,this}let wa=0;class Aa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return!1===s.has(i)&&(s.add(i),i.usedTimes++),!1===s.has(r)&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const t of e)t.usedTimes--,0===t.usedTimes&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return void 0===n&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return void 0===n&&(n=new Ra(t),e.set(t,n)),n}}class Ra{constructor(t){this.id=wa++,this.code=t,this.usedTimes=0}}function Ca(t,e,n,i,r,s,o){const l=new In,c=new Aa,h=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(t){return 0===t?"uv":`uv${t}`}return{getParameters:function(s,l,h,v,x){const y=v.fog,M=x.geometry,S=s.isMeshStandardMaterial?v.environment:null,b=(s.isMeshStandardMaterial?n:e).get(s.envMap||S),T=b&&b.mapping===A?b.image.height:null,E=g[s.type];null!==s.precision&&(f=r.getMaxPrecision(s.precision),f!==s.precision&&console.warn("THREE.WebGLProgram.getParameters:",s.precision,"not supported, using",f,"instead."));const w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,R=void 0!==w?w.length:0;let C,L,P,I,U=0;if(void 0!==M.morphAttributes.position&&(U=1),void 0!==M.morphAttributes.normal&&(U=2),void 0!==M.morphAttributes.color&&(U=3),E){const t=Sr[E];C=t.vertexShader,L=t.fragmentShader}else C=s.vertexShader,L=s.fragmentShader,c.update(s),P=c.getVertexShaderID(s),I=c.getFragmentShaderID(s);const D=t.getRenderTarget(),N=!0===x.isInstancedMesh,O=!0===x.isBatchedMesh,F=!!s.map,B=!!s.matcap,z=!!b,G=!!s.aoMap,H=!!s.lightMap,V=!!s.bumpMap,k=!!s.normalMap,W=!!s.displacementMap,X=!!s.emissiveMap,j=!!s.metalnessMap,q=!!s.roughnessMap,Y=s.anisotropy>0,Z=s.clearcoat>0,J=s.iridescence>0,K=s.sheen>0,$=s.transmission>0,Q=Y&&!!s.anisotropyMap,tt=Z&&!!s.clearcoatMap,et=Z&&!!s.clearcoatNormalMap,nt=Z&&!!s.clearcoatRoughnessMap,it=J&&!!s.iridescenceMap,rt=J&&!!s.iridescenceThicknessMap,st=K&&!!s.sheenColorMap,at=K&&!!s.sheenRoughnessMap,ot=!!s.specularMap,lt=!!s.specularColorMap,ct=!!s.specularIntensityMap,ht=$&&!!s.transmissionMap,ut=$&&!!s.thicknessMap,dt=!!s.gradientMap,pt=!!s.alphaMap,mt=s.alphaTest>0,ft=!!s.alphaHash,gt=!!s.extensions,_t=!!M.attributes.uv1,vt=!!M.attributes.uv2,xt=!!M.attributes.uv3;let yt=p;return s.toneMapped&&(null!==D&&!0!==D.isXRRenderTarget||(yt=t.toneMapping)),{isWebGL2:u,shaderID:E,shaderType:s.type,shaderName:s.name,vertexShader:C,fragmentShader:L,defines:s.defines,customVertexShaderID:P,customFragmentShaderID:I,isRawShaderMaterial:!0===s.isRawShaderMaterial,glslVersion:s.glslVersion,precision:f,batching:O,instancing:N,instancingColor:N&&null!==x.instanceColor,supportsVertexTextures:m,outputColorSpace:null===D?t.outputColorSpace:!0===D.isXRRenderTarget?D.texture.colorSpace:Ht,map:F,matcap:B,envMap:z,envMapMode:z&&b.mapping,envMapCubeUVHeight:T,aoMap:G,lightMap:H,bumpMap:V,normalMap:k,displacementMap:m&&W,emissiveMap:X,normalMapObjectSpace:k&&1===s.normalMapType,normalMapTangentSpace:k&&0===s.normalMapType,metalnessMap:j,roughnessMap:q,anisotropy:Y,anisotropyMap:Q,clearcoat:Z,clearcoatMap:tt,clearcoatNormalMap:et,clearcoatRoughnessMap:nt,iridescence:J,iridescenceMap:it,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:st,sheenRoughnessMap:at,specularMap:ot,specularColorMap:lt,specularIntensityMap:ct,transmission:$,transmissionMap:ht,thicknessMap:ut,gradientMap:dt,opaque:!1===s.transparent&&1===s.blending,alphaMap:pt,alphaTest:mt,alphaHash:ft,combine:s.combine,mapUv:F&&_(s.map.channel),aoMapUv:G&&_(s.aoMap.channel),lightMapUv:H&&_(s.lightMap.channel),bumpMapUv:V&&_(s.bumpMap.channel),normalMapUv:k&&_(s.normalMap.channel),displacementMapUv:W&&_(s.displacementMap.channel),emissiveMapUv:X&&_(s.emissiveMap.channel),metalnessMapUv:j&&_(s.metalnessMap.channel),roughnessMapUv:q&&_(s.roughnessMap.channel),anisotropyMapUv:Q&&_(s.anisotropyMap.channel),clearcoatMapUv:tt&&_(s.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(s.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(s.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(s.iridescenceThicknessMap.channel),sheenColorMapUv:st&&_(s.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(s.sheenRoughnessMap.channel),specularMapUv:ot&&_(s.specularMap.channel),specularColorMapUv:lt&&_(s.specularColorMap.channel),specularIntensityMapUv:ct&&_(s.specularIntensityMap.channel),transmissionMapUv:ht&&_(s.transmissionMap.channel),thicknessMapUv:ut&&_(s.thicknessMap.channel),alphaMapUv:pt&&_(s.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(k||Y),vertexColors:s.vertexColors,vertexAlphas:!0===s.vertexColors&&!!M.attributes.color&&4===M.attributes.color.itemSize,vertexUv1s:_t,vertexUv2s:vt,vertexUv3s:xt,pointsUvs:!0===x.isPoints&&!!M.attributes.uv&&(F||pt),fog:!!y,useFog:!0===s.fog,fogExp2:y&&y.isFogExp2,flatShading:!0===s.flatShading,sizeAttenuation:!0===s.sizeAttenuation,logarithmicDepthBuffer:d,skinning:!0===x.isSkinnedMesh,morphTargets:void 0!==M.morphAttributes.position,morphNormals:void 0!==M.morphAttributes.normal,morphColors:void 0!==M.morphAttributes.color,morphTargetsCount:R,morphTextureStride:U,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.length>0,shadowMapType:t.shadowMap.type,toneMapping:yt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:F&&!0===s.map.isVideoTexture&&Re.getTransfer(s.map.colorSpace)===Xt,premultipliedAlpha:s.premultipliedAlpha,doubleSided:2===s.side,flipSided:s.side===a,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionDerivatives:gt&&!0===s.extensions.derivatives,extensionFragDepth:gt&&!0===s.extensions.fragDepth,extensionDrawBuffers:gt&&!0===s.extensions.drawBuffers,extensionShaderTextureLOD:gt&&!0===s.extensions.shaderTextureLOD,extensionClipCullDistance:gt&&s.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);return!1===e.isRawShaderMaterial&&(!function(t,e){t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapCubeUVHeight),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.morphAttributeCount),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbes),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking)}(n,e),function(t,e){l.disableAll(),e.isWebGL2&&l.enable(0);e.supportsVertexTextures&&l.enable(1);e.instancing&&l.enable(2);e.instancingColor&&l.enable(3);e.matcap&&l.enable(4);e.envMap&&l.enable(5);e.normalMapObjectSpace&&l.enable(6);e.normalMapTangentSpace&&l.enable(7);e.clearcoat&&l.enable(8);e.iridescence&&l.enable(9);e.alphaTest&&l.enable(10);e.vertexColors&&l.enable(11);e.vertexAlphas&&l.enable(12);e.vertexUv1s&&l.enable(13);e.vertexUv2s&&l.enable(14);e.vertexUv3s&&l.enable(15);e.vertexTangents&&l.enable(16);e.anisotropy&&l.enable(17);e.alphaHash&&l.enable(18);e.batching&&l.enable(19);t.push(l.mask),l.disableAll(),e.fog&&l.enable(0);e.useFog&&l.enable(1);e.flatShading&&l.enable(2);e.logarithmicDepthBuffer&&l.enable(3);e.skinning&&l.enable(4);e.morphTargets&&l.enable(5);e.morphNormals&&l.enable(6);e.morphColors&&l.enable(7);e.premultipliedAlpha&&l.enable(8);e.shadowMapEnabled&&l.enable(9);e.useLegacyLights&&l.enable(10);e.doubleSided&&l.enable(11);e.flipSided&&l.enable(12);e.useDepthPacking&&l.enable(13);e.dithering&&l.enable(14);e.transmission&&l.enable(15);e.sheen&&l.enable(16);e.opaque&&l.enable(17);e.pointsUvs&&l.enable(18);e.decodeVideoTexture&&l.enable(19);t.push(l.mask)}(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=g[t.type];let n;if(e){const t=Sr[e];n=nr.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=h.length;t<e;t++){const e=h[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Ea(t,n,e,s),h.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=h.indexOf(t);h[e]=h[h.length-1],h.pop(),t.destroy()}},releaseShaderCache:function(t){c.remove(t)},programs:h,dispose:function(){c.dispose()}}}function La(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function Pa(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ia(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ua(){const t=[];let e=0;const n=[],i=[],r=[];function s(n,i,r,s,a,o){let l=t[e];return void 0===l?(l={id:n.id,object:n,geometry:i,material:r,groupOrder:s,renderOrder:n.renderOrder,z:a,group:o},t[e]=l):(l.id=n.id,l.object=n,l.geometry=i,l.material=r,l.groupOrder=s,l.renderOrder=n.renderOrder,l.z=a,l.group=o),e++,l}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.push(h):!0===a.transparent?r.push(h):n.push(h)},unshift:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.unshift(h):!0===a.transparent?r.unshift(h):n.unshift(h)},finish:function(){for(let n=e,i=t.length;n<i;n++){const e=t[n];if(null===e.id)break;e.id=null,e.object=null,e.geometry=null,e.material=null,e.group=null}},sort:function(t,e){n.length>1&&n.sort(t||Pa),i.length>1&&i.sort(e||Ia),r.length>1&&r.sort(e||Ia)}}}function Da(){let t=new WeakMap;return{get:function(e,n){const i=t.get(e);let r;return void 0===i?(r=new Ua,t.set(e,[r])):n>=i.length?(r=new Ua,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Na(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new We,color:new ci};break;case"SpotLight":n={position:new We,direction:new We,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new We,color:new ci,distance:0,decay:0};break;case"HemisphereLight":n={direction:new We,skyColor:new ci,groundColor:new ci};break;case"RectAreaLight":n={color:new ci,position:new We,halfWidth:new We,halfHeight:new We}}return t[e.id]=n,n}}}let Oa=0;function Fa(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ba(t,e){const n=new Na,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)r.probe.push(new We);const s=new We,a=new Mn,o=new Mn;return{setup:function(s,a){let o=0,l=0,c=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let h=0,u=0,d=0,p=0,m=0,f=0,g=0,_=0,v=0,x=0,y=0;s.sort(Fa);const M=!0===a?Math.PI:1;for(let t=0,e=s.length;t<e;t++){const e=s[t],a=e.color,S=e.intensity,b=e.distance,T=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)o+=a.r*S*M,l+=a.g*S*M,c+=a.b*S*M;else if(e.isLightProbe){for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],S);y++}else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[h]=n,r.directionalShadowMap[h]=T,r.directionalShadowMatrix[h]=e.shadow.matrix,f++}r.directional[h]=t,h++}else if(e.isSpotLight){const t=n.get(e);t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(a).multiplyScalar(S*M),t.distance=b,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,r.spot[d]=t;const s=e.shadow;if(e.map&&(r.spotLightMap[v]=e.map,v++,s.updateMatrices(e),e.castShadow&&x++),r.spotLightMatrix[d]=s.matrix,e.castShadow){const t=i.get(e);t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,r.spotShadow[d]=t,r.spotShadowMap[d]=T,_++}d++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(a).multiplyScalar(S),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[p]=t,p++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[u]=n,r.pointShadowMap[u]=T,r.pointShadowMatrix[u]=e.shadow.matrix,g++}r.point[u]=t,u++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(S*M),t.groundColor.copy(e.groundColor).multiplyScalar(S*M),r.hemi[m]=t,m++}}p>0&&(e.isWebGL2?!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=o,r.ambient[1]=l,r.ambient[2]=c;const S=r.hash;S.directionalLength===h&&S.pointLength===u&&S.spotLength===d&&S.rectAreaLength===p&&S.hemiLength===m&&S.numDirectionalShadows===f&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===v&&S.numLightProbes===y||(r.directional.length=h,r.spot.length=d,r.rectArea.length=p,r.point.length=u,r.hemi.length=m,r.directionalShadow.length=f,r.directionalShadowMap.length=f,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=f,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=_+v-x,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=y,S.directionalLength=h,S.pointLength=u,S.spotLength=d,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=f,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=y,r.version=Oa++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),h++}}},state:r}}function za(t,e){const n=new Ba(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(t){n.setup(i,t)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function Ga(t,e){let n=new WeakMap;return{get:function(i,r=0){const s=n.get(i);let a;return void 0===s?(a=new za(t,e),n.set(i,[a])):r>=s.length?(a=new za(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}class Ha extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Va extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ka(t,e,i){let o=new gr;const l=new me,c=new me,h=new Be,u=new Ha({depthPacking:3201}),d=new Va,p={},m=i.maxTextureSize,f={[s]:a,[a]:s,2:2},g=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const v=new Ii;v.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ji(v,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n;let M=this.type;function S(n,i){const r=e.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),null===n.mapPass&&(n.mapPass=new Ge(l.x,l.y)),g.uniforms.shadow_pass.value=n.map.texture,g.uniforms.resolution.value=n.mapSize,g.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,g,x,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,_,x,null)}function b(e,n,i,s){let a=null;const o=!0===i.isPointLight?e.customDistanceMaterial:e.customDepthMaterial;if(void 0!==o)a=o;else if(a=!0===i.isPointLight?d:u,t.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&0!==n.clippingPlanes.length||n.displacementMap&&0!==n.displacementScale||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){const t=a.uuid,e=n.uuid;let i=p[t];void 0===i&&(i={},p[t]=i);let r=i[e];void 0===r&&(r=a.clone(),i[e]=r,n.addEventListener("dispose",E)),a=r}if(a.visible=n.visible,a.wireframe=n.wireframe,a.side=s===r?null!==n.shadowSide?n.shadowSide:n.side:null!==n.shadowSide?n.shadowSide:f[n.side],a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===i.isPointLight&&!0===a.isMeshDistanceMaterial){t.properties.get(a).light=i}return a}function T(n,i,s,a,l){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&l===r)&&(!n.frustumCulled||o.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const r=e.update(n),o=n.material;if(Array.isArray(o)){const e=r.groups;for(let c=0,h=e.length;c<h;c++){const h=e[c],u=o[h.materialIndex];if(u&&u.visible){const e=b(n,u,a,l);n.onBeforeShadow(t,n,i,s,r,e,h),t.renderBufferDirect(s,null,r,e,n,h),n.onAfterShadow(t,n,i,s,r,e,h)}}}else if(o.visible){const e=b(n,o,a,l);n.onBeforeShadow(t,n,i,s,r,e,null),t.renderBufferDirect(s,null,r,e,n,null),n.onAfterShadow(t,n,i,s,r,e,null)}}const c=n.children;for(let t=0,e=c.length;t<e;t++)T(c[t],i,s,a,l)}function E(t){t.target.removeEventListener("dispose",E);for(const e in p){const n=p[e],i=t.target.uuid;if(i in n){n[i].dispose(),delete n[i]}}}this.render=function(e,n,i){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const s=t.getRenderTarget(),a=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);const p=M!==r&&this.type===r,f=M===r&&this.type!==r;for(let s=0,a=e.length;s<a;s++){const a=e[s],u=a.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;l.copy(u.mapSize);const g=u.getFrameExtents();if(l.multiply(g),c.copy(u.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/g.x),l.x=c.x*g.x,u.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/g.y),l.y=c.y*g.y,u.mapSize.y=c.y)),null===u.map||!0===p||!0===f){const t=this.type!==r?{minFilter:P,magFilter:P}:{};null!==u.map&&u.map.dispose(),u.map=new Ge(l.x,l.y,t),u.map.texture.name=a.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const _=u.getViewportCount();for(let t=0;t<_;t++){const e=u.getViewport(t);h.set(c.x*e.x,c.y*e.y,c.x*e.z,c.y*e.w),d.viewport(h),u.updateMatrices(a,t),o=u.getFrustum(),T(n,i,u.camera,a,this.type)}!0!==u.isPointLightShadow&&this.type===r&&S(u,i),u.needsUpdate=!1}M=this.type,y.needsUpdate=!1,t.setRenderTarget(s,a,u)}}function Wa(t,e,n){const i=n.isWebGL2;const r=new function(){let e=!1;const n=new Be;let i=null;const r=new Be(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},s=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(e){e?j(t.DEPTH_TEST):q(t.DEPTH_TEST)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},h=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(n){e||(n?j(t.STENCIL_TEST):q(t.STENCIL_TEST))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}},u=new WeakMap,d=new WeakMap;let p={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null;const D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const F=t.getParameter(t.VERSION);-1!==F.indexOf("WebGL")?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):-1!==F.indexOf("OpenGL ES")&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let B=null,z={};const G=t.getParameter(t.SCISSOR_BOX),H=t.getParameter(t.VIEWPORT),V=(new Be).fromArray(G),k=(new Be).fromArray(H);function W(e,n,r,s){const a=new Uint8Array(4),o=t.createTexture();t.bindTexture(e,o),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let o=0;o<r;o++)!i||e!==t.TEXTURE_3D&&e!==t.TEXTURE_2D_ARRAY?t.texImage2D(n+o,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,a):t.texImage3D(n,0,t.RGBA,1,1,s,0,t.RGBA,t.UNSIGNED_BYTE,a);return o}const X={};function j(e){!0!==p[e]&&(t.enable(e),p[e]=!0)}function q(e){!1!==p[e]&&(t.disable(e),p[e]=!1)}X[t.TEXTURE_2D]=W(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=W(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(X[t.TEXTURE_2D_ARRAY]=W(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=W(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),h.setClear(0),j(t.DEPTH_TEST),s.setFunc(3),K(!1),$(1),j(t.CULL_FACE),J(0);const Y={[o]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=t.MIN,Y[104]=t.MAX;else{const t=e.get("EXT_blend_minmax");null!==t&&(Y[103]=t.MIN_EXT,Y[104]=t.MAX_EXT)}const Z={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[l]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[c]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function J(e,n,i,r,s,a,l,c,h,u){if(0!==e){if(!1===v&&(j(t.BLEND),v=!0),5===e)s=s||n,a=a||i,l=l||r,n===y&&s===b||(t.blendEquationSeparate(Y[n],Y[s]),y=n,b=s),i===M&&r===S&&a===T&&l===E||(t.blendFuncSeparate(Z[i],Z[r],Z[a],Z[l]),M=i,S=r,T=a,E=l),!1!==c.equals(w)&&h===A||(t.blendColor(c.r,c.g,c.b,h),w.copy(c),A=h),x=e,R=!1;else if(e!==x||u!==R){if(y===o&&b===o||(t.blendEquation(t.FUNC_ADD),y=o,b=o),u)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}M=null,S=null,T=null,E=null,w.set(0,0,0),A=0,x=e,R=u}}else!0===v&&(q(t.BLEND),v=!1)}function K(e){C!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),C=e)}function $(e){0!==e?(j(t.CULL_FACE),e!==L&&(1===e?t.cullFace(t.BACK):2===e?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):q(t.CULL_FACE),L=e}function Q(e,n,i){e?(j(t.POLYGON_OFFSET_FILL),I===n&&U===i||(t.polygonOffset(n,i),I=n,U=i)):q(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:h},enable:j,disable:q,bindFramebuffer:function(e,n){return m[e]!==n&&(t.bindFramebuffer(e,n),m[e]=n,i&&(e===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(i,r){let s=g,a=!1;if(i)if(s=f.get(r),void 0===s&&(s=[],f.set(r,s)),i.isWebGLMultipleRenderTargets){const e=i.texture;if(s.length!==e.length||s[0]!==t.COLOR_ATTACHMENT0){for(let n=0,i=e.length;n<i;n++)s[n]=t.COLOR_ATTACHMENT0+n;s.length=e.length,a=!0}}else s[0]!==t.COLOR_ATTACHMENT0&&(s[0]=t.COLOR_ATTACHMENT0,a=!0);else s[0]!==t.BACK&&(s[0]=t.BACK,a=!0);a&&(n.isWebGL2?t.drawBuffers(s):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(s))},useProgram:function(e){return _!==e&&(t.useProgram(e),_=e,!0)},setBlending:J,setMaterial:function(e,n){2===e.side?q(t.CULL_FACE):j(t.CULL_FACE);let i=e.side===a;n&&(i=!i),K(i),1===e.blending&&!1===e.transparent?J(0):J(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),s.setFunc(e.depthFunc),s.setTest(e.depthTest),s.setMask(e.depthWrite),r.setMask(e.colorWrite);const o=e.stencilWrite;h.setTest(o),o&&(h.setMask(e.stencilWriteMask),h.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),h.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),Q(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),!0===e.alphaToCoverage?j(t.SAMPLE_ALPHA_TO_COVERAGE):q(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:$,setLineWidth:function(e){e!==P&&(N&&t.lineWidth(e),P=e)},setPolygonOffset:Q,setScissorTest:function(e){e?j(t.SCISSOR_TEST):q(t.SCISSOR_TEST)},activeTexture:function(e){void 0===e&&(e=t.TEXTURE0+D-1),B!==e&&(t.activeTexture(e),B=e)},bindTexture:function(e,n,i){void 0===i&&(i=null===B?t.TEXTURE0+D-1:B);let r=z[i];void 0===r&&(r={type:void 0,texture:void 0},z[i]=r),r.type===e&&r.texture===n||(B!==i&&(t.activeTexture(i),B=i),t.bindTexture(e,n||X[e]),r.type=e,r.texture=n)},unbindTexture:function(){const e=z[B];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},updateUBOMapping:function(e,n){let i=d.get(n);void 0===i&&(i=new WeakMap,d.set(n,i));let r=i.get(e);void 0===r&&(r=t.getUniformBlockIndex(n,e.name),i.set(e,r))},uniformBlockBinding:function(e,n){const i=d.get(n).get(e);u.get(n)!==i&&(t.uniformBlockBinding(n,i,e.__bindingPointIndex),u.set(n,i))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===V.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),V.copy(e))},viewport:function(e){!1===k.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),k.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),!0===i&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},B=null,z={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null,V.set(0,0,t.canvas.width,t.canvas.height),k.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),h.reset()}}}function Xa(t,e,n,i,r,s,a){const o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c="undefined"!=typeof navigator&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function m(t,e){return p?new OffscreenCanvas(t,e):ye("canvas")}function f(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?he:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===u&&(u=m(s,a));const o=n?m(s,a):u;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function g(t){return ce(t.width)&&ce(t.height)}function _(t,e){return t.generateMipmaps&&e&&t.minFilter!==P&&t.minFilter!==D}function v(e){t.generateMipmap(e)}function x(n,i,r,s,a=!1){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let l=i;if(i===t.RED&&(r===t.FLOAT&&(l=t.R32F),r===t.HALF_FLOAT&&(l=t.R16F),r===t.UNSIGNED_BYTE&&(l=t.R8)),i===t.RED_INTEGER&&(r===t.UNSIGNED_BYTE&&(l=t.R8UI),r===t.UNSIGNED_SHORT&&(l=t.R16UI),r===t.UNSIGNED_INT&&(l=t.R32UI),r===t.BYTE&&(l=t.R8I),r===t.SHORT&&(l=t.R16I),r===t.INT&&(l=t.R32I)),i===t.RG&&(r===t.FLOAT&&(l=t.RG32F),r===t.HALF_FLOAT&&(l=t.RG16F),r===t.UNSIGNED_BYTE&&(l=t.RG8)),i===t.RGBA){const e=a?Wt:Re.getTransfer(s);r===t.FLOAT&&(l=t.RGBA32F),r===t.HALF_FLOAT&&(l=t.RGBA16F),r===t.UNSIGNED_BYTE&&(l=e===Xt?t.SRGB8_ALPHA8:t.RGBA8),r===t.UNSIGNED_SHORT_4_4_4_4&&(l=t.RGBA4),r===t.UNSIGNED_SHORT_5_5_5_1&&(l=t.RGB5_A1)}return l!==t.R16F&&l!==t.R32F&&l!==t.RG16F&&l!==t.RG32F&&l!==t.RGBA16F&&l!==t.RGBA32F||e.get("EXT_color_buffer_float"),l}function y(t,e,n){return!0===_(t,n)||t.isFramebufferTexture&&t.minFilter!==P&&t.minFilter!==D?Math.log2(Math.max(e.width,e.height))+1:void 0!==t.mipmaps&&t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?e.mipmaps.length:1}function M(e){return e===P||e===I||e===U?t.NEAREST:t.LINEAR}function S(t){const e=t.target;e.removeEventListener("dispose",S),function(t){const e=i.get(t);if(void 0===e.__webglInit)return;const n=t.source,r=d.get(n);if(r){const i=r[e.__cacheKey];i.usedTimes--,0===i.usedTimes&&T(t),0===Object.keys(r).length&&d.delete(n)}i.remove(t)}(e),e.isVideoTexture&&h.delete(e)}function b(e){const n=e.target;n.removeEventListener("dispose",b),function(e){const n=e.texture,r=i.get(e),s=i.get(n);void 0!==s.__webglTexture&&(t.deleteTexture(s.__webglTexture),a.memory.textures--);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(r.__webglFramebuffer[e]))for(let n=0;n<r.__webglFramebuffer[e].length;n++)t.deleteFramebuffer(r.__webglFramebuffer[e][n]);else t.deleteFramebuffer(r.__webglFramebuffer[e]);r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e])}else{if(Array.isArray(r.__webglFramebuffer))for(let e=0;e<r.__webglFramebuffer.length;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let e=0;e<r.__webglColorRenderbuffer.length;e++)r.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(r.__webglColorRenderbuffer[e]);r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);r.__webglTexture&&(t.deleteTexture(r.__webglTexture),a.memory.textures--),i.remove(n[e])}i.remove(n),i.remove(e)}(n)}function T(e){const n=i.get(e);t.deleteTexture(n.__webglTexture);const r=e.source;delete d.get(r)[n.__cacheKey],a.memory.textures--}let E=0;function w(e,r){const s=i.get(e);if(e.isVideoTexture&&function(t){const e=a.render.frame;h.get(t)!==e&&(h.set(t,e),t.update())}(e),!1===e.isRenderTargetTexture&&e.version>0&&s.__version!==e.version){const t=e.image;if(null===t)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==t.complete)return void J(s,e,r);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,s.__webglTexture,t.TEXTURE0+r)}const A={[R]:t.REPEAT,[C]:t.CLAMP_TO_EDGE,[L]:t.MIRRORED_REPEAT},z={[P]:t.NEAREST,[I]:t.NEAREST_MIPMAP_NEAREST,[U]:t.NEAREST_MIPMAP_LINEAR,[D]:t.LINEAR,[N]:t.LINEAR_MIPMAP_NEAREST,[O]:t.LINEAR_MIPMAP_LINEAR},k={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function W(n,s,a){if(a?(t.texParameteri(n,t.TEXTURE_WRAP_S,A[s.wrapS]),t.texParameteri(n,t.TEXTURE_WRAP_T,A[s.wrapT]),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,A[s.wrapR]),t.texParameteri(n,t.TEXTURE_MAG_FILTER,z[s.magFilter]),t.texParameteri(n,t.TEXTURE_MIN_FILTER,z[s.minFilter])):(t.texParameteri(n,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(n,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),s.wrapS===C&&s.wrapT===C||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,t.TEXTURE_MAG_FILTER,M(s.magFilter)),t.texParameteri(n,t.TEXTURE_MIN_FILTER,M(s.minFilter)),s.minFilter!==P&&s.minFilter!==D&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),s.compareFunction&&(t.texParameteri(n,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(n,t.TEXTURE_COMPARE_FUNC,k[s.compareFunction])),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.magFilter===P)return;if(s.minFilter!==U&&s.minFilter!==O)return;if(s.type===H&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===V&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Z(e,n){let i=!1;void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",S));const r=n.source;let s=d.get(r);void 0===s&&(s={},d.set(r,s));const o=function(t){const e=[];return e.push(t.wrapS),e.push(t.wrapT),e.push(t.wrapR||0),e.push(t.magFilter),e.push(t.minFilter),e.push(t.anisotropy),e.push(t.internalFormat),e.push(t.format),e.push(t.type),e.push(t.generateMipmaps),e.push(t.premultiplyAlpha),e.push(t.flipY),e.push(t.unpackAlignment),e.push(t.colorSpace),e.join()}(n);if(o!==e.__cacheKey){void 0===s[o]&&(s[o]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,i=!0),s[o].usedTimes++;const r=s[e.__cacheKey];void 0!==r&&(s[e.__cacheKey].usedTimes--,0===r.usedTimes&&T(n)),e.__cacheKey=o,e.__webglTexture=s[o].texture}return i}function J(e,a,l){let c=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=t.TEXTURE_3D);const h=Z(e,a),u=a.source;n.bindTexture(c,e.__webglTexture,t.TEXTURE0+l);const d=i.get(u);if(u.version!==d.__version||!0===h){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),p=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);const m=function(t){return!o&&(t.wrapS!==C||t.wrapT!==C||t.minFilter!==P&&t.minFilter!==D)}(a)&&!1===g(a.image);let M=f(a.image,m,!1,r.maxTextureSize);M=nt(a,M);const S=g(M)||o,b=s.convert(a.format,a.colorSpace);let T,E=s.convert(a.type),w=x(a.internalFormat,b,E,a.colorSpace,a.isVideoTexture);W(c,a,S);const A=a.mipmaps,R=o&&!0!==a.isVideoTexture&&w!==at,L=void 0===d.__version||!0===h,I=y(a,M,S);if(a.isDepthTexture)w=t.DEPTH_COMPONENT,o?w=a.type===H?t.DEPTH_COMPONENT32F:a.type===G?t.DEPTH_COMPONENT24:a.type===X?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:a.type===H&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),a.format===q&&w===t.DEPTH_COMPONENT&&a.type!==B&&a.type!==G&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),a.type=G,E=s.convert(a.type)),a.format===Y&&w===t.DEPTH_COMPONENT&&(w=t.DEPTH_STENCIL,a.type!==X&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),a.type=X,E=s.convert(a.type))),L&&(R?n.texStorage2D(t.TEXTURE_2D,1,w,M.width,M.height):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,null));else if(a.isDataTexture)if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,b,E,M.data)):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,M.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){R&&L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,A[0].width,A[0].height,M.depth);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,T.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,T.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,E,T.data):n.texImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,b,E,T.data)}else{R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,T.data):n.compressedTexImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data)}else if(a.isDataArrayTexture)R?(L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isData3DTexture)R?(L&&n.texStorage3D(t.TEXTURE_3D,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_3D,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isFramebufferTexture){if(L)if(R)n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height);else{let e=M.width,i=M.height;for(let r=0;r<I;r++)n.texImage2D(t.TEXTURE_2D,r,w,e,i,0,b,E,null),e>>=1,i>>=1}}else if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,b,E,T):n.texImage2D(t.TEXTURE_2D,e,w,b,E,T);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,b,E,M)):n.texImage2D(t.TEXTURE_2D,0,w,b,E,M);_(a,S)&&v(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}function K(e,r,a,o,c,h){const u=s.convert(a.format,a.colorSpace),d=s.convert(a.type),p=x(a.internalFormat,u,d,a.colorSpace);if(!i.get(r).__hasExternalTextures){const e=Math.max(1,r.width>>h),i=Math.max(1,r.height>>h);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?n.texImage3D(c,h,p,e,i,r.depth,0,u,d,null):n.texImage2D(c,h,p,e,i,0,u,d,null)}n.bindFramebuffer(t.FRAMEBUFFER,e),et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,0,tt(r)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,h),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(e,n,i){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer&&!n.stencilBuffer){let r=!0===o?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(i||et(n)){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===H?r=t.DEPTH_COMPONENT32F:e.type===G&&(r=t.DEPTH_COMPONENT24));const i=tt(n);et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,i,r,n.width,n.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,i,r,n.width,n.height)}else t.renderbufferStorage(t.RENDERBUFFER,r,n.width,n.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e)}else if(n.depthBuffer&&n.stencilBuffer){const r=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,e)}else{const e=!0===n.isWebGLMultipleRenderTargets?n.texture:[n.texture];for(let r=0;r<e.length;r++){const a=e[r],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),h=x(a.internalFormat,o,c,a.colorSpace),u=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,u,h,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,u,h,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,h,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Q(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture&&!r.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),w(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture,a=tt(r);if(r.depthTexture.format===q)et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0);else{if(r.depthTexture.format!==Y)throw new Error("Unknown depthTexture format");et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),$(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),$(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(t){return Math.min(r.maxSamples,t.samples)}function et(t){const n=i.get(t);return o&&t.samples>0&&!0===e.has("WEBGL_multisampled_render_to_texture")&&!1!==n.__useRenderToTexture}function nt(t,n){const i=t.colorSpace,r=t.format,s=t.type;return!0===t.isCompressedTexture||!0===t.isVideoTexture||t.format===Kt||i!==Ht&&i!==zt&&(Re.getTransfer(i)===Xt?!1===o?!0===e.has("EXT_sRGB")&&r===j?(t.format=Kt,t.minFilter=D,t.generateMipmaps=!1):n=Ie.sRGBToLinear(n):r===j&&s===F||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",i)),n}this.allocateTextureUnit=function(){const t=E;return t>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+r.maxTextures),E+=1,t},this.resetTextureUnits=function(){E=0},this.setTexture2D=w,this.setTexture2DArray=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_2D_ARRAY,s.__webglTexture,t.TEXTURE0+r)},this.setTexture3D=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_3D,s.__webglTexture,t.TEXTURE0+r)},this.setTextureCube=function(e,a){const l=i.get(e);e.version>0&&l.__version!==e.version?function(e,a,l){if(6!==a.image.length)return;const c=Z(e,a),h=a.source;n.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+l);const u=i.get(h);if(h.version!==u.__version||!0===c){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),d=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,M=[];for(let t=0;t<6;t++)M[t]=p||m?m?a.image[t].image:a.image[t]:f(a.image[t],!1,!0,r.maxCubemapSize),M[t]=nt(a,M[t]);const S=M[0],b=g(S)||o,T=s.convert(a.format,a.colorSpace),E=s.convert(a.type),w=x(a.internalFormat,T,E,a.colorSpace),A=o&&!0!==a.isVideoTexture,R=void 0===u.__version||!0===c;let C,L=y(a,S,b);if(W(t.TEXTURE_CUBE_MAP,a,b),p){A&&R&&n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,S.width,S.height);for(let e=0;e<6;e++){C=M[e].mipmaps;for(let i=0;i<C.length;i++){const r=C[i];a.format!==j?null!==T?A?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,r.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,T,E,r.data)}}}else{C=a.mipmaps,A&&R&&(C.length>0&&L++,n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,M[0].width,M[0].height));for(let e=0;e<6;e++)if(m){A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,M[e].width,M[e].height,T,E,M[e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,M[e].width,M[e].height,0,T,E,M[e].data);for(let i=0;i<C.length;i++){const r=C[i].image[e].image;A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,r.width,r.height,0,T,E,r.data)}}else{A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,T,E,M[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,T,E,M[e]);for(let i=0;i<C.length;i++){const r=C[i];A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,T,E,r.image[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,T,E,r.image[e])}}}_(a,b)&&v(t.TEXTURE_CUBE_MAP),u.__version=h.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}(l,e,a):n.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture,t.TEXTURE0+a)},this.rebindTextures=function(e,n,r){const s=i.get(e);void 0!==n&&K(s.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),void 0!==r&&Q(e)},this.setupRenderTarget=function(e){const l=e.texture,c=i.get(e),h=i.get(l);e.addEventListener("dispose",b),!0!==e.isWebGLMultipleRenderTargets&&(void 0===h.__webglTexture&&(h.__webglTexture=t.createTexture()),h.__version=l.version,a.memory.textures++);const u=!0===e.isWebGLCubeRenderTarget,d=!0===e.isWebGLMultipleRenderTargets,p=g(e)||o;if(u){c.__webglFramebuffer=[];for(let e=0;e<6;e++)if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer[e]=[];for(let n=0;n<l.mipmaps.length;n++)c.__webglFramebuffer[e][n]=t.createFramebuffer()}else c.__webglFramebuffer[e]=t.createFramebuffer()}else{if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer=[];for(let e=0;e<l.mipmaps.length;e++)c.__webglFramebuffer[e]=t.createFramebuffer()}else c.__webglFramebuffer=t.createFramebuffer();if(d)if(r.drawBuffers){const n=e.texture;for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);void 0===r.__webglTexture&&(r.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&e.samples>0&&!1===et(e)){const i=d?l:[l];c.__webglMultisampledFramebuffer=t.createFramebuffer(),c.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let n=0;n<i.length;n++){const r=i[n];c.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,c.__webglColorRenderbuffer[n]);const a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=x(r.internalFormat,a,o,r.colorSpace,!0===e.isXRRenderTarget),h=tt(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,h,l,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,c.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(c.__webglDepthRenderbuffer=t.createRenderbuffer(),$(c.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture),W(t.TEXTURE_CUBE_MAP,l,p);for(let n=0;n<6;n++)if(o&&l.mipmaps&&l.mipmaps.length>0)for(let i=0;i<l.mipmaps.length;i++)K(c.__webglFramebuffer[n][i],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(l,p)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){const r=e.texture;for(let s=0,a=r.length;s<a;s++){const a=r[s],o=i.get(a);n.bindTexture(t.TEXTURE_2D,o.__webglTexture),W(t.TEXTURE_2D,a,p),K(c.__webglFramebuffer,e,a,t.COLOR_ATTACHMENT0+s,t.TEXTURE_2D,0),_(a,p)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o?i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(i,h.__webglTexture),W(i,l,p),o&&l.mipmaps&&l.mipmaps.length>0)for(let n=0;n<l.mipmaps.length;n++)K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,i,n);else K(c.__webglFramebuffer,e,l,t.COLOR_ATTACHMENT0,i,0);_(l,p)&&v(i),n.unbindTexture()}e.depthBuffer&&Q(e)},this.updateRenderTargetMipmap=function(e){const r=g(e)||o,s=!0===e.isWebGLMultipleRenderTargets?e.texture:[e.texture];for(let a=0,o=s.length;a<o;a++){const o=s[a];if(_(o,r)){const r=e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,s=i.get(o).__webglTexture;n.bindTexture(r,s),v(r),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(o&&e.samples>0&&!1===et(e)){const r=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],s=e.width,a=e.height;let o=t.COLOR_BUFFER_BIT;const l=[],h=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,u=i.get(e),d=!0===e.isWebGLMultipleRenderTargets;if(d)for(let e=0;e<r.length;e++)n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){l.push(t.COLOR_ATTACHMENT0+n),e.depthBuffer&&l.push(h);const p=void 0!==u.__ignoreDepthValues&&u.__ignoreDepthValues;if(!1===p&&(e.depthBuffer&&(o|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&(o|=t.STENCIL_BUFFER_BIT)),d&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,u.__webglColorRenderbuffer[n]),!0===p&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[h]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[h])),d){const e=i.get(r[n]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,s,a,0,0,s,a,o,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,l)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<r.length;e++){n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,u.__webglColorRenderbuffer[e]);const s=i.get(r[e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,s,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=K,this.useMultisampledRTT=et}function ja(t,e,n){const i=n.isWebGL2;return{convert:function(n,r=""){let s;const a=Re.getTransfer(r);if(n===F)return t.UNSIGNED_BYTE;if(n===k)return t.UNSIGNED_SHORT_4_4_4_4;if(n===W)return t.UNSIGNED_SHORT_5_5_5_1;if(1010===n)return t.BYTE;if(1011===n)return t.SHORT;if(n===B)return t.UNSIGNED_SHORT;if(n===z)return t.INT;if(n===G)return t.UNSIGNED_INT;if(n===H)return t.FLOAT;if(n===V)return i?t.HALF_FLOAT:(s=e.get("OES_texture_half_float"),null!==s?s.HALF_FLOAT_OES:null);if(1021===n)return t.ALPHA;if(n===j)return t.RGBA;if(1024===n)return t.LUMINANCE;if(1025===n)return t.LUMINANCE_ALPHA;if(n===q)return t.DEPTH_COMPONENT;if(n===Y)return t.DEPTH_STENCIL;if(n===Kt)return s=e.get("EXT_sRGB"),null!==s?s.SRGB_ALPHA_EXT:null;if(1028===n)return t.RED;if(n===Z)return t.RED_INTEGER;if(1030===n)return t.RG;if(n===J)return t.RG_INTEGER;if(n===K)return t.RGBA_INTEGER;if(n===$||n===Q||n===tt||n===et)if(a===Xt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),null===s)return null;if(n===$)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),null===s)return null;if(n===$)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===nt||n===it||n===rt||n===st){if(s=e.get("WEBGL_compressed_texture_pvrtc"),null===s)return null;if(n===nt)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===it)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rt)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===st)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===at)return s=e.get("WEBGL_compressed_texture_etc1"),null!==s?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ot||n===lt){if(s=e.get("WEBGL_compressed_texture_etc"),null===s)return null;if(n===ot)return a===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===ct||n===ht||n===ut||n===dt||n===pt||n===mt||n===ft||n===gt||n===_t||n===vt||n===xt||n===yt||n===Mt||n===St){if(s=e.get("WEBGL_compressed_texture_astc"),null===s)return null;if(n===ct)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ht)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ut)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ft)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_t)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===St)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===bt||n===Tt||n===Et){if(s=e.get("EXT_texture_compression_bptc"),null===s)return null;if(n===bt)return a===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tt)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Et)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(36283===n||n===wt||n===At||n===Rt){if(s=e.get("EXT_texture_compression_rgtc"),null===s)return null;if(n===bt)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wt)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===At)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rt)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===X?i?t.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),null!==s?s.UNSIGNED_INT_24_8_WEBGL:null):void 0!==t[n]?t[n]:null}}}class qa extends sr{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ya extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Za={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new We,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new We),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new We,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new We),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState){if(l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n),r=this._getHandJoint(l,i);null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));null!==a&&(i=e.getPose(t.targetRaySpace,n),null===i&&null!==r&&(i=r),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Za)))}return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}_getHandJoint(t,e){if(void 0===t.joints[e.jointName]){const n=new Ya;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ka extends te{constructor(t,e){super();const n=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null;const m=e.getContextAttributes();let f=null,g=null;const _=[],v=[],x=new me;let y=null;const M=new sr;M.layers.enable(1),M.viewport=new Be;const S=new sr;S.layers.enable(2),S.viewport=new Be;const b=[M,S],T=new qa;T.layers.enable(1),T.layers.enable(2);let E=null,w=null;function A(t){const e=v.indexOf(t.inputSource);if(-1===e)return;const n=_[e];void 0!==n&&(n.update(t.inputSource,t.frame,l||s),n.dispatchEvent({type:t.type,data:t.inputSource}))}function R(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let t=0;t<_.length;t++){const e=v[t];null!==e&&(v[t]=null,_[t].disconnect(e))}E=null,w=null,t.setRenderTarget(f),d=null,u=null,h=null,i=null,g=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function C(t){for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=v.indexOf(n);i>=0&&(v[i]=null,_[i].disconnect(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e];let i=v.indexOf(n);if(-1===i){for(let t=0;t<_.length;t++){if(t>=v.length){v.push(n),i=t;break}if(null===v[t]){v[t]=n,i=t;break}}if(-1===i)break}const r=_[i];r&&r.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getGripSpace()},this.getHand=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){r=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){a=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return null!==u?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(c){if(i=c,null!==i){if(f=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),!0!==m.xrCompatible&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),void 0===i.renderState.layers||!1===t.capabilities.isWebGL2){const n={antialias:void 0!==i.renderState.layers||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,n),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Ge(d.framebufferWidth,d.framebufferHeight,{format:j,type:F,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,s=null,a=null;m.depth&&(a=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,n=m.stencil?Y:q,s=m.stencil?X:G);const o={colorFormat:e.RGBA8,depthFormat:a,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(o),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Ge(u.textureWidth,u.textureHeight,{format:j,type:F,depthTexture:new ns(u.textureWidth,u.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});t.properties.get(g).__ignoreDepthValues=u.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),D.setContext(i),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==i)return i.environmentBlendMode};const L=new We,P=new We;function I(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(null===i)return;T.near=S.near=M.near=t.near,T.far=S.far=M.far=t.far,E===T.near&&w===T.far||(i.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,w=T.far);const e=t.parent,n=T.cameras;I(T,e);for(let t=0;t<n.length;t++)I(n[t],e);2===n.length?function(t,e,n){L.setFromMatrixPosition(e.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);const i=L.distanceTo(P),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,_=o+m,v=d-f,x=p+(i-f),y=l*o/_*g,M=c*o/_*g;t.projectionMatrix.makePerspective(v,x,y,M,g,_),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}(T,M,S):T.projectionMatrix.copy(M.projectionMatrix),function(t,e,n){null===n?t.matrix.copy(e.matrixWorld):(t.matrix.copy(n.matrixWorld),t.matrix.invert(),t.matrix.multiply(e.matrixWorld));t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=2*re*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}(t,T,e)},this.getCamera=function(){return T},this.getFoveation=function(){if(null!==u||null!==d)return o},this.setFoveation=function(t){o=t,null!==u&&(u.fixedFoveation=t),null!==d&&void 0!==d.fixedFoveation&&(d.fixedFoveation=t)};let U=null;const D=new _r;D.setAnimationLoop((function(e,i){if(c=i.getViewerPose(l||s),p=i,null!==c){const e=c.views;null!==d&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let n=!1;e.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let i=0;i<e.length;i++){const r=e[i];let s=null;if(null!==d)s=d.getViewport(r);else{const e=h.getViewSubImage(u,r);s=e.viewport,0===i&&(t.setRenderTargetTextures(g,e.colorTexture,u.ignoreDepthValues?void 0:e.depthStencilTexture),t.setRenderTarget(g))}let a=b[i];void 0===a&&(a=new sr,a.layers.enable(i),a.viewport=new Be,b[i]=a),a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(r.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&(T.matrix.copy(a.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),!0===n&&T.cameras.push(a)}}for(let t=0;t<_.length;t++){const e=v[t],n=_[t];null!==e&&void 0!==n&&n.update(e,i,l||s)}U&&U(e,i),i.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i}),p=null})),this.setAnimationLoop=function(t){U=t},this.dispose=function(){}}}function $a(t,e){function n(t,e){!0===t.matrixAutoUpdate&&t.updateMatrix(),e.value.copy(t.matrix)}function i(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,n(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,n(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,n(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===a&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,n(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===a&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,n(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,n(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);const s=e.get(r).envMap;if(s&&(i.envMap.value=s,i.flipEnvMap.value=s.isCubeTexture&&!1===s.isRenderTargetTexture?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;const e=!0===t._useLegacyLights?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*e,n(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(e,n){n.color.getRGB(e.fogColor.value,er(t)),n.isFog?(e.fogNear.value=n.near,e.fogFar.value=n.far):n.isFogExp2&&(e.fogDensity.value=n.density)},refreshMaterialUniforms:function(t,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(t,r):r.isMeshToonMaterial?(i(t,r),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(t,r)):r.isMeshPhongMaterial?(i(t,r),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4)}(t,r)):r.isMeshStandardMaterial?(i(t,r),function(t,i){t.metalness.value=i.metalness,i.metalnessMap&&(t.metalnessMap.value=i.metalnessMap,n(i.metalnessMap,t.metalnessMapTransform));t.roughness.value=i.roughness,i.roughnessMap&&(t.roughnessMap.value=i.roughnessMap,n(i.roughnessMap,t.roughnessMapTransform));const r=e.get(i).envMap;r&&(t.envMapIntensity.value=i.envMapIntensity)}(t,r),r.isMeshPhysicalMaterial&&function(t,e,i){t.ior.value=e.ior,e.sheen>0&&(t.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen),t.sheenRoughness.value=e.sheenRoughness,e.sheenColorMap&&(t.sheenColorMap.value=e.sheenColorMap,n(e.sheenColorMap,t.sheenColorMapTransform)),e.sheenRoughnessMap&&(t.sheenRoughnessMap.value=e.sheenRoughnessMap,n(e.sheenRoughnessMap,t.sheenRoughnessMapTransform)));e.clearcoat>0&&(t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap,n(e.clearcoatMap,t.clearcoatMapTransform)),e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap,n(e.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),e.clearcoatNormalMap&&(t.clearcoatNormalMap.value=e.clearcoatNormalMap,n(e.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),e.side===a&&t.clearcoatNormalScale.value.negate()));e.iridescence>0&&(t.iridescence.value=e.iridescence,t.iridescenceIOR.value=e.iridescenceIOR,t.iridescenceThicknessMinimum.value=e.iridescenceThicknessRange[0],t.iridescenceThicknessMaximum.value=e.iridescenceThicknessRange[1],e.iridescenceMap&&(t.iridescenceMap.value=e.iridescenceMap,n(e.iridescenceMap,t.iridescenceMapTransform)),e.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=e.iridescenceThicknessMap,n(e.iridescenceThicknessMap,t.iridescenceThicknessMapTransform)));e.transmission>0&&(t.transmission.value=e.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap,n(e.transmissionMap,t.transmissionMapTransform)),t.thickness.value=e.thickness,e.thicknessMap&&(t.thicknessMap.value=e.thicknessMap,n(e.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=e.attenuationDistance,t.attenuationColor.value.copy(e.attenuationColor));e.anisotropy>0&&(t.anisotropyVector.value.set(e.anisotropy*Math.cos(e.anisotropyRotation),e.anisotropy*Math.sin(e.anisotropyRotation)),e.anisotropyMap&&(t.anisotropyMap.value=e.anisotropyMap,n(e.anisotropyMap,t.anisotropyMapTransform)));t.specularIntensity.value=e.specularIntensity,t.specularColor.value.copy(e.specularColor),e.specularColorMap&&(t.specularColorMap.value=e.specularColorMap,n(e.specularColorMap,t.specularColorMapTransform));e.specularIntensityMap&&(t.specularIntensityMap.value=e.specularIntensityMap,n(e.specularIntensityMap,t.specularIntensityMapTransform))}(t,r,l)):r.isMeshMatcapMaterial?(i(t,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap)}(t,r)):r.isMeshDepthMaterial?i(t,r):r.isMeshDistanceMaterial?(i(t,r),function(t,n){const i=e.get(n).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}(t,r)):r.isMeshNormalMaterial?i(t,r):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform))}(t,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,r)):r.isPointsMaterial?function(t,e,i,r){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*i,t.scale.value=.5*r,e.map&&(t.map.value=e.map,n(e.map,t.uvTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r,s,o):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r):r.isShadowMaterial?(t.color.value.copy(r.color),t.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qa(t,e,n,i){let r={},s={},a=[];const o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(t,e,n,i){const r=t.value,s=e+"_"+n;if(void 0===i[s])return i[s]="number"==typeof r||"boolean"==typeof r?r:r.clone(),!0;{const t=i[s];if("number"==typeof r||"boolean"==typeof r){if(t!==r)return i[s]=r,!0}else if(!1===t.equals(r))return t.copy(r),!0}return!1}function c(t){const e={boundary:0,storage:0};return"number"==typeof t||"boolean"==typeof t?(e.boundary=4,e.storage=4):t.isVector2?(e.boundary=8,e.storage=8):t.isVector3||t.isColor?(e.boundary=16,e.storage=12):t.isVector4?(e.boundary=16,e.storage=16):t.isMatrix3?(e.boundary=48,e.storage=48):t.isMatrix4?(e.boundary=64,e.storage=64):t.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",t),e}function h(e){const n=e.target;n.removeEventListener("dispose",h);const i=a.indexOf(n.__bindingPointIndex);a.splice(i,1),t.deleteBuffer(r[n.id]),delete r[n.id],delete s[n.id]}return{bind:function(t,e){const n=e.program;i.uniformBlockBinding(t,n)},update:function(n,u){let d=r[n.id];void 0===d&&(!function(t){const e=t.uniforms;let n=0;const i=16;for(let t=0,r=e.length;t<r;t++){const r=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0,e=r.length;t<e;t++){const e=r[t],s=Array.isArray(e.value)?e.value:[e.value];for(let t=0,r=s.length;t<r;t++){const r=c(s[t]),a=n%i;0!==a&&i-a<r.boundary&&(n+=i-a),e.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),e.__offset=n,n+=r.storage}}}const r=n%i;r>0&&(n+=i-r);t.__size=n,t.__cache={}}(n),d=function(e){const n=function(){for(let t=0;t<o;t++)if(-1===a.indexOf(t))return a.push(t),t;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();e.__bindingPointIndex=n;const i=t.createBuffer(),r=e.__size,s=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,i),t.bufferData(t.UNIFORM_BUFFER,r,s),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,i),i}(n),r[n.id]=d,n.addEventListener("dispose",h));const p=u.program;i.updateUBOMapping(n,p);const m=e.render.frame;s[n.id]!==m&&(!function(e){const n=r[e.id],i=e.uniforms,s=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,n=i.length;e<n;e++){const n=Array.isArray(i[e])?i[e]:[i[e]];for(let i=0,r=n.length;i<r;i++){const r=n[i];if(!0===l(r,e,i,s)){const e=r.__offset,n=Array.isArray(r.value)?r.value:[r.value];let i=0;for(let s=0;s<n.length;s++){const a=n[s],o=c(a);"number"==typeof a||"boolean"==typeof a?(r.__data[0]=a,t.bufferSubData(t.UNIFORM_BUFFER,e+i,r.__data)):a.isMatrix3?(r.__data[0]=a.elements[0],r.__data[1]=a.elements[1],r.__data[2]=a.elements[2],r.__data[3]=0,r.__data[4]=a.elements[3],r.__data[5]=a.elements[4],r.__data[6]=a.elements[5],r.__data[7]=0,r.__data[8]=a.elements[6],r.__data[9]=a.elements[7],r.__data[10]=a.elements[8],r.__data[11]=0):(a.toArray(r.__data,i),i+=o.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,e,r.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}(n),s[n.id]=m)},dispose:function(){for(const e in r)t.deleteBuffer(r[e]);a=[],r={},s={}}}}class to{constructor(t={}){const{canvas:n=Me(),context:i=null,depth:r=!0,stencil:o=!0,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1}=t;let f;this.isWebGLRenderer=!0,f=null!==i?i.getContextAttributes().alpha:l;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,x=null;const y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=p,this.toneMappingExposure=1;const S=this;let b=!1,T=0,E=0,w=null,A=-1,R=null;const C=new Be,L=new Be;let P=null;const I=new ci(0);let U=0,D=n.width,N=n.height,z=1,q=null,Y=null;const $=new Be(0,0,D,N),Q=new Be(0,0,D,N);let tt=!1;const et=new gr;let nt=!1,it=!1,rt=null;const st=new Mn,at=new me,ot=new We,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return null===w?z:1}let ht,ut,dt,pt,mt,ft,gt,_t,vt,xt,yt,Mt,St,bt,Tt,Et,wt,At,Rt,Ct,Lt,Pt,It,Ut,Dt=i;function Nt(t,e){for(let i=0;i<t.length;i++){const r=t[i],s=n.getContext(r,e);if(null!==s)return s}return null}try{const t={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${e}`),n.addEventListener("webglcontextlost",Bt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",Vt,!1),null===Dt){const e=["webgl2","webgl","experimental-webgl"];if(!0===S.isWebGL1Renderer&&e.shift(),Dt=Nt(e,t),null===Dt)throw Nt(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}"undefined"!=typeof WebGLRenderingContext&&Dt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),void 0===Dt.getShaderPrecisionFormat&&(Dt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function Ot(){ht=new Yr(Dt),ut=new Ar(Dt,ht,t),ht.init(ut),Pt=new ja(Dt,ht,ut),dt=new Wa(Dt,ht,ut),pt=new Kr(Dt),mt=new La,ft=new Xa(Dt,ht,dt,mt,ut,Pt,pt),gt=new Cr(S),_t=new qr(S),vt=new vr(Dt,ut),It=new Er(Dt,ht,vt,ut),xt=new Zr(Dt,vt,pt,It),yt=new es(Dt,xt,vt,pt),Rt=new ts(Dt,ut,ft),Et=new Rr(mt),Mt=new Ca(S,gt,_t,ht,ut,It,Et),St=new $a(S,mt),bt=new Da,Tt=new Ga(ht,ut),At=new Tr(S,gt,_t,dt,yt,f,h),wt=new ka(S,yt,ut),Ut=new Qa(Dt,pt,ut,dt),Ct=new wr(Dt,ht,pt,ut),Lt=new Jr(Dt,ht,pt,ut),pt.programs=Mt.programs,S.capabilities=ut,S.extensions=ht,S.properties=mt,S.renderLists=bt,S.shadowMap=wt,S.state=dt,S.info=pt}Ot();const Ft=new Ka(S,Dt);function Bt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const t=pt.autoReset,e=wt.enabled,n=wt.autoUpdate,i=wt.needsUpdate,r=wt.type;Ot(),pt.autoReset=t,wt.enabled=e,wt.autoUpdate=n,wt.needsUpdate=i,wt.type=r}function Vt(t){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",t.statusMessage)}function kt(t){const e=t.target;e.removeEventListener("dispose",kt),function(t){(function(t){const e=mt.get(t).programs;void 0!==e&&(e.forEach((function(t){Mt.releaseProgram(t)})),t.isShaderMaterial&&Mt.releaseShaderCache(t))})(t),mt.remove(t)}(e)}function Wt(t,e,n){!0===t.transparent&&2===t.side&&!1===t.forceSinglePass?(t.side=a,t.needsUpdate=!0,Qt(t,e,n),t.side=s,t.needsUpdate=!0,Qt(t,e,n),t.side=2):Qt(t,e,n)}this.xr=Ft,this.getContext=function(){return Dt},this.getContextAttributes=function(){return Dt.getContextAttributes()},this.forceContextLoss=function(){const t=ht.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=ht.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(t){void 0!==t&&(z=t,this.setSize(D,N,!1))},this.getSize=function(t){return t.set(D,N)},this.setSize=function(t,e,i=!0){Ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(D=t,N=e,n.width=Math.floor(t*z),n.height=Math.floor(e*z),!0===i&&(n.style.width=t+"px",n.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return t.set(D*z,N*z).floor()},this.setDrawingBufferSize=function(t,e,i){D=t,N=e,z=i,n.width=Math.floor(t*i),n.height=Math.floor(e*i),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return t.copy(C)},this.getViewport=function(t){return t.copy($)},this.setViewport=function(t,e,n,i){t.isVector4?$.set(t.x,t.y,t.z,t.w):$.set(t,e,n,i),dt.viewport(C.copy($).multiplyScalar(z).floor())},this.getScissor=function(t){return t.copy(Q)},this.setScissor=function(t,e,n,i){t.isVector4?Q.set(t.x,t.y,t.z,t.w):Q.set(t,e,n,i),dt.scissor(L.copy(Q).multiplyScalar(z).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(t){dt.setScissorTest(tt=t)},this.setOpaqueSort=function(t){q=t},this.setTransparentSort=function(t){Y=t},this.getClearColor=function(t){return t.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(t=!0,e=!0,n=!0){let i=0;if(t){let t=!1;if(null!==w){const e=w.texture.format;t=e===K||e===J||e===Z}if(t){const t=w.texture.type,e=t===F||t===G||t===B||t===X||t===k||t===W,n=At.getClearColor(),i=At.getClearAlpha(),r=n.r,s=n.g,a=n.b;e?(g[0]=r,g[1]=s,g[2]=a,g[3]=i,Dt.clearBufferuiv(Dt.COLOR,0,g)):(_[0]=r,_[1]=s,_[2]=a,_[3]=i,Dt.clearBufferiv(Dt.COLOR,0,_))}else i|=Dt.COLOR_BUFFER_BIT}e&&(i|=Dt.DEPTH_BUFFER_BIT),n&&(i|=Dt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Dt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Bt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),bt.dispose(),Tt.dispose(),mt.dispose(),gt.dispose(),_t.dispose(),yt.dispose(),It.dispose(),Ut.dispose(),Mt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",jt),Ft.removeEventListener("sessionend",qt),rt&&(rt.dispose(),rt=null),Yt.stop()},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=lt);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=function(t,e,n,i,r){!0!==e.isScene&&(e=lt);ft.resetTextureUnits();const s=e.fog,a=i.isMeshStandardMaterial?e.environment:null,o=null===w?S.outputColorSpace:!0===w.isXRRenderTarget?w.texture.colorSpace:Ht,l=(i.isMeshStandardMaterial?_t:gt).get(i.envMap||a),c=!0===i.vertexColors&&!!n.attributes.color&&4===n.attributes.color.itemSize,h=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),u=!!n.morphAttributes.position,d=!!n.morphAttributes.normal,m=!!n.morphAttributes.color;let f=p;i.toneMapped&&(null!==w&&!0!==w.isXRRenderTarget||(f=S.toneMapping));const g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=void 0!==g?g.length:0,v=mt.get(i),y=x.state.lights;if(!0===nt&&(!0===it||t!==R)){const e=t===R&&i.id===A;Et.setState(i,t,e)}let M=!1;i.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||v.outputColorSpace!==o||r.isBatchedMesh&&!1===v.batching?M=!0:r.isBatchedMesh||!0!==v.batching?r.isInstancedMesh&&!1===v.instancing?M=!0:r.isInstancedMesh||!0!==v.instancing?r.isSkinnedMesh&&!1===v.skinning?M=!0:r.isSkinnedMesh||!0!==v.skinning?r.isInstancedMesh&&!0===v.instancingColor&&null===r.instanceColor||r.isInstancedMesh&&!1===v.instancingColor&&null!==r.instanceColor||v.envMap!==l||!0===i.fog&&v.fog!==s?M=!0:void 0===v.numClippingPlanes||v.numClippingPlanes===Et.numPlanes&&v.numIntersection===Et.numIntersection?(v.vertexAlphas!==c||v.vertexTangents!==h||v.morphTargets!==u||v.morphNormals!==d||v.morphColors!==m||v.toneMapping!==f||!0===ut.isWebGL2&&v.morphTargetsCount!==_)&&(M=!0):M=!0:M=!0:M=!0:M=!0:(M=!0,v.__version=i.version);let b=v.currentProgram;!0===M&&(b=Qt(i,e,r));let T=!1,E=!1,C=!1;const L=b.getUniforms(),P=v.uniforms;dt.useProgram(b.program)&&(T=!0,E=!0,C=!0);i.id!==A&&(A=i.id,E=!0);if(T||R!==t){L.setValue(Dt,"projectionMatrix",t.projectionMatrix),L.setValue(Dt,"viewMatrix",t.matrixWorldInverse);const e=L.map.cameraPosition;void 0!==e&&e.setValue(Dt,ot.setFromMatrixPosition(t.matrixWorld)),ut.logarithmicDepthBuffer&&L.setValue(Dt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&L.setValue(Dt,"isOrthographic",!0===t.isOrthographicCamera),R!==t&&(R=t,E=!0,C=!0)}if(r.isSkinnedMesh){L.setOptional(Dt,r,"bindMatrix"),L.setOptional(Dt,r,"bindMatrixInverse");const t=r.skeleton;t&&(ut.floatVertexTextures?(null===t.boneTexture&&t.computeBoneTexture(),L.setValue(Dt,"boneTexture",t.boneTexture,ft)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}r.isBatchedMesh&&(L.setOptional(Dt,r,"batchingTexture"),L.setValue(Dt,"batchingTexture",r._matricesTexture,ft));const I=n.morphAttributes;(void 0!==I.position||void 0!==I.normal||void 0!==I.color&&!0===ut.isWebGL2)&&Rt.update(r,n,b);(E||v.receiveShadow!==r.receiveShadow)&&(v.receiveShadow=r.receiveShadow,L.setValue(Dt,"receiveShadow",r.receiveShadow));i.isMeshGouraudMaterial&&null!==i.envMap&&(P.envMap.value=l,P.flipEnvMap.value=l.isCubeTexture&&!1===l.isRenderTargetTexture?-1:1);E&&(L.setValue(Dt,"toneMappingExposure",S.toneMappingExposure),v.needsLights&&(D=C,(U=P).ambientLightColor.needsUpdate=D,U.lightProbe.needsUpdate=D,U.directionalLights.needsUpdate=D,U.directionalLightShadows.needsUpdate=D,U.pointLights.needsUpdate=D,U.pointLightShadows.needsUpdate=D,U.spotLights.needsUpdate=D,U.spotLightShadows.needsUpdate=D,U.rectAreaLights.needsUpdate=D,U.hemisphereLights.needsUpdate=D),s&&!0===i.fog&&St.refreshFogUniforms(P,s),St.refreshMaterialUniforms(P,i,z,N,rt),oa.upload(Dt,te(v),P,ft));var U,D;i.isShaderMaterial&&!0===i.uniformsNeedUpdate&&(oa.upload(Dt,te(v),P,ft),i.uniformsNeedUpdate=!1);i.isSpriteMaterial&&L.setValue(Dt,"center",r.center);if(L.setValue(Dt,"modelViewMatrix",r.modelViewMatrix),L.setValue(Dt,"normalMatrix",r.normalMatrix),L.setValue(Dt,"modelMatrix",r.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){const t=i.uniformsGroups;for(let e=0,n=t.length;e<n;e++)if(ut.isWebGL2){const n=t[e];Ut.update(n,b),Ut.bind(n,b)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return b}(t,e,n,i,r);dt.setMaterial(i,a);let l=n.index,c=1;if(!0===i.wireframe){if(l=xt.getWireframeAttribute(n),void 0===l)return;c=2}const h=n.drawRange,u=n.attributes.position;let d=h.start*c,m=(h.start+h.count)*c;null!==s&&(d=Math.max(d,s.start*c),m=Math.min(m,(s.start+s.count)*c)),null!==l?(d=Math.max(d,0),m=Math.min(m,l.count)):null!=u&&(d=Math.max(d,0),m=Math.min(m,u.count));const f=m-d;if(f<0||f===1/0)return;let g;It.setup(r,i,o,n,l);let _=Ct;if(null!==l&&(g=vt.get(l),_=Lt,_.setIndex(g)),r.isMesh)!0===i.wireframe?(dt.setLineWidth(i.wireframeLinewidth*ct()),_.setMode(Dt.LINES)):_.setMode(Dt.TRIANGLES);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),dt.setLineWidth(t*ct()),r.isLineSegments?_.setMode(Dt.LINES):r.isLineLoop?_.setMode(Dt.LINE_LOOP):_.setMode(Dt.LINE_STRIP)}else r.isPoints?_.setMode(Dt.POINTS):r.isSprite&&_.setMode(Dt.TRIANGLES);if(r.isBatchedMesh)_.renderMultiDraw(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount);else if(r.isInstancedMesh)_.renderInstances(d,f,r.count);else if(n.isInstancedBufferGeometry){const t=void 0!==n._maxInstanceCount?n._maxInstanceCount:1/0,e=Math.min(n.instanceCount,t);_.renderInstances(d,f,e)}else _.render(d,f)},this.compile=function(t,e,n=null){null===n&&(n=t),x=Tt.get(n),x.init(),M.push(x),n.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),t!==n&&t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),x.setupLights(S._useLegacyLights);const i=new Set;return t.traverse((function(t){const e=t.material;if(e)if(Array.isArray(e))for(let r=0;r<e.length;r++){const s=e[r];Wt(s,n,t),i.add(s)}else Wt(e,n,t),i.add(e)})),M.pop(),x=null,i},this.compileAsync=function(t,e,n=null){const i=this.compile(t,e,n);return new Promise((e=>{function n(){i.forEach((function(t){mt.get(t).currentProgram.isReady()&&i.delete(t)})),0!==i.size?setTimeout(n,10):e(t)}null!==ht.get("KHR_parallel_shader_compile")?n():setTimeout(n,10)}))};let Xt=null;function jt(){Yt.stop()}function qt(){Yt.start()}const Yt=new _r;function Zt(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)x.pushLight(t),t.castShadow&&x.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||et.intersectsSprite(t)){i&&ot.setFromMatrixPosition(t.matrixWorld).applyMatrix4(st);const e=yt.update(t),r=t.material;r.visible&&v.push(t,e,r,n,ot.z,null)}}else if((t.isMesh||t.isLine||t.isPoints)&&(!t.frustumCulled||et.intersectsObject(t))){const e=yt.update(t),r=t.material;if(i&&(void 0!==t.boundingSphere?(null===t.boundingSphere&&t.computeBoundingSphere(),ot.copy(t.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(t.matrixWorld).applyMatrix4(st)),Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&v.push(t,e,o,n,ot.z,a)}}else r.visible&&v.push(t,e,r,n,ot.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)Zt(r[t],e,n,i)}function Jt(t,e,n,i){const r=t.opaque,s=t.transmissive,o=t.transparent;x.setupLightsView(n),!0===nt&&Et.setGlobalState(S.clippingPlanes,n),s.length>0&&function(t,e,n,i){const r=!0===n.isScene?n.overrideMaterial:null;if(null!==r)return;const s=ut.isWebGL2;null===rt&&(rt=new Ge(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?V:F,minFilter:O,samples:s?4:0}));S.getDrawingBufferSize(at),s?rt.setSize(at.x,at.y):rt.setSize(he(at.x),he(at.y));const o=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(I),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5);S.clear();const l=S.toneMapping;S.toneMapping=p,Kt(t,n,i),ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt);let c=!1;for(let t=0,r=e.length;t<r;t++){const r=e[t],s=r.object,o=r.geometry,l=r.material,h=r.group;if(2===l.side&&s.layers.test(i.layers)){const t=l.side;l.side=a,l.needsUpdate=!0,$t(s,n,i,o,l,h),l.side=t,l.needsUpdate=!0,c=!0}}!0===c&&(ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt));S.setRenderTarget(o),S.setClearColor(I,U),S.toneMapping=l}(r,s,e,n),i&&dt.viewport(C.copy(i)),r.length>0&&Kt(r,e,n),s.length>0&&Kt(s,e,n),o.length>0&&Kt(o,e,n),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Kt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;a.layers.test(n.layers)&&$t(a,e,n,o,l,c)}}function $t(t,e,n,i,r,o){t.onBeforeRender(S,e,n,i,r,o),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),r.onBeforeRender(S,e,n,i,t,o),!0===r.transparent&&2===r.side&&!1===r.forceSinglePass?(r.side=a,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=s,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=2):S.renderBufferDirect(n,e,i,r,t,o),t.onAfterRender(S,e,n,i,r,o)}function Qt(t,e,n){!0!==e.isScene&&(e=lt);const i=mt.get(t),r=x.state.lights,s=x.state.shadowsArray,a=r.state.version,o=Mt.getParameters(t,r.state,s,e,n),l=Mt.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=(t.isMeshStandardMaterial?_t:gt).get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",kt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return ee(t,o),h}else o.uniforms=Mt.getUniforms(t),t.onBuild(n,o,S),t.onBeforeCompile(o,S),h=Mt.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;return(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=Et.uniform),ee(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotLightMatrix.value=r.state.spotLightMatrix,u.spotLightMap.value=r.state.spotLightMap,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix),i.currentProgram=h,i.uniformsList=null,h}function te(t){if(null===t.uniformsList){const e=t.currentProgram.getUniforms();t.uniformsList=oa.seqWithValue(e.seq,t.uniforms)}return t.uniformsList}function ee(t,e){const n=mt.get(t);n.outputColorSpace=e.outputColorSpace,n.batching=e.batching,n.instancing=e.instancing,n.instancingColor=e.instancingColor,n.skinning=e.skinning,n.morphTargets=e.morphTargets,n.morphNormals=e.morphNormals,n.morphColors=e.morphColors,n.morphTargetsCount=e.morphTargetsCount,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas,n.vertexTangents=e.vertexTangents,n.toneMapping=e.toneMapping}Yt.setAnimationLoop((function(t){Xt&&Xt(t)})),"undefined"!=typeof self&&Yt.setContext(self),this.setAnimationLoop=function(t){Xt=t,Ft.setAnimationLoop(t),null===t?Yt.stop():Yt.start()},Ft.addEventListener("sessionstart",jt),Ft.addEventListener("sessionend",qt),this.render=function(t,e){if(void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===b)return;!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),null===e.parent&&!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),!0===Ft.enabled&&!0===Ft.isPresenting&&(!0===Ft.cameraAutoUpdate&&Ft.updateCamera(e),e=Ft.getCamera()),!0===t.isScene&&t.onBeforeRender(S,t,e,w),x=Tt.get(t,M.length),x.init(),M.push(x),st.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),et.setFromProjectionMatrix(st),it=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,it),v=bt.get(t,y.length),v.init(),y.push(v),Zt(t,e,0,S.sortObjects),v.finish(),!0===S.sortObjects&&v.sort(q,Y),this.info.render.frame++,!0===nt&&Et.beginShadows();const n=x.state.shadowsArray;if(wt.render(n,t,e),!0===nt&&Et.endShadows(),!0===this.info.autoReset&&this.info.reset(),At.render(v,t),x.setupLights(S._useLegacyLights),e.isArrayCamera){const n=e.cameras;for(let e=0,i=n.length;e<i;e++){const i=n[e];Jt(v,t,i,i.viewport)}}else Jt(v,t,e);null!==w&&(ft.updateMultisampleRenderTarget(w),ft.updateRenderTargetMipmap(w)),!0===t.isScene&&t.onAfterRender(S,t,e),It.resetDefaultState(),A=-1,R=null,M.pop(),x=M.length>0?M[M.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(t,e,n){mt.get(t.texture).__webglTexture=e,mt.get(t.depthTexture).__webglTexture=n;const i=mt.get(t);i.__hasExternalTextures=!0,i.__hasExternalTextures&&(i.__autoAllocateDepthBuffer=void 0===n,i.__autoAllocateDepthBuffer||!0===ht.has("WEBGL_multisampled_render_to_texture")&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(t,e){const n=mt.get(t);n.__webglFramebuffer=e,n.__useDefaultFramebuffer=void 0===e},this.setRenderTarget=function(t,e=0,n=0){w=t,T=e,E=n;let i=!0,r=null,s=!1,a=!1;if(t){const o=mt.get(t);void 0!==o.__useDefaultFramebuffer?(dt.bindFramebuffer(Dt.FRAMEBUFFER,null),i=!1):void 0===o.__webglFramebuffer?ft.setupRenderTarget(t):o.__hasExternalTextures&&ft.rebindTextures(t,mt.get(t.texture).__webglTexture,mt.get(t.depthTexture).__webglTexture);const l=t.texture;(l.isData3DTexture||l.isDataArrayTexture||l.isCompressedArrayTexture)&&(a=!0);const c=mt.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(r=Array.isArray(c[e])?c[e][n]:c[e],s=!0):r=ut.isWebGL2&&t.samples>0&&!1===ft.useMultisampledRTT(t)?mt.get(t).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,C.copy(t.viewport),L.copy(t.scissor),P=t.scissorTest}else C.copy($).multiplyScalar(z).floor(),L.copy(Q).multiplyScalar(z).floor(),P=tt;if(dt.bindFramebuffer(Dt.FRAMEBUFFER,r)&&ut.drawBuffers&&i&&dt.drawBuffers(t,r),dt.viewport(C),dt.scissor(L),dt.setScissorTest(P),s){const i=mt.get(t.texture);Dt.framebufferTexture2D(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,Dt.TEXTURE_CUBE_MAP_POSITIVE_X+e,i.__webglTexture,n)}else if(a){const i=mt.get(t.texture),r=e||0;Dt.framebufferTextureLayer(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,i.__webglTexture,n||0,r)}A=-1},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=mt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){dt.bindFramebuffer(Dt.FRAMEBUFFER,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==j&&Pt.convert(o)!==Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===V&&(ht.has("EXT_color_buffer_half_float")||ut.isWebGL2&&ht.has("EXT_color_buffer_float"));if(!(l===F||Pt.convert(l)===Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_TYPE)||l===H&&(ut.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&Dt.readPixels(e,n,i,r,Pt.convert(o),Pt.convert(l),s)}finally{const t=null!==w?mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(Dt.FRAMEBUFFER,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i);ft.setTexture2D(e,0),Dt.copyTexSubImage2D(Dt.TEXTURE_2D,n,0,0,t.x,t.y,r,s),dt.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=Pt.convert(n.format),o=Pt.convert(n.type);ft.setTexture2D(n,0),Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,n.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,n.unpackAlignment),e.isDataTexture?Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?Dt.compressedTexSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&Dt.generateMipmap(Dt.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(S.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const s=t.max.x-t.min.x+1,a=t.max.y-t.min.y+1,o=t.max.z-t.min.z+1,l=Pt.convert(i.format),c=Pt.convert(i.type);let h;if(i.isData3DTexture)ft.setTexture3D(i,0),h=Dt.TEXTURE_3D;else{if(!i.isDataArrayTexture&&!i.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ft.setTexture2DArray(i,0),h=Dt.TEXTURE_2D_ARRAY}Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,i.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,i.unpackAlignment);const u=Dt.getParameter(Dt.UNPACK_ROW_LENGTH),d=Dt.getParameter(Dt.UNPACK_IMAGE_HEIGHT),p=Dt.getParameter(Dt.UNPACK_SKIP_PIXELS),m=Dt.getParameter(Dt.UNPACK_SKIP_ROWS),f=Dt.getParameter(Dt.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[r]:n.image;Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,g.width),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,g.height),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,t.min.x),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,t.min.y),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,t.min.z),n.isDataTexture||n.isData3DTexture?Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g.data):n.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Dt.compressedTexSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,g.data)):Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g),Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,u),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,d),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,p),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,m),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,f),0===r&&i.generateMipmaps&&Dt.generateMipmap(h),dt.unbindTexture()},this.initTexture=function(t){t.isCubeTexture?ft.setTextureCube(t,0):t.isData3DTexture?ft.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?ft.setTexture2DArray(t,0):ft.setTexture2D(t,0),dt.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,dt.reset(),It.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Vt?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===kt?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Bt:Ft}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bt?Gt:Ht}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class eo extends to{}eo.prototype.isWebGL1Renderer=!0;class no{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ci(t),this.density=e}clone(){return new no(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class io{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ci(t),this.near=e,this.far=n}clone(){return new io(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ro extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class so{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=se()}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ao=new We;class oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix4(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyNormalMatrix(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.transformDirection(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ue(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ue(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ue(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ue(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new Mi(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lo extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let co;const ho=new We,uo=new We,po=new We,mo=new me,fo=new me,go=new Mn,_o=new We,vo=new We,xo=new We,yo=new me,Mo=new me,So=new me;class bo extends jn{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",void 0===co){co=new Ii;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new so(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new oo(e,3,0,!1)),co.setAttribute("uv",new oo(e,2,3,!1))}this.geometry=co,this.material=t,this.center=new me(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),go.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&uo.multiplyScalar(-po.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;To(_o.set(-.5,-.5,0),po,s,uo,i,r),To(vo.set(.5,-.5,0),po,s,uo,i,r),To(xo.set(.5,.5,0),po,s,uo,i,r),yo.set(0,0),Mo.set(1,0),So.set(1,1);let a=t.ray.intersectTriangle(_o,vo,xo,!1,ho);if(null===a&&(To(vo.set(-.5,.5,0),po,s,uo,i,r),Mo.set(0,1),a=t.ray.intersectTriangle(_o,xo,vo,!1,ho),null===a))return;const o=t.ray.origin.distanceTo(ho);o<t.near||o>t.far||e.push({distance:o,point:ho.clone(),uv:ri.getInterpolation(ho,_o,vo,xo,yo,Mo,So,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function To(t,e,n,i,r,s){mo.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(fo.x=s*mo.x-r*mo.y,fo.y=r*mo.x+s*mo.y):fo.copy(mo),t.copy(e),t.x+=fo.x,t.y+=fo.y,t.applyMatrix4(go)}const Eo=new We,wo=new We;class Ao extends jn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let i=e[n].distance;if(e[n].object.visible&&(i-=i*e[n].hysteresis),t<i)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Eo.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Eo);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Eo.setFromMatrixPosition(t.matrixWorld),wo.setFromMatrixPosition(this.matrixWorld);const n=Eo.distanceTo(wo)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r;i++){let t=e[i].distance;if(e[i].object.visible&&(t-=t*e[i].hysteresis),!(n>=t))break;e[i-1].object.visible=!1,e[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance,hysteresis:i.hysteresis})}return e}}const Ro=new We,Co=new Be,Lo=new Be,Po=new We,Io=new Mn,Uo=new We,Do=new dn,No=new Mn,Oo=new yn;class Fo extends Ji{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=y,this.bindMatrix=new Mn,this.bindMatrixInverse=new Mn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;null===this.boundingBox&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){const t=this.geometry;null===this.boundingSphere&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingSphere.expandByPoint(Uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;void 0!==n&&(null===this.boundingSphere&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),!1!==t.ray.intersectsSphere(Do)&&(No.copy(i).invert(),Oo.copy(t.ray).applyMatrix4(No),null!==this.boundingBox&&!1===Oo.intersectsBox(this.boundingBox)||this._computeIntersections(t,e,Oo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===y?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Co.fromBufferAttribute(i.attributes.skinIndex,t),Lo.fromBufferAttribute(i.attributes.skinWeight,t),Ro.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Lo.getComponent(t);if(0!==i){const r=Co.getComponent(t);Io.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Po.copy(Ro).applyMatrix4(Io),i)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Bo extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zo extends Fe{constructor(t=null,e=1,n=1,i,r,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Go=new Mn,Ho=new Mn;class Vo{constructor(t=[],e=[]){this.uuid=se(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new Mn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new Mn;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:Ho;Go.multiplyMatrices(r,e[i]),Go.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new Vo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zo(e,t,t,j,H);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Bo),this.bones.push(r),this.boneInverses.push((new Mn).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}class ko extends Mi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wo=new Mn,Xo=new Mn,jo=[],qo=new qe,Yo=new Mn,Zo=new Ji,Jo=new dn;class Ko extends Ji{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<n;t++)this.setMatrixAt(t,Yo)}computeBoundingBox(){const t=this.geometry,e=this.count;null===this.boundingBox&&(this.boundingBox=new qe),null===t.boundingBox&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),qo.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;null===this.boundingSphere&&(this.boundingSphere=new dn),null===t.boundingSphere&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Jo.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,void 0!==Zo.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),!1!==t.ray.intersectsSphere(Jo)))for(let r=0;r<i;r++){this.getMatrixAt(r,Wo),Xo.multiplyMatrices(n,Wo),Zo.matrixWorld=Xo,Zo.raycast(t,jo);for(let t=0,n=jo.length;t<n;t++){const n=jo[t];n.instanceId=r,n.object=this,e.push(n)}jo.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new ko(new Float32Array(3*this.instanceMatrix.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function $o(t,e){return t.z-e.z}function Qo(t,e){return e.z-t.z}class tl{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){const n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});const r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}}const el="batchId",nl=new Mn,il=new Mn,rl=new Mn,sl=new Mn,al=new gr,ol=new qe,ll=new dn,cl=new We,hl=new tl,ul=new Ji,dl=[];function pl(t,e,n=0){const i=e.itemSize;if(t.isInterleavedBufferAttribute||t.array.constructor!==e.array.constructor){const r=t.count;for(let s=0;s<r;s++)for(let r=0;r<i;r++)e.setComponent(s+n,r,t.getComponent(s,r))}else e.array.set(t.array,n*i);e.needsUpdate=!0}class ml extends Ji{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=2*e,i){super(new Ii,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(4*this._maxGeometryCount);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new zo(e,t,t,j,H);this._matricesTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(!1===this._geometryInitialized){for(const i in t.attributes){const r=t.getAttribute(i),{array:s,itemSize:a,normalized:o}=r,l=new s.constructor(n*a),c=new r.constructor(l,a,o);c.setUsage(r.usage),e.setAttribute(i,c)}if(null!==t.getIndex()){const t=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new Mi(t,1))}const s=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(el,new Mi(s,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(el))throw new Error(`BatchedMesh: Geometry cannot use attribute "${el}"`);const e=this.geometry;if(Boolean(t.getIndex())!==Boolean(e.getIndex()))throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(n===el)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingBoxAt(i,ol).applyMatrix4(nl),e.union(ol))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingSphereAt(i,ll).applyMatrix4(nl),e.union(ll))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const s=this._reservedRanges,a=this._drawRanges,o=this._bounds;0!==this._geometryCount&&(r=s[s.length-1]),i.vertexCount=-1===e?t.getAttribute("position").count:e,i.vertexStart=null===r?0:r.vertexStart+r.vertexCount;const l=t.getIndex(),c=null!==l;if(c&&(i.indexCount=-1===n?l.count:n,i.indexStart=null===r?0:r.indexStart+r.indexCount),-1!==i.indexStart&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const h=this._visibility,u=this._active,d=this._matricesTexture,p=this._matricesTexture.image.data;h.push(!0),u.push(!0);const m=this._geometryCount;this._geometryCount++,rl.toArray(p,16*m),d.needsUpdate=!0,s.push(i),a.push({start:c?i.indexStart:i.vertexStart,count:-1}),o.push({boxInitialized:!1,box:new qe,sphereInitialized:!1,sphere:new dn});const f=this.geometry.getAttribute(el);for(let t=0;t<i.vertexCount;t++)f.setX(i.vertexStart+t,m);return f.needsUpdate=!0,this.setGeometryAt(m,t),m}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=null!==n.getIndex(),r=n.getIndex(),s=e.getIndex(),a=this._reservedRanges[t];if(i&&s.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const o=a.vertexStart,l=a.vertexCount;for(const t in n.attributes){if(t===el)continue;const i=e.getAttribute(t),r=n.getAttribute(t);pl(i,r,o);const s=i.itemSize;for(let t=i.count,e=l;t<e;t++){const e=o+t;for(let t=0;t<s;t++)r.setComponent(e,t,0)}r.needsUpdate=!0}if(i){const t=a.indexStart;for(let e=0;e<s.count;e++)r.setX(t+e,o+s.getX(e));for(let e=s.count,n=a.indexCount;e<n;e++)r.setX(t+e,o);r.needsUpdate=!0}const c=this._bounds[t];null!==e.boundingBox?(c.box.copy(e.boundingBox),c.boxInitialized=!0):c.boxInitialized=!1,null!==e.boundingSphere?(c.sphere.copy(e.boundingSphere),c.sphereInitialized=!0):c.sphereInitialized=!1;const h=this._drawRanges[t],u=e.getAttribute("position");return h.count=i?s.count:u.count,this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._active;return t>=e.length||!1===e[t]||(e[t]=!1,this._visibilityChanged=!0),this}getBoundingBoxAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.box,r=this.geometry;if(!1===n.boxInitialized){i.makeEmpty();const e=r.index,s=r.attributes.position,a=this._drawRanges[t];for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),i.expandByPoint(cl.fromBufferAttribute(s,n))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(!1===n.sphereInitialized){i.makeEmpty(),this.getBoundingBoxAt(t,ol),ol.getCenter(i.center);const e=r.index,s=r.attributes.position,a=this._drawRanges[t];let o=0;for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),cl.fromBufferAttribute(s,n),o=Math.max(o,i.center.distanceToSquared(cl))}i.radius=Math.sqrt(o),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]||(e.toArray(r,16*t),i.needsUpdate=!0),this}getMatrixAt(t,e){const n=this._active,i=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]?null:e.fromArray(i,16*t)}setVisibleAt(t,e){const n=this._visibility,i=this._active;return t>=this._geometryCount||!1===i[t]||n[t]===e||(n[t]=e,this._visibilityChanged=!0),this}getVisibleAt(t){const e=this._visibility,n=this._active;return!(t>=this._geometryCount||!1===n[t])&&e[t]}raycast(t,e){const n=this._visibility,i=this._active,r=this._drawRanges,s=this._geometryCount,a=this.matrixWorld,o=this.geometry;ul.material=this.material,ul.geometry.index=o.index,ul.geometry.attributes=o.attributes,null===ul.geometry.boundingBox&&(ul.geometry.boundingBox=new qe),null===ul.geometry.boundingSphere&&(ul.geometry.boundingSphere=new dn);for(let o=0;o<s;o++){if(!n[o]||!i[o])continue;const s=r[o];ul.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(o,ul.matrixWorld).premultiply(a),this.getBoundingBoxAt(o,ul.geometry.boundingBox),this.getBoundingSphereAt(o,ul.geometry.boundingSphere),ul.raycast(t,dl);for(let t=0,n=dl.length;t<n;t++){const n=dl[t];n.object=this,n.batchId=o,e.push(n)}dl.length=0}ul.material=null,ul.geometry.index=null,ul.geometry.attributes={},ul.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=null!==t.boundingBox?t.boundingBox.clone():null,this.boundingSphere=null!==t.boundingSphere?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map((t=>({...t}))),this._reservedRanges=t._reservedRanges.map((t=>({...t}))),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=i.getIndex(),a=null===s?1:s.array.BYTES_PER_ELEMENT,o=this._visibility,l=this._multiDrawStarts,c=this._multiDrawCounts,h=this._drawRanges,u=this.perObjectFrustumCulled;u&&(sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),al.setFromProjectionMatrix(sl,t.isWebGPURenderer?Qt:$t));let d=0;if(this.sortObjects){il.copy(this.matrixWorld).invert(),cl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(il);for(let t=0,e=o.length;t<e;t++)if(o[t]){this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl);let e=!1;if(u&&(e=!al.intersectsSphere(ll)),!e){const e=cl.distanceTo(ll.center);hl.push(h[t],e)}}const t=hl.list,e=this.customSort;null===e?t.sort(r.transparent?Qo:$o):e.call(this,t,n);for(let e=0,n=t.length;e<n;e++){const n=t[e];l[d]=n.start*a,c[d]=n.count,d++}hl.reset()}else for(let t=0,e=o.length;t<e;t++)if(o[t]){let e=!1;if(u&&(this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl),e=!al.intersectsSphere(ll)),!e){const e=h[t];l[d]=e.start*a,c[d]=e.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,s){this.onBeforeRender(t,null,i,r,s)}}class fl extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ci(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new We,_l=new We,vl=new Mn,xl=new yn,yl=new dn;class Ml extends jn{constructor(t=new Ii,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t-1),_l.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,!1===t.ray.intersectsSphere(yl))return;vl.copy(i).invert(),xl.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new We,c=new We,h=new We,u=new We,d=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(null!==p){for(let n=Math.max(0,s.start),i=Math.min(p.count,s.start+s.count)-1;n<i;n+=d){const i=p.getX(n),r=p.getX(n+1);l.fromBufferAttribute(m,i),c.fromBufferAttribute(m,r);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const s=t.ray.origin.distanceTo(u);s<t.near||s>t.far||e.push({distance:s,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(m.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(m,n),c.fromBufferAttribute(m,n+1);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}const Sl=new We,bl=new We;class Tl extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+Sl.distanceTo(bl);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends Ml{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class wl extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Al=new Mn,Rl=new yn,Cl=new dn,Ll=new We;class Pl extends jn{constructor(t=new Ii,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,!1===t.ray.intersectsSphere(Cl))return;Al.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Al);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,c=n.attributes.position;if(null!==l){for(let n=Math.max(0,s.start),r=Math.min(l.count,s.start+s.count);n<r;n++){const r=l.getX(n);Ll.fromBufferAttribute(c,r),Il(Ll,r,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(c.count,s.start+s.count);n<r;n++)Ll.fromBufferAttribute(c,n),Il(Ll,n,o,i,t,e,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Il(t,e,n,i,r,s,a){const o=Rl.distanceSqToPoint(t);if(o<n){const n=new We;Rl.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}class Ul extends Fe{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Dl{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new me:new We);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new We,i=[],r=[],s=[],a=new We,o=new Mn;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new We)}r[0]=new We,s[0]=new We;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ae(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ae(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nl extends Dl{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new me,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ol extends Nl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}const Bl=new We,zl=new Fl,Gl=new Fl,Hl=new Fl;class Vl extends Dl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new We){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(Bl.subVectors(i[0],i[1]).add(i[0]),a=Bl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(Bl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Bl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),zl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),Gl.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),Hl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(zl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),Gl.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Hl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(zl.calc(c),Gl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new We).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Wl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Xl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}class jl extends Dl{constructor(t=new me,e=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends Dl{constructor(t=new We,e=new We,n=new We,i=new We){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y),Xl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends Dl{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Dl{constructor(t=new We,e=new We){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new We){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new We){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends Dl{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends Dl{constructor(t=new We,e=new We,n=new We){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y),Wl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends Dl{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(kl(a,o.x,l.x,c.x,h.x),kl(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new me).fromArray(n))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Vl,CubicBezierCurve:jl,CubicBezierCurve3:ql,EllipseCurve:Nl,LineCurve:Yl,LineCurve3:Zl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Kl,SplineCurve:$l});class tc extends Dl{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=!0===t.isVector2?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const t=i[r]-n,s=this.curves[r],a=s.getLength(),o=0===a?0:1-t/a;return s.getPointAt(o,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Ql[n.type]).fromJSON(n))}return this}}class ec extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yl(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Jl(this.currentPoint.clone(),new me(t,e),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new jl(this.currentPoint.clone(),new me(t,e),new me(n,i),new me(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new Nl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nc extends Ii{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,2*Math.PI);const r=[],s=[],a=[],o=[],l=[],c=1/e,h=new We,u=new me,d=new We,p=new We,m=new We;let f=0,g=0;for(let e=0;e<=t.length-1;e++)switch(e){case 0:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(m.x,m.y,m.z);break;default:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),o.push(d.x,d.y,d.z),m.copy(p)}for(let r=0;r<=e;r++){const d=n+r*c*i,p=Math.sin(d),m=Math.cos(d);for(let n=0;n<=t.length-1;n++){h.x=t[n].x*p,h.y=t[n].y,h.z=t[n].x*m,s.push(h.x,h.y,h.z),u.x=r/e,u.y=n/(t.length-1),a.push(u.x,u.y);const i=o[3*n+0]*p,c=o[3*n+1],d=o[3*n+0]*m;l.push(i,c,d)}}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(o,l,a)}this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("uv",new Ti(a,2)),this.setAttribute("normal",new Ti(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class ic extends nc{constructor(t=1,e=1,n=4,i=8){const r=new ec;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ic(t.radius,t.length,t.capSegments,t.radialSegments)}}class rc extends Ii{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new We,c=new me;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("normal",new Ti(a,3)),this.setAttribute("uv",new Ti(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sc extends Ii{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function _(n){const r=p,s=new me,m=new We;let _=0;const v=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const y=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=v*r,m.y=f*x,m.z=v*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=y+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),_+=3}l.addGroup(g,_,!0===n?1:2),g+=_}!function(){const s=new We,_=new We;let v=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,v=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);_.x=v*l,_.y=-g*n+f,_.z=v*m,h.push(_.x,_.y,_.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),v+=6}l.addGroup(g,v,0),g+=v}(),!1===s&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends sc{constructor(t=1,e=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new ac(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends Ii{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new We,i=new We,r=new We;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new We;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new We;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new We,e=new We,n=new We,i=new We,a=new me,o=new me,l=new me;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new Ti(r,3)),this.setAttribute("normal",new Ti(r.slice(),3)),this.setAttribute("uv",new Ti(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class lc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}const cc=new We,hc=new We,uc=new We,dc=new ri;class pc extends Ii{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},null!==t){const n=4,i=Math.pow(10,n),r=Math.cos(ie*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let t=0;t<o;t+=3){s?(l[0]=s.getX(t),l[1]=s.getX(t+1),l[2]=s.getX(t+2)):(l[0]=t,l[1]=t+1,l[2]=t+2);const{a:e,b:n,c:o}=dc;if(e.fromBufferAttribute(a,l[0]),n.fromBufferAttribute(a,l[1]),o.fromBufferAttribute(a,l[2]),dc.getNormal(uc),h[0]=`${Math.round(e.x*i)},${Math.round(e.y*i)},${Math.round(e.z*i)}`,h[1]=`${Math.round(n.x*i)},${Math.round(n.y*i)},${Math.round(n.z*i)}`,h[2]=`${Math.round(o.x*i)},${Math.round(o.y*i)},${Math.round(o.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=h[t],i=h[e],s=dc[c[t]],a=dc[c[e]],o=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(uc.dot(u[p].normal)<=r&&(d.push(s.x,s.y,s.z),d.push(a.x,a.y,a.z)),u[p]=null):o in u||(u[o]={index0:l[t],index1:l[e],normal:uc.clone()})}}for(const t in u)if(u[t]){const{index0:e,index1:n}=u[t];cc.fromBufferAttribute(a,e),hc.fromBufferAttribute(a,n),d.push(cc.x,cc.y,cc.z),d.push(hc.x,hc.y,hc.z)}this.setAttribute("position",new Ti(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class mc extends ec{constructor(t){super(t),this.uuid=se(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new ec).fromJSON(n))}return this}}const fc=function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=gc(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=gc(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ac(c));for(r.sort(bc),s=0;s<r.length;s++)n=Tc(r[s],n);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?32767/p:0}return vc(s,a,n,o,l,p,0),a};function gc(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Fc(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Fc(s,t[s],t[s+1],a);return a&&Pc(a,a.next)&&(Bc(a),a=a.next),a}function _c(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!Pc(i,i.next)&&0!==Lc(i.prev,i,i.next))i=i.next;else{if(Bc(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function vc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{0===r.z&&(r.z=wc(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?yc(t,i,r,s):xc(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),Bc(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?vc(t=Mc(_c(t),e,n),e,n,i,r,s,2):2===a&&Sc(t,e,n,i,r,s):vc(_c(t),e,n,i,r,s,1);break}}function xc(t){const e=t.prev,n=t,i=t.next;if(Lc(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Rc(r,o,s,l,a,c,m.x,m.y)&&Lc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yc(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Lc(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,_=wc(p,m,e,n,i),v=wc(f,g,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=_&&y&&y.z<=v;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mc(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Pc(r,s)&&Ic(r,i,i.next,s)&&Nc(r,s)&&Nc(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Bc(i),Bc(i.next),i=t=s),i=i.next}while(i!==t);return _c(i)}function Sc(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&Cc(a,t)){let o=Oc(a,t);return a=_c(a,a.next),o=_c(o,o.next),vc(a,e,n,i,r,s,0),void vc(o,e,n,i,r,s,0)}t=t.next}a=a.next}while(a!==t)}function bc(t,e){return t.x-e.x}function Tc(t,e){const n=function(t,e){let n,i=e,r=-1/0;const s=t.x,a=t.y;do{if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){const t=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(t<=s&&t>r&&(r=t,n=i.x<i.next.x?i:i.next,t===s))return n}i=i.next}while(i!==e);if(!n)return null;const o=n,l=n.x,c=n.y;let h,u=1/0;i=n;do{s>=i.x&&i.x>=l&&s!==i.x&&Rc(a<c?s:r,a,l,c,a<c?r:s,a,i.x,i.y)&&(h=Math.abs(a-i.y)/(s-i.x),Nc(i,t)&&(h<u||h===u&&(i.x>n.x||i.x===n.x&&Ec(n,i)))&&(n=i,u=h)),i=i.next}while(i!==o);return n}(t,e);if(!n)return e;const i=Oc(n,t);return _c(i,i.next),_c(n,n.next)}function Ec(t,e){return Lc(t.prev,t,e.prev)<0&&Lc(e.next,t,t.next)<0}function wc(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ac(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function Rc(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Cc(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Ic(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(Nc(t,e)&&Nc(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(Lc(t.prev,t,e.prev)||Lc(t,e.prev,e))||Pc(t,e)&&Lc(t.prev,t,t.next)>0&&Lc(e.prev,e,e.next)>0)}function Lc(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Pc(t,e){return t.x===e.x&&t.y===e.y}function Ic(t,e,n,i){const r=Dc(Lc(t,e,n)),s=Dc(Lc(t,e,i)),a=Dc(Lc(n,i,t)),o=Dc(Lc(n,i,e));return r!==s&&a!==o||(!(0!==r||!Uc(t,n,e))||(!(0!==s||!Uc(t,i,e))||(!(0!==a||!Uc(n,t,i))||!(0!==o||!Uc(n,e,i)))))}function Uc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Dc(t){return t>0?1:t<0?-1:0}function Nc(t,e){return Lc(t.prev,t,t.next)<0?Lc(t,e,t.next)>=0&&Lc(t,t.prev,e)>=0:Lc(t,e,t.prev)<0||Lc(t,t.next,e)<0}function Oc(t,e){const n=new zc(t.i,t.x,t.y),i=new zc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Fc(t,e,n,i){const r=new zc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function zc(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Gc{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return Gc.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hc(t),Vc(n,t);let s=t.length;e.forEach(Hc);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,Vc(n,e[t]);const a=fc(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function Hc(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Vc(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class kc extends Ii{constructor(t=new mc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1,l=void 0!==e.depth?e.depth:1;let c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:.2,u=void 0!==e.bevelSize?e.bevelSize:h-.1,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:Wc;let g,_,v,x,y,M=!1;m&&(g=m.getSpacedPoints(o),M=!0,c=!1,_=m.computeFrenetFrames(o,!1),v=new We,x=new We,y=new We),c||(p=0,h=0,u=0,d=0);const S=t.extractPoints(a);let b=S.shape;const T=S.holes;if(!Gc.isClockWise(b)){b=b.reverse();for(let t=0,e=T.length;t<e;t++){const e=T[t];Gc.isClockWise(e)&&(T[t]=e.reverse())}}const E=Gc.triangulateShape(b,T),w=b;for(let t=0,e=T.length;t<e;t++){const e=T[t];b=b.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),t.clone().addScaledVector(e,n)}const R=b.length,C=E.length;function L(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new me(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new me(i/s,r/s)}const P=[];for(let t=0,e=w.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=L(w[t],w[n],w[i]);const I=[];let U,D=P.concat();for(let t=0,e=T.length;t<e;t++){const e=T[t];U=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),U[t]=L(e[t],e[i],e[r]);I.push(U),D=D.concat(U)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);F(r.x,r.y,-n)}}}const N=u+d;for(let t=0;t<R;t++){const e=c?A(b[t],D[t],N):b[t];M?(x.copy(_.normals[0]).multiplyScalar(e.x),v.copy(_.binormals[0]).multiplyScalar(e.y),y.copy(g[0]).add(x).add(v),F(y.x,y.y,y.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<R;e++){const n=c?A(b[e],D[e],N):b[e];M?(x.copy(_.normals[t]).multiplyScalar(n.x),v.copy(_.binormals[t]).multiplyScalar(n.y),y.copy(g[t]).add(x).add(v),F(y.x,y.y,y.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);M?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function O(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=R*t,s=R*(t+1);z(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function B(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);H(a[0]),H(a[1]),H(a[2])}function z(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[3]),H(o[1]),H(o[2]),H(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function H(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<C;t++){const e=E[t];B(e[2],e[1],e[0])}for(let t=0;t<C;t++){const e=E[t];B(e[0]+R*o,e[1]+R*o,e[2]+R*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;O(w,e),e+=w.length;for(let t=0,n=T.length;t<n;t++){const n=T[t];O(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new Ti(i,3)),this.setAttribute("uv",new Ti(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);n.options=Object.assign({},e),void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}const i=t.options.extrudePath;return void 0!==i&&(t.options.extrudePath=(new Ql[i.type]).fromJSON(i)),new kc(n,t.options)}}const Wc={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(f,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(g,1-_)]}};class Xc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class jc extends oc{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jc(t.radius,t.detail)}}class qc extends Ii{constructor(t=.5,e=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new We,p=new me;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yc extends Ii{constructor(t=new mc([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===Gc.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===Gc.isClockWise(e)&&(h[t]=e.reverse())}const u=Gc.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new Ti(i,3)),this.setAttribute("normal",new Ti(r,3)),this.setAttribute("uv",new Ti(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}return new Yc(n,t.curveSegments)}}class Zc extends Ii{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new We,u=new We,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],_=d/n;let v=0;0===d&&0===s?v=.5/e:d===n&&o===Math.PI&&(v=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+_*a),h.y=t*Math.cos(s+_*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+v,1-_),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends oc{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Kc extends Ii{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new We,h=new We,u=new We;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new Ti(a,3)),this.setAttribute("normal",new Ti(o,3)),this.setAttribute("uv",new Ti(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $c extends Ii{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new We,u=new We,d=new We,p=new We,m=new We,f=new We,g=new We;for(let a=0;a<=n;++a){const v=a/n*r*Math.PI*2;_(v,r,s,t,d),_(v+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function _(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Qc extends Ii{constructor(t=new Kl(new We(-1,-1,0),new We(-1,1,0),new We(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new We,o=new We,l=new me;let c=new We;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qc((new Ql[t.path.type]).fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class th extends Ii{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},null!==t){const e=[],n=new Set,i=new We,r=new We;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,l=o.length;t<l;++t){const l=o[t],c=l.start;for(let t=c,o=c+l.count;t<o;t+=3)for(let o=0;o<3;o++){const l=a.getX(t+o),c=a.getX(t+(o+1)%3);i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,c),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const s=t.attributes.position;for(let t=0,a=s.count/3;t<a;t++)for(let a=0;a<3;a++){const o=3*t+a,l=3*t+(a+1)%3;i.fromBufferAttribute(s,o),r.fromBufferAttribute(s,l),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ti(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function eh(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return!0!==n.has(i)&&!0!==n.has(r)&&(n.add(i),n.add(r),!0)}var nh=Object.freeze({__proto__:null,BoxGeometry:$i,CapsuleGeometry:ic,CircleGeometry:rc,ConeGeometry:ac,CylinderGeometry:sc,DodecahedronGeometry:lc,EdgesGeometry:pc,ExtrudeGeometry:kc,IcosahedronGeometry:Xc,LatheGeometry:nc,OctahedronGeometry:jc,PlaneGeometry:xr,PolyhedronGeometry:oc,RingGeometry:qc,ShapeGeometry:Yc,SphereGeometry:Zc,TetrahedronGeometry:Jc,TorusGeometry:Kc,TorusKnotGeometry:$c,TubeGeometry:Qc,WireframeGeometry:th});class ih extends di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ci(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class rh extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sh extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ci(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ah extends sh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oh extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ci(16777215),this.specular=new ci(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lh extends di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ci(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class ch extends di{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class hh extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uh extends di{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ci(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends fl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function ph(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)}function mh(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fh(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n}function gh(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r}function _h(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)}const vh={convertArray:ph,isTypedArray:mh,getKeyframeOrder:fh,sortedArray:gh,flattenJSON:_h,subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=ph(l,e.times.constructor),e.values=ph(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=i.values.slice(t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=i.values.slice(t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=t.resultBuffer.slice(e,n)}if("quaternion"===r){(new ke).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)ke.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=Ot,t}};class xh{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===i)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yh extends xh{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:It,endingEnd:It}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case Ut:r=t,a=2*e-n;break;case Dt:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case Ut:s=t,o=2*n-e;break;case Dt:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,_=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,v=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+_*s[l+t]+v*s[o+t]+x*s[h+t];return r}}class Mh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Sh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bh{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ph(e,this.TimeBufferType),this.values=ph(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ph(t.times,Array),values:ph(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ct:e=this.InterpolantFactoryMethodDiscrete;break;case Lt:e=this.InterpolantFactoryMethodLinear;break;case Pt:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return Lt;case this.InterpolantFactoryMethodSmooth:return Pt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&mh(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pt,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}bh.prototype.TimeBufferType=Float32Array,bh.prototype.ValueBufferType=Float32Array,bh.prototype.DefaultInterpolation=Lt;class Th extends bh{}Th.prototype.ValueTypeName="bool",Th.prototype.ValueBufferType=Array,Th.prototype.DefaultInterpolation=Ct,Th.prototype.InterpolantFactoryMethodLinear=void 0,Th.prototype.InterpolantFactoryMethodSmooth=void 0;class Eh extends bh{}Eh.prototype.ValueTypeName="color";class wh extends bh{}wh.prototype.ValueTypeName="number";class Ah extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)ke.slerpFlat(r,0,s,l-a,s,l,o);return r}}class Rh extends bh{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}}Rh.prototype.ValueTypeName="quaternion",Rh.prototype.DefaultInterpolation=Lt,Rh.prototype.InterpolantFactoryMethodSmooth=void 0;class Ch extends bh{}Ch.prototype.ValueTypeName="string",Ch.prototype.ValueBufferType=Array,Ch.prototype.DefaultInterpolation=Ct,Ch.prototype.InterpolantFactoryMethodLinear=void 0,Ch.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends bh{}Lh.prototype.ValueTypeName="vector";class Ph{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=se(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(Ih(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(bh.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=fh(a);a=gh(a,1,l),o=gh(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new wh(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];_h(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new wh(".morphTargetInfluence["+n+"]",t,s))}o=t.length*s}else{const s=".bones["+e[t].name+"]";n(Lh,s+".position",r,"pos",i),n(Rh,s+".quaternion",r,"rot",i),n(Lh,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ih(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wh;case"vector":case"vector2":case"vector3":case"vector4":return Lh;case"color":return Eh;case"quaternion":return Rh;case"bool":case"boolean":return Th;case"string":return Ch}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];_h(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const Uh={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const Nh=new Dh;class Oh{constructor(t){this.manager=void 0!==t?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fh={};class Bh extends Error{constructor(t,e){super(t),this.response=e}}class zh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Uh.get(t);if(void 0!==r)return this.manager.itemStart(t),setTimeout((()=>{e&&e(r),this.manager.itemEnd(t)}),0),r;if(void 0!==Fh[t])return void Fh[t].push({onLoad:e,onProgress:n,onError:i});Fh[t]=[],Fh[t].push({onLoad:e,onProgress:n,onError:i});const s=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((e=>{if(200===e.status||0===e.status){if(0===e.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),"undefined"==typeof ReadableStream||void 0===e.body||void 0===e.body.getReader)return e;const n=Fh[t],i=e.body.getReader(),r=e.headers.get("Content-Length")||e.headers.get("X-File-Size"),s=r?parseInt(r):0,a=0!==s;let o=0;const l=new ReadableStream({start(t){!function e(){i.read().then((({done:i,value:r})=>{if(i)t.close();else{o+=r.byteLength;const i=new ProgressEvent("progress",{lengthComputable:a,loaded:o,total:s});for(let t=0,e=n.length;t<e;t++){const e=n[t];e.onProgress&&e.onProgress(i)}t.enqueue(r),e()}}))}()}});return new Response(l)}throw new Bh(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,e)})).then((t=>{switch(o){case"arraybuffer":return t.arrayBuffer();case"blob":return t.blob();case"document":return t.text().then((t=>(new DOMParser).parseFromString(t,a)));case"json":return t.json();default:if(void 0===a)return t.text();{const e=/charset="?([^;"\s]*)"?/i.exec(a),n=e&&e[1]?e[1].toLowerCase():void 0,i=new TextDecoder(n);return t.arrayBuffer().then((t=>i.decode(t)))}}})).then((e=>{Uh.add(t,e);const n=Fh[t];delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onLoad&&i.onLoad(e)}})).catch((e=>{const n=Fh[t];if(void 0===n)throw this.manager.itemError(t),e;delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}this.manager.itemError(t)})).finally((()=>{this.manager.itemEnd(t)})),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Gh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=ye("img");function o(){c(),Uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){c(),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.slice(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Hh extends jn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ci(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}class Vh extends Hh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ci(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kh=new Mn,Wh=new We,Xh=new We;class jh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qh extends jh{constructor(){super(new sr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=2*re*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Yh extends Hh{constructor(t,e,n=0,i=Math.PI/3,r=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zh=new Mn,Jh=new We,Kh=new We;class $h extends jh{constructor(){super(new sr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new We(1,0,0),new We(-1,0,0),new We(0,0,1),new We(0,0,-1),new We(0,1,0),new We(0,-1,0)],this._cubeUps=[new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,0,1),new We(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jh.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jh),Kh.copy(n.position),Kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kh),n.updateMatrixWorld(),i.makeTranslation(-Jh.x,-Jh.y,-Jh.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}class Qh extends Hh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tu extends jh{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Hh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nu extends Hh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class iu extends Hh{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class ru{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new We)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class su extends Hh{constructor(t=new ru,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class au extends Oh{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=au.createMaterialFromType(t.type);if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=t.sheen),void 0!==t.sheenColor&&(i.sheenColor=(new ci).setHex(t.sheenColor)),void 0!==t.sheenRoughness&&(i.sheenRoughness=t.sheenRoughness),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.specularIntensity&&(i.specularIntensity=t.specularIntensity),void 0!==t.specularColor&&void 0!==i.specularColor&&i.specularColor.setHex(t.specularColor),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.iridescence&&(i.iridescence=t.iridescence),void 0!==t.iridescenceIOR&&(i.iridescenceIOR=t.iridescenceIOR),void 0!==t.iridescenceThicknessRange&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.thickness&&(i.thickness=t.thickness),void 0!==t.attenuationDistance&&(i.attenuationDistance=t.attenuationDistance),void 0!==t.attenuationColor&&void 0!==i.attenuationColor&&i.attenuationColor.setHex(t.attenuationColor),void 0!==t.anisotropy&&(i.anisotropy=t.anisotropy),void 0!==t.anisotropyRotation&&(i.anisotropyRotation=t.anisotropyRotation),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.alphaHash&&(i.alphaHash=t.alphaHash),void 0!==t.depthFunc&&(i.depthFunc=t.depthFunc),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.blendSrc&&(i.blendSrc=t.blendSrc),void 0!==t.blendDst&&(i.blendDst=t.blendDst),void 0!==t.blendEquation&&(i.blendEquation=t.blendEquation),void 0!==t.blendSrcAlpha&&(i.blendSrcAlpha=t.blendSrcAlpha),void 0!==t.blendDstAlpha&&(i.blendDstAlpha=t.blendDstAlpha),void 0!==t.blendEquationAlpha&&(i.blendEquationAlpha=t.blendEquationAlpha),void 0!==t.blendColor&&void 0!==i.blendColor&&i.blendColor.setHex(t.blendColor),void 0!==t.blendAlpha&&(i.blendAlpha=t.blendAlpha),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),void 0!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.forceSinglePass&&(i.forceSinglePass=t.forceSinglePass),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new ci).setHex(r.value);break;case"v2":i.uniforms[e].value=(new me).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new We).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new Be).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new fe).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new Mn).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.glslVersion&&(i.glslVersion=t.glslVersion),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.lights&&(i.lights=t.lights),void 0!==t.clipping&&(i.clipping=t.clipping),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new me).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.specularIntensityMap&&(i.specularIntensityMap=n(t.specularIntensityMap)),void 0!==t.specularColorMap&&(i.specularColorMap=n(t.specularColorMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new me).fromArray(t.clearcoatNormalScale)),void 0!==t.iridescenceMap&&(i.iridescenceMap=n(t.iridescenceMap)),void 0!==t.iridescenceThicknessMap&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),void 0!==t.thicknessMap&&(i.thicknessMap=n(t.thicknessMap)),void 0!==t.anisotropyMap&&(i.anisotropyMap=n(t.anisotropyMap)),void 0!==t.sheenColorMap&&(i.sheenColorMap=n(t.sheenColorMap)),void 0!==t.sheenRoughnessMap&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){return new{ShadowMaterial:ih,SpriteMaterial:lo,RawShaderMaterial:rh,ShaderMaterial:ir,PointsMaterial:wl,MeshPhysicalMaterial:ah,MeshStandardMaterial:sh,MeshPhongMaterial:oh,MeshToonMaterial:lh,MeshNormalMaterial:ch,MeshLambertMaterial:hh,MeshDepthMaterial:Ha,MeshDistanceMaterial:Va,MeshBasicMaterial:pi,MeshMatcapMaterial:uh,LineDashedMaterial:dh,LineBasicMaterial:fl,Material:di}[t]}}class ou{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.slice(0,e+1)}static resolveURL(t,e){return"string"!=typeof t||""===t?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class lu extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cu extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers,r=i[e],s=new Uint32Array(r).buffer;return n[e]=s,s}(t,r.buffer),a=xe(r.type,s),o=new so(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new lu:new Ii,s=t.data.index;if(void 0!==s){const t=xe(s.type,s.array);r.setIndex(new Mi(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new oo(e,n.itemSize,n.offset,n.normalized)}else{const t=xe(n.type,n.array);s=new(n.isInstancedBufferAttribute?ko:Mi)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new oo(e,r.itemSize,r.offset,r.normalized)}else{const t=xe(r.type,r.array);a=new Mi(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new We;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new dn(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const hu={UVMapping:S,CubeReflectionMapping:b,CubeRefractionMapping:T,EquirectangularReflectionMapping:E,EquirectangularRefractionMapping:w,CubeUVReflectionMapping:A},uu={RepeatWrapping:R,ClampToEdgeWrapping:C,MirroredRepeatWrapping:L},du={NearestFilter:P,NearestMipmapNearestFilter:I,NearestMipmapLinearFilter:U,LinearFilter:D,LinearMipmapNearestFilter:N,LinearMipmapLinearFilter:O};let pu;class mu{static getContext(){return void 0===pu&&(pu=new(window.AudioContext||window.webkitAudioContext)),pu}static setContext(t){pu=t}}const fu=new Mn,gu=new Mn,_u=new Mn;class vu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xu(){return("undefined"==typeof performance?Date:performance).now()}const yu=new We,Mu=new ke,Su=new We,bu=new We;class Tu extends jn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,null!==this.source&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(!1!==this._connected){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Eu=new We,wu=new ke,Au=new We,Ru=new We;class Cu{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){ke.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;ke.multiplyQuaternionsFlat(t,s,t,e,t,n),ke.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Lu="\\[\\]\\.:\\/",Pu=new RegExp("["+Lu+"]","g"),Iu="[^"+Lu+"]",Uu="[^"+Lu.replace("\\.","")+"]",Du=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Iu)+/(WCOD+)?/.source.replace("WCOD",Uu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu)+"$"),Nu=["material","materials","bones","map"];class Ou{constructor(t,e,n){this.path=e,this.parsedPath=n||Ou.parseTrackName(e),this.node=Ou.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ou.Composite(t,e,n):new Ou(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pu,"")}static parseTrackName(t){const e=Du.exec(t);if(null===e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Nu.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(void 0===e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ou.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ou.Composite=class{constructor(t,e,n){const i=n||Ou.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ou.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ou.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ou.prototype.GetterByBindingType=[Ou.prototype._getValue_direct,Ou.prototype._getValue_array,Ou.prototype._getValue_arrayElement,Ou.prototype._getValue_toArray],Ou.prototype.SetterByBindingTypeAndVersioning=[[Ou.prototype._setValue_direct,Ou.prototype._setValue_direct_setNeedsUpdate,Ou.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_array,Ou.prototype._setValue_array_setNeedsUpdate,Ou.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_arrayElement,Ou.prototype._setValue_arrayElement_setNeedsUpdate,Ou.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_fromArray,Ou.prototype._setValue_fromArray_setNeedsUpdate,Ou.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fu{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:It,endingEnd:It};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;i<0||0===n?e=0:(this._startTime=null,e=n*i)}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;if(this.blendMode===Ot)for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);else for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ut,i.endingEnd=Ut):(i.endingStart=t?this.zeroSlopeAtStart?Ut:It:Dt,i.endingEnd=e?this.zeroSlopeAtEnd?Ut:It:Dt)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}const Bu=new Float32Array(1);class zu{constructor(t){this.value=t}clone(){return new zu(void 0===this.value.clone?this.value:this.value.clone())}}let Gu=0;function Hu(t,e){return t.distance-e.distance}function Vu(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)Vu(i[t],e,n,!0)}}const ku=new me;const Wu=new We,Xu=new We;const ju=new We;const qu=new We,Yu=new Mn,Zu=new Mn;function Ju(t){const e=[];!0===t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,Ju(t.children[n]));return e}const Ku=new We,$u=new ci,Qu=new ci;const td=new We,ed=new We,nd=new We;const id=new We,rd=new rr;function sd(t,e,n,i,r,s,a){id.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],id.x,id.y,id.z)}}const ad=new qe;const od=new We;let ld,cd;"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=_,t.AddEquation=o,t.AddOperation=d,t.AdditiveAnimationBlendMode=Ot,t.AdditiveBlending=2,t.AgXToneMapping=x,t.AlphaFormat=1021,t.AlwaysCompare=519,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=nu,t.AnimationAction=Fu,t.AnimationClip=Ph,t.AnimationLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Ph.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=class extends te{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)++h.referenceCount,s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Cu(Ou.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new Mh(new Float32Array(2),new Float32Array(2),1,Bu),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?Ph.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:Nt),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Fu(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?Ph.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}},t.AnimationObjectGroup=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=se(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new Ou(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new Ou(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new Ou(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},t.AnimationUtils=vh,t.ArcCurve=Ol,t.ArrayCamera=qa,t.ArrowHelper=class extends jn{constructor(t=new We(0,0,1),e=new We(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===ld&&(ld=new Ii,ld.setAttribute("position",new Ti([0,0,0,0,1,0],3)),cd=new sc(0,.5,1,5,1),cd.translate(0,-.5,0)),this.position.copy(e),this.line=new Ml(ld,new fl({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ji(cd,new pi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{od.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(od,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t.AttachedBindMode=y,t.Audio=Tu,t.AudioAnalyser=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},t.AudioContext=mu,t.AudioListener=class extends jn{constructor(){super(),this.type="AudioListener",this.context=mu.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new vu}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(yu,Mu,Su),bu.set(0,0,-1).applyQuaternion(Mu),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(yu.x,t),e.positionY.linearRampToValueAtTime(yu.y,t),e.positionZ.linearRampToValueAtTime(yu.z,t),e.forwardX.linearRampToValueAtTime(bu.x,t),e.forwardY.linearRampToValueAtTime(bu.y,t),e.forwardZ.linearRampToValueAtTime(bu.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(yu.x,yu.y,yu.z),e.setOrientation(bu.x,bu.y,bu.z,n.x,n.y,n.z)}},t.AudioLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);function a(e){i?i(e):console.error(e),r.manager.itemError(t)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(t){try{const n=t.slice(0);mu.getContext().decodeAudioData(n,(function(t){e(t)})).catch(a)}catch(t){a(t)}}),n,i)}},t.AxesHelper=class extends Tl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new Ii;n.setAttribute("position",new Ti(e,3)),n.setAttribute("color",new Ti([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new fl({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,n){const i=new ci,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BackSide=a,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BatchedMesh=ml,t.Bone=Bo,t.BooleanKeyframeTrack=Th,t.Box2=class{constructor(t=new me(1/0,1/0),e=new me(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ku.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ku).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},t.Box3=qe,t.Box3Helper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Ii;i.setIndex(new Mi(n,1)),i.setAttribute("position",new Ti([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new fl({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BoxGeometry=$i,t.BoxHelper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ii;r.setIndex(new Mi(n,1)),r.setAttribute("position",new Mi(i,3)),super(r,new fl({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&ad.setFromObject(this.object),ad.isEmpty())return;const e=ad.min,n=ad.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BufferAttribute=Mi,t.BufferGeometry=Ii,t.BufferGeometryLoader=cu,t.ByteType=1010,t.Cache=Uh,t.Camera=rr,t.CameraHelper=class extends Tl{constructor(t){const e=new Ii,n=new fl({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function a(t,e){o(t),o(e)}function o(t){i.push(0,0,0),r.push(0,0,0),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4"),e.setAttribute("position",new Ti(i,3)),e.setAttribute("color",new Ti(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const l=new ci(16755200),c=new ci(16711680),h=new ci(43775),u=new ci(16777215),d=new ci(3355443);this.setColors(l,c,h,u,d)}setColors(t,e,n,i,r){const s=this.geometry.getAttribute("color");s.setXYZ(0,t.r,t.g,t.b),s.setXYZ(1,t.r,t.g,t.b),s.setXYZ(2,t.r,t.g,t.b),s.setXYZ(3,t.r,t.g,t.b),s.setXYZ(4,t.r,t.g,t.b),s.setXYZ(5,t.r,t.g,t.b),s.setXYZ(6,t.r,t.g,t.b),s.setXYZ(7,t.r,t.g,t.b),s.setXYZ(8,t.r,t.g,t.b),s.setXYZ(9,t.r,t.g,t.b),s.setXYZ(10,t.r,t.g,t.b),s.setXYZ(11,t.r,t.g,t.b),s.setXYZ(12,t.r,t.g,t.b),s.setXYZ(13,t.r,t.g,t.b),s.setXYZ(14,t.r,t.g,t.b),s.setXYZ(15,t.r,t.g,t.b),s.setXYZ(16,t.r,t.g,t.b),s.setXYZ(17,t.r,t.g,t.b),s.setXYZ(18,t.r,t.g,t.b),s.setXYZ(19,t.r,t.g,t.b),s.setXYZ(20,t.r,t.g,t.b),s.setXYZ(21,t.r,t.g,t.b),s.setXYZ(22,t.r,t.g,t.b),s.setXYZ(23,t.r,t.g,t.b),s.setXYZ(24,e.r,e.g,e.b),s.setXYZ(25,e.r,e.g,e.b),s.setXYZ(26,e.r,e.g,e.b),s.setXYZ(27,e.r,e.g,e.b),s.setXYZ(28,e.r,e.g,e.b),s.setXYZ(29,e.r,e.g,e.b),s.setXYZ(30,e.r,e.g,e.b),s.setXYZ(31,e.r,e.g,e.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap;rd.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),sd("c",e,t,rd,0,0,-1),sd("t",e,t,rd,0,0,1),sd("n1",e,t,rd,-1,-1,-1),sd("n2",e,t,rd,1,-1,-1),sd("n3",e,t,rd,-1,1,-1),sd("n4",e,t,rd,1,1,-1),sd("f1",e,t,rd,-1,-1,1),sd("f2",e,t,rd,1,-1,1),sd("f3",e,t,rd,-1,1,1),sd("f4",e,t,rd,1,1,1),sd("u1",e,t,rd,.7,1.1,-1),sd("u2",e,t,rd,-.7,1.1,-1),sd("u3",e,t,rd,0,2,-1),sd("cf1",e,t,rd,-1,0,1),sd("cf2",e,t,rd,1,0,1),sd("cf3",e,t,rd,0,-1,1),sd("cf4",e,t,rd,0,1,1),sd("cn1",e,t,rd,-1,0,-1),sd("cn2",e,t,rd,1,0,-1),sd("cn3",e,t,rd,0,-1,-1),sd("cn4",e,t,rd,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},t.CapsuleGeometry=ic,t.CatmullRomCurve3=Vl,t.CineonToneMapping=g,t.CircleGeometry=rc,t.ClampToEdgeWrapping=C,t.Clock=vu,t.Color=ci,t.ColorKeyframeTrack=Eh,t.ColorManagement=Re,t.CompressedArrayTexture=class extends Ul{constructor(t,e,n,i,r,s){super(t,e,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=C}},t.CompressedCubeTexture=class extends Ul{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,b),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},t.CompressedTexture=Ul,t.CompressedTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new Ul,o=new zh(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=D),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=D),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeGeometry=ac,t.ConstantAlphaFactor=213,t.ConstantColorFactor=211,t.CubeCamera=or,t.CubeReflectionMapping=b,t.CubeRefractionMapping=T,t.CubeTexture=lr,t.CubeTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new lr;r.colorSpace=Gt;const s=new Gh(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}},t.CubeUVReflectionMapping=A,t.CubicBezierCurve=jl,t.CubicBezierCurve3=ql,t.CubicInterpolant=yh,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=Dl,t.CurvePath=tc,t.CustomBlending=5,t.CustomToneMapping=v,t.CylinderGeometry=sc,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.Data3DTexture=Ve,t.DataArrayTexture=He,t.DataTexture=zo,t.DataTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zo,a=new zh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){let n;try{n=r.parse(t)}catch(t){if(void 0===i)return void console.error(t);i(t)}void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:C,s.wrapT=void 0!==n.wrapT?n.wrapT:C,s.magFilter=void 0!==n.magFilter?n.magFilter:D,s.minFilter=void 0!==n.minFilter?n.minFilter:D,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.colorSpace?s.colorSpace=n.colorSpace:void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=O),1===n.mipmapCount&&(s.minFilter=D),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n)}),n,i),s}},t.DataUtils=vi,t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=Nh,t.DepthFormat=q,t.DepthStencilFormat=Y,t.DepthTexture=ns,t.DetachedBindMode=M,t.DirectionalLight=eu,t.DirectionalLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",void 0===e&&(e=1);let i=new Ii;i.setAttribute("position",new Ti([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new fl({fog:!1,toneMapped:!1});this.lightPlane=new Ml(i,r),this.add(this.lightPlane),i=new Ii,i.setAttribute("position",new Ti([0,0,0,0,0,1],3)),this.targetLine=new Ml(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),td.setFromMatrixPosition(this.light.matrixWorld),ed.setFromMatrixPosition(this.light.target.matrixWorld),nd.subVectors(ed,td),this.lightPlane.lookAt(ed),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ed),this.targetLine.scale.z=nd.length()}},t.DiscreteInterpolant=Sh,t.DisplayP3ColorSpace=Vt,t.DodecahedronGeometry=lc,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicCopyUsage=35050,t.DynamicDrawUsage=35048,t.DynamicReadUsage=35049,t.EdgesGeometry=pc,t.EllipseCurve=Nl,t.EqualCompare=514,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=E,t.EquirectangularRefractionMapping=w,t.Euler=Pn,t.EventDispatcher=te,t.ExtrudeGeometry=kc,t.FileLoader=zh,t.Float16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=_i(this.array[t*this.itemSize]);return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=gi(e),this}getY(t){let e=_i(this.array[t*this.itemSize+1]);return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=gi(e),this}getZ(t){let e=_i(this.array[t*this.itemSize+2]);return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=gi(e),this}getW(t){let e=_i(this.array[t*this.itemSize+3]);return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=gi(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this.array[t+3]=gi(r),this}},t.Float32BufferAttribute=Ti,t.Float64BufferAttribute=class extends Mi{constructor(t,e,n){super(new Float64Array(t),e,n)}},t.FloatType=H,t.Fog=io,t.FogExp2=no,t.FramebufferTexture=class extends Fe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=P,this.minFilter=P,this.generateMipmaps=!1,this.needsUpdate=!0}},t.FrontSide=s,t.Frustum=gr,t.GLBufferAttribute=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},t.GLSL1="100",t.GLSL3=Jt,t.GreaterCompare=516,t.GreaterDepth=6,t.GreaterEqualCompare=518,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=class extends Tl{constructor(t=10,e=10,n=4473924,i=8947848){n=new ci(n),i=new ci(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new Ii;c.setAttribute("position",new Ti(o,3)),c.setAttribute("color",new Ti(l,3));super(c,new fl({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.Group=Ya,t.HalfFloatType=V,t.HemisphereLight=Vh,t.HemisphereLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new jc(e);i.rotateY(.5*Math.PI),this.material=new pi({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new Mi(s,3)),this.add(new Ji(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");$u.copy(this.light.color),Qu.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?$u:Qu;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Ku.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.IcosahedronGeometry=Xc,t.ImageBitmapLoader=class extends Oh{constructor(t){super(t),this.isImageBitmapLoader=!0,"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),s.then?void s.then((n=>{e&&e(n),r.manager.itemEnd(t)})).catch((t=>{i&&i(t)})):(setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s);const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader;const o=fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){return Uh.add(t,n),e&&e(n),r.manager.itemEnd(t),n})).catch((function(e){i&&i(e),Uh.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)}));Uh.add(t,o),r.manager.itemStart(t)}},t.ImageLoader=Gh,t.ImageUtils=Ie,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ko,t.InstancedBufferGeometry=lu,t.InstancedInterleavedBuffer=class extends so{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},t.InstancedMesh=Ko,t.Int16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int16Array(t),e,n)}},t.Int32BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int32Array(t),e,n)}},t.Int8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int8Array(t),e,n)}},t.IntType=z,t.InterleavedBuffer=so,t.InterleavedBufferAttribute=oo,t.Interpolant=xh,t.InterpolateDiscrete=Ct,t.InterpolateLinear=Lt,t.InterpolateSmooth=Pt,t.InvertStencilOp=5386,t.KeepStencilOp=Yt,t.KeyframeTrack=bh,t.LOD=Ao,t.LatheGeometry=nc,t.Layers=In,t.LessCompare=513,t.LessDepth=2,t.LessEqualCompare=515,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Hh,t.LightProbe=su,t.Line=Ml,t.Line3=class{constructor(t=new We,e=new We){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wu.subVectors(t,this.start),Xu.subVectors(this.end,this.start);const n=Xu.dot(Xu);let i=Xu.dot(Wu)/n;return e&&(i=ae(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}},t.LineBasicMaterial=fl,t.LineCurve=Yl,t.LineCurve3=Zl,t.LineDashedMaterial=dh,t.LineLoop=El,t.LineSegments=Tl,t.LinearDisplayP3ColorSpace=kt,t.LinearEncoding=Ft,t.LinearFilter=D,t.LinearInterpolant=Mh,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=O,t.LinearMipmapNearestFilter=N,t.LinearSRGBColorSpace=Ht,t.LinearToneMapping=m,t.LinearTransfer=Wt,t.Loader=Oh,t.LoaderUtils=ou,t.LoadingManager=Dh,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=di,t.MaterialLoader=au,t.MathUtils=pe,t.Matrix3=fe,t.Matrix4=Mn,t.MaxEquation=104,t.Mesh=Ji,t.MeshBasicMaterial=pi,t.MeshDepthMaterial=Ha,t.MeshDistanceMaterial=Va,t.MeshLambertMaterial=hh,t.MeshMatcapMaterial=uh,t.MeshNormalMaterial=ch,t.MeshPhongMaterial=oh,t.MeshPhysicalMaterial=ah,t.MeshStandardMaterial=sh,t.MeshToonMaterial=lh,t.MinEquation=103,t.MirroredRepeatWrapping=L,t.MixOperation=u,t.MultiplyBlending=4,t.MultiplyOperation=h,t.NearestFilter=P,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=U,t.NearestMipmapNearestFilter=I,t.NeverCompare=512,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColorSpace=zt,t.NoToneMapping=p,t.NormalAnimationBlendMode=Nt,t.NormalBlending=1,t.NotEqualCompare=517,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=wh,t.Object3D=jn,t.ObjectLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new zh(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())return void 0!==i&&i(new Error("THREE.ObjectLoader: Can't load "+t)),void console.error("THREE.ObjectLoader: Can't load "+t);r.parse(s,e)}),n,i)}async loadAsync(t,e){const n=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const i=new zh(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);const r=await i.loadAsync(t,e),s=JSON.parse(r),a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(s)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,a,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e].data instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),s=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,s),o=this.parseObject(t.object,i,a,s,e),l=this.parseSkeletons(t.skeletons,o);return this.bindSkeletons(o,l),o}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new mc).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new Vo).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};if(void 0!==t){const i=new cu;for(let r=0,s=t.length;r<s;r++){let s;const a=t[r];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":s=i.parse(a);break;default:a.type in nh?s=nh[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}s.uuid=a.uuid,void 0!==a.name&&(s.name=a.name),void 0!==a.userData&&(s.userData=a.userData),n[a.uuid]=s}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new au;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=Ph.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new Dh(e);r=new Gh(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){const t=[];for(let e=0,n=r.length;e<n;e++){const n=s(r[e]);null!==n&&(n instanceof HTMLImageElement?t.push(n):t.push(new zo(n.data,n.width,n.height)))}i[n.uuid]=new De(t)}else{const t=s(n.url);i[n.uuid]=new De(t)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(t){if("string"==typeof t){const n=t,r=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(n)?n:e.resourcePath+n;return await i.loadAsync(r)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){i=new Gh(this.manager),i.setCrossOrigin(this.crossOrigin);for(let e=0,i=t.length;e<i;e++){const i=t[e],s=i.url;if(Array.isArray(s)){const t=[];for(let e=0,n=s.length;e<n;e++){const n=s[e],i=await r(n);null!==i&&(i instanceof HTMLImageElement?t.push(i):t.push(new zo(i.data,i.width,i.height)))}n[i.uuid]=new De(t)}else{const t=await r(i.url);n[i.uuid]=new De(t)}}}return n}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const a=e[s.image],o=a.data;let l;Array.isArray(o)?(l=new lr,6===o.length&&(l.needsUpdate=!0)):(l=o&&o.data?new zo:new Fe,o&&(l.needsUpdate=!0)),l.source=a,l.uuid=s.uuid,void 0!==s.name&&(l.name=s.name),void 0!==s.mapping&&(l.mapping=n(s.mapping,hu)),void 0!==s.channel&&(l.channel=s.channel),void 0!==s.offset&&l.offset.fromArray(s.offset),void 0!==s.repeat&&l.repeat.fromArray(s.repeat),void 0!==s.center&&l.center.fromArray(s.center),void 0!==s.rotation&&(l.rotation=s.rotation),void 0!==s.wrap&&(l.wrapS=n(s.wrap[0],uu),l.wrapT=n(s.wrap[1],uu)),void 0!==s.format&&(l.format=s.format),void 0!==s.internalFormat&&(l.internalFormat=s.internalFormat),void 0!==s.type&&(l.type=s.type),void 0!==s.colorSpace&&(l.colorSpace=s.colorSpace),void 0!==s.encoding&&(l.encoding=s.encoding),void 0!==s.minFilter&&(l.minFilter=n(s.minFilter,du)),void 0!==s.magFilter&&(l.magFilter=n(s.magFilter,du)),void 0!==s.anisotropy&&(l.anisotropy=s.anisotropy),void 0!==s.flipY&&(l.flipY=s.flipY),void 0!==s.generateMipmaps&&(l.generateMipmaps=s.generateMipmaps),void 0!==s.premultiplyAlpha&&(l.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(l.unpackAlignment=s.unpackAlignment),void 0!==s.compareFunction&&(l.compareFunction=s.compareFunction),void 0!==s.userData&&(l.userData=s.userData),i[s.uuid]=l}return i}parseObject(t,e,n,i,r){let s,a,o;function l(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function c(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}function h(t){return void 0===i[t]&&console.warn("THREE.ObjectLoader: Undefined texture",t),i[t]}switch(t.type){case"Scene":s=new ro,void 0!==t.background&&(Number.isInteger(t.background)?s.background=new ci(t.background):s.background=h(t.background)),void 0!==t.environment&&(s.environment=h(t.environment)),void 0!==t.fog&&("Fog"===t.fog.type?s.fog=new io(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(s.fog=new no(t.fog.color,t.fog.density)),""!==t.fog.name&&(s.fog.name=t.fog.name)),void 0!==t.backgroundBlurriness&&(s.backgroundBlurriness=t.backgroundBlurriness),void 0!==t.backgroundIntensity&&(s.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":s=new sr(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(s.focus=t.focus),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.filmGauge&&(s.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(s.filmOffset=t.filmOffset),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"OrthographicCamera":s=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"AmbientLight":s=new nu(t.color,t.intensity);break;case"DirectionalLight":s=new eu(t.color,t.intensity);break;case"PointLight":s=new Qh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":s=new iu(t.color,t.intensity,t.width,t.height);break;case"SpotLight":s=new Yh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":s=new Vh(t.color,t.groundColor,t.intensity);break;case"LightProbe":s=(new su).fromJSON(t);break;case"SkinnedMesh":a=l(t.geometry),o=c(t.material),s=new Fo(a,o),void 0!==t.bindMode&&(s.bindMode=t.bindMode),void 0!==t.bindMatrix&&s.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(s.skeleton=t.skeleton);break;case"Mesh":a=l(t.geometry),o=c(t.material),s=new Ji(a,o);break;case"InstancedMesh":a=l(t.geometry),o=c(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;s=new Ko(a,o,e),s.instanceMatrix=new ko(new Float32Array(n.array),16),void 0!==i&&(s.instanceColor=new ko(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":a=l(t.geometry),o=c(t.material),s=new ml(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,o),s.geometry=a,s.perObjectFrustumCulled=t.perObjectFrustumCulled,s.sortObjects=t.sortObjects,s._drawRanges=t.drawRanges,s._reservedRanges=t.reservedRanges,s._visibility=t.visibility,s._active=t.active,s._bounds=t.bounds.map((t=>{const e=new qe;e.min.fromArray(t.boxMin),e.max.fromArray(t.boxMax);const n=new dn;return n.radius=t.sphereRadius,n.center.fromArray(t.sphereCenter),{boxInitialized:t.boxInitialized,box:e,sphereInitialized:t.sphereInitialized,sphere:n}})),s._maxGeometryCount=t.maxGeometryCount,s._maxVertexCount=t.maxVertexCount,s._maxIndexCount=t.maxIndexCount,s._geometryInitialized=t.geometryInitialized,s._geometryCount=t.geometryCount,s._matricesTexture=h(t.matricesTexture.uuid);break;case"LOD":s=new Ao;break;case"Line":s=new Ml(l(t.geometry),c(t.material));break;case"LineLoop":s=new El(l(t.geometry),c(t.material));break;case"LineSegments":s=new Tl(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":s=new Pl(l(t.geometry),c(t.material));break;case"Sprite":s=new bo(c(t.material));break;case"Group":s=new Ya;break;case"Bone":s=new Bo;break;default:s=new jn}if(s.uuid=t.uuid,void 0!==t.name&&(s.name=t.name),void 0!==t.matrix?(s.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(s.matrixAutoUpdate=t.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(void 0!==t.position&&s.position.fromArray(t.position),void 0!==t.rotation&&s.rotation.fromArray(t.rotation),void 0!==t.quaternion&&s.quaternion.fromArray(t.quaternion),void 0!==t.scale&&s.scale.fromArray(t.scale)),void 0!==t.up&&s.up.fromArray(t.up),void 0!==t.castShadow&&(s.castShadow=t.castShadow),void 0!==t.receiveShadow&&(s.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(s.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(s.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(s.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&s.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(s.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(s.visible=t.visible),void 0!==t.frustumCulled&&(s.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(s.renderOrder=t.renderOrder),void 0!==t.userData&&(s.userData=t.userData),void 0!==t.layers&&(s.layers.mask=t.layers),void 0!==t.children){const a=t.children;for(let t=0;t<a.length;t++)s.add(this.parseObject(a[t],e,n,i,r))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];s.animations.push(r[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(s.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=s.getObjectByProperty("uuid",n.object);void 0!==i&&s.addLevel(i,n.distance,n.hysteresis)}}return s}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}},t.ObjectSpaceNormalMap=1,t.OctahedronGeometry=jc,t.OneFactor=201,t.OneMinusConstantAlphaFactor=214,t.OneMinusConstantColorFactor=212,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=c,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Lr,t.P3Primaries=qt,t.PCFShadowMap=n,t.PCFSoftShadowMap=i,t.PMREMGenerator=Hr,t.Path=ec,t.PerspectiveCamera=sr,t.Plane=pr,t.PlaneGeometry=xr,t.PlaneHelper=class extends Ml{constructor(t,e=1,n=16776960){const i=n,r=new Ii;r.setAttribute("position",new Ti([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new fl({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new Ii;s.setAttribute("position",new Ti([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new Ji(s,new pi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},t.PointLight=Qh,t.PointLightHelper=class extends Ji{constructor(t,e,n){super(new Zc(e,4,2),new pi({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Pl,t.PointsMaterial=wl,t.PolarGridHelper=class extends Tl{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new ci(r),s=new ci(s);const a=[],o=[];if(e>1)for(let n=0;n<e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new Ii;l.setAttribute("position",new Ti(a,3)),l.setAttribute("color",new Ti(o,3));super(l,new fl({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.PolyhedronGeometry=oc,t.PositionalAudio=class extends Tu{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Eu,wu,Au),Ru.set(0,0,1).applyQuaternion(wu);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Eu.x,t),e.positionY.linearRampToValueAtTime(Eu.y,t),e.positionZ.linearRampToValueAtTime(Eu.z,t),e.orientationX.linearRampToValueAtTime(Ru.x,t),e.orientationY.linearRampToValueAtTime(Ru.y,t),e.orientationZ.linearRampToValueAtTime(Ru.z,t)}else e.setPosition(Eu.x,Eu.y,Eu.z),e.setOrientation(Ru.x,Ru.y,Ru.z)}},t.PropertyBinding=Ou,t.PropertyMixer=Cu,t.QuadraticBezierCurve=Jl,t.QuadraticBezierCurve3=Kl,t.Quaternion=ke,t.QuaternionKeyframeTrack=Rh,t.QuaternionLinearInterpolant=Ah,t.RED_GREEN_RGTC2_Format=At,t.RED_RGTC1_Format=36283,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=j,t.RGBAIntegerFormat=K,t.RGBA_ASTC_10x10_Format=yt,t.RGBA_ASTC_10x5_Format=_t,t.RGBA_ASTC_10x6_Format=vt,t.RGBA_ASTC_10x8_Format=xt,t.RGBA_ASTC_12x10_Format=Mt,t.RGBA_ASTC_12x12_Format=St,t.RGBA_ASTC_4x4_Format=ct,t.RGBA_ASTC_5x4_Format=ht,t.RGBA_ASTC_5x5_Format=ut,t.RGBA_ASTC_6x5_Format=dt,t.RGBA_ASTC_6x6_Format=pt,t.RGBA_ASTC_8x5_Format=mt,t.RGBA_ASTC_8x6_Format=ft,t.RGBA_ASTC_8x8_Format=gt,t.RGBA_BPTC_Format=bt,t.RGBA_ETC2_EAC_Format=lt,t.RGBA_PVRTC_2BPPV1_Format=st,t.RGBA_PVRTC_4BPPV1_Format=rt,t.RGBA_S3TC_DXT1_Format=Q,t.RGBA_S3TC_DXT3_Format=tt,t.RGBA_S3TC_DXT5_Format=et,t.RGB_BPTC_SIGNED_Format=Tt,t.RGB_BPTC_UNSIGNED_Format=Et,t.RGB_ETC1_Format=at,t.RGB_ETC2_Format=ot,t.RGB_PVRTC_2BPPV1_Format=it,t.RGB_PVRTC_4BPPV1_Format=nt,t.RGB_S3TC_DXT1_Format=$,t.RGFormat=1030,t.RGIntegerFormat=J,t.RawShaderMaterial=rh,t.Ray=yn,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new yn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new In,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(Hu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Vu(t[i],this,n,e);return n.sort(Hu),n}},t.Rec709Primaries=jt,t.RectAreaLight=iu,t.RedFormat=1028,t.RedIntegerFormat=Z,t.ReinhardToneMapping=f,t.RenderTarget=ze,t.RepeatWrapping=R,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingGeometry=qc,t.SIGNED_RED_GREEN_RGTC2_Format=Rt,t.SIGNED_RED_RGTC1_Format=wt,t.SRGBColorSpace=Gt,t.SRGBTransfer=Xt,t.Scene=ro,t.ShaderChunk=yr,t.ShaderLib=Sr,t.ShaderMaterial=ir,t.ShadowMaterial=ih,t.Shape=mc,t.ShapeGeometry=Yc,t.ShapePath=class{constructor(){this.type="ShapePath",this.color=new ci,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ec,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const n=Gc.isClockWise,i=this.subPaths;if(0===i.length)return[];let r,s,a;const o=[];if(1===i.length)return s=i[0],a=new mc,a.curves=s.curves,o.push(a),o;let l=!n(i[0].getPoints());l=t?!l:l;const c=[],h=[];let u,d,p=[],m=0;h[m]=void 0,p[m]=[];for(let e=0,a=i.length;e<a;e++)s=i[e],u=s.getPoints(),r=n(u),r=t?!r:r,r?(!l&&h[m]&&m++,h[m]={s:new mc,p:u},h[m].s.curves=s.curves,l&&m++,p[m]=[]):p[m].push({h:s,p:u[0]});if(!h[0])return function(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new mc;r.curves=i.curves,e.push(r)}return e}(i);if(h.length>1){let t=!1,n=0;for(let t=0,e=h.length;t<e;t++)c[t]=[];for(let i=0,r=h.length;i<r;i++){const r=p[i];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<h.length;r++)e(a.p,h[r].p)&&(i!==r&&n++,o?(o=!1,c[r].push(a)):t=!0);o&&c[i].push(a)}}n>0&&!1===t&&(p=c)}for(let t=0,e=h.length;t<e;t++){a=h[t].s,o.push(a),d=p[t];for(let t=0,e=d.length;t<e;t++)a.holes.push(d[t].h)}return o}},t.ShapeUtils=Gc,t.ShortType=1011,t.Skeleton=Vo,t.SkeletonHelper=class extends Tl{constructor(t){const e=Ju(t),n=new Ii,i=[],r=[],s=new ci(0,0,1),a=new ci(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Ti(i,3)),n.setAttribute("color",new Ti(r,3));super(n,new fl({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Zu.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(Yu.multiplyMatrices(Zu,r.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n,qu.x,qu.y,qu.z),Yu.multiplyMatrices(Zu,r.parent.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n+1,qu.x,qu.y,qu.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}},t.SkinnedMesh=Fo,t.Source=De,t.Sphere=dn,t.SphereGeometry=Zc,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ru,t.SplineCurve=$l,t.SpotLight=Yh,t.SpotLightHelper=class extends jn{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ii,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new Ti(i,3));const r=new fl({fog:!1,toneMapped:!1});this.cone=new Tl(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ju.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ju),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=bo,t.SpriteMaterial=lo,t.SrcAlphaFactor=l,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=Zt,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sr,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sr,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,_u.copy(t.projectionMatrix);const n=e.eyeSep/2,i=n*e.near/e.focus,r=e.near*Math.tan(ie*e.fov*.5)/e.zoom;let s,a;gu.elements[12]=-n,fu.elements[12]=n,s=-r*e.aspect+i,a=r*e.aspect+i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraL.projectionMatrix.copy(_u),s=-r*e.aspect-i,a=r*e.aspect-i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraR.projectionMatrix.copy(_u)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(gu),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(fu)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=Ch,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronGeometry=Jc,t.Texture=Fe,t.TextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new Fe,s=new Gh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(t){r.image=t,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}},t.TorusGeometry=Kc,t.TorusKnotGeometry=$c,t.Triangle=ri,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeGeometry=Qc,t.TwoPassDoubleSide=2,t.UVMapping=S,t.Uint16BufferAttribute=Si,t.Uint32BufferAttribute=bi,t.Uint8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8Array(t),e,n)}},t.Uint8ClampedBufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},t.Uniform=zu,t.UniformsGroup=class extends te{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.usage=Zt,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return-1!==e&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let t=0,n=e.length;t<n;t++){const n=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0;t<n.length;t++)this.uniforms.push(n[t].clone())}return this}clone(){return(new this.constructor).copy(this)}},t.UniformsLib=Mr,t.UniformsUtils=nr,t.UnsignedByteType=F,t.UnsignedInt248Type=X,t.UnsignedIntType=G,t.UnsignedShort4444Type=k,t.UnsignedShort5551Type=W,t.UnsignedShortType=B,t.VSMShadowMap=r,t.Vector2=me,t.Vector3=We,t.Vector4=Be,t.VectorKeyframeTrack=Lh,t.VideoTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isVideoTexture=!0,this.minFilter=void 0!==s?s:D,this.magFilter=void 0!==r?r:D,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},t.WebGL1Renderer=eo,t.WebGL3DRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ve(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLArrayRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new He(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLCoordinateSystem=$t,t.WebGLCubeRenderTarget=cr,t.WebGLMultipleRenderTargets=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;const r=this.texture;this.texture=[];for(let t=0;t<n;t++)this.texture[t]=r.clone(),this.texture[t].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},t.WebGLRenderTarget=Ge,t.WebGLRenderer=to,t.WebGLUtils=ja,t.WebGPUCoordinateSystem=Qt,t.WireframeGeometry=th,t.WrapAroundEnding=Dt,t.ZeroCurvatureEnding=It,t.ZeroFactor=200,t.ZeroSlopeEnding=Ut,t.ZeroStencilOp=0,t._SRGBAFormat=Kt,t.createCanvasElement=Me,t.sRGBEncoding=Bt}));

;
// Online edition only. The offline edition still embeds every performance.
const webClips=new Map()
function webClip(list,i){
 const file=list[i]
 if(!file.endsWith('.json'))return Promise.resolve(true)
 if(webClips.has(file))return webClips.get(file)
 const task=(async()=>{
  for(let n=0;n<2;n++){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4500)
   try{
    const r=await fetch(file+(n?'?retry='+Date.now():''),{signal:ctrl.signal})
    if(!r.ok)continue
    const pcm=await r.json()
    if(typeof pcm!=='string'||!pcm.length||pcm.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(pcm))continue
    list[i]=pcm
    return true
   }catch{}finally{clearTimeout(timer)}
  }
  return false
 })()
 webClips.set(file,task)
 return task
}
let webTake=-1,webDeadline=0,webVoiceReady=false,webRadioId=0
function webPicture(i){
 const id=prologue.scenes[i][0]
 return i>=31?6:id<8?id>>2:id===17?2:-1
}
function webScene(i){
 const img=reels[webPicture(i)]
 if(img&&!img.src)img.src=prologue.art[webPicture(i)]
 if(opts.sound&&opts.voice)return webClip(prologue.audio,i)
 return Promise.resolve(true)
}
function webWait(){
 if(webTake!==take){
  webTake=take;webDeadline=performance.now()+4500;webVoiceReady=false
  const index=take,photo=reels[webPicture(index)]
  const sound=webScene(index)
  const picture=photo&&!photo.complete?new Promise(done=>{
   photo.addEventListener('load',done,{once:true});photo.addEventListener('error',done,{once:true})
  }):Promise.resolve()
  Promise.all([sound,picture]).then(()=>{
   if(webTake===index){
    webVoiceReady=true
    if(mode==='film'&&take===index&&spoken!==index)updateFilm()
   }
  })
  const next=reel[reel.indexOf(take)+1]
  if(next!=null)webScene(next)
 }
 const img=reels[webPicture(take)]
 if((!webVoiceReady||img&&!img.complete)&&performance.now()<webDeadline){
  if(age<.6)age=min(age,.29)
  return true
 }
 return false
}
function webRadio(i,replay){
 if(!prologue.calls[i].endsWith('.json'))return false
 const id=webRadioId,t=performance.now()
 webClip(prologue.calls,i).then(ok=>{
  if(ok&&id===webRadioId&&mode==='flight'&&performance.now()-t<2200)replay((performance.now()-t)/1000)
 })
 return true
}
function webWarmCalls(first,end){
 if(opts.sound&&opts.crew)for(let i=first;i<end;i++)webClip(prologue.calls,i)
}

const assets=window.squadronData.assets,portrait=null;
// Simulation. Distance is scenic, not a reconstruction of historical tracks.
// All interaction windows are fictional. The historical outcomes are scripted.
const $=id=>document.getElementById(id),D=Math.PI/180,TAU=Math.PI*2,{min,max,abs,sin,cos}=Math,
 clamp=(v,a,b)=>min(b,max(a,v)),mix=(a,b,f)=>a+(b-a)*f,wrap=a=>(a+3600)%360,diff=(a,b)=>wrap(a-b+180)-180,
 bearing=a=>String(Math.round(wrap(a))%360).padStart(3,'0')+'°', clock=s=>[Math.floor(s/60),Math.floor(s%60)].map(x=>String(x).padStart(2,'0')).join(':')
const defaults={up:'KeyS',down:'KeyW',left:'KeyA',right:'KeyD',port:'KeyQ',star:'KeyE',more:'ShiftLeft',less:'KeyZ',act:'Space',watch:'KeyT',pause:'Escape',help:'KeyH'}
let opts={quality:'auto',pace:'short',sound:true,voice:true,crew:true,captions:true,large:false,calm:false,assist:true,keys:{...defaults},pads:{act:0,watch:2,pause:9,left:14,right:15,port:6,star:7,help:3,more:5,less:4,up:12,down:13}},unlocked=false
try{Object.assign(opts,JSON.parse(localStorage.ssPrefs||'{}'));unlocked=localStorage.ssNext==='yes'}catch{}
if(opts.keys.less==='ControlLeft'&&!Object.values(opts.keys).includes('KeyZ'))opts.keys.less='KeyZ'
function persist(){try{localStorage.ssPrefs=JSON.stringify(opts);if(unlocked)localStorage.ssNext='yes'}catch{}}
let rollTime=0,landingTime=0
let mode='menu',previous='',level=0,st=0,age=0,time=0,alt,speed,roll,pitch,power,x,dist,heading,setCourse,course,run,leg,elapsed,timer,ticking,
damage,held,launched,attempt,identified,contact,travel,stageTime,hit,warning,pass,closest,navMiss,fuel,landing,fade,near,bump=0,look=0,lookY=0,
keys={},pad={},axes=[],pointerX=0,pointerY=0,steering=false,looking=false,tip='',note='',noteUntil=0,manual=false,threat=0,threatAge=0,attackIn=0,missed=0,pausedTest=false
const chapters=[['Flight deck','Dead reckoning','The contact','Bismarck','Find Victorious','Night landing'],['Manston','The crossing','Fighter cover','The first three','The screen','The last approach']]
function key(a){return opts.keys[a].replace('Key','').replace('Left','').replace('Right','').replace('Control','Ctrl').replace('Arrow','').toUpperCase()}
function pressed(a){return +(keys[opts.keys[a]]||pad[a]||false)}
function cue(s,duration=3){note=s;noteUntil=age+duration}
function observer(){return level?st>0&&st<=3:[1,2,4].includes(st)}
function nav(){return level?st===1||st===2:st===1||st===4}
function startMission(l){level=l;damage=0;held=true;launched=false;attempt=1;closest=99999;stage(0)}
function stage(i){
 resetSkies();rollTime=landingTime=0;st=i;mode='flight';clearUI();resetInput();time=Math.max(0,time)
 age=elapsed=timer=travel=leg=navMiss=0;attackIn=6;threat=threatAge=missed=0;near=0;bump=0
 note=tip='';noteUntil=0;ticking=identified=contact=pass=landing=hit=false;manual=true
 if(!level){damage=0;if(st<=3)launched=false}
 x=roll=pitch=look=lookY=0;alt=level?52:145;speed=88;power=.72;dist=2400
 const full=opts.pace==='long'
 stageTime=(level?(full?[62,192,174,56,155,137]:[12,10,23,12,34,37]):(full?[30,210,65,90,145,58]:[12,9,12,34,8,26]))[i]
 fuel=stageTime+90
 course=(level?[[125],[145],[145],[135],[135],[135]]:[[210],[235],[235,240],[240],[45],[45]])[i]
 heading=setCourse=i===0?course[0]:[0,level?125:210,level?145:235,level?135:240,level?135:45,level?135:45][i]
 if(i===0){alt=speed=power=0;dist=level?550:175}
 if(i===3&&!level){alt=175;dist=stageTime*43;run=dist}
 if(level&&i>=4){dist=run=stageTime*42;alt=60}
 if(i===5&&!level){alt=150;dist=run=stageTime*37;x=attempt===1?34:attempt===2?-21:10;speed=77;power=.52}
 if(nav())cue(i===4?'Beacon silent. Watch for the carrier lights.':i===2?'Watch for fighters. Q calls left, E calls right.':'Click '+bearing(course[0])+' on the compass rim to set your course.',3)
 if(i===4&&level)cue('Pilot’s seat. Fly through the screen.',4)
 if(i===5&&level)cue('The engine is losing power.',3)
 if(i===5&&!level)cue('Pilot’s seat. Follow the deck lights.',3)
 if(i===3&&!level)cue('Pilot’s seat. Descend towards the swell.',3)
}
function resetInput(){mouseFire=false;keys={};pad={};steering=looking=false;pointerX=pointerY=0}
function action(a){
 if(mode==='menu'&&a==='act'){startBriefing();return}
 if(a==='pause'){pause();return}
 if(mode==='film'&&a==='act'){finishFilm();return}
 if(mode==='card'&&a==='act'){$('mainAction')?.click();return}
 if(mode!=='flight')return
 if(a==='help'){pause(true);return}
 if(timing&&a==='act'){playTiming();return}
 if(arcade||fall)return
 if(a==='watch'&&observer()){if(!ticking)timer=0;ticking=!ticking;return}
 if(a!=='act')return
 if(st===2&&!level){
   if(contact){identified=true;contact=false;leg=1;cue('Neutral ship. Turn away to '+bearing(course[1]),4);clickSound()}
   else cue(identified?'Follow the second bearing.':'Wait for a clear contact.')
 }else if(level&&st===2&&threat){respond(threat)}
 else if((level?st===5:st===3)&&!launched){
   if(near===2){launched=true;pass=0;hit=!level&&abs(x)<32;clickSound();bump=.18;cue(level?'The ships turn. The wake passes clear.':'Away. Hold steady.',3)}
   else if(!level&&near===1)fail('The wake breaks up','Wait for the brass indicator to read READY. Keep the aircraft steady.')
   else cue(near?'Steady the aircraft.':'Hold until the final approach.',2)
 }
}
function respond(side){
 if(threat&&side===threat){cue(side<0?'Port side called.':'Starboard called.',2);threat=0;clickSound();attackIn=7}
}
function lose(){closest=min(closest,max(0,dist+(st===4?(opts.pace==='long'?137:42)*42:0)));mode='water';age=0;clearUI();resetInput()}
function landingMiss(){
 if(attempt>=3){attempt=1;fail('Ditching drill','The crew is safe. Try the night approach again.');return}
 attempt++;fail('Wave off','Go around for approach '+attempt+' of 3. Line up with the centre lights and descend gently.')
}
function update(dt){
 time+=dt;age+=dt;bump=max(0,bump-dt);tip=''
 if(mode==='film'){updateFilm();return}
 if(mode==='water'){if(age>5){mode='epilogue';age=0;stopVoice()}return}
 if(mode==='epilogue'){if(age>51)rollEnd();return}
 if(mode!=='flight')return
 let steer=clamp(pressed('right')-pressed('left')+pressed('star')*.53-pressed('port')*.53+(axes[0]||0)+pointerX,-1,1),
 lift=clamp(pressed('up')-pressed('down')+(axes[1]||0)+pointerY,-1,1), throttle=pressed('more')-pressed('less')-(axes[3]||0)
 if(!looking){look=mix(look,(axes[2]||0)*.92,dt*5);lookY=mix(lookY,0,dt*5)}
 if(meridian){merStep(dt,steer,lift,throttle);return}
 if(dash){dashStep(dt,steer,lift,throttle);return}
 if(forming&&fall){formationFall(dt);return}
 if(forming){formationStep(dt,steer,lift,throttle);return}
 if(timing){timingStep(dt);return}
 if(fall){fallStep(dt);return}
 if(arcade){strikeStep(dt,steer,lift,throttle);return}
 if(ticking)timer+=dt
 if(st===0&&speed<1&&power===0&&throttle<=0){age=0;tip='Hold '+key('more')+' to open the throttle';return}
 if(st===0)rollTime+=dt
 if(landing){
  landingTime+=dt;speed=max(0,speed-dt*38);dist-=speed*.51*dt;power=0;alt=mix(alt,0,dt*4);roll*=.93;pitch*=.94
  tip='Wheels down   ·   Aboard Victorious'
  if(landingTime>=3.4){unlocked=true;persist();victory()}return
 }
 if(!level&&(fuel-=dt)<=0){fail('Fuel exhausted','Fly the plotted courses to conserve fuel.');return}
 if(observer()){
  const target=course[leg],err=diff(target,setCourse)
  if(level&&st===2&&(pressed('port')||pressed('star')))steer=pressed('right')-pressed('left')
  if(steer)setCourse=wrap(setCourse+steer*52*dt)
  else if(abs(err)<4)setCourse=target
  let turn=clamp(diff(setCourse,heading),-16,16)
  heading=wrap(heading+turn*dt);roll=mix(roll,turn*.72,dt*2)
  let aligned=abs(diff(target,heading))<8
  alt=mix(alt,(level?50:st===4?150:200)+sin(time)*4,dt*.6)
  if(nav()){
    if(aligned){elapsed+=dt;navMiss=max(0,navMiss-dt)}
    else{navMiss+=dt;if(navMiss>13)held=false}
    tip='Steer '+bearing(target)+'   ·   '+key('left')+' / '+key('right')+' or click the compass'
    if(aligned)tip='On course   ·   '+clock(max(0,stageTime/course.length-elapsed))+' remaining'+(st!==2&&stageTime/course.length-elapsed>5?'   ·   '+key('more')+' fast forward':'')
    if(elapsed>=stageTime/course.length){if(++leg===course.length){stage(st+1);return}elapsed=timer=0;clickSound();cue('New course   '+bearing(course[leg]))}
    if(level&&st===2){
     if(!threat&&(attackIn-=dt)<=0){threat=(missed++%3===1)?1:-1;threatAge=0;burst(.25,.18,threat)}
     if(threat){
      threatAge+=dt;tip=(threat<0?'Fighter left   ·   '+key('port'):'Fighter right   ·   '+key('star'))+' to call out'
      if(pressed(threat<0?'port':'star'))respond(threat)
      else if(threatAge>4.6){damage=min(.44,damage+.105);held=false;threat=0;attackIn=6;impact()}
     }
    }
    if(st===4)dist=300+(stageTime-(leg*stageTime/course.length+elapsed))*45
  }else if(!level){
    if(aligned)elapsed+=dt
    dist=max(325,1375-elapsed*144)
    if(!identified&&elapsed>stageTime*.34&&!contact){contact=true;clickSound()}
    if(contact)tip=key('act')+'   Identify the first contact'
    else tip=aligned?'Watch the green scope for a contact.':'Click '+bearing(target)+' on the compass rim'
    if(identified&&elapsed>stageTime*.83&&aligned){stage(3);return}
  }else{
   tip='Watch the first sub-flight ahead'
   if(age>stageTime*.56&&age-dt<=stageTime*.56)burst(1,.38,0)
   if(age>=stageTime){stage(4);return}
  }
  travel+=dt*45;return
 }
 power=clamp(power+throttle*dt*.46,0,1)
 speed=mix(speed,(power?40+power*66:0)-damage*13,dt*(st===0?.65:.48))
 const assist=opts.assist,land=st===5&&!level
 if(st===0){
   if(alt===0)dist-=speed*dt*.43
   else dist-=speed*dt*.49
   if(speed<53&&alt===0){tip='Hold '+key('more')+' for take-off   ·   '+key('port')+' / '+key('star')+' rudder';x+=steer*dt*5;return}
   tip=key('up')+' climb   ·   '+key('down')+' descend   ·   '+key('left')+' / '+key('right')+' bank'
   if(alt===0&&lift<=0&&(!assist||dist>50)){if(dist<0){fail('Take-off drill','Raise the nose as the aircraft gathers speed.');return}return}
   if(alt===0){alt=1;elapsed=age;cue('Airborne. Keep climbing.',2)}
   if(age-elapsed>stageTime*.48&&alt>35){
    if(!level||age-elapsed>stageTime){stage(1);return}
    tip='Circle over Manston   ·   Waiting for the escort'
   }
 }
 let targetAlt=st===0?100:land?clamp(dist*.097+1.6,3,150):58
 const trim=assist?clamp((targetAlt-alt)*(land?.32:.18),-10,10):0
 pitch=mix(pitch,lift*19+(lift?0:trim)-max(0,49-speed)*.8,dt*2.7)
 roll=mix(roll,steer*(land?19:32)+(st===0&&level&&age-elapsed>stageTime*.48?14:0)+sin(time*2.4)*(.45+damage*2),dt*(2.8-damage))
 alt=clamp(alt+pitch*dt,-2,420)
 x+=dt*(roll*.62+(pressed('star')-pressed('port'))*5+sin(time*.9)*1.3-(assist&&!steer?x*(land?(abs(x)<13?.15:.004):.085):0))
 heading=wrap(course[0]+roll*.4+x*.05)
 travel+=dt*speed*.51
 if(alt<2&&st!==0){if(land)landingMiss();else beginFall('You hit the water. Use '+key('up')+' to climb.');return}
 if(st===0){if(alt<=0){fail('Take-off drill','Keep climbing until the formation takes over.');return}return}
 dist-=dt*max(25,speed*.51)
 if(land){
   tip=abs(x)>12?(x>0?key('left')+'   Bank left towards the lights':key('right')+'   Bank right towards the lights'):alt>targetAlt+16?'Ease the nose down':alt<targetAlt-16?'Raise the nose':'Hold the approach'
   if(dist<0){if(abs(x)<17&&alt<32&&abs(roll)<15&&speed<98){landing=true;bump=.19;burst(.65,.5,0,0)}else landingMiss()}return
 }
 updateEncounter(dt)
 if(fall)return
 // Walls of spray cross the flight path in a rhythm. Banking clear protects the fabric.
 const interval=level?6.8:8.8
 let phase=age%interval
 if(phase<dt&&age>1){warning=[0,-18,15,0,23,-23,0][(Math.floor(age/interval)-1)%7];burst(.7,.29,warning/50)}
 if(phase>4.1&&phase-dt<=4.1&&age>interval&&abs(x-warning)<17&&alt<105){
    impact();damage+=level?.135:.25;cue('Fabric torn. Keep flying.',2)
 }
 if(phase<4.1&&age>interval&&abs(x-warning)<17&&alt<105)tip=(x<=warning?'Bank left':'Bank right')+'   ·   Clear the spray'
 else tip=alt>95?'Descend towards the waves':abs(x)>42?'Ease back towards the formation':'Hold low and watch the sea'
 near=dist<min(520,run*.4)?(abs(roll)<14&&alt<95&&abs(x)<65&&speed<101?2:1):0
 if(level){
  damage+=dt*(st===4?.24:.54)/stageTime
  if(abs(x)>85||alt>125){held=false;damage+=.025*dt}
  if(damage>=1||dist<45&&st===5){beginFall('');return}
  if(st===4&&dist<0){stage(5);return}
 }else if(damage>=1){beginFall('Bank away from the spray and passing aircraft.');return}
 if(near&&(!level||st===5)&&!launched)tip=near===2?key('act')+'   Release':abs(x)>=65?(x>0?'Steer left':'Steer right'):alt>=95?'Lower the nose':speed>=101?'Reduce throttle':'Level the wings'
 if(launched){pass+=dt;tip='';if(!level&&pass>5){stage(4);return}}
 if(!level&&dist<100&&!launched)fail('The ship slips away','Watch the panel for READY, then press '+key('act')+'.')
}

// Three.js scene and procedural Atlantic. All assets are embedded in the page.
const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(59,1,.2,13000),
 renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'}),
 env=new T.HemisphereLight(0xdce8ff,0x737774,1.35),sun=new T.DirectionalLight(0xffe5bf,2.3)
scene.add(env,sun);sun.position.set(500,300,-180)
scene.fog=new T.FogExp2(0x859298,.00095)
let W,H,viewScale,autoQuality='medium',models={},pool={},used={},prevSt=-1
function resize(){
 W=innerWidth;H=innerHeight;viewScale=min(W/1280,H/720)
 const ratio=min(devicePixelRatio,1920/W)*({low:.58,medium:.81,high:1,auto:{low:.58,medium:.81,high:1}[autoQuality]}[opts.quality])
 renderer.setPixelRatio(ratio);renderer.setSize(W,H,false)
 camera.aspect=W/H;camera.updateProjectionMatrix()
 const f=min(devicePixelRatio,1.5);$('glass').width=W*f;$('glass').height=H*f;ctx.setTransform(f,0,0,f,0,0)
}
function model(name){
 if(models[name])return models[name]
 const bytes=Uint8Array.from(atob(assets[name]),c=>c.charCodeAt(0)),n=new DataView(bytes.buffer).getUint32(12,true),
 gl=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+n))),group=new T.Group()
 function array(id){let a=gl.accessors[id],v=gl.bufferViews[a.bufferView],ctor=({5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array})[a.componentType]
 return new ctor(bytes.buffer,28+n+(v.byteOffset||0)+(a.byteOffset||0),a.count*(a.type==='VEC3'?3:1))}
 for(let node of gl.nodes)for(let p of gl.meshes[node.mesh].primitives){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(array(p.attributes.POSITION),3))
 g.setAttribute('normal',new T.BufferAttribute(array(p.attributes.NORMAL),3));g.setIndex(new T.BufferAttribute(array(p.indices),1))
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:parseInt(gl.materials[p.material].name,16),roughness:.78,metalness:.12,side:T.DoubleSide}))
 if(p.attributes.COLOR_0!=null){
   g.setAttribute('color',new T.BufferAttribute(array(p.attributes.COLOR_0),3));m.material.vertexColors=true
 }
 m.name=node.name;group.add(m)
 if(/^(Snow|Strip|Deck|Flight deck)$/i.test(m.name))addSurface(m,m.name.toLowerCase())
 }
 if(name==='Bf109'||name==='Fw190')fighterPaint(group,name==='Bf109'?9.9:10.5)
 if(name==='Swordfish'){detailSwordfish(group);group.add(buildAircrew())}
 models[name]=group;return group
}

// Build high-contrast identification paint once per model, before cloning.
// Crosses wrap over each wing and down both sides of the tapering fuselage.
function fighterPaint(group,span){
 const paints=[[],[],[]]
 function patch(shape,ink,l,b,r,t,n=1){
  const pts=paints[ink]
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const x=mix(l,r,i/n),y=mix(b,t,j/n),x2=mix(l,r,(i+1)/n),y2=mix(b,t,(j+1)/n)
   const a=shape(x,y,ink),c=shape(x2,y2,ink)
   pts.push(...a,...shape(x2,y,ink),...c,...a,...c,...shape(x,y2,ink))
  }
 }
 function badge(surface){
  for(const ink of [0,1]){
   const a=ink?.22:.44
   patch(surface,ink,-1,-a,1,a,6)
   patch(surface,ink,-a,-1,a,-a,4)
   patch(surface,ink,-a,a,a,1,4)
  }
 }
 for(let side of [-1,1]){
  for(let face of [-1,1])badge((p,q,i)=>{
   const f=.606+p*1.49/span,depth=2.18*Math.sqrt(1-.99*f*f)
   const y=-.38+f*.35+face*((face>0?.079:.029)*depth+.012+i*.012)
   return [side*span*f/2,y,-1.19+.34*f+q*.407*depth]
  })
  badge((p,q,i)=>{
   const z=1.89+p*.64
   return [side*((.405-(z-1.89)*.091)*Math.sqrt(1-q*q*.62)+.036+i*.014),.154+q*.39,z]
  })
  badge((p,q,i)=>[side*(.055+i*.01),1.02+q*.445,4.707+p*.423])
 }
 // A recognition band remains readable when a plane turns edge-on.
 patch((p,q)=>[(.265-.046*q)*sin(p),.213+(.361-.044*q)*cos(p),3.39+.29*q],2,0,-1,TAU,1,16)
 paints.forEach((points,i)=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  const m=new T.Mesh(g,new T.MeshBasicMaterial({color:[0xfff9e5,0x070909,0xf2bb3b][i],side:T.DoubleSide}))
  m.name='Insignia'+i
  group.add(m)
 })
}

function place(name,X,Y,Z,ry=0,rz=0,s=1){
 let list=pool[name]??=[],i=used[name]||0;used[name]=i+1
 if(!list[i]){let m=model(name).clone();scene.add(m);list.push(m)}
 let m=list[i];m.visible=true;m.position.set(X,Y,Z);m.rotation.set(0,ry,rz);m.scale.setScalar(s)
 if(m.isGroup){
  const plane=['Bf109','Fw190','Spitfire','Swordfish'].includes(name)
  const d=m.position.distanceTo(camera.position)/(plane?1:5)
  const detail=d<100?2:d<245?1:0
  if(m.userData.detail!==detail){
    for(let part of m.children){
     const minDetail=/^(Rigging|Stanchions|Lines|Windows|Portholes|Wires|Roundel|Boats)/.test(part.name)?2:/^(Gallery|Propeller|Struts|Funnel|Gear|Wheels|Hub)/.test(part.name)?1:0
     part.visible=part.name==='Aircrew'?detail===2:part.name==='Crew'&&name==='Swordfish'?detail!==2:detail>=minDetail
    }
    m.userData.detail=detail
  }
  if(name==='Swordfish'&&detail===2)poseAircrew(m,i,d)
  if(name==='Swordfish'){
    const blur=m.disc??=m.getObjectByName('Airscrew blur')
    blur.visible=!!detail;blur.rotation.z=time*42
    m.getObjectByName('Propeller').visible=false
  }else if(plane&&detail){let prop=m.getObjectByName('Propeller');if(prop)prop.rotation.z=time*42}
 }
 return m
}
// Build a seamless multi-scale field once. RG carries gradients, B carries
// height and A is uncorrelated grain for cirrus, white water and wet timber.
function atlanticField(){
 const size=512,stride=size-1,arr=new Float32Array(size*size),bytes=new Uint8Array(size*size*4)
 let seed=791,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let span=64;span>=1;span>>=1){
  let n=size/span,b=n-1,nodes=Float32Array.from({length:n*n},()=>rand()-.5)
  for(let j=0;j<size;j++){
   let y=Math.floor(j/span),v=j/span-y;v*=v*(3-2*v)
   for(let i=0;i<size;i++){
    let x=Math.floor(i/span),u=i/span-x;u*=u*(3-2*u)
    let x1=(x+1)&b,k=y*n,l=((y+1)&b)*n
    arr[j*size+i]+=mix(mix(nodes[k+x],nodes[k+x1],u),mix(nodes[l+x],nodes[l+x1],u),v)*Math.pow(span/64,.72)
   }
  }
 }
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  let k=j*size+i
  bytes[4*k]=clamp(128+1350*(arr[j*size+((i+1)&stride)]-arr[j*size+((i-1)&stride)]),0,255)
  bytes[4*k+1]=clamp(128+1350*(arr[((j+1)&stride)*size+i]-arr[((j-1)&stride)*size+i]),0,255)
  bytes[4*k+2]=clamp(128+arr[k]*182,0,255)
  bytes[4*k+3]=rand()*255
 }
 const field=new T.DataTexture(bytes,size,size)
 field.wrapS=field.wrapT=T.RepeatWrapping;field.magFilter=T.LinearFilter
 field.minFilter=T.LinearMipmapLinearFilter;field.generateMipmaps=true;field.needsUpdate=true
 return field
}
const noise=atlanticField()
const uni={wash:{value:new T.Vector4()},fire:{value:0},N:{value:noise},M:{value:camera.matrixWorld},F:{value:new T.Vector2()},tm:{value:0},pos:{value:new T.Vector3()},day:{value:0},night:{value:0},land:{value:0},hull:{value:new T.Vector4()},sunDir:{value:new T.Vector3(.32,.061,-.945).normalize()}}
const weatherGLSL=`
 uniform sampler2D N;uniform vec3 pos,sunDir;uniform vec2 F;uniform mat4 M;uniform vec4 hull,wash;
 uniform float tm,day,night,land,fire;
 float sq(float a){return a*a;}
 vec3 horizon(vec3 r){
   vec3 haze=mix(vec3(.60,.65,.677),vec3(.787,.826,.837),day)*(1.-.58*night);
   return haze+vec3(.35,.11,-.03)*(1.-day)*exp(-sq((r.x-.32)*1.9))*(1.-.88*night);
 }
 float grain(){return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
`
const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:uni,depthWrite:false,depthTest:false,
 vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(v,1.,1.);}',
 fragmentShader:weatherGLSL+`
 varying vec2 v;
 float density(vec2 uv){
  vec2 warp=texture2D(N,uv*.64).ba;warp.y=texture2D(N,uv*.5+.24).b;
  uv+=(warp-.5)*.145;
  mat2 r=mat2(.6,.8,-.8,.6);
  return texture2D(N,uv).b*.55+texture2D(N,r*uv*2.35).b*.26+texture2D(N,uv*6.5).b*.13+texture2D(N,r*uv*15.).b*.06;
 }
 void main(){
   vec3 r=normalize(mat3(M)*vec3(v*F,-1.));
   float h=max(.0,r.y),glow=length(r-sunDir);
   float dusk=(1.-day)*(1.-night*.90);
   vec3 haze=horizon(r);
   vec3 zen=mix(vec3(.054,.145,.23),vec3(.25,.365,.437),day)*(1.-night*.83);
   vec3 air=mix(haze,zen,1.-exp(-h*3.45));
   vec3 gold=vec3(1.,.60,.265)*dusk;
   air+=gold*(.38*exp(-glow*3.6)+.59*exp(-glow*13.));
   // The distant stratus sheet and lower scud drift at different heights.
   vec2 uv=r.xz/(h+.19)*.244+vec2(.36,.61)+pos.xz*.000076+tm*vec2(.0021,.00027);
   float overcast=density(uv);
   float lower=density(uv*1.8+vec2(.63,tm*.0017));
   float optical=overcast*.96+lower*.37-.20*exp(-sq((h-.063)*17.))*(1.-day);
   float cloud=smoothstep(.37,.74,optical)*smoothstep(.0,.14,h);
   float edge=exp(-sq((optical-.49)*6.4));
   float relief=texture2D(N,uv+vec2(.012,.01)).b-texture2D(N,uv).b;
   vec3 shade=mix(vec3(.09,.153,.199),vec3(.31,.396,.439),day)*(1.-night*.84);
   shade+=(.19*(.68-optical)+.21*relief+.13*(.54-lower))*(1.-night*.75);
   shade+=gold*(edge*.31+.08)*exp(-glow*2.2);
   vec3 col=mix(air,shade,cloud);
   col+=vec3(.98,.86,.63)*(1.-cloud)*dusk*(.79*(1.-smoothstep(.015,.019,glow))+.3*exp(-glow*24.));
   col=mix(haze,col,smoothstep(.0,.026,h));
   if(land>.5&&r.y<.014){
     float ridge=.003+.015*texture2D(N,vec2(r.x*6.,.23)).b;
     col=mix(col,vec3(.46,.54,.566),.6*smoothstep(.0,.005,ridge-r.y));
   }
   gl_FragColor=vec4(col+(grain()-.5)*.017,1.);
 }`}))
sky.frustumCulled=false;sky.renderOrder=-999;scene.add(sky)
// Camera-centred concentric grid. The closest waves are actual displaced
// geometry and share the same world coordinates as the smaller normal layers.
function oceanGrid(){
 const mesh=new T.PlaneGeometry(2,2,320,166),p=mesh.attributes.position
 for(let k=0;k<p.count;k++){
  let a=p.getX(k)*Math.PI,r=8*(Math.exp((1-p.getY(k))*3.45)-1)
  p.setXYZ(k,r*sin(a),0,r*cos(a))
 }
 const water=new T.Mesh(mesh,new T.ShaderMaterial({uniforms:uni,side:T.DoubleSide,
 vertexShader:`
 uniform float tm;uniform vec3 pos;
 varying vec3 slope,worldPoint;varying vec2 uvSea;
 void swell(vec2 dir,float speed,float amplitude){
   float a=dot(uvSea,dir)+tm*speed;
   slope.xy+=dir*amplitude*cos(a);slope.z+=sin(a)*amplitude;
 }
 void main(){
   uvSea=pos.xz+position.xz;
   float d=length(position.xz);
   float a=smoothstep(.0,5.,pos.y)*(1.-smoothstep(550.,2500.,d));
   float b=a*(1.-smoothstep(75.,380.,d));
   slope=vec3(0.);
   swell(vec2(.049,.094),1.03,1.23*a);
   swell(vec2(.117,-.10),1.24,.68*a);
   swell(vec2(-.073,.239),1.56,.59*a);
   swell(vec2(.202,.307),1.88,.28*b);
   swell(vec2(-.385,.351),2.25,.17*b);
   worldPoint=vec3(cameraPosition.x+position.x,slope.z+.123*slope.z*slope.z,cameraPosition.z+position.z);
   gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
 }`,
 fragmentShader:weatherGLSL+`
 varying vec3 slope,worldPoint;varying vec2 uvSea;
 void main(){
  vec3 view=worldPoint-cameraPosition;float d=length(view);vec3 r=view/d;vec3 haze=horizon(r);
  vec2 q=uvSea;
  vec4 a=texture2D(N,q*vec2(.0045,.009)+vec2(.0,.014)*tm);
  mat2 rot=mat2(.8,.6,-.6,.8);
  vec4 b=texture2D(N,rot*q*vec2(.021,.039)-vec2(.013,.023)*tm+.044*a.b);
  vec4 c=texture2D(N,q*vec2(.074,.15)+vec2(.017,.052)*tm+.021*b.b);
  vec2 disturbance=slope.xy+vec2(.14,.24)*(a.rg-.5)+(.19*(b.rg-.5)+.10*(c.rg-.5));
  vec3 normal=normalize(vec3(-disturbance.x,1.,-disturbance.y));
  vec3 refl=reflect(r,normal);
  float fresnel=.14+.86*pow(1.-clamp(dot(-r,normal),0.,1.),4.);
  float gleam=length(refl-sunDir),dusk=(1.-day)*(1.-.90*night);
  vec3 reflected=mix(haze,mix(vec3(.102,.168,.235),vec3(.32,.397,.45),day)*(1.-night*.76),smoothstep(.0,.56,abs(refl.y)));
  float cloud=.64+.28*a.b+.14*b.b;
  vec3 base=mix(vec3(.018,.086,.124),vec3(.052,.174,.23),day)*(1.-.66*night);
  vec3 col=mix(base,reflected*cloud,.85*fresnel);
  col+=vec3(.015,.065,.079)*max(0.,slope.z+.44)*(1.-night*.7);
  col+=vec3(1.,.58,.28)*dusk*(1.6*exp(-gleam*25.)+.33*exp(-gleam*6.))*cloud;
  // Foam breaks at crests and runs out past the stern of the moving ship.
  float foam=smoothstep(1.59,2.69,slope.z*.57+a.b*.75+b.b*.83+c.b*.41);
  if(wash.w>0.){
    vec2 offset=worldPoint.xz-wash.xy;
    float D=length(offset);
    float white=texture2D(N,offset*.109+vec2(tm*.031,.0)).r*.53+texture2D(N,offset*.45-tm*.08).b*.47;
    float ring=1.-smoothstep(.15,1.75,abs(D-wash.z+2.*(white-.5)));
    float tidal=(1.-smoothstep(1.,wash.z+2.,D))*.72;
    foam+=wash.w*(ring+tidal)*smoothstep(.35,.71,white)*1.75;
  }
  if(hull.w>.0){
   vec2 rel=worldPoint.xz-hull.xy;
   vec2 axis=vec2(sin(hull.z),cos(hull.z));
   float along=dot(rel,axis),side=abs(dot(rel,vec2(axis.y,-axis.x)));
   // Orange light scattered over the facing wavelets, fading as the ship sinks.
   if(fire>.001){
    float lane=(worldPoint.x-hull.x)-(pos.x-hull.x)*rel.y/max(1.,-hull.y);
    float lit=exp(-abs(lane+18.*(c.b-.5))/(12.+37.*min(fire,1.)))*exp(-abs(rel.y)*.0056);
    col+=vec3(1.,.314,.048)*lit*fire*smoothstep(.35,.89,.31*a.b+.48*b.b+.36*c.b);
   }
   float dr=along+hull.w;
   float spread=clamp(dr*.18,.0,18.)+max(.0,dr-80.)*.126;
   float wake=exp(-sq((side-spread+8.*(a.b-.5))/(4.+max(0.,dr*.019))));
   float churn=exp(-sq(side/(14.+max(0.,dr*.045))))*smoothstep(.0,75.,dr-1.45*hull.w);
   foam+=max(wake,churn)*clamp(1.-.00148*dr,0.,1.)*smoothstep(-8.,10.,dr)*(b.b+c.b*.65);
   col*=1.-.58*exp(-sq(side/31.))*(1.-smoothstep(.76,1.12,abs(along)/hull.w));
  }
  col=mix(col,vec3(.82,.866,.85)*(.78+.23*c.b)*(1.-night*.56),clamp(foam,0.,1.));
  col=mix(col,haze,1.-exp(-d*.00137));
  gl_FragColor=vec4(col+(grain()-.5)*.015,1.);
 }`}))
 water.frustumCulled=false;water.renderOrder=-998;return water
}
const waves3d=oceanGrid();scene.add(waves3d)
// Texture projected onto horizontal surfaces from their actual mesh coordinates.
const grainMaps={}
function addSurface(m,kind){
 const isDeck=kind.includes('deck')
 if(!grainMaps[kind]){
   const c=document.createElement('canvas');c.width=c.height=512
   const g=c.getContext('2d'),field=noise.image.data,img=g.createImageData(512,512)
   for(let k=0;k<512*512;k++){
     let v=145+field[k*4+2]*.29+field[k*4+3]*.21
     if(kind==='strip')v-=Math.pow(Math.sin(k%512/512*Math.PI*4),16)*32
     if(isDeck)v-=k%8===0?50:14*Math.sin(Math.floor((k%512)/8)*8)
     for(let i=0;i<3;i++)img.data[k*4+i]=v
     img.data[k*4+3]=255
   }
   g.putImageData(img,0,0);let tex=new T.CanvasTexture(c)
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;grainMaps[kind]=tex
 }
 let p=m.geometry.attributes.position,uv=new Float32Array(p.count*2),tile=isDeck?18:48
 for(let i=0;i<p.count;i++){
   uv[2*i]=p.getX(i)/tile;uv[2*i+1]=p.getZ(i)/tile
 }
 m.geometry.setAttribute('uv',new T.BufferAttribute(uv,2));m.material.map=grainMaps[kind]
}
function world(){
 uni.wash.value.w=0
 const cine=mode==='film',ended=mode==='water'||mode==='epilogue',i=cine?0:st,t=time,
 actionView=typeof arcade!=='undefined'&&arcade,night=!level?(i>=4?1:i===3?(actionView?.20:.48):.07):0,ground=level&&i===0,
 deck=14.48+sin(t*.85)*.65,deckZ=i===0?113-dist:-dist-113,
 floor=i===0&&!level?deck:!level&&i===5?14.5:0
 for(let list of Object.values(pool))for(let obj of list)obj.visible=false
 used={}
 let Y=2.35+floor+alt*.305,XX=x,Z=0
 if(ended){Y=1;XX=0}
 let bank=roll*D,p=pitch*.006-.098,pan=-look-roll*.003
 let orbit=ground&&!cine?clamp((age-elapsed-5)*.35,0,1):0
 if(ground){pan-=orbit*(age-elapsed-5)*.17;XX+=orbit*180;Z-=min(400,travel)}
 if(cine){
  const a=clamp((65-age)/13,0,1)
  XX=-(20+cos(age*.23)*16)*a;Y+=a*(16+sin(age*.3)*4);Z=a*56;pan=-a*.34;p-=a*.16;bank=0
  if(!level&&age<39){XX=-177+(age-26)*6;Z=130;Y=36;pan=-Math.atan2(-XX,Z+60);p=-.12}
 }
 if(actionView){camera.fov=58+(speed-90)*.065;camera.updateProjectionMatrix();if(level&&!fall){pan*=.55;p=(dogfight()?-.058:-.125)+pitch*.0033;bank*=.69}}
 camera.position.set(XX,Y+sin(t*2.1)*.11+sin(t*39)*bump,Z)
 camera.rotation.set(ended?-.14:p+lookY+sin(t*1.52)*.004,ended?0:pan,ended?.02:-bank*.86,'YXZ')
 camera.updateMatrixWorld()
 uni.F.value.set(Math.tan(camera.fov*D*.5)*W/H,Math.tan(camera.fov*D*.5));uni.tm.value=t;uni.pos.value.set(XX,Y,Z-travel)
 uni.fire.value=timing?(detonation?2*max(0,1-detonation*.23):.22):forming?0:arcade?(detonation?2.15*max(0,1-detonation*.26):max(0,(1-shipHP/shipMax-.15))*(.91+.07*sin(time*8))):0
 uni.day.value=actionView&&level?.59:level;uni.night.value=night;uni.land.value=ground?1:0
 waves3d.visible=!ground;uni.hull.value.set(0,0,0,0)
 scene.fog.color.set(level?0xc4cdcd:night===1?0x485259:0x939fa4)
 scene.fog.density=actionView&&level?.00078:actionView&&(i===3||i===5)?.00054:.00081+night*.0003+(!ended&&observer()?.00068*(1+sin(age*.37)):0)
 env.intensity=level?1.81:1.48-night*.76;sun.intensity=level?1.55:2.51-night*1.87
 sun.color.set(level?0xffdeb6:0xffce95);sun.position.set(240,136,level?165:-384)
 hideSites();if(transportScene)transportScene.visible=false;if(harbour)harbour.visible=false;for(let o of deckExtras)if(o)o.visible=false
 if(actionView&&level)brestCamera()
 if(timing&&beat.result==='hit')timingFlyover()
 if(!ended){
 if(ground)place('Manston',0,0,0)
 if(!level&&(i===0||i===5||i===4&&dist<1100)){
   const z=i===4?-dist:deckZ;uni.hull.value.set(0,z,0,113)
   place('Victorious',0,deck-14.48,z,0,sin(t*.74)*.018)
   for(let s of [-1,1])for(let k=0;k<18;k++)light(s<0?'#ffb567':'#fff2bc',s*13,deck+.4,z+106-k*12,i===5?3.5:1.9)
 }
 if(i===0&&cine){cinematicLaunch(age/durations[take],deck)}else if(i===0){
  for(let k=0;k<(level?5:8);k++){
   let s=k%2?1:-1,j=k>>1,lead=max(0,rollTime-k*.41)
   let z=-36-j*32+(level?0:175-dist)-lead*lead*3.3
   place('Swordfish',s*(level?17:7.35),floor+2.08+max(0,-z-158)*.23,z)
  }
  if(cine&&age<63)place('Swordfish',0,floor+2.03,0)
  if(level&&((cine&&age>52&&age<64)||orbit))for(let k=0;k<10;k++)place('Spitfire',XX+(k%2?-1:1)*(20+14*(k>>1)),Y+19,Z-110+(k>>1)*14+sin(t)*10)
 }else{
   for(let plane of flightTraffic()){
     const {name,x,y,z,ry=0,rz=0,s=1}=plane
     const model=place(name,XX+x,Y+y,Z+z,ry,rz,s)
     if(plane.rx)model.rotation.x=plane.rx
     if(name==='Swordfish'&&z<-15){
       let side=x<0?-1:1
       light(side<0?'#ff825c':'#b5ffcb',XX+x+cos(ry)*side*6.7*s,Y+y+1.72*s+sin(rz)*side*6.7*s,Z+z,1.18*s)
     }
   }
   if(level&&i===3&&age/stageTime>.56&&age/stageTime<.69){
     let plume=place('spray',29,7,-141);plume.scale.set(16,17,1)
   }
 }
 if(i===2&&!level&&!identified){
   place('Merchant',-40,0,-dist,1.28)
   uni.hull.value.set(-40,-dist,1.28,51)
 }
 if(actionView&&level){renderRaid();drawTransport();drawSites()}
 if((!level&&i===3)||(!actionView&&level&&i===5)){
   let ob=shipPose()
   if(ob){
     place(level?'Gneisenau':'Bismarck',ob.x,ob.y,ob.z,ob.ry,ob.rz||0)
     uni.hull.value.set(ob.x,ob.z,ob.ry,level?117:125)
   }
 }
 if(level&&!actionView&&i>=3){
  let d=i===3?930-520*age/stageTime:dist
  if(i<=4)for(let k=0;k<12;k++){let z=-d-(i===4?run*(k/12-.88):k*53);place(k%2?'Eboat':'Destroyer',(k%2?1:-1)*(103+k*17),0,z,1.05)}
  if(i===5||i===4&&dist<1400)for(let k=0;k<3;k++)if(i!==5||k!==1)place(['Scharnhorst','Gneisenau','PrinzEugen'][k],(k-1)*307+(launched?pass*12:0),0,-d-(i===4?1100:0)-abs(k-1)*155,1.15-(launched?pass*.06:0))
 }
 if(!actionView&&((!level&&i===3)||(level&&i>=4))){
   const cycle=level?6.8:8.8,f=age%cycle
   if(age>cycle&&f<4.9){
    for(let k=0;k<7;k++){
    let h=(37+13*cos(k*1.8))*min(1,f*1.6)*min(1,(5.1-f)*.67),z=(f-4.1)*47+sin(k)*5
    let ob=place('spray',warning+cos(k*42)*f*2,h*.47,z)
    ob.scale.set(12+f*4,h*1.2,1)
    let o=place('mist',warning+cos(k*42)*f*3,4+sin(k)*3,z)
    o.scale.set(15+f*3,8+f*4,1)
    }
   }
   if(launched)for(let k=0;k<38;k++){let f=k/38;let o=place('foam',x*(1-f)-(level?pass*25:0)*f,.7,-dist*f*min(1,pass*.32),0,0,.88);o.scale.z=6}
   if(hit&&pass>3&&pass<4.7)light('#ffd894',0,10,-dist+19,35)
   if(!opts.calm&&sin(time*5)>.85)light('#ffc181',sin(time*2)*65,15,-dist+18,18)
 }
 }
 renderer.render(scene,camera)
}
models.foam=new T.Mesh(new T.SphereGeometry(1,7,5),new T.MeshBasicMaterial({color:0xe2e8e5,transparent:true,opacity:.48}))
// Generate soft, translucent plumes once so passing spray has depth at close range.
for(let name of ['spray','mist']){
 let a=document.createElement('canvas');a.width=256;a.height=512
 const g=a.getContext('2d')
 let seed=25,random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let j=0;j<1800;j++){
 let t=random(),r=(1+random()**3*28)*(name==='mist'?1.4:1-t*.71)
 let x=128+(random()+random()-1)*(name==='mist'?107:49+45*t)
 let y=name==='mist'?236+(random()+random()-1)*200:480-t*463
 let p=g.createRadialGradient(x,y,0,x,y,r)
 p.addColorStop(0,'rgba(215,228,230,'+((1-t*.76)*.32)+')');p.addColorStop(1,'#d5dede00')
 g.fillStyle=p;g.fillRect(x-r,y-r,r*2,r*2)
 }
 models[name]=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(a),transparent:true,depthWrite:false,opacity:name==='mist'?.41:.69}))
}
function light(c,x,y,z,size){
 if(!models[c]){
 let a=document.createElement('canvas');a.width=a.height=64;let g=a.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32)
 r.addColorStop(0,'white');r.addColorStop(.14,c);r.addColorStop(.36,c+'55');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(0,0,64,64)
 models[c]=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(a),transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
 }
 place(c,x,y,z,0,0,size)
}

// Swordfish visual upgrade. Built once, in metres, with a local paint atlas.
// Each formation member shares the same buffers and materials. The existing
// crew loader supplies the occupants of the three open cockpits.
function detailSwordfish(group){
 if(group.getObjectByName('Dope and linen'))return
 for(const child of group.children.slice())if(child.name!=='Crew')group.remove(child)
 const V=T.Vector3,TAU=Math.PI*2,{sin,cos,sqrt,abs,PI,pow}=Math
 const cp=document.createElement('canvas')
 cp.width=2048;cp.height=1536
 const c=cp.getContext('2d')
 let seed=8441
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function stripe(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function disc(x,y,r,color){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()}
 const blue='#25334a',red='#b04434',cream='#e5e1c9',yellow='#e6b34c'
 function patch(y,h,offset){
  c.save();c.beginPath();c.rect(0,y,2048,h);c.clip()
  stripe(0,y,2048,h,'#515c4b')
  for(let j=-1;j<6;j++){
   let x=j*427+offset
   c.beginPath();c.moveTo(x,y-9)
   c.bezierCurveTo(x+134,y+h*.35,x-160,y+h*.4,x+101,y+h+40)
   c.lineTo(x+337,y+h+32)
   c.bezierCurveTo(x+173,y+h*.48,x+416,y+h*.56,x+192,y-7)
   c.closePath();c.fillStyle='#465056';c.fill()
  }
  c.restore()
 }
 // The two wings carry rib tapes, recessed seams and aileron hinges.
 stripe(0,0,2048,1536,'#b1b5a7')
 patch(0,256,24);patch(256,256,113)
 stripe(0,256,2048,256,'#0d18203b')
 for(const x of [244,1804]){
  disc(x,118,99,blue);disc(x,118,41,red)
  disc(x,640,90,blue);disc(x,640,59,cream);disc(x,640,31,red)
 }
 for(let y of [0,256,512]){
  for(let k=0;k<=52;k++){
   const x=k*2048/52
   let g=c.createLinearGradient(x-18,0,x+18,0)
   for(let [p,f] of [[0,'#00000000'],[.37,'#11131721'],[.46,'#06111111'],[.5,'#fff3d424'],[.55,'#fff5ed1e'],[.83,'#1114170b'],[1,'#11111100']])g.addColorStop(p,f)
   stripe(x-18,y,36,256,g);stripe(x,y+14,2,221,'#ead9ba21')
   for(let m=18;m<220;m+=8)stripe(x,y+m,2,1,'#18130e99')
  }
  for(let x of [0,1536]){
   stripe(x,y+186,512,4,'#0c1010bd');stripe(x,y+190,512,2,'#ddd9c040')
   stripe(x?1536:509,y+186,3,69,'#0f1513bc')
   for(let j=0;j<4;j++)stripe(x+52+122*j,y+181,12,13,'#292b2a')
  }
  stripe(0,y+31,2048,2,'#20232165')
  for(let x of [642,1406])stripe(x,y,3,256,'#0e151796')
 }
 // The seam lies on the belly. Side paint follows the fuselage taper,
 // unlike decals floating above the surface.
 patch(840,629,79)
 const tx=z=>(z+3.2)*2048/8.6
 for(let y of [980,1324]){
  c.save();c.translate(tx(1.92),y);c.scale(1,1.17)
  for(let [r,col] of [[107,yellow],[89,blue],[60,cream],[32,red]])disc(0,0,r,col)
  c.restore()
 }
 for(let j=0;j<19;j++){
  const x=j*111+3
  stripe(x,773,1.5,757,'#0d11147a');stripe(x+2,773,1,757,'#d7d9bf44')
  for(let k=0;k<115;k++)stripe(x+5,775+k*6.6,1.6,1.1,'#17100777')
 }
 for(let y of [894,1036,1268,1410]){
  stripe(0,y,2048,1.5,'#191a1a6c');stripe(0,y+1.5,2048,2,'#d5ceaa35')
 }
 for(let y of [979,1325]){
  let g=c.createLinearGradient(0,0,680,0);g.addColorStop(0,'#1b1314aa');g.addColorStop(1,'#0e1a2000')
  for(let j=0;j<100;j++)stripe(0,y+(rand()+rand()-1)*49,110+rand()*511,rand()*3,g)
 }
 const pixels=c.getImageData(0,0,2048,1536)
 for(let k=0;k<pixels.data.length;k+=4){
  let value=(rand()-.5)*18
  for(let n=0;n<3;n++)pixels.data[k+n]+=value
 }
 c.putImageData(pixels,0,0)
 const paint=new T.CanvasTexture(cp);paint.flipY=false;paint.colorSpace=T.SRGBColorSpace;paint.anisotropy=4
 // A single set of vertex buffers per visibility tier. Normals are averaged
 // over adjacent facets on the moulded airframe and canvas.
 const batches={}
 function batch(name){return batches[name]??={pos:[],color:[],uv:[],indices:[]}}
 function vertex(b,p,col,u=0,v=0){
  const idx=b.pos.length/3;b.pos.push(...p);b.color.push(col.r,col.g,col.b)
  if(b===skin)b.uv.push(u/2048,v/1536)
  return idx
 }
 function quad(b,a,d,e,f){b.indices.push(a,d,e,a,e,f)}
 function face(b,tint,pts){
  const color=new T.Color(tint),ids=pts.map(p=>vertex(b,p,color))
  for(let j=2;j<ids.length;j++)b.indices.push(ids[0],ids[j-1],ids[j])
 }
 const skin=batch('Dope and linen'),main=batch('Body'),fine=batch('Wires and fittings'),
 props=batch('Propeller'),glass=batch('Windscreen')
 const steel=0x777b75,brass=0xb69562,black=0x171b1c,iron=0x404844,linen=0xacb2a5,green=0x4b5849
 // Tapered rod with shared side vertices. Caps are optional on exposed ends.
 function rod(b,A,B,r,tint,n=5,r2=r,cap=false){
  const d=new V(...B).sub(new V(...A)).normalize()
  const u=new V().crossVectors(d,abs(d.x)<.85?new V(1,0,0):new V(0,1,0)).normalize()
  const v=new V().crossVectors(d,u),a=[],e=[],C=new T.Color(tint)
  for(let k=0;k<n;k++){
   const f=TAU*k/n,p=u.clone().multiplyScalar(cos(f)).addScaledVector(v,sin(f))
   a.push(vertex(b,new V(...A).addScaledVector(p,r).toArray(),C))
   e.push(vertex(b,new V(...B).addScaledVector(p,r2).toArray(),C))
  }
  for(let k=0;k<n;k++){const j=(k+1)%n;quad(b,a[k],a[j],e[j],e[k])}
  if(cap)for(let k=2;k<n;k++)b.indices.push(a[0],a[k],a[k-1],e[0],e[k-1],e[k])
 }
 const lamps=[0x9c3023,0x217964],seats=[-1.36,-.30,.72]
 // Each cross-section opens around its seat. Coaming follows the aperture.
 const stations=[[-3.2,.693,.68,0],[-2.84,.66,.704,.03],[-2.3,.645,.728,.04],[-1.94,.63,.736,.04]]
 for(let z of seats)for(let d of [-.46,-.39,-.28,0,.28,.39,.46]){
  const Z=z+d
  stations.push([Z,.58-.041*(Z+.5),.708-.037*(Z+.5),.07+.036*(Z+.5),.39*sqrt(Math.max(0,1-(d/.46)**2))])
 }
 stations.push([1.45,.446,.59,.138],[1.88,.41,.55,.151],[2.25,.368,.51,.157],[2.91,.304,.424,.184],[3.66,.234,.334,.21],[4.51,.156,.231,.241],[5.19,.088,.135,.284],[5.38,.016,.032,.286])
 let last=null
 for(const [z,w,h,y,cut=0] of stations){
  const aperture=Math.asin(cut/w),ids=[],points=[]
  for(let i=0;i<=24;i++){
   const a=aperture+(TAU-2*aperture)*i/24
   let p=[w*sin(a),y+h*cos(a),z],v=768+384*((i<=12?a:a-TAU)/PI+1)
   points.push(p)
   ids.push(vertex(skin,p,new T.Color().setScalar(.97-.22*cut),tx(z),v))
  }
  if(last)for(let i=0;i<24;i++){
   const q=j=>ids[j]
   if(i===12){
    // Duplicate the underside seam to avoid interpolation across the atlas.
    let a=vertex(skin,points[12],new T.Color(0xffffff),tx(z),770)
    let b=vertex(skin,last.points[12],new T.Color(0xffffff),tx(last.z),770)
    quad(skin,b,a,q(13),last.ids[13])
   }else quad(skin,last.ids[i],q(i),q(i+1),last.ids[i+1])
  }
  if(last&&(cut||last.cut)){
   for(let i of [0,24]){
    const p=points[i],q=last.points[i]
    rod(main,p,q,.039,0x4a3124,6)
    face(main,black,[p,q,[q[0]*.89,.35,q[2]],[p[0]*.89,.35,p[2]]])
   }
   face(main,black,[[cut,.35,z],[last.cut,.35,last.z],[-last.cut,.35,last.z],[-cut,.35,z]])
  }
  last={ids,points,z,cut}
 }
 // Airfoil, wing washout and curved tips. Top and bottom share the edge.
 for(let y of [1.72,-.41])for(let side of [-1,1])for(let surface of [1,-1]){
  let old=null
  for(let k=0;k<=31;k++){
   const t=k<=26?k/28:[.953,.974,.989,.997,1][k-27]
   const depth=1.83*(1-.072*t)*sqrt(1-.997*t**29)
   const row=[]
   for(let chord of [0,.046,.15,.32,.6,.742,.86,1]){
    let sag=.142*sqrt(chord)*(1-chord)+(surface===1?.019:.001)*sin(chord*PI)
    const X=side*6.935*t,Y=y+.18*t+surface*depth*sag*(surface===1?1:.46)
    const Z=-1.19+.49*t-(y>0?.17:0)+(chord-.5)*depth
    const shade=(y<0?.81:.98)-.26*Math.exp(-X*X/2)
    row.push(vertex(skin,[X,Y,Z],new T.Color().setScalar(shade),1024+1022*t*side,(surface===-1?512:y>0?0:256)+5+chord*245))
   }
   if(old)for(let j=1;j<row.length;j++){
    let verts=[old[j-1],old[j],row[j],row[j-1]]
    if(side!==surface)verts.reverse()
    quad(skin,...verts)
   }
   old=row
  }
 }
 // Layered radial engine inside a rolled copper-coloured collector ring.
 function axial(z1,z2,r1,r2,tint,caps=false){
  rod(main,[0,0,z1],[0,0,z2],r1,tint,28,r2,caps)
 }
 axial(-3.91,-3.27,.757,.79,0x444942)
 axial(-3.27,-3.12,.79,.682,0x393b35)
 axial(-3.962,-3.9,.703,.765,0x82654a)
 axial(-3.965,-3.962,.635,.703,0xa78459)
 axial(-3.917,-3.965,.608,.635,0x72533a)
 axial(-3.792,-3.914,.644,.608,black)
 axial(-3.793,-3.761,.74,.73,0x121619,true)
 axial(-4.069,-3.80,.173,.26,steel,true)
 axial(-4.169,-4.064,.164,.172,iron,true)
 axial(-4.315,-4.166,.057,.169,0xa79c82,true)
 for(let j=0;j<9;j++){
  const a=j*TAU/9,polar=(r,z,d=0)=>[r*sin(a)+d*cos(a),r*cos(a)-d*sin(a),z]
  rod(main,polar(.16,-3.868),polar(.635,-3.868),.084,iron,7,.104,true)
  for(let k=0;k<5;k++){
   let r=.346+.055*k
   rod(fine,polar(r,-3.866),polar(r+.021,-3.866),.116,k%2?steel:0x555653,7)
  }
  for(let d of [-.061,.061])rod(fine,polar(.193,-4.025,d*.4),polar(.565,-3.982,d),.012,steel,4)
  rod(main,polar(.735,-3.86),polar(.763,-3.29),.031,0x383837)
  rod(fine,polar(.758,-3.72),polar(.771,-3.72),.016,brass,5,.016,true)
 }
 // Shaped blades with ochre tips, pivoted at the model's existing hub.
 for(let j=0;j<3;j++){
  let a=TAU*j/3,pt=(r,b)=>[r*cos(a)+b*sin(a),r*sin(a)-b*cos(a),-4.10+b*.42]
  const blade=[[.09,-.04],[.65,-.136],[1.23,-.114],[1.456,-.089],[1.456,.053],[.96,.096],[.34,.087],[.09,.04]]
  face(props,0x1e2020,blade.map(x=>pt(...x)))
  face(props,0xc79940,[pt(1.456,-.089),pt(1.568,-.05),pt(1.587,.001),pt(1.561,.034),pt(1.456,.053)])
 }
 for(let side of [-1,1]){
  // Steel bracing, flying wires and tension fittings.
  const foot=(x,z)=>[side*x,-.4+x*.026,z],head=(x,z)=>[side*(x+.09),1.73+x*.026,z-.17]
  for(let x of [.72,2.47,5.65])for(let z of [-1.52,-.34]){
   const a=foot(x,z),b=head(x,z)
   rod(main,a,b,.045,0x303631,6,.038)
   for(let [p,q] of [[a,b],[b,a]])rod(fine,p,p.map((v,k)=>v+(q[k]-v)*.088),.061,steel,6,.047)
  }
  for(let [a,b] of [[.72,2.47],[2.47,5.65]])for(let z of [-1.52,-.34])for(let [u,v] of [[a,b],[b,a]]){
   const lo=foot(u,z),hi=head(v,z)
   rod(main,lo,hi,.0098,0x8f9489,3)
   rod(fine,lo,lo.map((value,k)=>value*.89+hi[k]*.11),.019,steel,4)
  }
  for(let z of [-1.54,-.4])rod(main,[.35*side,.59,z],head(.72,z),.034,iron)
  const lamp=[side*6.914,1.921,-.91]
  rod(fine,lamp,[side*6.969,1.927,-.91],.044,lamps[side===1?1:0],8,.032,true)
  // Exhaust, sprung undercarriage and dished wheel rims.
  if(side===1){
   rod(main,[.583,-.41,-3.67],[.75,-.544,-3.11],.091,0x65513c,9)
   rod(main,[.75,-.544,-3.11],[.689,-.58,-2.11],.092,0x51463d,9,.096)
   rod(main,[.692,-.58,-2.125],[.69,-.58,-2.113],.089,black,9,.089,true)
  }
  for(let z of [-2.49,-.68]){
   let a=[side*.451,-.36,z],b=[side*1.079,-1.639,-1.82]
   rod(main,a,b,.067,0x5c6159,7,.048)
   rod(fine,b,b.map((v,k)=>v*.78+a[k]*.22),.082,steel,6,.06)
  }
  const axle=(x,r,y,s,c,n=20,cap=false)=>rod(main,[side*x,-1.64,-1.82],[side*y,-1.64,-1.82],r,c,n,s,cap)
  axle(.94,.32,1.001,.402,black);axle(1.001,.402,1.16,.402,0x252526)
  axle(1.16,.402,1.234,.32,black)
  for(let [x,sign] of [[.94,-1],[1.234,1]]){
   axle(x,.32,x+sign*.007,.237,0x211f1e)
   axle(x+sign*.007,.237,x+sign*.01,.206,steel)
   axle(x+sign*.01,.206,x+sign*.023,.11,iron)
   axle(x+sign*.023,.11,x+sign*.058,.082,steel,10,true)
  }
  for(let j=0;j<8;j++){
   const a=j*TAU/8,y=-1.64+.165*sin(a),z=-1.82+.165*cos(a)
   rod(fine,[side*1.241,y,z],[side*1.272,y,z],.019,brass,5,.019,true)
  }
  // Ribbed tailplane, rudder and tricolour flash.
  const tail=[[0,-.84],[1.58,-.48],[2.02,-.19],[2.09,.15],[1.83,.52],[.1,.77]]
  const plane=(idx,height)=>[side*tail[idx][0],height,4.52+tail[idx][1]]
  face(main,green,tail.map((p,i)=>plane(i,.422)))
  face(main,linen,tail.map((p,i)=>plane(i,.366)))
  for(let j=0;j<6;j++){
   let k=(j+1)%6
   face(main,iron,[plane(k,.366),plane(j,.366),plane(j,.422),plane(k,.422)])
  }
  rod(main,[.1*side,.03,4.4],[1.476*side,.37,4.49],.026,iron)
  rod(fine,[.17*side,.427,4.77],[1.947*side,.427,4.77],.009,black,4)
  const fin=[[3.41,.36],[4.03,1.24],[4.37,1.62],[4.64,1.76],[4.91,1.67],[5.18,1.39],[5.38,.88],[5.34,.18]]
  face(main,0x505a51,fin.map(([z,y])=>[side*.039,y,z]))
  for(let j=1;j<fin.length;j++){
   const [z,y]=fin[j-1],[w,h]=fin[j]
   if(side===1)face(main,iron,[[-.039,y,z],[.039,y,z],[.039,h,w],[-.039,h,w]])
  }
  const stripeColors=[red,cream,blue]
  for(let j=0;j<3;j++){
   const p=side*.041,a=4.388+j*.205
   face(main,stripeColors[j],[[p,.71,a],[p,1.427,a],[p,1.427,a+.205],[p,.71,a+.205]])
  }
  rod(fine,[side*.045,.43,5.01],[side*.045,1.54,5.01],.012,iron,4)
  // Curved open windscreen fixed to the forward coaming.
  const a=[0,.779,-1.913],b=[side*.329,.611,-1.79],d=[side*.257,1.125,-1.703],e=[0,1.173,-1.771]
  face(glass,0xa5c8d2,[a,b,d,e]);rod(main,b,d,.025,iron);rod(main,d,e,.019,steel)
 }
 rod(main,[0,.776,-1.913],[0,1.173,-1.771],.015,iron,4)
 rod(main,[0,.1,4.31],[0,-.39,4.47],.042,iron,5)
 rod(main,[-.08,-.36,4.47],[.08,-.36,4.47],.16,black,10,.16,true)
 // Integrate three sweeping blades over a short exposure. The solid prop
 // replaces this translucent disc as the engine stops during the ditching.
 const discMap=document.createElement('canvas');discMap.width=discMap.height=256
 const brush=discMap.getContext('2d')
 brush.translate(128,128)
 for(let j=0;j<3;j++){
  brush.rotate(TAU/3)
  for(let n=0;n<24;n++){
   const a=-n*.043
   brush.beginPath();brush.moveTo(0,0);brush.arc(0,0,118,a-.06,a+.04);brush.closePath()
   brush.fillStyle='rgba(17,20,23,'+(.14*Math.exp(-n*.095))+')';brush.fill()
   brush.beginPath();brush.arc(0,0,122,a-.031,a+.04);brush.lineWidth=8
   brush.strokeStyle='rgba(224,175,73,'+(.18*Math.exp(-n*.1))+')';brush.stroke()
  }
 }
 const blur=new T.Mesh(new T.PlaneGeometry(3.18,3.18),new T.MeshBasicMaterial({map:new T.CanvasTexture(discMap),transparent:true,depthWrite:false,side:T.DoubleSide}))
 blur.name='Airscrew blur';blur.position.z=-4.106;group.add(blur)
 for(const [name,b] of Object.entries(batches)){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(b.color,3))
  if(b===skin)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  g.setIndex(b.indices);g.computeVertexNormals();g.computeBoundingSphere()
  const material=new T.MeshStandardMaterial({
   side:T.DoubleSide,vertexColors:true,map:b===skin?paint:null,
   roughness:b===skin?.79:b===glass?.08:.53,metalness:b===fine?.48:b===main?.22:.045,
   transparent:b===glass,opacity:b===glass?.38:1,depthWrite:b!==glass
  })
  const mesh=new T.Mesh(g,material);mesh.name=name;group.add(mesh)
 }
}


// The three crew have separate head and torso pivots. Bake small fittings,
// clothing, folds and equipment down to two draw calls per man.
function buildAircrew(){
 const team=new T.Group();team.name='Aircrew'
 const wool=0x564236,tan=0x826345,hide=0x39241c,black=0x1b1715,fur=0xd7ba91,
 steel=0x727474,brass=0xb6945b,iron=0x303638,canvas=0xc6ab76
 const ball=new T.SphereGeometry(1,12,8),block=new T.BoxGeometry(),V=(...p)=>new T.Vector3(...p)
 // A shared grain map and creased sleeves catch the low sun. Object-space
 // mapping keeps the weave fixed when a head turns or the aeroplane banks.
 const noise=new Uint8Array(256*256*4)
 let seed=825
 for(let k=0;k<noise.length;k+=4){
  const u=(seed=seed*16807%2147483647)/2147483647
  const grain=Math.floor(141+u*107+6*sin(k*.7854))
  noise.set([grain,grain,grain,255],k)
 }
 const cloth=new T.DataTexture(noise,256,256)
 cloth.wrapS=cloth.wrapT=T.RepeatWrapping;cloth.magFilter=T.LinearFilter
 cloth.minFilter=T.LinearMipmapLinearFilter;cloth.generateMipmaps=true;cloth.needsUpdate=true
 const mat=new T.MeshPhongMaterial({vertexColors:true,shininess:19,specular:0x211d19,map:cloth,bumpMap:cloth,bumpScale:.0017})
 function tailoredSleeve(s,jacket){
  const p=[],f=[],colors=[]
  const folds=[[.414,.008],[.397,.058],[.374,.085],[.31,.094],[.274,.09],[.267,.081],[.246,.089],[.224,.086],[.209,.076],[.20,.085],[.18,.078],[.174,.082],[.15,.071],[.118,.076],[.086,.064],[.063,.045],[.05,.012]]
  folds.forEach(([h,r],k)=>{
   for(let i=0;i<20;i++){
    const u=TAU*i/20,a=k*20+i,b=k*20+(i+1)%20,t=(.42-h)/.37
    const tuck=.009*sin(u*2+k*.36)*sin(t*3.14)
    p.push(s*(.191+.057*t)+cos(u)*r,h+tuck,-.005-.104*t+sin(u)*r)
    const c=new T.Color(jacket).multiplyScalar((.96+.16*cos(u*4+k*.7))*([5,8,10,12].includes(k)?.52:1))
    colors.push(c.r,c.g,c.b)
    if(k)f.push(a-20,b-20,a,a,b-20,b)
   }
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(f);geo.computeVertexNormals();add(geo,0xffffff,[0,0,0],[1,1,1])
 }
 let verts=[],norms=[],cols=[],ix=[]
 function add(shape,c,p,scale,q){
  const offset=verts.length/3,g=shape.attributes,col=new T.Color(c),v=V(),n=V(),dim=V(...scale)
  for(let i=0;i<g.position.count;i++){
   v.fromBufferAttribute(g.position,i).multiply(dim);n.fromBufferAttribute(g.normal,i).divide(dim).normalize()
   if(q){v.applyQuaternion(q);n.applyQuaternion(q)}
   const shade=(.87+.13*n.y)*(g.color?1:c===fur?.95:.91)
   if(g.color)col.fromBufferAttribute(g.color,i)
   verts.push(v.x+p[0],v.y+p[1],v.z+p[2]);norms.push(n.x,n.y,n.z);cols.push(col.r*shade,col.g*shade,col.b*shade)
  }
  for(const i of shape.index.array)ix.push(offset+i)
 }
 function finish(){
  const geo=new T.BufferGeometry()
  for(const [name,data] of Object.entries({position:verts,normal:norms,color:cols}))geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
  const uv=[]
  for(let i=0;i<verts.length;i+=3){
   const [x,y,z]=[verts[i],verts[i+1],verts[i+2]]
   uv.push((z+.72*x)*4.83,(y+.37*x-.13*z)*4.83)
  }
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(ix);verts=[];norms=[];cols=[];ix=[]
  return new T.Mesh(geo,mat)
 }
 function part(c,x,y,z,w,h,d,rot=0,shape=ball){add(shape,c,[x,y,z],[w,h,d],rot?new T.Quaternion().setFromEuler(new T.Euler(rot,0,0)):null)}
 const box=(c,x,y,z,w,h,d,a=0)=>part(c,x,y,z,w,h,d,a,block)
 function line(c,a,b,r,r2=r,rect=false){
  const u=V(...b).sub(V(...a)),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),u.clone().normalize())
  add(rect?block:new T.CylinderGeometry(r2,r,1,9),c,V(...a).lerp(V(...b),.5).toArray(),rect?[r,u.length(),r2]:[1,u.length(),1],q)
 }
 function loop(c,x,y,z,w,h,t,angle=0){
  part(c,x,y,z,w,h,w,angle,new T.TorusGeometry(1,t/w,5,24))
 }
 for(let j=0;j<3;j++){
  const jacket=[0x534136,0x434648,0x5d4737][j],kapok=[0xcea350,0xbe903e,0xc9a055][j]
  part(jacket,0,.154,0,.226,.31,.15)
  part(tan,0,.31,0,.234,.145,.148)
  part(kapok,0,.282,.066,.215,.161,.117)
  part(0x9b6329,0,.26,.165,.172,.11,.024)
  part(kapok,0,.32,.164,.17,.07,.03)
  part(hide,0,.406,-.016,.083,.101,.086)
  part(fur,0,.381,.083,.175,.066,.098)
  loop(fur,0,.394,-.004,.136,.126,.041,Math.PI/2)
  for(const s of [-1,1]){
   part(kapok,s*.086,.251,-.114,.093,.163,.065,-.22)
   line(canvas,[s*.062,.125,.18],[s*.141,.38,.117],.044,.019,true)
   line(canvas,[s*.062,.125,-.171],[s*.141,.38,-.138],.04,.019,true)
   box(steel,s*.108,.271,-.166,.053,.039,.014,.2)
   box(hide,s*.108,.271,-.177,.034,.023,.01,.2)
   const a=[s*.192,.324,-.01],b=[s*.244,.115,-.106]
   const hand=[s*[.044,.151,.073][j],[.176,.232,.267][j],-[.302,.283,.30][j]+s*.023]
   tailoredSleeve(s,jacket)
   line(jacket,b,hand,.072,.051)
   line(hide,V(...b).lerp(V(...hand),.56).toArray(),hand,.068,.044)
   for(let k=0;k<4;k++)part(0x4e3529,hand[0]-s*.018,hand[1]+.03-.017*k,hand[2]-.045,.035,.011,.019)
   const epaulette=[s*.151,.412,-.034]
   line(0x37342d,epaulette,[s*.247,.381,-.036],.019,.049,true)
   part(brass,s*.184,.412,-.035,.009,.004,.009)
   part(hide,...hand,.055,.057,.065);part(tan,hand[0]-s*.034,hand[1]+.032,hand[2],.021,.024,.04)
  }
  if(j===0)line(iron,[0,0,-.245],[0,.206,-.304],.017)
  if(j===1){
   box(0xe0d3a4,0,.233,-.295,.31,.207,.008,.55)
   for(let k=-2;k<=2;k++)box(0x988967,.05*k,.233,-.29,.002,.2,.002,.55)
   line(0x873020,[-.1,.177,-.321],[.108,.308,-.243],.003)
  }
  if(j===2){
   // Lewis gun, flexible mount, pan magazine and ring sight.
   line(iron,[0,.08,-.453],[0,.335,-.453],.027)
   box(black,0,.326,-.396,.081,.087,.32)
   box(steel,0,.356,-.405,.084,.011,.31)
   line(iron,[0,.329,-.49],[0,.368,-1.14],.032,.024)
   for(let k=0;k<10;k++)line(k%4?black:steel,[0,.33+k*.0036,-.54-k*.055],[0,.33+k*.0036,-.556-k*.055],.033-k*.0008)
   line(black,[0,.368,-1.12],[0,.378,-1.23],.026,.039)
   line(iron,[0,.367,-.405],[0,.429,-.405],.137)
   line(black,[0,.427,-.405],[0,.44,-.405],.14)
   for(let k=0;k<20;k++)line(steel,[.044*cos(k*.314),.441,-.405+.044*sin(k*.314)],[.126*cos(k*.314),.441,-.405+.126*sin(k*.314)],.003)
   line(steel,[0,.358,-.922],[0,.477,-.922],.006)
   loop(black,0,.478,-.922,.052,.052,.004)
   box(steel,0,.478,-.922,.104,.004,.005)
  }
  const body=finish()
  body.position.set(0,.665,[-1.36,-.30,.72][j]);team.add(body)
  // Tapered lower jaw, cheekbones and brow beneath a stitched flying helmet.
  const skin=[0xd19a78,0xe2aa89,0xc89270][j]
  const rings=[[-.134,.026,-.08,.031],[-.126,.054,-.053,.066],[-.107,.069,-.032,.087],[-.099,.073,-.03,.087],[-.089,.075,-.03,.094],[-.072,.078,-.028,.094],[-.06,.082,-.024,.095],[-.043,.089,-.022,.099],[-.022,.094,-.018,.105],[.022,.092,-.008,.102],[.066,.085,.002,.087],[.105,.061,0,.082],[.12,.004,0,.004]]
  const g=new T.BufferGeometry(),v=[],faces=[],tone=[]
  rings.forEach(([y,w,z,d],k)=>{
   for(let i=0;i<40;i++){
    const a=i*TAU/40,b=k*40+i,c=k*40+(i+1)%40
    const nose=Math.exp(-((i-20)**2)/1.7)*([0,0,0,0,0,0,.007,.031,.019,.002][k]||0)
    v.push(w*sin(a),y,z+d*cos(a)-nose)
    const tint=new T.Color(skin).lerp(new T.Color(0x745044),y<-.07?.32:0)
    tint.multiplyScalar((.71+.27*Math.max(0,-cos(a)))*(k===3?.69:k===8?.64:1))
    tone.push(tint.r,tint.g,tint.b)
    if(k)faces.push(b-40,c-40,b,b,c-40,c)
   }
  })
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(tone,3))
  g.setIndex(faces);g.computeVertexNormals();add(g,0xffffff,[0,0,0],[1,1,1])
  for(let s of [-1,1]){
   part(0xbb8065,.013*s,-.055,-.124,.01,.008,.01)
   part(0x69463a,.011*s,-.06,-.129,.006,.003,.005)
  }
  part(0x9d6154,0,-.085,-.119,.029,.006,.005)
  part(0x54332a,0,-.086,-.123,.029,.0018,.003)
  part(hide,0,.034,.013,.114,.115,.131)
  part(hide,0,-.023,.061,.108,.107,.077)
  part(black,0,-.001,.019,.114,.023,.125)
  for(const s of [-1,1]){
   for(let k=0;k<10;k++){
    const seam=a=>[s*.048,.034+.106*sin(a),.012+.121*cos(a)]
    line(0x916c52,seam(.2+k*.27),seam(.47+k*.27),.0026)
   }
   line(hide,[s*.093,-.014,.004],[s*.041,-.128,-.078],.015)
   line(black,[s*.089,-.045,.034],[s*.027,-.136,-.062],.011)
   part(hide,s*.098,-.026,.006,.022,.068,.062)
   part(black,s*.116,-.021,.003,.019,.046,.046)
   part(steel,s*.131,-.021,.003,.005,.033,.032)
   part(black,s*.135,-.021,.003,.005,.028,.028)
   part(brass,s*.139,-.02,.002,.004,.008,.008)
   line(tan,[s*.114,.036,.055],[s*.093,.023,-.096],.022,.009,true)
   line(hide,[s*.119,.028,.055],[s*.098,.016,-.096],.002)
   box(brass,s*.107,.026,-.046,.01,.024,.015)
   part(black,s*.051,.008,-.098,.061,.047,.039)
   part(0x98846d,s*.05,.009,-.11,.055,.042,.036)
   part(0x182a34,s*.05,.009,-.116,.049,.037,.033)
   part(0x71909a,s*.05,.021,-.141,.037,.015,.009)
   part(0xe3eddd,s*.044,.029,-.149,.021,.003,.002)
   line(black,[s*.114,-.056,.005],[s*.10,-.152,.088],.005)
  }
  box(steel,0,.012,-.133,.027,.016,.013)
  const head=finish();head.scale.setScalar(.94);head.position.set(0,.546,-.023);body.add(head)
 }
 return team
}
function poseAircrew(plane,index,distance){
 const team=plane.aircrew??=plane.getObjectByName('Aircrew')
 const t=time+index*1.91,bank=(roll||0)*D
 const stamp=dash?.ending?.t||0,brace=dashEase((stamp-3.25)/.7)*(1-dashEase((stamp-4.4)/1.14))
 team.children.forEach((body,j)=>{
  const head=body.children[0],phase=t*.83+j*2.04
  const check=sin(phase)*(.53+.46*cos(t*1.31+j))
  const track=j===2?.36*sin(t*.88)-bank*.52:0
  body.rotation.set(-.026-.31*brace+.022*cos(phase*2),j===2?Math.PI+track:check*.075,bank*.12+.021*sin(phase),'YXZ')
  head.rotation.set((j===1?-.29+.27*sin(phase):.05*cos(t*2+j))-.32*brace,
    check*[.73,.97,.82][j]-.35*bank+(j===2?.33:0),.071*cos(phase)+bank*.14,'YXZ')
 })
}

// Cockpit glass and instruments, drawn at display resolution independently of the sea.
let ctx=$('glass').getContext('2d'),ivory='#e3ddbf',ink='#15191a',brass='#d5b16e'
let compassX,compassY,compassR
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function line(x,y,u,v,c,w=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}
function circle(x,y,r,c,b,w=1){ctx.beginPath();ctx.arc(x,y,r,0,TAU);if(c){ctx.fillStyle=c;ctx.fill()}if(b){ctx.strokeStyle=b;ctx.lineWidth=w;ctx.stroke()}}
function poly(points,c,b,w=1){ctx.beginPath();for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.closePath();if(c){ctx.fillStyle=c;ctx.fill()}if(b){ctx.lineWidth=w;ctx.strokeStyle=b;ctx.stroke()}}
function grad(y,h,...colors){let g=ctx.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g}
function label(s,x,y,size,c=ivory,font='Georgia',align='center'){
 ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=size+'px '+font;ctx.fillStyle=c;ctx.fillText(s,x,y)
}
function screw(x,y,r=4){circle(x,y,r+1,'#0a0d0e');circle(x,y,r,grad(y-r,r*2,'#aaa894','#393b36'));line(x-r*.63,y+r*.5,x+r*.63,y-r*.5,'#181914',1.6)}
function dial(X,Y,R,n,title,unit,lim,div=10,rot=false){
 ctx.save();ctx.translate(X,Y);ctx.scale(R/75,R/75)
 for(let j=0;j<div*5+(rot?0:1);j++){
 let a=(rot?j*360/(div*5)-n:-135+j*270/(div*5))*D,f=sin(a),g=-cos(a),b=j%5===0
 line(f*63,g*63,f*(b?52:58),g*(b?52:58),ivory,b?2.3:1)
 if(b)label(rot?(['N','3','6','E','12','15','S','21','24','W','30','33'][j/5]):Math.round(lim*j/(div*5)),f*43,g*43,12,ivory,'Arial')
 }
 label(title,0,-17,9.5,'#bfbd9e','Arial')
 label(unit,0,18,9,brass,'Arial')
 ctx.save();ctx.rotate(rot?0:D*(-135+270*clamp(n/lim,0,1)))
 poly([-3,14,-2,-48,0,-60,2,-48,3,14],rot?'#df8059':'#f6e7bb');ctx.restore()
 circle(0,0,6,'#ada889','#000',2);circle(0,0,3,'#292921')
 rect(-23,rot?9:26,46,16,'#070c0c');label(rot?bearing(n):Math.round(n),0,rot?17:34,14,'#e9dca9','monospace')
 circle(0,0,65,crossGrad(-51,-58,32,60,'#f0f5fa3a','#c8ebff11','#aaccdd02','#0d151507','#e1b57b19'))
 ctx.beginPath();ctx.arc(0,0,64,3.7,4.7);ctx.strokeStyle='#eafaff51';ctx.lineWidth=1.55;ctx.stroke()
 ctx.beginPath();ctx.arc(0,0,63,.8,1.6);ctx.strokeStyle='#f1d39735';ctx.lineWidth=1.2;ctx.stroke()
 ctx.restore()
}
function chart(){
 let y=H-126*viewScale
 compassX=W/2-159*viewScale;compassY=y;compassR=106*viewScale
 ctx.save();ctx.translate(-350,-241)
 rect(-9,-8,718,275,'#1d1b17');rect(-5,-4,710,270,grad(0,265,'#947658','#564330'))
 rect(5,6,690,250,grad(0,250,'#bdac87','#d6c9a7','#b9ad90'))
 ctx.beginPath();ctx.rect(5,6,690,250);patina(.36)
 for(let x of [135,250,520])rect(x,6,12,248,crossGrad(x,0,x+12,0,'#0000','#60432121','#fff3cb33','#0000'))
 for(let i=10;i<695;i+=28)line(i,6,i,251,'#59574730')
 for(let i=12;i<250;i+=28)line(6,i,695,i,'#59574730')
 for(let i=0;i<4;i++)screw(i%2?688:12,i<2?13:235)
 ctx.save();ctx.translate(191,115)
 for(let r of [102,84,62,39,18])circle(0,0,r,null,'#363931',r===102?2:.8)
 for(let i=0;i<360;i+=5){
 let a=i*D,l=i%30?95:86
 line(sin(a)*l,-cos(a)*l,sin(a)*102,-cos(a)*102,ink,i%30?1:2)
 if(!(i%30))label(i===0?'N':i,75*sin(a),-75*cos(a),13,ink,'monospace')
 }
 function arrow(a,len,c,width){ctx.save();ctx.rotate(a*D);line(0,15,0,-len,c,width);poly([-6,7-len,0,-len-4,6,7-len],c);ctx.restore()}
 arrow(course[leg],101,'#8c3226',2);arrow(setCourse,92,'#1e454f',4);arrow(heading,52,ink,3);circle(0,0,5,brass,ink,2)
 ctx.restore()
 label('825  /  R.N.',364,40,14,'#694336','monospace');line(318,56,498,56,ink)
 label(st===2&&!level?'BEARING':'ORDERED',362,80,14,ink,'monospace')
 label(bearing(course[leg]),454,80,24,'#932f1e','monospace')
 label('SET',362,116,14,ink,'monospace');label(bearing(setCourse),454,116,24,ink,'monospace')
 label('HEADING',362,152,14,ink,'monospace');label(bearing(heading),454,152,24,ink,'monospace')
 line(318,175,498,175,ink)
 label(nav()?'DIRECT COURSE':chapters[level][st].toUpperCase(),407,201,15,ink,'monospace')
 if(st===2&&!level){
  circle(596,113,86,metalGrad(),ink,4);circle(596,113,76,'#10251e')
  for(let i=1;i<=4;i++)circle(596,113,i*17,null,'#4d7756')
  for(let i=0;i<12;i++){let a=time*2-i*.047;line(596,113,596+70*sin(a),113-70*cos(a),'rgba(143,238,151,'+(.6-i*.05)+')',3)}
  if(contact||identified||elapsed>1)circle(596+sin(diff(course[leg],heading)*D)*55,113-clamp(dist*.04,12,61),4,'#caed9f')
  label(contact?'CONTACT':'SEARCH',596,213,13,ink,'monospace')
 }else{
  rect(586,28,18,28,ink);circle(595,116,73,metalGrad(),ink,3);circle(595,116,65,'#e0d6b6',ink,1.5)
  for(let i=0;i<60;i++)line(595+61*sin(i*6*D),116-61*cos(i*6*D),595+54*sin(i*6*D),116-54*cos(i*6*D),ink,i%5?1:3)
  label(clock(timer),595,141,17,ink,'monospace');line(595,116,595+52*sin(timer*6*D),116-52*cos(timer*6*D),'#993c23',2);circle(595,116,4,ink)
  label(key('watch')+(ticking?'  STOP':'  START'),595,211,13,ink,'monospace')
 }
 ctx.restore()
}
function metalGrad(){return grad(30,170,'#908571','#262920','#ada58e')}
// The static structure is painted once into a transparent layer. Dynamic dials,
// glass, rain, propeller, pilot bob and airframe damage remain independent.
let flightDeckCache, surfaceTexture, rainDrop, airSmoke
function seedNoise(n){return ()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296)}
function surface(){
 if(!surfaceTexture){
 const a=document.createElement('canvas');a.width=a.height=256
 const g=a.getContext('2d'),pix=g.createImageData(256,256),r=seedNoise(327)
 for(let i=0;i<pix.data.length;i+=4){
  const pale=r()>.59
  pix.data[i]=pale?245:8;pix.data[i+1]=pale?233:11;pix.data[i+2]=pale?217:12
  pix.data[i+3]=Math.pow(r(),3)*(pale?76:174)
 }
 g.putImageData(pix,0,0)
 for(let i=0;i<210;i++){
  let x=r()*256,y=r()*256
  g.lineWidth=r()*.85;g.strokeStyle=i%2?'#dbc99b55':'#080f1194'
  g.beginPath();g.moveTo(x,y);g.lineTo(x+14*r(),y-7*r());g.stroke()
 }
 surfaceTexture=ctx.createPattern(a,'repeat')
 }
 return surfaceTexture
}
function patina(a=.4){
 ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=surface();ctx.fill();ctx.restore()
}
function crossGrad(x,y,u,v,...colors){
 let g=ctx.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function glow(x,y,r,...colors){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function roundCase(x,y,w,h,r,c,b,t=1){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r)
 if(c){ctx.fillStyle=c;ctx.fill()}
 if(b){ctx.lineWidth=t;ctx.strokeStyle=b;ctx.stroke()}
}
function bolt(x,y,r=3){
 circle(x,y+.8*r,r*2,glow(x,y+r*.5,r*2,'#000b','#0000'))
 circle(x,y,r+1,'#0b0e10','#948670',.6)
 circle(x,y,r,grad(y-r,r*2,'#ede7c9','#716c5e','#3c3d35','#151514'))
 let a=x*2+y*4;line(x-sin(a)*r*.8,y-cos(a)*r*.8,x+sin(a)*r*.8,y+cos(a)*r*.8,'#0d1010',r*.44)
}
function beam(x,y,u,v,w,sunlit){
 let len=Math.hypot(u-x,v-y)
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v-y,u-x))
 const c=['#0c1012','#141818','#222725','#494b3f',sunlit?'#af9470':'#878977','#45483e','#1c2223']
 if(sunlit)c.reverse()
 const metal=crossGrad(0,-w/2,0,w/2,...c)
 rect(0,-w/2-2,len,w+4,'#090e10')
 line(0,-w/2-2,len,-w/2-2,sunlit?'#ffda9e98':'#e2eff55c',1.4)
 rect(0,-w/2,len,w,metal)
 ctx.beginPath();ctx.rect(0,-w/2,len,w);patina(.47)
 const rand=seedNoise(Math.round(len))
 for(let i=0;i<28;i++){
  const x=rand()*len,y=(rand()-.5)*w
  line(x,y,x+3+rand()*9,y+.5,rand()>.46?'#f5e0b63d':'#070c0d69',rand()*1.15)
 }
 for(let at of [.07,.94]){
 let X=len*at
 rect(X-w*.92,-w*.6,w*1.84,w*1.2,'#151717')
 rect(X-w*.85,-w*.57,w*1.7,w*1.14,crossGrad(0,-w*.55,0,w*.55,'#151714','#69685b','#82785b','#302c20','#161818'))
 for(let f of [-.7,.7]){
  line(X+f*w,-w*.63,X+f*w,w*.63,'#0a0e0e',3)
  line(X+f*w+1,-w*.59,X+f*w+1,w*.57,'#978b72',.85)
 }
 bolt(X,0,w*.21)
 }
 ctx.restore()
}
function wire(x,y,u,v,n){
 line(x,y,u,v,'#0a0d0ff5',n)
 line(x+1,y,u+1,v,'#e5e5cf80',.55)
 const X=x+(u-x)*.08,Y=y+(v-y)*.08
 line(x,y,X,Y,'#101416',n*3.3);line(x+1,y,X+1,Y,'#726859',n)
}
function wingSurface(side,L,top){
 ctx.save();ctx.scale(side,1)
 let y=x=>-189-(x-230)*.156
 // Lower wing, doped fabric spanning each raised rib.
 poly([222,-187,L,y(L),L,96,222,102],grad(-300,228,'#343939','#666b5f','#383f3b','#1e2422','#0d1010'),'#101310',4)
 ctx.save();ctx.clip()
 for(let x=205;x<L;x+=72){
  const r=x+54
  poly([x,y(x),x+72,y(x+72),x+126,45,r,45],crossGrad(x+12,-135,x+84,-149,'#11171470','#c5bfb330','#c5bfab0d','#11131011','#12171755'))
  line(x,y(x),r,45,'#a89d814d',2)
  for(let j=0;j<13;j++)circle(x+2+j*3,y(x)+12+j*12,.85,'#101314aa')
 }
 for(let i=0;i<13;i++){
  let x=180+i*110
  circle(x,-240+sin(i*2)*43,63,glow(x,-240,68,'#202b2480','#15201800'))
 }
 rect(209,y(L),L,-y(L)+80,grad(-241,131,'#c5d0bf2b','#1218182e','#0a0c0db3'))
 line(210,-176,L,y(L)+11,'#bbb29455',2);line(210,-175,L,y(L)+13,'#1f201eb8',1.2)
 ctx.beginPath();ctx.rect(200,y(L),L,300-y(L));patina(.45)
 ctx.restore()
 beam(293,-157,488,top+38,18,side===1)
 beam(585,-198,668,top+29,22,side===1)
 wire(282,-163,664,top+32,2.65);wire(292,-165,674,top+32,1.6)
 wire(586,-208,370,top+13,2.3);wire(602,-202,381,top+13,1.1);wire(290,-151,L*.78,top+35,2.1)
 ctx.restore()
}
function paintDeck(L,top){
 const rng=seedNoise(29),sunny=!level&&st<4
 // Scalloped trailing edge of the upper wing and shadowed ribs.
 const edge=top+45
 rect(-L,top-280,2*L,325,grad(top-17,72,'#080b0d','#171d1b','#353930','#161917','#090d0e'))
 for(let i=-L;i<L;i+=79){
  const k=i*.94
  poly([i,top-265,i+79,top-265,k+78,edge,k,edge],crossGrad(k,edge,k+79,edge,'#050607dd','#79756233','#13171712','#10141466'))
  line(i,top-265,k,edge,'#111311',3)
  line(i+2,top-265,k+2,edge,'#d6c4a82f',1)
 }
 ctx.beginPath();ctx.rect(-L,top-280,2*L,325);patina(.36)
 for(let y of [edge-13,edge-6])line(-L,y,L,y,'#03090988',1.1)
 line(-L,edge,L,edge,'#cebc9b99',1.25)
 for(let side of [-1,1])wingSurface(side,L,top)
 // Laminated glass. Dark rubber seals sit inside the windscreen frame.
 let glass=[-297,-185,-232,-413,-170,-450,170,-450,232,-413,297,-185]
 poly(glass,grad(-450,240,'#0a171c27','#93b3c604','#91acb008','#0f1e2436'),'#0b1111',14)
 ctx.save();ctx.clip()
 poly([-235,-460,-166,-460,-302,-192,-347,-192],'#d5eafa12')
 poly([243,-455,265,-455,103,-163,56,-163],'#e9f4ff09')
 rect(-300,-464,610,295,crossGrad(-270,0,270,0,'#9fa6861c','#fdfce900','#fff5e600',sunny?'#ffd69718':'#bbcad11e'))
 for(let j=0;j<94;j++){
 let a=rng()*565-282,b=-223-rng()*223
 if(abs(a)>175||b<-410)line(a,b,a-5-rng()*9,b+1+rng()*3,'#e2e0ca4d',.6)
 }
 ctx.restore()
 poly(glass,null,'#59615c',7);poly(glass,null,'#1b211e',4)
 rect(-172,-456,344,10,grad(-456,10,'#aaa597','#40443b','#1a201e','#0d1213'))
 for(let a of [-1,1]){
  beam(232*a,-413,315*a,-151,11,a===1)
  poly([168*a,-457,193*a,-449,240*a,-420,242*a,-399,224*a,-412,168*a,-445],grad(-457,62,'#797a70','#292f29','#505346','#22221e'),'#0a0d0d',1.6);patina(.56)
  bolt(179*a,-447);bolt(231*a,-413);bolt(144*a,-452,2)
 }
 // Rounded cowling behind stitched cockpit padding.
 if(!observer()){
  circle(0,-110,143,grad(-253,75,'#939689','#505649','#282f2a','#131716'),'#151918',2);patina(.56)
  circle(0,-108,140,null,'#e4ddbc40',1.2)
  for(let j=-5;j<=5;j++)bolt(135*sin(j*.18),-110-135*cos(j*.18),2)
  for(let j of [-1,1])line(j*33,-248,j*43,-216,'#151714',1.2)
 }
 // Rolled leather coaming.
 function edgePath(y){
 ctx.beginPath();ctx.moveTo(-L,y-80);ctx.lineTo(-562,y-119)
 ctx.bezierCurveTo(-415,y-128,-374,y-204,-198,y-212)
 ctx.quadraticCurveTo(0,y-220,198,y-212)
 ctx.bezierCurveTo(374,y-204,415,y-128,562,y-119)
 ctx.lineTo(L,y-80)
 }
 edgePath(0);ctx.lineTo(L,180);ctx.lineTo(-L,180);ctx.closePath()
 ctx.fillStyle=grad(-218,239,'#0a1011','#40483f','#242c29','#161b1a','#0b0e0e');ctx.fill();patina(.76)
 ctx.save();ctx.clip()
 for(let j=0;j<90;j++){
 const x=rng()*1070-535,y=-rng()*211
 line(x,y,x+4+rng()*19,y+rng()*10,'#d8caa228',rng()*.83)
 }
 ctx.restore()
 for(let [off,w,c] of [[3,31,'#0e100f'],[0,27,'#261c15'],[-3,19,'#402c1e'],[-5,13,'#634834'],[-7,7,'#85644a'],[-9,2,'#c8a77f']]){
 edgePath(off);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
 }
 edgePath(0);ctx.strokeStyle=surface();ctx.lineWidth=24;ctx.stroke()
 ctx.setLineDash([3,4]);edgePath(2);ctx.strokeStyle='#d3a5759c';ctx.lineWidth=1.5;ctx.stroke();ctx.setLineDash([])
 for(let f of [-1,1]){
 ctx.save();ctx.scale(f,1)
 const y=-176
 line(263,y+17,263,130,'#131513',5);line(266,y+20,266,130,'#6d715e',1.2)
 for(let j=0;j<5;j++)bolt(272,y+37+j*31,2.5)
 for(let j=0;j<4;j++)bolt(28+j*60,-193,3)
 // Weathered side panels and knurled knobs beside the instruments.
 roundCase(401,-114,135,160,9,grad(-114,155,'#303730','#171c19','#393932'),'#090e0f',3);patina(.6)
 for(let x of [412,525])bolt(x,-103,2.5)
 for(let x of [438,495]){
  circle(x,-54,28,glow(x,-54,28,'#080c0eff','#00000000'))
  circle(x,-57,22,grad(-76,42,'#c7b999','#625b4a','#252620'),'#111414',3)
  circle(x,-57,17,'#131717','#91846a',1)
  for(let i=0;i<18;i++)line(x+16*sin(i*.349),-57+16*cos(i*.349),x+11*sin(i*.349),-57+11*cos(i*.349),'#525044',2)
  circle(x,-57,12,grad(-69,22,'#74756a','#262923','#131513'))
  line(x,-57,x-6,-67,'#d3c7a8',2)
 }
 ctx.restore()
 }
 // Recessed instrument plates, cast lips and fasteners.
 for(let [cx,cy,r] of [[-331,-80,53],[331,-80,53],[-174,-102,74],[174,-102,74],[0,-102,78]]){
 ctx.save();ctx.translate(cx,cy);ctx.scale(r/75,r/75)
 roundCase(-82,-79,164,168,20,'#070a0b9c')
 roundCase(-81,-82,162,164,19,grad(-82,164,'#444a43','#242823','#101413','#333630'),'#060908',2)
 patina(.6)
 for(let a of [-1,1])for(let b of [-1,1])bolt(a*66,b*66,5)
 circle(0,3,80,'#090b0c')
 circle(0,0,77,crossGrad(-43,-62,50,54,'#080b0b','#abab98','#444b44','#101212','#636558','#181b1b'))
 circle(0,0,74,'#101514','#121311',2)
 circle(0,0,72,null,'#746f61',1)
 circle(0,0,69,'#181c1b','#05090a',2);patina(.4)
 circle(0,0,66,glow(0,16,82,'#18211f','#131c1d','#0c1011','#030706'),'#6d6b5e',1)
 ctx.restore()
 }
}
function staticCockpit(){
 const scale=viewScale,ratio=clamp($('glass').width/W*scale,1,1.5)
 const L=Math.ceil(W/scale*.65),top=Math.floor(-H/scale),tag=[L,top,ratio,level,st,observer()].join('/')
 if(flightDeckCache?.tag!==tag){
 const layer=document.createElement('canvas')
 layer.width=Math.ceil(L*2*ratio);layer.height=Math.ceil((-top+370)*ratio)
 const saved=ctx
 try{
 ctx=layer.getContext('2d');ctx.setTransform(ratio,0,0,ratio,L*ratio,(280-top)*ratio)
 paintDeck(L,top)
 flightDeckCache={tag,layer}
 }finally{ctx=saved}
 }
 ctx.drawImage(flightDeckCache.layer,-L,top-280,2*L,370-top)
}

function cockpit(){
 ctx.save();ctx.translate(W/2-look*W*.57,H+lookY*H*.75+sin(time*3)*1.4+bump*14*sin(time*43))
 const s=viewScale,B=W/s
 ctx.scale(s,s)
 staticCockpit()
 glassRain()
 if(!observer()){
  ctx.save();ctx.translate(0,-214);ctx.rotate(time*(17+power*29))
  for(let i=0;i<3;i++){poly([-7,0,-22,-188,18,-188,9,0],'#1b1a1808');ctx.rotate(TAU/3)}ctx.restore()
 }else{
  // Leather flying helmet seen from the observer's position.
  poly([-50,-252,-57,-304,-45,-337,-24,-352,19,-352,46,-333,54,-304,46,-249,0,-232],grad(-355,110,'#7e694e','#463324','#201a16'),ink,4)
  for(let j of [-1,1]){
   circle(49*j,-293,16,'#2a241c','#110f0e',4)
   line(14*j,-351,29*j,-325,'#271f17',3);line(29*j,-325,23*j,-260,'#271f17',3)
   line(14*j,-351,30*j,-325,'#ac9577',.8)
   line(48*j,-271,32*j,-234,ink,4)
  }
  rect(-53,-310,106,16,'#171714');rect(-13,-312,26,19,'#796e59');rect(-10,-309,20,13,'#24201c')
  poly([-56,-249,-43,-264,-6,-256,37,-263,55,-245,62,-220,-55,-220],grad(-263,40,'#a08c68','#594934'),ink,3)
  poly([-145,-108,-123,-207,-84,-235,-42,-251,44,-251,100,-225,139,-200,155,-100],grad(-251,150,'#766a4c','#2b2c25'),ink,5)
 }
 scars()
 if(observer())chart()
 else{
 dial(-174,-102,74,speed,'AIR SPEED','KNOTS',140,7)
 dial(0,-102,78,heading,'COMPASS','',360,12,true)
 dial(174,-102,74,alt,'HEIGHT','FEET',300,6)
 dial(-331,-80,53,power*100,'THROTTLE','%',100,5)
 dial(331,-80,53,level?100-damage*63:100*fuel/(stageTime+90),'FUEL','%',100,5)
 if(!(typeof arcade!=='undefined'&&arcade)&&((!level&&st===3)||(level&&st===5))){
 rect(-69,-233,138,41,'#111516');rect(-64,-228,128,31,near===2&&!launched?brass:'#41433b')
 label(launched?'AWAY':near===2?'READY':'HOLD',0,-212,18,near===2&&!launched?ink:ivory,'monospace')
 }
 }
 ctx.restore()
}
function weatherSprites(){
 const old=ctx
 try{
  rainDrop=document.createElement('canvas');rainDrop.width=rainDrop.height=32;ctx=rainDrop.getContext('2d')
  circle(16,15,11,grad(4,22,'#111a236f','#9baeb305','#e7f5fc8f'),'#0a111938',2)
  circle(12,9,3,'#effaffbd');line(15,23,20,21,'#ffffff80',2)
  airSmoke=document.createElement('canvas');airSmoke.width=airSmoke.height=128;ctx=airSmoke.getContext('2d')
  const rand=seedNoise(562)
  for(let i=0;i<136;i++){
   const a=rand()*TAU,r=rand()*39,x=64+sin(a)*r,y=64+cos(a)*r,s=8+rand()*16
   circle(x,y,s,glow(x,y,s,'#1a191997','#2b28263e','#21252700'))
  }
 }finally{ctx=old}
}
function scars(){
 const d=clamp(damage,0,1)
 for(let j=0;j<Math.floor(d*7);j++){
  const x=j%2?-1:1,y=-162-j*5
  ctx.save();ctx.scale(x,1);ctx.translate(394+((j*59)%194),y-16);ctx.rotate(sin(j*3.58)*.61);ctx.scale(.56+.1*cos(j),.49+.12*sin(j));circle(0,0,39,glow(0,0,39,'#020507cf','#1818146e','#19191500'))
  poly([-18,5,-14,-13,-9,-8,-3,-21,9,-14,23,-25,16,-7,22,1,6,7,1,17,-6,5,-10,12],'#0a0d0f','#6f6a59',1)
  poly([8,-8,15,-10,24,-12,26+sin(time*31+j)*6,3,9,-1],grad(-10,14,'#777461','#292f29'))
  ctx.restore()
 }
 for(let j=0;j<Math.floor(d*3.4);j++){
  const rand=seedNoise(801+j)
  ctx.save();ctx.translate([187,-200,122][j],[-365,-311,-409][j]);ctx.rotate(j*2)
  circle(0,0,3,'#d2d9d999','#12171844')
  for(let i=0;i<9;i++){
    ctx.rotate(.5+rand()*.5)
    let x=0,y=0
    for(let k=0;k<4;k++){
     const u=x+rand()*10+2,v=y+rand()*11-5
     line(x,y,u,v,'#0a11156e',1.6)
     line(x,y-.8,u,v-.8,k===3?'#eefaff51':'#eefaff9c',1)
     x=u;y=v
    }
  }
  ctx.restore()
 }
 if(d>.63&&airSmoke)for(let i=0;i<5;i++){
 const f=(time*.65+i*.2)%1,r=74+f*115
 ctx.save();ctx.globalAlpha=(1-f)*(d-.56)
 ctx.drawImage(airSmoke,-200-315*f-r/2,-237-243*f-r/2,r,r)
 ctx.restore()
 }
}
function air(){
 if(!rainDrop)weatherSprites()
 if(mode==='flight'&&((level&&st>=3)||(!level&&st===3))){
  for(let k=0;k<9;k++){
   const u=(time*.49+k*.316)%1,x=W*(.5+sin(35*k+Math.floor(time*.49+k*.316))*.48),y=H*(.36-.28*u+.12*sin(k*1.6)),r=(33+u*93)*viewScale
   ctx.save();ctx.globalAlpha=(1-u)*.87;ctx.drawImage(airSmoke,x-r/2,y-r/2,r,r);ctx.restore()
   if(u<.038&&!opts.calm)circle(x,y,13,glow(x,y,13,'#fff2bf','#ff932cff','#ff944200'))
   if(k%2&&!opts.calm){let xx=W*(.5+sin(k*32)*u),yy=H*(.435-u*.34);line(xx,yy,xx+sin(k*32)*21,yy-9,'#f4ae6fab',1.8)}
  }
 }
 ctx.beginPath()
 for(let j=0;j<127;j++){
 const x=(sin(j*71)*.5+.5)*W,y=((j*.618+time*(level?.25:.92))%1)*H
 ctx.moveTo(x,y);ctx.lineTo(x+(x-W/2)*.016-3,y+(level?4:13))
 }
 ctx.lineWidth=level?1.4:1;ctx.strokeStyle='#d7edfb29';ctx.stroke()
}
function glassRain(){
 if(!rainDrop)return
 for(let j=0;j<69;j++){
  let x=sin(j*119)*215,y=-(231+(j*.758+time*(.009+j%5*.002))%1*186)
  let r=2+j%7
  ctx.drawImage(rainDrop,x,y,r,r*1.12)
 }
}
function overlay(){
 let s=age<noteUntil?note:tip
 if(!s||!manual&&age>=noteUntil)return
 ctx.save()
 let sz=clamp(19*viewScale,15,26)*(opts.large?1.32:1);ctx.font=sz+'px Georgia'
 let w=ctx.measureText(s).width+44,y=H*.128
 rect((W-w)/2,y-sz*1.14,w,sz*2.28,'#081013cc')
 label(s,W/2,y,sz,'#fff5de')
 ctx.restore()
}

const ui=$('ui'),icons={
sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
gear:'M10 2h4l1 3 3 1 3-1 2 4-3 2v2l3 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 3-2v-2L1 9l2-4 3 1 3-1z M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
arrow:'M2 12h19m-7-7 7 7-7 7', close:'M4 4l16 16M4 20 20 4',
tree:'M9 2h6v5H9z M12 7v5 M4 16v-4h16v4 M12 12v4 M1 16h6v5H1z M9 16h6v5H9z M17 16h6v5h-6z',
map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15m6-12v15'}
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'
function wings(){return '<svg viewBox="0 0 100 42" stroke-width="1.5"><g id="wing"><path d="M38 14L2 5Q7 20 37 21M7 13Q17 25 38 25M16 21Q24 29 41 30M11 11L37 17"/></g><use href="#wing" transform="translate(100 0) scale(-1 1)"/><circle cx="50" cy="21" r="13"/><path d="M50 15v15m-7-8q7 15 14 0m-11-3h8"/><circle cx="50" cy="13" r="2"/></svg>'}
const btn=(name,f,cls='',ico='',id='')=>'<button '+(id?'id="'+id+'"':'')+' class="'+cls+'" onclick="'+f+'">'+(ico?icon(ico):'')+name+(cls==='primary'?icon('arrow'):'')+'</button>'
const primary=(name,f)=>btn(name,f,'primary','','mainAction')
function clearUI(){$('glass').style.cursor=arcade&&mode==='flight'?'none':'default';ui.innerHTML='';$('cover').hidden=true;resetInput();stopVoice()}
function home(){
 arcade=forming=timing=false;resetSkies();mode='menu';clearUI();$('cover').hidden=false;ctx.clearRect(0,0,W,H)
 ui.innerHTML='<div class="brand tag">'+wings()+'<span>Fleet Air Arm<br>825 Naval Air Squadron</span></div>'+
 '<div class="tools"><button aria-label="Toggle sound" title="Sound" onclick="toggleSound()">'+icon(opts.sound?'sound':'mute')+'</button><button aria-label="Full screen" title="Full screen" onclick="fullscreen()">'+icon('full')+'</button></div>'+
 '<section class="title"><h1><span>CHANNEL DASH</span>HEROES</h1><div class="deck">Fly with Robert Parkinson, aged 20, and the men<br>of 825 Naval Air Squadron.</div><div class="row">'+primary('Start game','startBriefing()')+btn('Missions','dialog(3)','','map')+'</div></section>'+
 '<footer>'+btn('Flight manual','dialog(1)','','book')+btn('Settings','dialog(2)','','gear')+btn('In memory','dialog(4)')+'<i></i><em>North Atlantic &nbsp; / &nbsp; Brest, France</em></footer>'
}
function toggleSound(){opts.sound=!opts.sound;persist();home();if(opts.sound)audioStart()}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()?.catch(()=>{})}
function panel(tag,title,body,actions,close=true){
 ui.innerHTML='<div class="shade"><section class="panel"><div class="tag">'+tag+(close?'<button aria-label="Close" onclick="back()">'+icon('close')+'</button>':'')+'</div><h2>'+title+'</h2>'+body+'<div class="row">'+actions+'</div></section></div>'
}
function entry(a,b){return '<div class="entry"><span>'+a+'</span>'+b+'</div>'}
let binding=null,origin='menu'
function bindingList(){
 const names=['Climb','Descend','Bank left / heading −','Bank right / heading +','Rudder left','Rudder right','Throttle up','Throttle down','Fire','Pause','Manual']
 return Object.keys(defaults).filter(a=>a!=='watch').map((a,i)=>entry(names[i],'<button data-key="'+a+'">'+key(a)+'</button><button data-pad="'+a+'">Pad '+opts.pads[a]+'</button>')).join('')
}
function change(k,v){opts[k]=v==='true'?true:v==='false'?false:v;persist();resize()}
function choice(title,k,items){
 return entry(title,'<select aria-label="'+title+'" onchange="change(\''+k+'\',this.value)">'+Object.entries(items).map(([a,b])=>'<option value="'+a+'" '+(String(opts[k])===a?'selected':'')+'>'+b+'</option>').join('')+'</select>')
}
function dialog(n){
 if(mode!=='dialog')origin=mode
 mode='dialog';binding=null
 if(n===1)panel('Pilot’s notes','Flight manual',
 '<p>Follow the arrows for 18 seconds. Bank with the leader, climb and dive, then release to level out. Use '+key('more')+' or '+key('less')+' to match his speed.</p><p>Hold the left mouse button on a marked target to fire, or hold '+key('act')+' for assisted fire. Manual hits deal extra damage. Ease off when the heat bar fills.</p>'+
 entry('Bank left / right',key('left')+' / '+key('right'))+entry('Climb / dive',key('up')+' / '+key('down'))+
 entry('Faster / slower',key('more')+' / '+key('less')+' or scroll')+entry('Pause / notes',key('pause')+' / '+key('help'))+
 '<p>When a warning appears, bank as directed until you see CLEAR. A faster plane closes the gap and dodges more quickly. Slow down for steadier turns. The throttle stays where you leave it.</p>'+
 '<p>Break Bismarck’s defences. In Sinking Bismarck, click or tap '+key('act')+' when the moving gold plate lines up with the 6 SEC dot. You have two attempts.</p><p>At Brest, defeat both fighters to reach the checkpoint. Follow the red marker to the flak post, troopship and intelligence centre. Shoot inside the red brackets as soon as they appear. Every hit damages the site. Press Tab to change targets, R for a guided return or C to change view. Keep above the rooftops.</p>'+
 '<p>In The Channel Dash, follow the red marker from ship to ship. Keep above the sea or you’ll ditch. On both ship missions, fire within 780 m. Steer at any time, even during a turn. Leave the controls centred for an automatic return at 770 m, or press R for an earlier one. Press C to change view.</p><p>In Raid Indonesia, steer between the balloon cables. Move or climb when the guns track you. Use '+key('less')+' and '+key('more')+' to change speed. Tap '+key('act')+' once on green for each target. To land, hold 72–90 knots, follow the glide path and level the wings. Use short taps to adjust your descent.</p><p>On a gamepad, use the left stick to fly, right stick up or down for throttle, A for assisted fire and Start to pause.</p>',primary('Close','back()'))
 if(n===2){
 const yn={true:'On',false:'Off'}
 panel('Flight preferences','Settings',
 choice('Flight assistance','assist',yn)+choice('Graphics','quality',{auto:'Auto · '+autoQuality,low:'Low',medium:'Medium',high:'High'})+
 choice('Sound','sound',yn)+choice('Briefing voices','voice',yn)+choice('Crew voices','crew',yn)+choice('Large text','large',yn)+choice('Reduced flashes','calm',yn)+
 '<details><summary>Controls and gamepad</summary>'+bindingList()+btn('Reset bindings','resetBindings()')+'</details><p>Scroll up to speed up or down to slow down. Your speed is shown in knots beside the throttle bar.</p>',primary('Done','back()'))
 ui.querySelectorAll('[data-key],[data-pad]').forEach(b=>b.onclick=()=>{if(binding)binding.b.textContent=binding.old;binding={b,k:b.dataset.key||b.dataset.pad,p:!!b.dataset.pad,old:b.textContent};b.textContent=binding.p?'Press pad':'Press key';b.blur()})
 }
 if(n===3){
   const mission=(num,title,description,fn)=>btn('<b>'+num+'</b><span><strong>'+title+'</strong><small>'+description+'</small></span>'+icon('arrow'),fn,'mission')
   panel('Arcade campaign','Choose a mission',
    '<div class="row">'+btn('Briefing','startBriefing()','','book')+btn('Formation','beginFormation()','','map')+btn('Channel Dash story','startBriefing(true)')+'</div><div class="sorties">'+
    mission('I','Hunt Bismarck','Dodge fighters and break the ship’s defences.','startStrike(0)')+
    mission('II','Sinking Bismarck','Two attempts. Six seconds to reach the gold plate.','beginTiming()')+
    mission('III','Raid Brest','Eliminate targets highlighted in red. German fighters first, then the three harbour objectives.','startStrike(1)')+
    mission('IV','The Channel Dash','Lead the second flight. Attack three ships in order in the Dover Strait.','dashBrief()')+'</div>'+
    btn('<span><small>Optional mission</small><strong>Raid Indonesia as Capt. Joe Phillips</strong></span>'+icon('arrow'),"startBriefing('meridian')",'mission pacific'),
    btn('Back','back()'))
 } if(n===4)panel('825 Naval Air Squadron','In memory',
 '<p>Robert Laurens Parkinson, the only son of Sir John Parkinson and Clara Elvina Le Brocq, grew up with four sisters. He was 20 when he flew against Bismarck in May 1941. He served as an observer, navigating from the seat behind the pilot.</p><p>On 12 February 1942, six Swordfish took off from Manston for the Channel Dash. Five of the eighteen men returned. Robert was 21 when he died.</p><div class="tag">Pilot · Observer · Air gunner</div>'+
 crews.map(c=>'<p>'+c.join(' · ')+'</p>').join('')+
 '<p>† Lost in the Channel Dash. An asterisk marks a disputed name.</p><p>Sub-Lieutenant Robert Laurens Parkinson<br>Mentioned in Despatches, posthumously<br>Lee-on-Solent Memorial, Bay 3, Panel 1</p><p>The arcade missions imagine different events.</p>',btn('Channel Dash story','startBriefing(true)')+primary('Back','back()'))
}
function bindTo(v){
 const {k,p}=binding,o=p?opts.pads:opts.keys,old=o[k],other=Object.keys(o).find(a=>o[a]===v)
 if(other)o[other]=old;o[k]=v;binding=null;persist();dialog(2);ui.querySelector('details').open=true
}
function resetBindings(){opts.keys={...defaults};opts.pads={act:0,watch:2,pause:9,left:14,right:15,port:6,star:7,help:3,more:5,less:4,up:12,down:13};persist();dialog(2)}
function back(){binding=null;if(origin==='menu')home();else pauseMenu()}
function pauseMenu(){
 mode='paused';panel('Paused',previous==='film'?(reel===merReel?'Operation Meridian':'Prologue'):previous==='flight'?(meridian?'Operation Meridian':arcade?(dash?(dash.atlantic?'Hunt Bismarck':'The Channel Dash'):forming?'Formation':timing?'Sinking Bismarck':level?'Raid Brest':'Hunt Bismarck'):chapters[level][st]):'Eighteen','',
 primary('Resume','resumeGame()')+btn('Manual','dialog(1)')+btn('Settings','dialog(2)')+btn('Main menu','home()'),false)
}
function pause(help=false){
 if(mode==='paused'){resumeGame();return}
 if(mode==='dialog'){back();return}
 if(!['flight','film','epilogue'].includes(mode))return
 previous=mode;resetInput();stopVoice();pauseMenu();if(help)dialog(1)
}
function resumeGame(){mode=previous;clearUI();if(dash?.ending&&!dash.ending.lost)syncSeaVoice(dash.ending,true);if(mode==='film'){filmUi();spoken=-1}}
function card(tag,title,body,actions){mode='card';clearUI();panel(tag,title,body,actions,false)}
function fail(title,body){card(chapters[level][st],title,'<p>'+body+'</p>',primary('Try again','stage(st)')+btn('Main menu','home()'))}
function victory(){card('24 May 1941   /   HMS Victorious','Back aboard','<p>All nine Swordfish made it home. One torpedo struck Bismarck amidships and did little damage.</p><p>Two days later, Swordfish from Ark Royal crippled the ship. Robert’s squadron took no part in that attack.</p>',primary('The Channel Dash','film(1)')+btn('Main menu','home()'))}
function rollEnd(){card('12 February 1942   /   Strait of Dover','The second sub-flight',
 entry('Closest approach',Math.round(closest/10)*10+' m')+entry('Formation',held?'Held':'Broken')+entry('Torpedo',launched?'Released':'Not released')+
 '<p>The last three Swordfish were seen flying on across the destroyer screen. No one saw how Robert’s aircraft was lost. No torpedo hit that day.</p>',primary('Return to title','home()')+btn('Read the names','namesCard()'))}
function namesCard(){card('825 Naval Air Squadron','Eighteen',crews.map(c=>'<p>'+c.join(' · ')+'</p>').join('')+'<p>† Lost &nbsp; · &nbsp; * Name uncertain. See the historical notes.</p>',primary('Back','rollEnd()'))}
addEventListener('keydown',e=>{
 if(mode==='flight'&&dash&&e.code==='KeyR'&&!dash.ending&&dash.phase==='out'){
  e.preventDefault();dash.turnNow=true;return
 }
 if(mode==='flight'&&dash&&e.code==='KeyC'){e.preventDefault();if(!e.repeat&&!dash.ending)dash.inside=!dash.inside;return}
 if(mode==='flight'&&portRun()&&!fall&&!sortie.finish&&['KeyR','Tab','KeyC'].includes(e.code)){
  e.preventDefault();if(e.repeat)return
  if(e.code==='Tab')nextPortSite()
  if(e.code==='KeyR')setReturn()
  if(e.code==='KeyC')sortie.inside=!sortie.inside
  return
 }
 
 if(mode==='film'&&e.code==='Enter'){e.preventDefault();if(!e.repeat)finishFilm();return}
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
  const direction=e.code==='ArrowLeft'?-1:1
  if(mode==='film'){e.preventDefault();if(!e.repeat)nextScene(direction);return}
  if(mode==='flight'&&dash?.ending&&!dash.ending.lost&&dash.ending.t>=ditchShots[0].at){
   e.preventDefault();if(!e.repeat)seekDitch(direction);return
  }
 }
 if(binding&&!binding.p){e.preventDefault();bindTo(e.code);return}
 if(e.code==='Escape'&&['dialog','paused'].includes(mode)){pause();return}
 if(e.target.matches?.('button,select,summary')&&['Space','Enter','ArrowUp','ArrowDown'].includes(e.code))return
 let a=Object.keys(opts.keys).find(k=>opts.keys[k]===e.code)
 if(e.code==='ControlLeft'&&a===undefined)a='less'
 if(!a&&e.code.startsWith('Arrow'))a=({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'})[e.code]
 if(e.code==='Enter'&&mode!=='flight'){e.preventDefault();if(!e.repeat){if(mode==='menu'||mode==='paused')$('mainAction')?.click();else action('act')}return}
 if(!a)return
 e.preventDefault();if(!e.repeat){keys[opts.keys[a]]=true;action(a)}
})
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='ControlLeft')keys[opts.keys.less]=false;if(e.code.startsWith('Arrow'))keys[opts.keys[({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'})[e.code]]]=false})
addEventListener('blur',()=>{if(['flight','film','epilogue'].includes(mode))pause()})
addEventListener('resize',resize)
$('glass').oncontextmenu=e=>e.preventDefault()
let anchor
$('glass').onpointerdown=e=>{
 if(mode!=='flight')return
 if(timing&&e.button===0){playTiming();return}
 if(arcade){
  if(e.button===0){mouseFire=true;aimX=e.clientX;aimY=e.clientY;$('glass').setPointerCapture(e.pointerId)}
  return
 }
 if(e.button===0&&observer()){
 let dx=e.clientX-compassX,dy=e.clientY-compassY
 if(Math.hypot(dx,dy)<compassR*1.23){setCourse=wrap(Math.atan2(dx,-dy)/D);clickSound()}
 return
 }
 anchor=[e.clientX,e.clientY];looking=e.button===2;steering=!looking
 $('glass').setPointerCapture(e.pointerId)
}
$('glass').onpointermove=e=>{
 if(arcade&&mode==='flight'){aimX=e.clientX;aimY=e.clientY;return}
 if(!anchor)return
 let dx=e.clientX-anchor[0],dy=e.clientY-anchor[1]
 if(looking){look=clamp(dx/W*2,-1,1);lookY=clamp(-dy/H,-.36,.36)}
 if(steering){pointerX=clamp(dx/120,-1,1);pointerY=clamp(-dy/110,-1,1)}
}
addEventListener('pointercancel',()=>{mouseFire=false;steering=looking=false;pointerX=pointerY=0})
addEventListener('pointerup',()=>{mouseFire=false;steering=looking=false;pointerX=pointerY=0})
let lastPad=[]
function gamepad(){
 const p=navigator.getGamepads?.()?.[0]
 if(!p){axes=[];pad={};return}
 axes=p.axes.map(n=>abs(n)>.15?n:0)
 const next=p.buttons.map(b=>b.pressed)
 if(binding?.p){let j=next.findIndex((v,i)=>v&&!lastPad[i]);if(j>=0)bindTo(j)}
 else for(let [k,i] of Object.entries(opts.pads)){
 pad[k]=next[i]
 if(next[i]&&!lastPad[i]){if(k==='act'&&mode==='paused')resumeGame();else action(k)}
 }
 lastPad=next
}

$('glass').addEventListener('wheel',e=>{
 if(!arcade||timing||mode!=='flight'||fall||detonation||!e.deltaY)return
 e.preventDefault();power=clamp(power-Math.sign(e.deltaY)*.09,0,1)
 flying=true;throttleToast=age+2
},{passive:false})

// Fictional arcade missions, with a checkpoint between the dogfight and the docks.
let arcade=false,mouseFire=false,aimX=-1,aimY=-1,fall=null,encounter=null,encounterIndex=0,nextThreat=6,
    shipHP=100,shipMax=100,heat=0,cooling=false,shotDelay=0,shots=[],lastHit=-1,lastHurt=-10,hurtText='',
    detonation=0,flying=false,shotsFired=0,hits=0,exitTime=0,lastEvent='',eventUntil=0
let hitWing=1
function hitAirframe(side){
 lastHurt=age;hitWing=side<0?-1:1;impact()
 if(opts.calm)bump=.08
 speed=max(36,speed-6)
 pitch-=level?15:11
 roll+=hitWing*(opts.calm?4:13)
 for(let j=0;j<3;j++)burst(.056+.012*j,.41-j*.08,hitWing*.7,.072+j*.096)
 chime(86,.39,.31)
}
function resetSkies(){
 meridian=null
 if(dash&&pool.Swordfish?.length)pool.Swordfish[0].userData.detail=-1
 dash=null
 hitCue=null;lastWingImpact=-10;mouseFire=false;aimX=aimY=-1;fall=encounter=null;encounterIndex=0;nextThreat=8
 heat=shotDelay=detonation=exitTime=0;cooling=flying=false;shots=[];lastHit=lastHurt=-10;hurtText=lastEvent='';eventUntil=0
}
function startStrike(n,retry=false,base=false){
 if(!n&&!base)return startDash(0,true)
 forming=timing=false
 arcade=true;audioStart();level=n;damage=0;held=true;launched=false;closest=99999;stage(n?5:3)
 shipMax=shipHP=100;shotsFired=hits=0;warning=10000
 age=travel=0;power=.57;speed=90;alt=74;dist=run=n?705:770;nextThreat=n?4.5:5.84;initRaid(retry)
}
function shipPose(){
 if(forming)return null
 if(timing)return timingPose()
 if(!arcade)return {x:launched?pass*(level?12:3):0,y:0,z:-dist,ry:level?1.15-(launched?pass*.06:0):1.28,rz:0}
 const t=age-detonation
 return {x:sin(t*.13)*(level?43:26),y:level?-min(52,detonation*detonation*2.6):0,z:-dist,ry:1.39+.17*sin(.175*t),rz:level?detonation*.098:0}
}
function flightTraffic(){
 if(forming)return formationTraffic()
 if(timing||level&&arcade)return []
 const a=[]
 function add(name,X,Y,Z,ry=0,rz=0,s=1){a.push({name,x:X,y:Y,z:Z,ry,rz,s})}
 if(observer()||level&&st===4){
  for(let k=0;k<(level?5:8);k++){
   let side=k%2?1:-1,j=k>>1,lead=k>1&&level,down=level&&st===3&&k===4?max(0,age/stageTime-.4)*100:0
   if(down>16||level&&st===4&&lead)continue
   add('Swordfish',lead?(k-3)*29:side*(28+j*22)+sin(time*.4+k)*6,sin(time*.8+k)*2+(lead?2:0)-down,-59-j*41+sin(time*.49+k)*6,0,-roll*D*.85+sin(time+k)*.062+down*.05)
  }
  if(level&&threat)add(missed%2?'Bf109':'Fw190',threat*(80-threatAge*23),18-threatAge*4,-115+threatAge*23,threat*2.35,.65)
  if(level&&st===1&&age<18)for(let k=0;k<10;k++)add('Spitfire',(k%2?1:-1)*(28+k*11+age*4),14+age*2,-110-k*13-age*10,.25)
 }
 if(arcade&&!fall&&!dogfight()&&!portRun()){ 
  // Wingmen peel off sideways as the player catches up.
  for(let k=0;k<2;k++){
   let side=k===0?-1:1
   let tick=(travel-formationStart)/53;let z=-85-30*cos(tick*.43+k)+max(0,tick-(k?16:8))*15
   if(z<18)add('Swordfish',side*(47+9*sin(age*.68+k))-x,24-alt*.305+sin(age*1.2+k)*3,z,.03*sin(age),.09*sin(age+k))
   else if(z>56)add('Swordfish',side*(78+24*sin(age*.38+k))-x,31-alt*.305+sin(time+k)*6,-max(90,650-(z-56)*2.5),0,.12*sin(age))
  }
 }
 if(encounter?.plane&&!fall){
  const e=encounter,t=e.at-age
  add(e.type,e.x-x+e.side*t*27,(e.alt-alt)*.305+sin(t*2)*1.4,-t*74,e.side*2.79,.36*e.side*sin(t*1.2),1.13)
 }
 return a
}
function eventText(str,duration=1.45){lastEvent=str;eventUntil=age+duration}
function danger(){
 if(dash)return !!dashRisk()
 if(!encounter||encounter.resolved)return false
 if(dogfight()&&speed>=115)return false
 return abs(x-encounter.x)<(encounter.plane?15:19)&&abs(alt-encounter.alt)<(encounter.plane?22:42)
}
let lastWingImpact=-10
function updateEncounter(dt){
 if(arcade&&detonation||fall||portRun()&&dist<=445)return
 if(arcade&&age-lastWingImpact>1.3&&flightTraffic().some(f=>f.name==='Swordfish'&&abs(f.x)<13.3&&abs(f.y)<4.8&&abs(f.z)<6)){
  lastWingImpact=age;damage=min(1,damage+.36);hitAirframe(x>0?1:-1);eventText('Wing collision  ·  '+Math.round(100-100*damage)+'% left')
  if(damage>=.999){beginFall('Your wing clipped another Swordfish. Leave room as you overtake.');return}
 }
 if(!encounter&&age>nextThreat-(level?2.55:3.05)){
  const plane=!arcade||(!dogfight()&&(level?encounterIndex%3===2:encounterIndex%3===1))
  let side=(encounterIndex%4<2?1:-1)*(level?-1:1)
  if(arcade&&encounterIndex>0&&Math.random()<.5)side*=-1
  // Snapshot the lane once. Players can evade before the closest pass.
  encounter={at:nextThreat,plane,side,x,alt,source:level&&!plane?activeGroup().filter(u=>u.hp>0).at(encounterIndex%2)||focus:null,dir:x>27?-1:x< -27?1:-side,type:encounterIndex%2?'Fw190':'Bf109',resolved:false}
  encounterIndex++;burst(.18,.2,side,.05);chime(396,.17,.14)
 }
 const e=encounter
 if(!e)return
 let remaining=e.at-age
 if(!e.resolved){
  let crash=false
  if(e.plane){
   const f=flightTraffic().at(-1)
   crash=abs(f.z)<5.4&&abs(f.x)<12.8&&abs(f.y)<4.8
  }else crash=remaining<=0&&danger()
  if(crash||remaining<-.09||(!e.plane&&remaining<=0)){
   e.resolved=true
   if(crash){
    const desc=e.plane?'Mid-air collision':dogfight()?'Fighter fire':'Flak damage'
    damage=min(1,damage+(arcade?(level?(e.plane?.38:portRun()?.34:.23):(e.plane?.36:.32)):.29))
    held=false;hurtText=desc;if(arcade)hitAirframe(e.side);else{lastHurt=age;impact();pitch-=4;roll+=e.side*10}
    eventText(desc+'  ·  '+Math.round(100-100*damage)+'% aircraft remaining',1.65)
    if(!arcade)cue(lastEvent,1.65)
    if(damage>=.999){beginFall(desc+'. Bank as soon as a warning appears and hold until you see CLEAR.');return}
   }else{
    eventText(e.plane?'Fighter clear':'Fire evaded',1.15);burst(.24,.13,-e.side,0)
   }
  }
 }
 if(remaining<-.86){encounter=null;nextThreat=age+(arcade?(level?2.82:3.69):level?8:10.6)}
}
function beginFall(reason){
 if(fall)return
 stopRadio();damage=1;fall={land:level&&arcade&&sortie?.floor>6,t:0,side:roll>=0?1:-1,water:-1,reason,initial:alt}
 encounter=null;resetInput();impact();burst(1.65,.82,0,0)
}
function fallStep(dt){
 const f=fall;f.t+=dt;power=0;speed=max(0,speed-19*dt)
 if(f.water<0){
  pitch=mix(pitch,-68,dt*1.35);roll=mix(roll,f.side*92,dt*.84)
  if(level&&arcade){x+=sin(heading*D)*speed*.48*dt;sortie.z-=cos(heading*D)*speed*.48*dt}
  travel+=speed*.48*dt;alt=max(0,alt-(9+f.t*max(23,f.initial*.43))*dt)
  if(alt<=(f.land?max(40,sortie.floor-30):.1)){f.water=f.t;burst(1.9,1.25,0,0);bump=.48}
  return
 }
 const splash=f.t-f.water
 if(splash>1.55){
   if(!arcade){fall=null;if(level)lose();else fail('Into the sea',f.reason);return}
   card(level?'III   /   Brest':'I   /   Bismarck','Aircraft lost','<p>'+f.reason+'</p>'+entry(level?(dogfight()?'Fighters remaining':'Objectives cleared'):'Defences remaining',dogfight()?activeGroup().filter(u=>u.hp>0).length:level?portSites.filter(a=>!a.hp).length+' / 3':Math.ceil(shipHP/shipMax*100)+'%'),primary(checkpoint?'Retry from harbour':'Fly again','startStrike(level,checkpoint)')+btn('Main menu','home()'))
 }
}
function projectPoint(x,y,z){
 const v=new T.Vector3(x,y,z).project(camera)
 return {x:(1+v.x)*W*.5,y:(1-v.y)*H*.5}
}
// Forgiving screen-space game target with bank-aware hit testing.
function targetFrame(){
 if(dash)return dashFrame(focus)
 if(level&&arcade)return unitFrame(focus)
 const p=shipPose(),u=projectPoint(p.x,9,p.z),v=projectPoint(p.x+99,9,p.z+99*cos(p.ry))
 let radius=clamp(Math.hypot(v.x-u.x,v.y-u.y),40*viewScale,W*.38)
 return {...u,r:radius*1.12,a:Math.atan2(v.y-u.y,v.x-u.x),h:max(14*viewScale,radius*.125)}
}
function aimPoint(t){
 if(!mouseFire&&(pressed('act')||aimX<0)){
   return {x:t.x+sin(time*2)*t.r*.25,y:t.y+sin(time*4)*t.h*.33,assist:true}
 }
 return {x:aimX,y:aimY,assist:false}
}
function aimed(t,p){
 if(t.air)return Math.hypot(p.x-t.x,p.y-t.y)<max(23*viewScale,t.r*1.16)
 const dx=p.x-t.x,dy=p.y-t.y,u=dx*cos(t.a)+dy*sin(t.a),v=-dx*sin(t.a)+dy*cos(t.a)
 return abs(u)<t.r*1.04&&v<t.h*1.2&&v>-(abs(u)<t.r*.45?2.22:1.32)*t.h
}
function fireShot(){
 pointedFoe()
 const t=targetFrame(),p=aimPoint(t),allowed=!portRun()||t.visible
 const landed=allowed&&(portRun()?portHit(t,p):aimed(t,p))
 if(!allowed&&p.assist){p.x=W*.5;p.y=H*.45}
 shotsFired++;shotDelay=.125;heat=min(1,heat+.045)
 const s={x:p.x,y:p.y,side:shotsFired%2?1:-1,t:age,landed}
 shots.push(s);burst(.094,.24,s.side*.32,0);chime(101,.09,.16)
 if(landed){
  hits++;lastHit=age;shipHP=max(0,shipHP-(!p.assist&&hits%3===0?2:1))
  if(hits%5===0){burst(.14,.105,0,.07);chime(547,.07,.05)}
  confirmHit(p.x,p.y,!shipHP)
  if(level)focus.hp=shipHP
  if(!shipHP&&level){endFoe()}
  else if(!shipHP){
   detonation=.001;encounter=null;bump=opts.calm?.06:.39;resetInput()
   burst(2.4,1.7,0,.02);burst(2.6,1,.25,.49);burst(2.5,1,-.21,1.05);chime(69,1.85,.59)
  }
 }
 if(heat>=.999){cooling=true;chime(187,.28,.13)}
}
function strikeStep(dt,steer,lift,throttle){
 warning=10000
 if(level){brestStep(dt,steer,lift,throttle);return}
 if(!flying){
  if(!mouseFire&&!pressed('act')&&!steer&&!lift&&!throttle){age=0;return}
  flying=true
 }
 shots=shots.filter(s=>age-s.t<.52)
 if(detonation){
  detonation+=dt;roll=mix(roll,0,dt*2);pitch=mix(pitch,0,dt*3);travel+=dt*18
  if(detonation>4.4)card('Mission I   /   North Atlantic','Defences broken',
   '<p>'+('Bismarck is burning but still afloat. You have two torpedoes. Each takes six seconds to arrive. Watch the gold plate on the hull and press '+key('act')+' as it reaches the 6 SEC dot. The plate is a fictional weak spot for this game.')+'</p>'+entry('Aircraft remaining',Math.round((1-damage)*100)+'%')+entry('Shots on target',Math.round(100*hits/shotsFired)+'%')+entry('Flight time',clock(age-detonation)),
   primary('Sinking Bismarck','beginTiming()')+btn('Main menu','home()'))
  return
 }
 if(throttle)throttleToast=age+2
 power=clamp(power+throttle*dt*.65,0,1)
 speed=mix(speed,40+power*90-10*damage,dt*1.88)
 const trim=opts.assist?clamp(((level?(dogfight()?141:dist<620?alt:118):74)-alt)*.28,-12,12):0
 pitch=mix(pitch,lift?lift*29:trim-8*clamp(1-(age-lastHurt)/.54,0,1),dt*3.8)
 roll=mix(roll,steer*30+sin(time*2)*(.4+damage*2.6),dt*(3.95-damage))
 alt=clamp(alt+pitch*dt,0,184);x=clamp(x+(roll*(.78+speed*.0045)-(steer||encounter&&!encounter.resolved?0:.29*x))*dt,-98,98)
 heading=wrap(course[0]+roll*.4+x*.05);travel+=dt*speed*.59
 dist=max(300,dist-dt*(dist-300)*speed*.0011)
 if(alt<=2){beginFall('You struck the waves. Hold '+key('up')+' to climb when the water gets close.');return}
 updateEncounter(dt)
 if(fall)return
 shotDelay-=dt
 const firing=shipHP&&(mouseFire||pressed('act'))
 if(cooling||!firing){heat=max(0,heat-dt*(cooling?.53:.65));if(heat<=.01)cooling=false}
 if(firing&&!cooling&&shotDelay<=0&&shipHP>0)fireShot()
}
function chime(freq,length,volume){
 if(!ac||!opts.sound)return
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime
 o.type='triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.48,t+length)
 g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+length);o.connect(g);g.connect(master);o.start();o.stop(t+length)
}

// Fictional, compressed interpretation of the naval harbour at Brest.
// Repeated building parts share one set of buffers per shape.
let harbour=null,deckExtras=[],stacks=[],harbourSparks=[],harbourLamps=[]
// Coastal countryside, deliberately fictional. The low town sits on a
// plateau; further hills ease in beyond the last two streets.
function brestLandscape(group,rnd){
 const geometry=new T.PlaneGeometry(10320,7200,258,180)
 geometry.rotateX(-Math.PI/2);geometry.translate(0,0,-1860)
 const verts=geometry.attributes.position,colors=new Float32Array(verts.count*3)
 const green=new T.Color(),dry=new T.Color(0xa99e72),leaf=new T.Color(0x4b6345)
 function headland(x){
  const s=Math.abs(x)
  return Math.min(-307+Math.max(0,s-297)*4.6,
    237+640*clamp((s-670)/1520,0,1)+130*sin(.005*x)+121*cos(.009*x)+28*sin(.023*x))
 }
 function ground(x,z){
  const inland=clamp(Math.max((-z-744)/1250,(Math.abs(x)-1320)/1255),0,1)
  const shore=clamp((headland(x)-z)/125,0,1)
  const spine=1+sin(x*.0031+z*.004)*.28+.22*sin(x*.0065-z*.0046)+.09*cos(x*.017+z*.012)+.045*sin(z*.041)
  return mix(-24,6.76+inland*inland*130*spine,shore)
 }
 for(let j=0;j<verts.count;j++){
  const x=verts.getX(j),z=verts.getZ(j),y=ground(x,z)
  verts.setY(j,y)
  const plot=Math.floor((x+41*sin(z*.002))/200)*617+Math.floor((z+66*sin(x*.003))/160)*431
  green.copy(leaf).lerp(dry,clamp(.35+.19*sin(plot)+.12*sin(plot*.51)+.09*rnd()+.28*clamp((7-y)/8,0,1),0,1))
  green.multiplyScalar(.83+.24*rnd());green.toArray(colors,j*3)
 }
 geometry.setAttribute('color',new T.BufferAttribute(colors,3));geometry.computeVertexNormals()
 // A tile of narrow fields, borders and branching country lanes. Fine
 // mottling is static so long views cost just one textured surface.
 const tile=document.createElement('canvas');tile.width=tile.height=768
 const c=tile.getContext('2d')
 c.fillStyle='#bec6a9';c.fillRect(0,0,768,768)
 for(let i=0;i<7;i++){
  let v=0
  while(v<768){
   const l=42+Math.floor(114*rnd())
   c.fillStyle=['#d5d3ac','#afbf9a','#b1b898','#e3d7b1','#d5c5a6','#a8bb93'][Math.floor(rnd()*6)]
   c.fillRect(i*110,v,110,l);c.fillStyle='#677553';c.fillRect(i*110,v,110,3)
   for(let k=0;k<24;k++){c.fillStyle='#353b3027';c.fillRect(i*110+k*4.57,v,1,l)}
   v+=l
  }
  c.fillStyle='#667555';c.fillRect(i*110,0,3,768)
 }
 for(let i=0;i<32000;i++){
  c.fillStyle=i%2?'#2d462c33':'#fff4c934';c.fillRect(rnd()*768,rnd()*768,rnd()*5,2)
 }
 for(let k=0;k<3;k++){
  c.beginPath()
  for(let j=0;j<=768;j+=8)c.lineTo(j,122+k*255+48*sin(j*TAU/768+k*2))
  c.strokeStyle='#66664f';c.lineWidth=7;c.stroke();c.lineWidth=4;c.strokeStyle='#c5bda2';c.stroke()
 }
 const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(12,8);map.anisotropy=4
 group.add(new T.Mesh(geometry,new T.MeshLambertMaterial({map,vertexColors:true})))
 return {ground,headland}
}
// Window panes, weathering, lintels, shutters and contact shade baked
// into one shared wall texture. Every block can use a different tint.
function brestElevation(){
 const a=document.createElement('canvas');a.width=a.height=256
 const g=a.getContext('2d'),rng=seedNoise(111)
 const wall=g.createLinearGradient(0,0,0,256)
 ;[[0,'#827e76'],[.085,'#f6f4f1'],[.62,'#e2ded4'],[1,'#7b766e']].forEach(([n,c])=>wall.addColorStop(n,c))
 g.fillStyle=wall;g.fillRect(0,0,256,256)
 for(let i=0;i<4000;i++){g.fillStyle='#100c0911';g.fillRect(rng()*256,rng()*256,rng()*5,rng()*2)}
 for(let y of [27,86,145,204]){
  g.fillStyle='#fef9e766';g.fillRect(0,y-9,256,3)
  for(let x of [19,73,126,180,234]){
   g.fillStyle='#403f38';g.fillRect(x-12,y,25,39)
   g.fillStyle=rng()<.1?'#efc574':rng()<.55?'#56636c':'#303a45';g.fillRect(x-10,y+3,21,33)
   g.fillStyle='#948e81';g.fillRect(x,y+3,2,33);g.fillRect(x-10,y+15,21,2)
   g.fillStyle='#fff8dd';g.fillRect(x-14,y+38,29,4)
   g.fillStyle='#17202555';g.fillRect(x-12,y+42,24,3)
   if(rng()<.65){g.fillStyle='#484d45';g.fillRect(x-21,y,7,36);g.fillRect(x+15,y,7,36)}
  }
 }
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshLambertMaterial({map})
}
function buildHarbour(){
 const group=new T.Group(),rnd=seedNoise(53149),bins={},q=new T.Object3D()
 const {ground,headland}=brestLandscape(group,seedNoise(415))
 const geometry={block:new T.BoxGeometry(),drum:new T.CylinderGeometry(.5,.5,1,14),
  cone:new T.ConeGeometry(.5,1,8),rock:new T.IcosahedronGeometry(.5,1),
  wall:new T.BoxGeometry(),tree:new T.IcosahedronGeometry(.5,0)}
 function part(kind,X,Y,Z,w,h,d,c,angle=0){
   q.position.set(X,Y,Z);q.scale.set(w,h,d);q.rotation.set(0,0,angle);q.updateMatrix()
   ;(bins[kind]??=[]).push([q.matrix.clone(),c])
 }
 const box=(...a)=>part('block',...a),round=(...a)=>part('drum',...a)
 function girder(x,y,z,u,v,size,c){box((x+u)/2,(y+v)/2,z,Math.hypot(x-u,y-v),size,size,c,Math.atan2(v-y,u-x))}
 const roof=0x454649,limestone=0xbeb096,slate=0x535b63,iron=0x343a39,dark=0x182427,brick=0x834b36
 // The two sea walls lead the eye from the open sea towards the port.
 // Their lamps stay in the same place throughout the camera transition.
 function beacon(x,z,s){
  round(x,8,z,26,16,26,slate)
  for(let j=0;j<4;j++)round(x,19+6*j,z,16-j*1.1,6,16-j*1.1,j%2?brick:limestone)
  round(x,40,z,17,2,17,dark);round(x,45,z,9,9,9,0xdbc78f)
  for(let k=0;k<8;k++)round(x+4.48*cos(k*.7854),45,z+4.48*sin(k*.7854),.49,9,.49,iron)
  part('cone',x,52,z,14,7,14,roof);round(x,57,z,.4,6,.4,iron)
  harbourLamps.push([x,45,z+4,s<0?'#ff6640':'#74f4db',21])
 }
 function terrace(x,z){
  round(x,8.8,z,19,6,19,0x706e63);round(x,12,z,20,.83,20,0xbbb49d)
  round(x,12.6,z,15,.46,15,iron)
  for(let j=0;j<10;j++){
   let t=j*.62832
   round(x+8*cos(t),13.1,z+8*sin(t),1.31,1.92,1.31,j%2?slate:limestone)
  }
  harbourSparks.push([x,14.5,z])
 }
 for(let s of [-1,1]){
  let bx=286*s
  box(347*s,1,398,124,11,50,slate)
  box(bx,1,809,30,11,830,0x656965)
  box(bx,6.88,809,32,.89,830,limestone)
  box(bx+13*s,8.05,809,4,2.2,830,slate)
  box(bx-10*s,7.45,809,.5,.15,830,0xede4c7)
  beacon(bx,1216,s)
  for(let i=0;i<42;i++){
   let z=408+i*19
   box(bx-15*s,1.89,z,2.11,10.58,2.31,iron)
   box(bx-15*s,6.22,z,2.45,.94,2.59,0xca965d)
   part('rock',bx+18*s,2,z,19,11,24,0x535857)
   if(i%4===0)harbourLamps.push([bx-13*s,8,z,'#ffd197',5.2])
  }
  for(let z of [441,656,864,1084])terrace(bx,z)
  for(let z of [-210,-113,31,174,316])if(s>0||z<280)terrace(403*s,z)
  for(let x of [137,257,415])terrace(x*s,-271)
 }
 // Objective plots. Their individual buildings are supplied separately.
 box(-420,2,340,128,14,104,0x766e63)
 box(330,7,-537,128,8,104,0x8d8b7a)
 box(0,-10,-708,3200,34,870,0x727664)
 for(let s of [-1,1]){
  box(s*794,-1.5,-45,796,17,942,0x787265)
  for(let j=0;j<9;j++){
   if(s<0&&j===0)continue
   let z=310-j*68
   box(s*407,7,z,42,3,55,0x585b52)
   box(s*470,17,z,59,21,46,j%3?limestone:brick)
   box(s*470,28,z,61,3,47,roof)
   for(let n=0;n<5;n++)box(s*440,19,z-16+n*8,2,6,5,dark)
  }
 }
 // Rows of slate-roofed houses climb the hillside.
 for(let j=0;j<6;j++)for(let i=0;i<52;i++){
  let x=-817+i*32+rnd()*4,z=-411-j*61-rnd()*4
  if(Math.abs(x-330)<86&&Math.abs(z+537)<76)continue
  if(Math.abs(x-138)<32&&Math.abs(z+570)<65)continue
  if(i%8===4)continue
  let w=23+rnd()*7,h=13+rnd()*15+j*2.5+sin(.011*x)*6
  // Keep the low flight corridor open over the industrial roofs.
  if(Math.abs(x)<135){h=Math.min(h,11+rnd()*5);w=Math.min(w,26)}
  let c=[0xb6ae9d,0xe1d3ac,0xb69d8b,0x918b7b,0xcabfa7,0xc3b19e][Math.floor(rnd()*6)]
  part('wall',x,7+h/2,z,w,h,36,c)
  for(let s of [-1,1])box(x+s*w*.24,10+h,z,w*.63,2.2,41,rnd()<.16?brick:roof,-s*.59)
  box(x+w*.23,12+h,z-4,3,10,4,brick)
  box(x,h+10+w*.158,z,1.22,1.12,40.5,0x5f5a54)
  box(x,7.08,z,w+4,.3,41,0x54514a)
  if(j<=2){
   box(x,12.12,z+18.47,w*.9,1.17,2.9,j%2?0x834737:0x4b675c)
   box(x,h+6.15,z+18.36,w,1.01,.77,limestone)
   box(x-5,10.5,z-18.17,4.31,7.4,.71,iron)
   box(x,9.5,z+18.17,3.7,5.8,.81,iron)
  }
 }
 for(let i=0;i<110;i++){
  let x=rnd()*1840-920,z=-556-rnd()*240
  if(Math.abs(x)>152&&Math.abs(x-330)>90)part('tree',x,13+rnd()*3,z,13+rnd()*9,16+rnd()*10,18,0x435442)
 }
 // Church spire above the rooftops.
 box(138,43,-570,35,86,44,limestone);box(138,93,-570,22,32,25,0xb6ab92)
 for(let x of [132,138,144])box(x,95,-557,3,13,2,dark)
 part('cone',138,137,-570,37,62,38,slate);box(138,170,-570,1,9,1,iron)
 box(138,29,-605,26,46,66,0xbdb49d)
 for(let s of [-1,1]){
  box(138+7*s,58,-605,20,2,68,slate,-s*.67)
  for(let k=0;k<5;k++){
   box(138+14*s,24,-596-9*k,3,39,1.7,0x998e7e)
   box(138+13*s,36,-600-9*k,.74,14,3.9,dark)
  }
  box(138+10*s,98,-570,1.7,15,17,dark)
 }
 for(let k=0;k<4;k++){
  box(138,55+18*k,-570,k<2?37:25,2,k<2?46:28,0xd1c7ad)
 }
 // North-south boulevards and narrower lanes between the rows.
 const road=0x50504b,curb=0xaba590
 for(let j=0;j<6;j++){
  const z=-442-j*61
  box(0,7.04,z,1660,.41,17,road)
  for(let s of [-1,1])box(0,7.29,z+s*7.81,1660,.32,1.18,curb)
  for(let k=0;k<63;k++){
   let x=-820+26*k
   if(Math.abs(x-330)<79&&Math.abs(z+537)<60)continue
   box(x,7.29,z,8.1,.19,.51,0xbab6a4)
   if(k%4===1){
    round(x,11,z+8,.77,8,.77,0x443931)
    part('tree',x,16,z+8,10,12,9,k%3?0x4d6041:0x67724d)
   }
  }
 }
 for(let i=4;i<52;i+=8){
  let cx=-815+32*i
  box(cx,7.26,-599,24,.21,425,road)
  for(let s of [-1,1])box(cx+12*s,7.41,-599,1,.24,425,curb)
  for(let j=0;j<23;j++)box(cx,7.49,-395-j*18,.55,.12,9,0xc1b898)
 }
 // Locally-tinted suburbs, water towers and farmsteads against a wider
 // coastal backdrop. The skyline is separate from the playable shoreline.
 function villa(x,z,y,w,h,d){
  const c=[0xc5b795,0xe4dbbd,0xa87859,0xc7b6a3,0xbec2be,0xd3c7ab][Math.floor(rnd()*6)]
  part('wall',x,y+h*.5-1,z,w,h+2,d,c)
  const top=rnd()<.21?0x805547:0x4c5053
  for(let s of [-1,1])box(x+w*.25*s,y+h+w*.125,z,w*.61,1.41,d+2,top,-s*.48)
  if(rnd()>.53)box(x-.21*w,y+h+.16*w,z+d*.3,2,10,2,brick)
 }
 for(let s of [-1,1]){
  const lane=s*552
  box(lane,7.11,5,26,.38,812,road)
  for(let i=0;i<42;i++)box(lane,7.4,402-i*19,1,.22,8,limestone)
  for(let i=0;i<8;i++){
   const z=370-82*i
   box(s*866,7.04,z,622,.23,14,road)
   for(let k=0;k<9;k++){
    const x=s*(607+k*65)
    if((i+k)%6===1){
     box(x,7.12,z-39,56,.55,49,0x686b60)
     for(let m of [-1,1]){
      round(x+13*m,18,z-39,22,22,22,0xbeb6a7)
      round(x+13*m,29,z-39,23,2,23,slate)
      round(x+13*m,30.7,z-39,6,2,6,iron)
     }
    }else if((k+i)%4===0){
     part('wall',x,19,z-41,48,24,52,0x9f6651)
     box(x,31,z-41,49,1.63,54,iron)
     for(let n=0;n<3;n++)box(x+14*n-14,32.5,z-41,8.4,1.82,37,0x8f9a9e)
     round(x-18,32,z-19,5.11,65,5.11,brick)
     round(x-18,64,z-19,5.9,3,5.9,iron)
    }else{
     villa(x-11,z-39,7,29,12+rnd()*21,42)
     villa(x+16,z-36,7,20,15+rnd()*19,36)
    }
   }
  }
  for(let j=0;j<7;j++)for(let i=0;i<13;i++){
   let x=s*(887+i*42),z=-355-j*64
   if((j+2*i)%7===2)continue
   villa(x,z,7,27+rnd()*11,14+rnd()*20,32+rnd()*12)
  }
  for(let j=0;j<18;j++){
   const x=s*(1290+rnd()*1400),z=headland(x)-122
   part('rock',x,-12,z+95,64+rnd()*140,45+rnd()*45,165,0x727565)
  }
 }
 for(let j=0;j<130;j++){
  const x=rnd()*4300-2150,z=-863-rnd()*1394,y=ground(x,z)
  villa(x,z,y-2,20+rnd()*15,10+rnd()*14,38)
  if(j%3===0)villa(x+51,z-7,ground(x+51,z-7)-1,27,17,34)
 }
 for(let j=0;j<235;j++){
  const x=rnd()*5410-2705,z=-832-rnd()*2134
  for(let i=0;i<7;i++){
   let u=x+15*i,v=z+35*sin(i*.54+j)
   part('tree',u,ground(u,v)+6,v,21+rnd()*15,21+rnd()*16,21+rnd()*16,[0x3a4b36,0x47533c,0x566349][i%3])
  }
 }
 // A civic clock tower, market arcade and square west of the docks.
 box(-559,9,374,94,4,77,limestone)
 part('wall',-591,26,376,28,32,69,0xd0af8d)
 box(-591,43,376,31,3,71,roof)
 round(-575,43,377,21,68,21,limestone)
 for(let h of [52,66,77])round(-575,h,377,26,2,26,slate)
 part('cone',-575,89,377,25,26,25,0x434749)
 for(let k=0;k<8;k++){
  let a=k*TAU/8
  box(-575+10*sin(a),71,377+10*cos(a),2.51,8,2.51,dark)
 }
 for(let k=0;k<6;k++){
  const x=-516-k*10
  box(x,13,350,8.7,5,12,0x7b6140)
  box(x,16,350,10,.9,13,k%2?brick:limestone)
 }
 // Quay edge, mooring posts, sheds and tall chimneys.
 box(0,3,-272,1750,11,12,slate);box(0,9,-271,1750,1.8,13,limestone)
 for(let j=-48;j<=48;j++){let x=j*15;box(x,3,-265,2.1,11,1.6,iron);round(x,11,-270,2,3,2,dark)}
 for(let i=0;i<14;i++){
  let x=i*99-650
  box(x,16,-332,94,20,69,i%2?0x865943:0x857e6c)
  for(let j=-1;j<2;j++){
   let u=x+j*30
   for(let s of [-1,1])box(u+8*s,29,-332,19,2,73,slate,-s*.42)
   box(u,17,-297,17,13,1,dark);box(u,24,-296,24,2,2,0x9cabb0)
   box(u,17,-367,17,13,1,dark);box(u,24,-368,24,2,2,0x9cabb0)
   box(u,33.2,-332,.71,.84,72,0xa5a39a)
   for(let s of [-1,1]){
    box(u+s*9.4,29.6,-332,7.36,.48,48,0x7a8b92,-s*.42)
    for(let k of [-18,-6,6,18])box(u+s*9.4,29.91,-332+k,7.76,.55,.62,iron,-s*.42)
    box(u+s*11.1,15.5,-296.3,.96,19,.97,iron)
   }
  }
 }
 // Paving seams, rails, a tree-lined road and freight wagons beyond the quay.
 box(0,7.22,-287,1430,.47,20,0x66635d)
 box(0,7.17,-374,1490,.45,15,0x4e5251)
 for(let s of [-1,1]){
  box(0,7.53,-287+s*2,1470,.21,.48,iron)
  box(0,7.58,-287+s*2,1470,.09,.18,limestone)
  box(0,7.55,-374+s*6.8,1470,.22,.61,limestone)
 }
 for(let j=-48;j<49;j++)box(j*14,7.52,-374,6,.19,.42,0xc9bf9e)
 for(let j=-8;j<9;j++){
  const x=j*22+3
  if(j%5===0)continue
  box(x,9.17,-287,21,1.32,6,iron)
  box(x,12.33,-287,20,5.51,5.89,j%2?0x86492f:0x576355)
  box(x,15.29,-287,20.58,.64,6.46,roof)
  for(let s of [-1,1]){
   box(x+s*5,8.03,-287,3.42,1.26,5.56,dark)
   for(let k of [-7,0,7])box(x+k,12.38,-287+s*3,.45,5.73,.4,iron)
  }
 }
 for(let j=-22;j<23;j++){
  const x=j*21+4
  round(x,11,-381,.88,8,.88,0x433e37)
  part('rock',x,16,-381,8,9+rnd()*5,7.4,j%2?0x485442:0x56634b)
  if(j%3===0){
   round(x,12,-370,.42,10,.42,iron)
   round(x,17.46,-370,1.49,1.6,1.49,0xe3c991)
   harbourLamps.push([x,17.5,-370,'#ffca71',4.5])
  }
 }
 for(let k of [-525,-337,-299,188,313,364,548]){
  let H=49+68*rnd(),Z=-410-rnd()*29
  round(k,H/2,Z,12,H,12,brick)
  for(let j=0;j<4;j++)round(k,H-3-j*5,Z,12.7,2,12.7,j%2?brick:0xbfa883)
  round(k,H,Z,13,3,13,iron);stacks.push([k,H,Z])
 }
 // Harbour cranes with trussed booms and suspended cables.
 function crane(x,z,s,h){
  const c=rnd()>.45?0x8b532b:0x505650
  for(let dir of [-1,1]){
   girder(x+dir*13,8,z,x+dir*6,33,3.4,c);girder(x+dir*6,33,z,x-dir*12,9,1,c)
  }
  box(x,34,z,27,5,18,iron);box(x-s*7,41,z,12,12,12,c);box(x-s*7,43,z+6,10,4,1,dark)
  girder(x,36,z,x-s*8,62,2.6,c);girder(x-s*15,37,z,x-s*8,62,1.8,c)
  const tip=x+s*47
  for(let dy of [0,4])girder(x,38+dy,z,tip,h+dy,1.6,c)
  for(let j=0;j<10;j++)girder(x+s*j*4.7,38+(h-38)*j*.1+(j%2)*4,z,x+s*(j+1)*4.7,38+(h-38)*(j+1)*.1+(1-j%2)*4,.86,c)
  girder(x-s*8,62,z,tip,h+4,.67,iron)
  box(tip,h-16,z,.65,34,.65,iron);box(tip,h-33,z,2,4,2,iron)
 }
 for(let i=0;i<11;i++){
  let x=-545+i*108
  if(Math.abs(x)>164)crane(x,-285,i%2?-1:1,54+rnd()*31)
 }
 for(let s of [-1,1]){
  for(let z of [-175,-37,95,255])crane(410*s,z,-s,62+rnd()*15)
  for(let i=0;i<10;i++){
   let x=s*(464+(i%4)*30),z=-279-Math.floor(i/4)*30
   round(x,20,z,27,30,27,0x9c9992);round(x,35,z,29,2,29,slate)
  }
 }
 // Floating smoke beacons and barrage balloons.
 for(let i=0;i<6;i++){
  let x=(i-2.5)*192+(i<3?-100:100),z=-335-i*28,h=117+39*sin(i*3.9)
  part('rock',x,h,z,47,16,16,0x535753);box(x+19,h,z,5,17,5,0x444647,.38)
  box(x,7+h*.5,z,.42,h-12,.42,0x424441)
 }
 const plaster=brestElevation(),matte=new T.MeshLambertMaterial()
 // Keep one material for all masonry, batch spatially for frustum culling.
 for(let [kind,arr] of Object.entries(bins)){
  const tiles=new Map()
  for(const pair of arr){
   const m=pair[0].elements
   const id=kind==='block'||kind==='wall'||kind==='tree'?Math.floor(m[12]/810)+32*Math.floor(m[14]/810):0
   if(!tiles.has(id))tiles.set(id,[])
   tiles.get(id).push(pair)
  }
  for(const tile of tiles.values()){
   const mesh=new T.InstancedMesh(geometry[kind],kind==='wall'?plaster:matte,tile.length)
   tile.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
   mesh.computeBoundingSphere();group.add(mesh)
  }
 }
 group.userData.traffic=brestTraffic(group)
 return group
}
// Passenger cars, delivery vans and lorries on the waterfront and lanes.
// A single dynamic batch keeps traffic animated even at low quality.
function brestTraffic(group){
 const routes=[]
 for(let i=0;i<12;i++)routes.push([0,-374,1458,false])
 for(let z of [-442,-625,-686])for(let i=0;i<6;i++)routes.push([0,z,1600,false])
 for(let x of [-552,552,-431,-175])for(let i=0;i<5;i++)routes.push([x,0,Math.abs(x)===552?655:364,true])
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),routes.length*11)
 m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(m)
 const q=new T.Object3D(),paint=[0x465641,0x5b615c,0x753f31,0x363938,0x857455,0x333d47]
 let first=true
 return function move(){
  let n=0
  routes.forEach(([cx,cz,w,vertical],i)=>{
   const dir=i%2?1:-1,truck=i%3===0,delta=((time*(12+i%7)+i*203.12)%w-w*.5)*dir
   if(vertical&&Math.abs(cx)!==552)cz=-580
   const x=cx+(vertical?-dir*3.36:delta),z=cz+(vertical?delta:dir*3.36)
   const c=paint[i%paint.length]
   function element(a,b,d,l,h,r,tint){
    q.position.set(x+(vertical?d:dir*a),7.54+b,z+(vertical?dir*a:d))
    q.scale.set(vertical?r:l,h,vertical?l:r);q.updateMatrix()
    m.setMatrixAt(n,q.matrix)
    if(first)m.setColorAt(n,new T.Color(tint))
    n++
   }
   element(0,-.04,.1,truck?10:7,.09,4,0x373939)
   element(0,1.16,0,truck?9.4:6.4,1.44,3.1,c)
   element(truck?2.58:0,2.22,0,truck?2.51:3.93,1.23,2.78,0x293b3e)
   element(truck?2.58:0,2.92,0,truck?2.91:4.18,.41,2.99,c)
   element(truck?-1.73:-2,truck?2.54:1.82,0,truck?5.78:1,truck?2.52:.31,3.19,truck?0x928669:c)
   for(let s of [-1,1]){
    element(truck?4.72:3.23,1.32,s*1.09,.18,.42,.54,0xffd78f)
    for(let j of [-1,1])element(j*(truck?3.19:2.06),.67,s*1.51,1.4,1.33,.4,0x1e201e)
   }
  })
  first=false;m.instanceMatrix.needsUpdate=true
 }
}
function shipDetail(){
 const group=new T.Group(),obj=new T.Object3D(),rnd=seedNoise(72)
 // Small deck figures in naval blue and painted pennants are scenery only.
 const sailors=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial({color:0x182127}),66)
 for(let i=0;i<66;i++){
  let z=(i%2?1:-1)*(24+rnd()*22),side=i%4<2?-1:1
  obj.position.set(side*(3+rnd()*1.7),6.05,z);obj.scale.set(.58,1.6+rnd()*.3,.56)
  obj.updateMatrix();sailors.setMatrixAt(i,obj.matrix)
 }
 group.add(sailors)
 for(let [x,y,z,a,b,d,c] of [[0,11,43,.28,16,.28,0x1d2627],[0,17,46,.3,3.8,6,0x9f3122],[0,17,46,.4,1.04,6.12,0xe6d9b9],[0,17,45,.41,3.9,1.03,0xe6d9b9],[0,17,46,.46,.59,6.15,0x161718],[0,17,45,.46,3.9,.59,0x161718]]){
   const m=new T.Mesh(new T.BoxGeometry(a,b,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);group.add(m)
 }
 return group
}
function renderRaid(){
 if(!harbour){harbour=buildHarbour();scene.add(harbour)}
 harbour.visible=true;harbour.position.z=-dist
 harbour.userData.traffic()
 const background=[['Eboat',-351,156,.8],['Eboat',349,124,2.14],['Merchant',-311,-154,.45],['Merchant',301,-156,-.38],['Destroyer',-349,8,.1],['Destroyer',354,0,.19],['Eboat',-134,-155,.96],['Eboat',277,31,1.32],['Eboat',-269,53,.52],['Merchant',-231,-205,1.5],['Merchant',206,-212,1.56],['Eboat',130,162,1.84]]
 for(let [name,a,b,r] of background)place(name,a,0,b-dist,r,.012*sin(time+a),.84)
 for(let u of fleet){
  let pos=shipPosition(u)
  if(pos.y< -37)continue
  place(u.model,pos.x,pos.y,pos.z,pos.ry,pos.rz,u.scale)
  let j=u.id
  if(!deckExtras[j]){deckExtras[j]=shipDetail();scene.add(deckExtras[j])}
  let g=deckExtras[j];g.visible=true;g.position.set(pos.x,pos.y+(u.model==='Destroyer'?0:3.2),pos.z)
  g.rotation.set(0,pos.ry,pos.rz);g.scale.setScalar(u.scale)
  if(u===focus)uni.hull.value.set(pos.x,pos.z,pos.ry,u.half)
 }
 for(let f of interceptors){
  if(f.deadAt&&age-f.deadAt>2.1)continue
  const v=planePosition(f),o=place(f.model,v.x,v.y,v.z,v.ry,v.rz,1.48)
  o.rotation.x=v.pitch
 }
 for(const [x,y,z,c,r] of harbourLamps)light(c,x,y,z-dist,r)
}
// The fly-by camera can look back through the entire harbour. Project the
// effect centres with a signed depth test so nothing reflects across it.
const portView=new T.Vector3()
function portPoint(x,y,z,margin=.27){
 portView.set(x,y,z-dist).applyMatrix4(camera.matrixWorldInverse)
 const depth=-portView.z
 if(depth<12||depth>2600)return null
 portView.applyMatrix4(camera.projectionMatrix)
 if(Math.abs(portView.x)>1+margin||Math.abs(portView.y)>1+margin)return null
 return {x:W*.5*(1+portView.x),y:H*.5*(1-portView.y),
  s:clamp(H*.5*camera.projectionMatrix.elements[5]/depth,.23*viewScale,4*viewScale),
  a:clamp((depth-12)/68,0,1)*clamp((2350-depth)/1230,0,1)}
}
function harbourSmoke(){
 for(let [x,y,z] of stacks){
  for(let i=0;i<13;i++){
   let f=(time*.083+i/13)%1
   let p=portPoint(x+142*f*f+sin(i*13)*f*9,y+8+65*f,z-22*f+cos(i*4)*f*8)
   if(p)puff(0,p.x,p.y,(14+53*f)*p.s,.41*(1-f)*p.a)
  }
 }
 if(opts.calm||detonation)return
 // Timed, fictional sparks link the quay to moving bursts of smoke. Every
 // streak sits in world space, including during the external camera pass.
 for(let j=0;j<harbourSparks.length;j++){
  if(!portSites[0].hp&&j%4)continue
  const [x,y,z]=harbourSparks[j],t=time*(.45+.047*(j%4))+j*.7182
  const f=t%1,phase=(Math.floor(t)+j*63)*19.82
  const start=portPoint(x,y,z)
  if(start&&f<.34){
   const a=start.a*(1-f/.34)
   if(f<.098){
    const r=clamp(29*start.s,7*viewScale,38*viewScale)
    flare(start.x,start.y,r,a*(1-f/.1))
    line(start.x-r*1.38,start.y,start.x+r*1.38,start.y,'#ffd58495',1.15*viewScale)
   }
   puff(0,start.x+f*12*start.s,start.y-f*47*start.s,(9+f*44)*start.s,.54*a)
  }
  const X=x*.14+128*sin(phase),Y=63+32*cos(phase*1.36)+22*sin(phase*3),Z=z+186*sin(phase*.54)
  const point=u=>portPoint(mix(x,X,u),mix(y,Y,u)+26*sin(u*Math.PI),mix(z,Z,u),.58)
  if(f<.48){
   for(let n=0;n<3;n++){
    const u=(f-.046*n)*2.59
    if(u<=0||u>=1)continue
    const a=point(u),b=point(max(0,u-.069))
    if(!a||!b||Math.hypot(a.x-b.x,a.y-b.y)>H*.48)continue
    let size=clamp(a.s*1.34,.74*viewScale,2.5*viewScale)
    ctx.save();ctx.globalAlpha=a.a
    line(a.x,a.y,b.x,b.y,'#ff4e185a',size*4.5)
    line(a.x,a.y,b.x,b.y,'#ff982e',size*1.97)
    line(a.x,a.y,mix(a.x,b.x,.73),mix(a.y,b.y,.73),'#fff6bb',size)
    flare(a.x,a.y,size*3,.73);ctx.restore()
   }
  }
  if(f>.38){
   let k=(f-.38)/.62,p=portPoint(X+18*k,Y+16*k,Z-8*k)
   if(!p)continue
   const r=min(78*viewScale,(5+Math.sqrt(k)*26)*p.s),a=p.a*(1-k)
   puff(0,p.x,p.y,r,.79*a)
   for(let n=0;n<5;n++){
    let angle=phase+n*2.4,dx=cos(angle),dy=sin(angle)
    puff(0,p.x+dx*r*.56,p.y+dy*r*.48,r*.63,.58*a)
    if(k<.25){
     let d=(.66+k*5)*r
     line(p.x+d*dx,p.y+d*dy,p.x+d*.7*dx,p.y+d*.7*dy,'#ffba5ebe',viewScale)
    }
   }
   if(k<.21)flare(p.x,p.y,min(57*viewScale,r*2.15),a*(1-k/.21))
  }
 }
}

// The missions are an alternate-history arcade campaign.
// Each marked vessel and interceptor has its own flight path, health and effects.
let raidPhase='',fleet=[],interceptors=[],focus=null,checkpoint=false,stageAt=0,formationStart=0,focusFlash=0,throttleToast=-1,brakeKey=false
const dogfight=()=>!!(level&&arcade&&raidPhase==='sky')
const activeGroup=()=>dogfight()?interceptors:portSites
function initRaid(retry){
 webWarmCalls(0,10)
 raidPhase=level&&!retry?'sky':'sea';checkpoint=level&&retry
 focus=null;stageAt=age;formationStart=0;focusFlash=0;throttleToast=-1;brakeKey=false
 const foe=(id,model,health)=>({id,model,air:true,hp:retry?0:health,max:health,deadAt:retry?-8:0})
 interceptors=level?[foe(0,'Bf109',33),foe(1,'Fw190',38)]:[]
 fleet=level?[
  ['Merchant',0,44,Math.PI/2,1.65,84,80,'TRANSPORT'],
  ['Destroyer',-222,-54,1.16,.94,57,27,'DESTROYER'],
  ['PrinzEugen',208,-49,1.84,.74,79,33,'CRUISER'],
  ['Gneisenau',20,-127,1.32,.75,88,40,'BATTLESHIP']
 ].map(([model,lane,offset,yaw,scale,half,max,name],id)=>({model,lane,offset,yaw,scale,half,hp:max,max,name,id,deadAt:0})):[]
 if(level){initPort(retry);if(!retry)selectFoe(interceptors[0])}
}
function selectFoe(u){
 focus=u;shipHP=u.hp;shipMax=u.max;focusFlash=age
}
function shipPosition(u){
 const t=u.deadAt?max(0,age-u.deadAt):0
 return {x:u.lane+sin(time*.42+u.id)*1.4,y:sin(time*1.35+u.id)*.47-min(54,t*t*3.25),z:u.offset-dist,ry:u.yaw,rz:.014*cos(time+u.id)+t*.13}
}
function planePosition(u){
 const i=u.id,b=u.deadAt?age-u.deadAt:0,a=age-b
 const phase=a*.97+(i?3.08:0),r=i?-1:1
 const range=clamp(127-(speed-50)*.8+21*cos(a*.99+i*3.1)-21*clamp(1-a/4,0,1),61,165)
 const px=sin(phase)*.26+sin(phase*.44)*.085+(i?.16:-.16)
 const hd=heading*D,lateral=range*px+r*b*11
 return {x:x+sin(hd)*range+cos(hd)*lateral,y:alt*.305+sin(phase*1.16+i)*range*.082+4-b*b*19,
  z:sortie.z-range*cos(hd)+sin(hd)*lateral+b*11,ry:-hd-.64*cos(phase)+.09*sin(a*2),rz:(i?1:-1)*(.81*cos(a*1.18)) + b*4*r,pitch:-.13*cos(a*1.18)+.08*sin(phase)-b*.72}
}
function unitFrame(u){
 if(u.air){
   let v=planePosition(u),p=projectPoint(v.x,v.y,v.z),r=max(17*viewScale,H*8.92/max(35,Math.hypot(v.x-x,v.z-sortie.z)))
   return {...p,r,a:-v.rz+roll*D*.86,h:max(16*viewScale,r*.58),air:true}
 }
 return portFrame(u)
}
function pointedFoe(){
 if(!mouseFire||!level||detonation)return
 const p={x:aimX,y:aimY}
 if(portRun()&&focus.hp&&portHit(portFrame(focus),p))return
 let best=null,score=Infinity
 for(let u of activeGroup()){
  if(!u.hp)continue
  const t=unitFrame(u),d=Math.hypot((t.x-p.x)/t.r,(t.y-p.y)/t.h)
  if((u.air||t.visible)&&aimed(t,p)&&d<score){score=d;best=u}
 }
 if(best&&best!==focus)selectFoe(best)
}
function renderRaidEffects(){
 harbourSmoke()
 for(const u of portSites){
  if(u.hp===u.max)continue
  const t=portFrame(u),b=u.deadAt?age-u.deadAt:0
  if(t.depth<50||t.x< -W*.2||t.x>1.2*W||b>7&&u.id===1)continue
  if(!u.hp&&u.id===1)t.y+=min(42,b*b*4)*H/(t.depth+38)
  t.r=min(t.r,W*.26)
  burnShip(t,b<3?b:0,1-u.hp/u.max)
 }
 watchWorld()
 for(let u of interceptors){
  const b=u.deadAt?age-u.deadAt:0,t=unitFrame(u)
  if(u.deadAt&&b>2.2)continue
  if(b){
   for(let k=0;k<13;k++){
    let f=k/13
    puff(0,t.x-f*b*35*(u.id?1:-1),t.y-100*b*b*f,t.r*(.45+f)*.8,.5*(1-f))
   }
   for(let k=0;k<6;k++)puff(1,t.x+sin(k*1.8)*t.r*.35,t.y-t.r*k*.095,t.r*(1.32-.12*k),max(.12,.97-b*.54))
   if(!opts.calm)flare(t.x,t.y,t.r*2.5,max(0,1-b*1.3))
  }else if(u.hp<u.max*.66)for(let i=0;i<8;i++){
   let k=(age*1.22+i*.125)%1
   puff(0,t.x+t.r*k*.79,t.y-t.r*k*1.15,t.r*(.17+k*.5),.49*(1-k))
  }
 }
}
function raidMarkers(size){
 for(let u of activeGroup()){
  if(u===focus||!u.hp)continue
  const t=unitFrame(u)
  ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.air?0:t.a)
  brackets(0,t.air?0:-t.h*.46,t.r+4*size,t.h*(t.air?1.33:1.86),'#ffeac6c9',1.35*size)
  ctx.restore()
  if(u.hp<u.max){
   rect(t.x-25*size,t.y-t.h*3.1,50*size,4*size,'#151a1e')
   rect(t.x-25*size,t.y-t.h*3.1,50*size*u.hp/u.max,4*size,'#f4b479')
  }
 }
}
function controlsStrip(s){
 const w=208*s,tx=20*s,ty=H*.024+65*s
 plate(tx,ty,w,38*s,'#081419cf')
 hudText(Math.round(speed)+' KT',tx+11*s,ty+19*s,13*s,'#fff5d9','left')
 rect(tx+70*s,ty+15*s,72*s,8*s,'#a8c1c04d')
 rect(tx+70*s,ty+15*s,72*s*power,8*s,'#8ec8cf')
 hudText(Math.round(power*100)+'%',tx+w-10*s,ty+19*s,12*s,'#bce2df','right')
 if(!flying||age<7||throttleToast>age){
  plate(tx,ty+38*s,w,24*s,'#09191ed9')
  hudText(key('more')+'  Faster     '+key('less')+'  Slower',tx+w/2,ty+50*s,12*s,'#e6d2a9')
 }
 if(level){
  const g=activeGroup(),n=g.filter(u=>u.hp===0).length
  let msg=dogfight()?'FIGHTERS  '+n+' / '+g.length:dist<44?'OVER BREST':'PIER 04   '+Math.ceil(dist-44)+' m'
  const width=154*s
  plate(W-20*s-width,ty,width,34*s,'#081419cf')
  hudText(msg,W-20*s-width/2,ty+17*s,13*s,!dogfight()&&dist<460?'#ff997e':'#eed09d')
 }
}

// Freely steerable, fictional arcade harbour. World geometry stays fixed.
let portSites=[],sortie=null,hitCue=null
const portRun=()=>!!(level&&arcade&&!dogfight())
const flyby=()=>portRun()&&!fall&&!sortie.inside
function initPort(retry){
 const cleared=retry&&portSites.length?portSites.map(u=>!u.hp):[]
 const site=(id,name,x,y,z,size,hp)=>({id,name,x,y,z,size,hp,max:hp,deadAt:0})
 portSites=[site(0,'FLAK POST',-420,24,340,43,40),site(1,'TROOPSHIP',0,16,44,84,52),site(2,'INTELLIGENCE CENTRE',330,35,-537,47,46)]
 for(const u of portSites)if(cleared[u.id]){u.hp=0;u.deadAt=-20}
 const ship=fleet[0];Object.assign(ship,{hp:portSites[1].hp,max:portSites[1].max,deadAt:portSites[1].deadAt})
 const lead=portSites.find(u=>u.hp>0)||portSites[0]
 x=lead.x;dist=0;heading=0;alt=retry?266:235
 sortie={z:lead.z+(retry?930:1800),inside:false,assist:false,extend:false,warning:null,next:5.6,finish:0,done:0,turn:0,clock:0,lastPass:-99,lastLow:-99}
 if(retry)selectFoe(lead)
}
function portVector(u){
 const dz=sortie.z-u.z,dx=u.x-x,r=Math.hypot(dx,dz)
 const a=diff(Math.atan2(dx,dz)/D,heading)
 return {r,a,depth:r*cos(a*D)}
}
function portFrame(u){
 const d=portVector(u),p=projectPoint(u.x,u.y,u.z)
 let r=clamp(H*u.size/max(10,d.depth+36),16*viewScale,W*.32)
 if(u.id===1)r*=max(.35,abs(cos(heading*D)))
 return {...p,...d,rng:d.r,r,h:max(13*viewScale,r*(u.id===1?.23:.54)),a:0,
   visible:d.depth>28&&p.x>0&&p.x<W&&p.y>H*.12&&p.y<(flyby()?H*.89:H*.68)}
}
function nextPortSite(){
 const left=portSites.filter(a=>a.hp>0)
 if(left.length<2)return
 selectFoe(left[(left.indexOf(focus)+1)%left.length]);sortie.extend=false
}
function setReturn(){
 const f=sortie,d=portVector(focus)
 f.assist=!f.assist;f.extend=f.assist&&d.r<340&&abs(d.a)>53
 f.turn=d.a<0?-1:1
}
function portDanger(){
 let f=sortie,e=f.warning
 if(!e)return false
 return !(abs(diff(heading,e.hdg))>21||abs(alt-e.h)>39||dogfight()&&speed>=115)
}
function portThreat(dt){
 let f=sortie,e=f.warning
 if(!e&&age>=f.next){
  const direction=x>200?-1:x< -200?1:sin(age)>0?1:-1
  e=f.warning={at:age+2.45,hdg:heading,h:alt,sign:direction}
  chime(360,.19,.15)
 }
 if(!e||age<e.at)return
 if(portDanger()){
  damage=min(1,damage+(dogfight()?.25:portSites[0].hp?.30:.21))
  hitAirframe(e.sign)
  if(damage>=.999){beginFall('The aircraft could not take another hit. When the red warning appears, bank or climb until you see CLEAR.');return}
  eventText((dogfight()?'WE’RE HIT':'FLAK HIT')+'   ·   '+Math.round(100*(1-damage))+'% LEFT')
 }else eventText('EVADED',.83)
 f.warning=null;f.next=age+(dogfight()?3.6:portSites[0].hp?3.3:6.35)
}
function endFoe(){
 const f=sortie,u=focus
 u.deadAt=age;u.hp=0
 if(u===portSites[1]){fleet[0].hp=0;fleet[0].deadAt=age}
 bump=opts.calm?.04:.23;burst(u.air?.8:1.8,1,0,.01);chime(99,.55,.32)
 f.warning=null;f.next=age+4.7
 let next=activeGroup().find(a=>a.hp>0)
 if(dogfight()&&!next){
  radioCall(0,true)
  raidPhase='sea';checkpoint=true;next=portSites[0];stageAt=age
  cooling=false;heat=0;damage=max(0,damage-.19);shotDelay=0
  eventText('AIRSPACE CLEAR   /   3 OBJECTIVES',2)
 }else{
  eventText(u.air?'FIGHTER DOWN':u.name+'   /   CLEAR',1.7)
  if(!u.air){if(next&&(u.id!==0||next.id===1))radioCall(u.id+1,true);damage=max(0,damage-.16);burst(1.4,.73,.19,.6)}
 }
 if(next){
  selectFoe(next);f.extend=false
  if(f.assist&&!next.air){f.assist=false;setReturn()}
 }else{
  radioCall(6,true);f.finish=.001;f.assist=false;f.inside=false;resetInput()
 }
}
function brestStep(dt,steer,lift,throttle){
 const f=sortie
 flying=true;dist=0;shots=shots.filter(s=>age-s.t<.42)
 if(throttle)throttleToast=age+2
 power=clamp(power+throttle*dt*.59,0,1)
 speed=mix(speed,46+power*87-7*damage,dt*2.2)
 const pilotSteering=!!steer
 if(pilotSteering)f.assist=false
 if(!dogfight()&&f.assist){
   const d=portVector(focus)
   if(d.r>510)f.extend=false
   if(!f.extend&&d.r<145&&abs(d.a)>55){f.extend=true;f.turn=d.a<0?-1:1}
   if(!f.extend){
    let dir=abs(d.a)>162?f.turn*165:d.a
    steer=clamp((dir-roll*.12)/27,-1,1)
   }
 }
 const returnEdge=!pilotSteering&&(abs(x)>1640||f.z< -1370||f.z>2470)
 if(returnEdge&&!f.finish){
   steer=clamp(diff(Math.atan2(-x,f.z)/D,heading)/35,-1,1)
   if(!dogfight())f.assist=true
 }
 f.edge=returnEdge
 roll=mix(roll,steer*39,dt*4.9)
 heading=wrap(heading+roll*dt*(1.04-speed*.0024))
 const rad=heading*D,step=speed*.575*dt
 x+=sin(rad)*step;f.z-=cos(rad)*step;travel+=step
 let pitchGoal=lift?lift*51:-14*clamp(1-(age-lastHurt)/.56,0,1)
 if(!lift&&opts.assist&&alt<205)pitchGoal=clamp((205-alt)*.55,0,26)
 if(f.finish)pitchGoal=24
 pitch=mix(pitch,pitchGoal,dt*4);alt=clamp(alt+pitch*dt,0,460)
 const city=f.z< -260||abs(x)>380&&f.z<540
 const hill=max(0,(-f.z-830)/9)
 let minH=city?max(105,hill+91):f.z<265?55:6
 for(let u of portSites){
  if(u.hp&&portVector(u).r<u.size*.8)minH=max(minH,[155,137,237][u.id])
 }
 f.floor=minH;f.low=alt<minH+45
 if(alt<minH&&!f.finish){beginFall('You flew too low. Hold '+key('up')+' to clear the harbour and rooftops.');return}
 if(f.finish){
  f.finish+=dt
  if(f.finish>4.5)card('Mission III   /   Brest, France','All objectives clear',
   '<p>The flak post is silent, the troopship has sunk and the intelligence centre is out of action. The squadron is heading home.</p>'+entry('Objectives','3 / 3')+entry('Aircraft remaining',Math.round((1-damage)*100)+'%')+entry('Flight time',clock(age)),
   primary('IV   /   The Channel Dash','dashBrief()')+btn('Fly again','startStrike(1)')+btn('Main menu','home()'))
  return
 }
 portCalls()
 portThreat(dt)
 if(fall)return
 shotDelay-=dt
 const fire=mouseFire||pressed('act')
 if(cooling||!fire){heat=max(0,heat-dt*(cooling?.59:.78));if(heat<=.01)cooling=false}
 if(fire&&!cooling&&shotDelay<=0)fireShot()
}
function brestCamera(){
 const f=sortie,r=heading*D,dx=sin(r),dz=-cos(r),y=alt*.305+2.35,chase=flyby()
 let back=chase?38:0
 camera.position.set(x-dx*back,y+(chase?12:0)+bump*sin(time*38),f.z-dz*back)
 const slope=fall?-.24+pitch*.007:dogfight()?-.036:chase?-.275:-.181
 camera.rotation.set(slope+pitch*.0018,-r,-roll*D*(chase?.24:.66),'YXZ')
 camera.updateMatrixWorld()
 uni.pos.value.copy(camera.position)
 if(chase){
  const a=place('Swordfish',x,y,f.z,-r,0,1)
  a.rotation.set(pitch*.007,-r,-roll*D,'YXZ')
  for(let side of [-1,1])light(side===1?'#afffd3':'#ff7045',x+cos(r)*side*6.85,y+1.4-side*6.85*sin(roll*D),f.z+sin(r)*side*6.85,.95)
 }
}

let crewAudio=null
function stopRadio(){
 webRadioId++
 if(crewAudio){try{crewAudio.stop()}catch{} crewAudio=null}
}
function radioCall(i,priority=false){
 if(!ac||!opts.crew||!opts.sound||!level||mode!=='flight'||fall)return
 if(crewAudio&&!priority)return
 stopRadio()
 if(webRadio(i,()=>radioCall(i,priority)))return
 const sample=Uint8Array.from(atob(prologue.calls[i]),c=>c.charCodeAt(0)),data=new Int16Array(sample.buffer)
 const buffer=ac.createBuffer(1,data.length,24000),pcm=buffer.getChannelData(0)
 for(let k=0;k<data.length;k++)pcm[k]=data[k]/32768
 const source=ac.createBufferSource(),hi=ac.createBiquadFilter(),lo=ac.createBiquadFilter(),vol=ac.createGain()
 hi.type='highpass';hi.frequency.value=260;lo.frequency.value=4000;vol.gain.value=.89
 source.buffer=buffer;source.connect(hi);hi.connect(lo);lo.connect(vol);vol.connect(ac.destination)
 crewAudio=source;source.onended=()=>{if(crewAudio===source)crewAudio=null}
 source.start()
}
function portCalls(){
 const f=sortie
 if(!f.started){f.started=true;if(dogfight())radioCall(9)}
 if(dogfight()||f.finish)return
 const d=portVector(focus)
 if(d.depth>90&&d.r<740)f.inView=focus
 if(f.inView===focus&&d.depth<0){
  f.inView=null
  if(age-f.lastPass>13){
   f.lastPass=age
   radioCall((f.assist?f.turn:d.a)<0?4:5)
  }
 }
 if(f.low&&age-f.lastLow>16){f.lastLow=age;radioCall(7,true)}
 if(focus.id===2&&!f.clock&&d.r<875&&d.depth>0&&!crewAudio){f.clock=1;radioCall(8)}
}

function confirmHit(px,py,kill){
 hitCue={x:px,y:py,since:age,kill}
 chime(kill?1070:1330,kill?.16:.052,kill?.33:.18)
 burst(.036,.072,0,.006)
 if(kill)chime(584,.23,.28)
}
function hitFlash(){
 if(!hitCue)return
 const u=hitCue,a=(age-u.since)/(u.kill?.65:.185)
 if(a<0||a>1)return
 const k=viewScale*(u.kill?1.26:1),r=(7+7*(1-a)**3)*k
 ctx.save();ctx.globalAlpha=min(1,(1-a)*2.7)
 for(let dx of [-1,1])for(let dy of [-1,1]){
   const stroke=(width,col)=>line(u.x+dx*r,u.y+dy*r,u.x+dx*(r+9*k),u.y+dy*(r+9*k),col,width*k)
   stroke(5,'#0a1118cc');stroke(2.65,u.kill?'#ff5d43':'#fffef1')
 }
 if(u.kill)hudText('DESTROYED',u.x,u.y+42*k,13*k,'#fff3bd')
 ctx.restore()
}
function harbourCompass(s){
 const side=114*s,cx=W-101*s,cy=H-116*s,r=70*s
 ctx.save();circle(cx,cy,r,'#06151de6','#89a6a4',1.2*s)
 circle(cx,cy,r*.49,null,'#7eb6b540',1*s)
 const yaw=heading*D
 line(cx,cy-r,cx,cy+r,'#9fcac93b',1*s);line(cx-r,cy,cx+r,cy,'#9fcac93b',1*s)
 for(let sign of [-1,1])line(cx,cy,cx+sign*r*.57,cy-r*.8,'#fcdda175',1.2*s)
 hudText('N',cx-Math.sin(yaw)*r*.86,cy-cos(yaw)*r*.86,11*s,'#ccdccf')
 for(let u of [...portSites.filter(o=>o!==focus),focus]){
  if(!u.hp)continue
  let d=portVector(u),rad=clamp(d.r/1150,.15,.83)*r
  const X=cx+rad*sin(d.a*D),Y=cy-rad*cos(d.a*D),selected=u===focus
  circle(X,Y,(selected?12:8)*s,selected?'#e1112a':'#29404b',selected?'#fff':'#e4d3ab',selected?1.8*s:s)
  hudText(String(u.id+1),X,Y,11*s,selected?'#fff':'#f2f2da')
 }
 poly([cx,cy-9*s,cx+6*s,cy+6*s,cx,cy+3*s,cx-6*s,cy+6*s],'#a7efdf')
 ctx.restore()
 hudText(bearing(heading),cx,cy+r+16*s,13*s)
}
// Shared by drawing and hit-testing, including the moving red name plate.
function raidBounds(t,s,air){
 const pulse=opts.calm?0:(1+sin(age*5))*1.5
 const w=(air?202:dash?194:focus.id===2?232:162)*s,hh=29*s
 const dx=min(W*.33,t.r+(9+pulse)*s),dy=min(H*.26,max(23*s,t.h*(air?1.45:1.3))+(7+pulse)*s)
 const pad=8*s+w/2,xx=clamp(t.x,pad,W-pad)
 let ty=t.y-dy-30*s
 const edge=xx+w/2>W-278*s?(air?221:157):xx-w/2<235*s?137:94
 ty=max(ty,(edge+16)*s)
 const below=ty+hh*.5>t.y-dy-4*s&&t.y+dy+50*s<H-75*s
 if(below)ty=t.y+dy+30*s
 return {dx,dy,xx,ty,w,hh,below}
}
function portHit(t,p){
 if(!t.visible)return false
 if(p.assist||aimed(t,p))return true
 const s=clamp(viewScale,.64,1.7),{dx,dy,xx,ty,w,hh,below}=raidBounds(t,s,false)
 if(abs(t.x-p.x)<=dx+3*s&&abs(t.y-p.y)<=dy+3*s)return true
 // Clicking the highlighted name also counts. Place the impact on the objective.
 const y=(p.y-ty)*(below?-1:1)
 if(abs(xx-p.x)<=w*.5+s&&y>=-hh*.5-s&&y<=hh*.5+12*s){
  p.x=t.x;p.y=t.y
  return true
 }
 return false
}
function raidPennant(t,s,air){
 const name=air?'GERMAN FIGHTER '+(focus.id+1):(focus.id+1)+'   '+focus.name
 const red='#ff303b',ink='#310911'
 const {dx,dy,xx,ty,w,hh,below}=raidBounds(t,s,air)
 const tip=below?1:-1,base=ty-tip*hh*.5
 const tx=clamp(t.x,xx-w*.5+15*s,xx+w*.5-15*s)
 ctx.save()
 ctx.lineJoin='round';ctx.lineCap='round'
 for(const [width,c] of [[6.8,'#23050adc'],[4.6,'#fff4e7'],[3.4,red]]){
  brackets(t.x,t.y,dx,dy,c,width*s)
 }
 ctx.shadowColor='#000a';ctx.shadowBlur=4*s;ctx.shadowOffsetY=1.5*s
 const l=xx-w/2,r=xx+w/2,y=ty+tip*hh*.5
 poly([l,y,r,y,r,base,tx+11*s,base,tx,base-tip*12*s,tx-11*s,base,l,base],'#d50e25','#fff1da',1.45*s)
 ctx.shadowBlur=ctx.shadowOffsetY=0
 rect(l+2*s,ty-hh/2+2*s,w-4*s,2*s,'#ff5361')
 if(air){
  const cx=l+17*s
  for(const col of ['#fff5d9','#0b0f11']){
   const h=(col==='#0b0f11'?2.4:4.4)*s
   rect(cx-h,ty-10*s,2*h,20*s,col);rect(cx-10*s,ty-h,20*s,2*h,col)
  }
 }
 hudText(name,xx+(air?12*s:0),ty+s,15*s,'#fff')
 if(!air){
  const bw=w-8*s
  rect(l+4*s,ty+10*s,bw,2*s,ink)
  rect(l+4*s,ty+10*s,bw*focus.hp/focus.max,2*s,'#fff3d6')
 }
 ctx.restore()
}
function raidTurn(d,s,reverse,dir,deg,turn){
 const side=d.a<0?-1:1
 const mid=side<0?137*s:W-137*s,y=H*.41,w=194*s
 const l=mid-w/2,r=mid+w/2,h=30*s
 ctx.save();ctx.lineJoin='round'
 poly([l,y-h,r,y-h,r,y+h,l,y+h],'#410b14f5','#ff4855',2*s)
 const tip=mid+side*(w/2+24*s)
 poly([tip,y,tip-side*24*s,y-h,tip-side*24*s,y+h],'#f32338','#fff1da',1.4*s)
 hudText((focus.id+1)+'  '+focus.name,mid,y-12*s,13*s,'#fff')
 hudText((reverse?'TURN BACK':'BANK')+'   '+turn+'   '+deg+'°',mid,y+10*s,13*s,'#ffcaab')
 ctx.restore()
}
function brestHUD(){
 const s=clamp(viewScale,.64,1.7),f=sortie,air=dogfight(),gold='#ffce80',mint='#95e5d2',top=H*.024
 if(f.finish){
  advisory('BREST   /   3 OF 3 COMPLETE','All objectives cleared. Heading home.')
  return
 }
 const target=unitFrame(focus),d=air?null:portVector(focus)
 if(age-lastHurt<.94){
  const gra=ctx.createRadialGradient(W/2,H/2,H*.13,W/2,H/2,W*.61)
  gra.addColorStop(0,'transparent');gra.addColorStop(1,'rgba(219,39,10,'+max(0,.8-(age-lastHurt))+')');rect(0,0,W,H,gra)
 }
 meter(18*s,top,210*s,'SWORDFISH',1-damage,damage>.55?'#ff8162':mint)
 plate(18*s,top+57*s,210*s,48*s)
 hudText(Math.round(speed)+' KT   /   '+Math.round(alt)+' FT',123*s,top+72*s,15*s)
 hudText(key('more')+'  faster   '+key('less')+'  slower',123*s,top+92*s,12*s,gold)
 if(air){
  meter(W-236*s,top,218*s,'FIGHTER '+(focus.id+1),shipHP/shipMax,'#ff4149')
  raidMarkers(s)
 }else{
  harbourCompass(s)
  for(const u of portSites){
   if(!u.hp)continue
   const p=portFrame(u)
   if(!p.visible)continue
   if(u===focus||target.visible&&abs(target.x-p.x)<target.r+55*s&&abs(target.y-p.y)<target.h+65*s)continue
   const c='#d2dfe5'
   const tx=p.x,ty=max(H*.17,p.y-p.h*1.26-17*s)
   circle(tx,ty,11*s,'#0a1822ef',c,1.4*s);hudText(String(1+u.id),tx,ty,13*s,c)
  }
 }
 const off=W-268*s,oy=top+(air?62*s:0)
 plate(off,oy,249*s,126*s,'#08171fea')
 hudText('BREST    /    '+portSites.filter(a=>!a.hp).length+' OF 3',off+14*s,oy+17*s,13*s,gold,'left')
 for(let u of portSites){
  const y=oy+(44+31*u.id)*s,c=!u.hp?mint:u===focus?'#fff':'#ccd8d7'
  if(u===focus){rect(off+5*s,y-14*s,239*s,30*s,'#ac1024');rect(off+5*s,y-14*s,4*s,30*s,'#ff5861')}
  hudText((u.id+1)+'   '+u.name,off+14*s,y,13*s,c,'left')
  hudText(!u.hp?'DONE':Math.ceil(100*u.hp/u.max)+'%',off+235*s,y,12*s,c,'right')
  rect(off+14*s,y+10*s,219*s,3*s,'#576468');rect(off+14*s,y+10*s,219*s*u.hp/u.max,3*s,c)
 }
 let a,b,warn=false
 if(air){
  a=age<5.5?'ELIMINATE TARGETS HIGHLIGHTED IN RED':'BREST   /   '+interceptors.filter(u=>!u.hp).length+' OF 2 FIGHTERS'
  b=age<5.5?'German fighters first. Hold '+key('act')+' for assisted fire.':'Hold '+key('act')+' for assisted fire. Bank to dodge.'
 }
 else{
  const dir=d.a<0?'left':'right',deg=Math.round(abs(d.a)),turn=key(dir)
  const reverse=d.depth<=0||deg>88
  a=(reverse?'TURN BACK':focus.name)+'    /    '+Math.round(d.r)+' m'
  b=target.visible?'Hold '+key('act')+' to fire or click inside the red brackets':deg<9?'Keep straight. Follow the red marker.':'Bank '+dir+'   '+turn+'   /   '+deg+'°   ·   R guides you'
  if(d.depth>28&&!target.visible&&deg<12)b='Fly past, then press R to circle back'
  if(f.assist&&!target.visible)b=f.extend?'Making room for the turn':deg>8?'Guiding you '+dir+'   /   '+deg+'°':'Following the marked course'
  if(reverse&&!f.assist)b='Hold '+turn+' to turn '+dir+'   '+deg+'°  ·  R to return'
  if(!target.visible&&!f.edge){
   if(deg>=9||reverse)raidTurn(d,s,reverse,dir,deg,turn)
   else{
    plate(W/2-133*s,H*.23,266*s,46*s,'#ad1226')
    hudText(focus.name+'   /   BELOW',W/2,H*.23+13*s,14*s,'#fff')
    hudText('Fly over, then press R to return',W/2,H*.23+33*s,12*s)
   }
  }
 }
 if(age<eventUntil&&!(air&&age<5.5)){a=lastEvent}
 if(f.warning){
  const e=f.warning,risk=portDanger(),side=e.sign<0?'left':'right'
  a=risk?(air?'FIGHTER FIRE':'FLAK')+'   /   '+max(0,e.at-age).toFixed(1)+' s':'CLEAR'
  b=risk?'Bank '+side+' ('+key(side)+') or climb ('+key('up')+')':'Hold your course'
  warn=risk
  for(let j=-1;j<=1;j++){
   let progress=clamp(1-(e.at-age)/2.45,0,1)
   const sx=W*(.5+j*.104+sin(diff(e.hdg,heading)*D)*.79),sy=H*(.49+(alt-e.h)*.003)
   line(mix(W*(j===0?.86:.1),sx,progress),mix(H*.64,sy,progress),mix(W*(j===0?.86:.1),sx,progress*.95),mix(H*.64,sy,progress*.95),'#ffb159',2.4*s)
   if(!opts.calm)flare(mix(W*(j===0?.86:.1),sx,progress),mix(H*.64,sy,progress),s*(5+17*progress),.96)
  }
 }
 if(f.edge){a='RETURNING TO BREST';b='Turning back towards the harbour.'}
 if(f.low){a='TOO LOW';b='Hold '+key('up')+' to climb above the rooftops';warn=true}
 advisory(a,b,warn)
 const p=aimPoint(target)
 if(air||target.visible)raidPennant(target,s,air)
 let ok=air||target.visible
 const px=p.assist&&!ok?W*.5:p.x,py=p.assist&&!ok?H*.45:p.y
 if(px>=0&&py>=0){
  circle(px,py,13*s,null,'#081018ab',3*s);circle(px,py,13*s,null,ok?gold:'#fffbea',1.4*s)
  circle(px,py,2*s,'#fff')
 }
 const bottom=H-70*s
 plate(W*.5-273*s,bottom,546*s,57*s,'#071219e8')
 hudText(air?'A / D   Bank     S / W   Climb / dive     SPACE   Assisted fire':'R   '+(f.assist?'Guide off':'Guide me')+'      TAB   Next target      C   View      S / W   Height',W*.5,bottom+17*s,14*s)
 hudText(cooling?'COOLING':'HEAT',W*.5-116*s,bottom+40*s,12*s,cooling?'#ffa288':gold)
 rect(W*.5-71*s,bottom+37*s,190*s,6*s,'#586467')
 rect(W*.5-71*s,bottom+37*s,190*s*heat,6*s,cooling?'#f39a7a':gold)
}

// Watch figures are part of the 3D scenery. They have the same depth test,
// fog and perspective as the roof under their boots, including in chase view.
// No portrait overlay or screen-size floor. The building owns its hit state.
const watchPosts=[
 [[-13,25.365,8],[0,25.365,15],[13,25.365,8]],
 [[-42,15.345,5],[-12,15.345,6],[21,19.15,7]],
 [[-35,36.425,20],[0,26.55,20],[35,36.425,20]]
]
function makeWatch(id){
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),27)
 const q=new T.Object3D()
 let n=0
 for(let i=0;i<3;i++){
  const [x,y,z]=watchPosts[id][i],coat=id===1?0x2b3642:0x474f45
  function piece(dx,dy,dz,w,h,d,color,angle=0){
   q.position.set(x+dx,y+dy,z+dz);q.scale.set(w,h,d);q.rotation.set(0,0,angle)
   q.updateMatrix();m.setMatrixAt(n,q.matrix);m.setColorAt(n,new T.Color(color));n++
  }
  for(let j of [-1,1]){
   piece(.117*j,.416,.052*j,.184,.832,.22,0x252d31)
   piece(.263*j,1.212,.1,.128,.465,.198,coat,.13*j)
  }
  piece(0,1.101,0,.425,.738,.294,coat)
  piece(0,1.621,0,.215,.306,.22,0xa68065)
  piece(0,1.773,0,.31,.13,.31,0x2d3638)
  piece(0,1.724,.049,.364,.039,.347,0x2d3638)
  piece(0,1.118,-.184,.342,.426,.167,0x424231)
 }
 m.name='Harbour watch'
 return m
}
function watchWorld(){
 if(!raidLandmarks||!transportScene)return
 const parents=[raidLandmarks[0].active,transportScene.userData.ship,raidLandmarks[1].active]
 for(let id=0;id<parents.length;id++){
  const group=parents[id]
  if(!group.userData.watch){
   group.userData.watch=makeWatch(id);group.add(group.userData.watch)
  }
  group.userData.watch.visible=portSites[id].hp>0
 }
}

// Fictional port landmarks. Everything is generated once. Instance batches are
// split by visibility state so a roof can collapse without re-uploading geometry.
let raidLandmarks
function hideSites(){if(raidLandmarks)for(const a of raidLandmarks)a.root.visible=false}
function buildRaidLandmark(hq){
 const root=new T.Group(),ground=new T.Group(),active=new T.Group(),worn=new T.Group(),ruin=new T.Group()
 root.add(ground,active,worn,ruin);scene.add(root)
 const groups=[ground,active,worn,ruin],rnd=seedNoise(hq?9014:4658),bins=groups.map(()=>({})),tmp=new T.Object3D()
 const geo={b:new T.BoxGeometry(),c:new T.CylinderGeometry(.5,.5,1,28),k:new T.CylinderGeometry(.38,.5,1,28),r:new T.IcosahedronGeometry(.5,0),d:new T.CylinderGeometry(.5,.5,1,8),s:new T.SphereGeometry(.5,7,4),p:new T.CylinderGeometry(.24,.5,1,4,1,false,Math.PI/4)}
 const iron=0x343a3b,steel=0x586363,black=0x181e20,slate=0x31414d,ash=0x373531,stone=0xb8b2a2,trim=0xded7bc,brick=0x9e5944,wood=0x916b46,glass=0x263336,copper=0x607f75
 let layer=0
 function add(t,x,y,z,w,h,d,c,ry=0,rz=0,rx=0){
  tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
  ;(bins[layer][t]??=[]).push([tmp.matrix.clone(),c])
 }
 const box=(...p)=>add('b',...p),drum=(...p)=>add('c',...p),low=(...p)=>add('d',...p)
 function board(x,y,z,w,h,a,text,face='sign'){
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d')
  const W=canvas.width=512,H=canvas.height=face==='clock'?512:96
  g.fillStyle='#1c2528';g.fillRect(0,0,W,H);g.fillStyle='#f7edce';g.strokeStyle='#dacaa3';g.lineWidth=4
  if(face==='clock'){
   g.clearRect(0,0,W,H);g.translate(256,256)
   g.beginPath();g.arc(0,0,247,0,TAU);g.fill();g.strokeStyle='#242421';g.lineWidth=14;g.stroke()
   for(let j=0;j<60;j++){g.rotate(TAU/60);g.fillStyle='#272727';g.fillRect(-5,-222,10,j%5?13:49)}
   g.rotate(-1);g.fillRect(-13,-144,26,171);g.rotate(2.4);g.fillRect(-9,-184,18,211)
  }else{
   g.strokeRect(6,6,500,84);g.textAlign='center';g.textBaseline='middle'
   g.font='bold 51px Georgia';g.fillText(text,256,49,465)
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.43}))
  obj.position.set(x,y,z);obj.rotation.y=a;groups[layer].add(obj)
 }
 function worker(x,z){
  const person=(dx,y,w,h,d,c,r=0)=>low(x+dx*.72,y*.72,z,w*.72,h*.72,d*.72,c,0,r)
  person(0,1.29,.79,1.33,.68,0x2b3035)
  for(let s of [-1,1]){
   person(.2*s,.51,.33,.99,.36,iron)
   person(.48*s,1.34,.23,.96,.28,0x283236,s*.19)
  }
  person(0,2.16,.43,.51,.42,0xba916e);person(0,2.38,.64,.24,.62,black)
 }
 function car(x,z,c){
  box(x,1.23,z,8.2,1.75,3.47,c)
  box(x-.38,2.64,z,4.71,1.42,3.03,glass);box(x-.38,3.43,z,4.91,.49,3.22,c)
  for(let i of [-1,1]){
   box(x+4.2*i,.72,z,.28,.32,3.69,steel)
   for(let j of [-1,1]){
    low(x+i*2.61,.97,z+j*1.65,1.88,.57,1.88,black,0,0,Math.PI/2)
    low(x+i*2.61,.97,z+j*1.97,.78,.11,.78,stone,0,0,Math.PI/2)
    box(x+i*2.28-.38,2.56,z+j*1.54,.32,1.67,.26,c)
    box(x-.55,2.56,z+j*1.54,.23,1.63,.23,c)
   }
   box(x+4.13,1.67,z+i*1.16,.3,.67,.67,trim)
  }
 }
 // Paving and subtle baked contact shadows.
 box(0,.09,0,118,.23,94,0x7c7a70)
 for(let i=-5;i<=5;i++)box(i*10,.213,0,.11,.026,93,0x525251)
 for(let z=-40;z<=40;z+=10)box(0,.218,z,117,.025,.11,0x555553)
 for(let s of [-1,1]){
  box(s*58,.47,0,.67,.81,94,stone)
  box(0,.46,s*46.6,116,.81,.65,stone)
  for(let x=-53;x<=53;x+=6)box(x,.269,s*43,3.5,.07,.29,trim)
 }
 for(let j=0;j<13;j++){
  const x=(j%2?1:-1)*(40+rnd()*12),z=(rnd()-.5)*73
  if(hq&&Math.abs(z)<29)continue
  const n=2+rnd()*1.6
  box(x,n/2+.3,z,n,n,n,wood)
  for(let s of [-.32,.32])box(x+s*n,n/2+.3,z,.26,n+.12,n+.13,iron)
 }
 if(!hq){
  // Fortified harbour lookout. Concentric masonry, ramped entrance, wraparound
  // observation deck and warning lamp with a painted recognition band.
  drum(0,.42,0,79,.49,79,0x555754)
  drum(0,1,0,73,1.4,73,stone)
  add('k',0,6.7,0,65,11.6,65,0x858777)
  drum(0,11.42,0,55.9,1.6,55.9,0x505347)
  drum(0,12.6,0,58,1.33,58,stone)
  drum(0,13.33,0,56,.68,56,0x68685c)
  for(let j=0;j<28;j++){
   const a=TAU*j/28,X=sin(a),Z=cos(a)
   if(j>1&&j<27){
    box(29.1*X,7.1,29.1*Z,4.86,.97,1.35,black,a)
    box(29.14*X,7.94,29.14*Z,5.5,.63,1.92,0x979784,a)
    box(31.5*X,5,31.5*Z,.85,7.85,1.4,0x65675c,a,0,-.24)
   }
   for(let k=0;k<3;k++){
    const t=a+k*.16
    add('s',sin(t)*25,14.01+k*.78,cos(t)*25,6.6,1.29,2.71,[0x867858,0x9c8c6b,0xb1a27c][(j+k)%3],t)
   }
  }
  box(0,4.9,29,17,8.6,11,0x9d9c8b);box(0,4.74,34.57,12,7,.63,iron)
  box(0,9.6,30,18,1.09,12,stone)
  for(let i=-5;i<6;i++)box(i,4.65,34.92,.11,6.78,.19,black)
  board(0,8.58,36.11,12,2.16,0,'POSTE  04')
  for(let i=0;i<6;i++)box(0,1.19-i*.17,35.23+i,14,.55,1,0xaca997)
  car(-32,30,0x475549);worker(11,36);worker(-13,38)
  layer=1
  drum(0,17,0,36,7,36,0x989886)
  drum(0,21.85,0,33,3.2,33,glass)
  for(let j=0;j<18;j++){
   const a=j*TAU/18
   box(sin(a)*16.4,21.8,cos(a)*16.4,.94,3.4,1.13,stone,a)
  }
  drum(0,24,0,37,1.3,37,stone);drum(0,24.92,0,34,.89,34,iron)
  for(let j=0;j<4;j++)drum(0,26.15+j*1.78,0,11-j*1.1,1.78,11-j*1.1,j%2?trim:0xaa4231)
  drum(0,32.82,0,10,.98,10,black)
  drum(0,35.26,0,6.21,4.34,6.21,0xe2632f)
  for(let j=0;j<8;j++)low(sin(j*.7854)*3.3,35.16,cos(j*.7854)*3.3,.4,4.3,.4,iron)
  drum(0,37.72,0,8,.76,8,iron)
 }else{
  // Port administration building with two symmetrical mansard pavilions.
  box(0,.39,0,103,.46,58,0x595950)
  box(0,1.49,0,96,2.2,44,0x858077)
  box(0,10.5,0,93,17,41,0xb99778)
  for(let a of [-1,1]){
   box(a*35,10,0,22,19,49,brick)
   for(let y of [3,10,18.69])box(a*35,y,0,23,1.03,50,trim)
   for(let s of [-1,1]){
    box(a*35+s*10,10,0,1.88,17.6,49.58,stone)
    for(let x of [14,20,29,35,41]){
     const z=s*(x>24?24.65:20.65)
     for(let y of [6.6,14.35]){
      box(a*x,y,z,3.05,5.2,.51,glass)
      box(a*x,y+.64,z+s*.31,3.24,.28,.31,trim)
      box(a*x,y,z+s*.31,.21,5,.29,trim)
      for(let d of [-1,1])box(a*x,y+d*2.78,z+s*.34,3.97,.55,1.14,trim)
     }
    }
    for(let r=-3;r<=3;r++)for(let y of [6.6,14.35]){
     box(46.6*a,y,r*5.37,1.1,5.2,2.64,glass)
     box(47.14*a,y+.4,r*5.37,.19,.33,2.7,trim)
    }
   }
  }
  for(let y of [2,10,18.22])box(0,y,0,51,1,42.5,trim)
  for(let s of [-1,1]){
   for(let k=0;k<5;k++)box(0,1.71-k*.32,(26.38+k)*s,23,.76,1.4,stone)
   box(0,10,22*s,21,18,7,stone)
   box(0,6.1,25.65*s,8.4,9,1,0x3f2e25)
   for(let k of [-8,-5,5,8]){
    drum(k,9.5,26.1*s,1.92,15,1.92,trim);box(k,16.27,26.1*s,2.49,1,2.44,stone)
   }
   box(0,17.75,25.1*s,22.71,3.42,6.29,iron)
   board(0,17.73,28.34*s,19,3.45,s<0?Math.PI:0,'RENSEIGNEMENTS')
   car(27*s,36*s,black);car(-28*s,34*s,0x3a4a44)
   worker(12*s,31*s);worker(14*s,32*s)
  }
  layer=1
  box(0,22,0,92,6,41,0xbe9a76)
  for(let s of [-1,1]){
   box(0,25,21*s,93,1.38,1.41,trim)
   for(let i=-7;i<=7;i++)box(i*5.8,21.88,s*20.67,2.74,3.85,.6,glass)
   box(0,29,11*s,94,1.55,25,slate,0,0,s*.35)
   for(let x of [16,23,32,39]){
    box(x*s,29.43,16,4,4.16,4,trim);box(x*s,29.58,18.1,2.4,3,.25,iron)
    box(x*s,31.86,16,5,1,5,copper)
   }
   for(let z of [-22,22]){
    const x=s*35
    box(x,22.44,z,23,6.7,8,brick);box(x,26.07,z,24,1.15,9,trim)
    for(let j of [-7,0,7])box(x+j,22.47,z*1.19,3.2,4,.54,glass)
    add('p',x,31.19,z*.91,34,9,19,slate)
    box(x,35.7,z*.91,11.76,1.1,6.7,copper)
   }
   box(s*23,31,-7,3,11,4.7,brick);box(s*23,36.8,-7,4,1.11,5.3,trim)
  }
  // Large four-face clock above the roofline.
  box(0,33,0,22,22,22,stone)
  for(let j=0;j<4;j++){
   let a=j*Math.PI*.5
   box(sin(a)*11,39,cos(a)*11,19,14,1,iron,a)
   board(11.7*sin(a),39,11.7*cos(a),13,13,a,'','clock')
  }
  box(0,46.53,0,24,1.7,24,trim)
  add('p',0,51.35,0,34,8,34,copper)
  box(0,55.73,0,11.8,1.45,11.8,iron)
  low(0,59,0,.76,8,.76,black)
  for(let h of [58,60.42])box(0,h,0,9,.43,.5,steel)
 }
 // The upper storey darkens, then gives way to broken masonry and cinders.
 layer=2
 const H=hq?19:14
 for(let j=0;j<12;j++){
  const t=rnd()*TAU,sz=3+rnd()*5
  add('r',hq?(rnd()-.5)*83:sin(t)*16,H+5+rnd()*3,hq?(j%2?21:-21):cos(t)*16,sz,1.4*sz,sz,0x312d27,t)
 }
 layer=3
 if(hq)box(0,H,0,93,.64,41,ash)
 else drum(0,H,0,42,1,42,ash)
 for(let i=0;i<89;i++){
  let a=rnd()*TAU,r=rnd()*19,x=hq?(rnd()-.5)*86:r*sin(a),z=hq?(rnd()-.5)*35:r*cos(a)
  let size=3+rnd()*6
  add('r',x,H+.78,z,size,size*(.4+rnd()),size,[ash,black,0x524745,0x5b5751][i%4],a,rnd(),rnd())
  if(i%7===0)box(x,H+2,z,.78,8+rnd()*10,.87,black,a,rnd()*2-1)
  if(i%5===0)box(x,H+3,z,rnd()*5+1,.7,2,0xe67426,a)
 }
 for(let i=0;i<46;i++){
  const a=TAU*rnd(),d=35+rnd()*7
  add('r',sin(a)*(d+12),.62,d*cos(a),1+rnd()*5,1+rnd()*2,3,i%2?ash:steel,a)
 }
 const shell=new T.MeshLambertMaterial(),staticMat=new T.MeshLambertMaterial()
 for(let i=0;i<4;i++)for(let [kind,arr] of Object.entries(bins[i])){
  const mesh=new T.InstancedMesh(geo[kind],i===1?shell:staticMat,arr.length)
  arr.forEach(([m,c],j)=>{mesh.setMatrixAt(j,m);mesh.setColorAt(j,new T.Color(c))})
  groups[i].add(mesh)
 }
 return {root,active,worn,ruin,shell,hq}
}
function drawSites(){
 if(!raidLandmarks)raidLandmarks=[buildRaidLandmark(false),buildRaidLandmark(true)]
 for(const a of raidLandmarks){
  const h=a.hq,p=portSites[h?2:0],fraction=clamp(p.hp/(p.max||1),0,1)
  const x=h?330:-420,z=(h?-537:340)-dist
  a.root.visible=true;a.root.position.set(x,h?11:9,z)
  const f=fraction>0?0:clamp((age-(p.deadAt??age-1))/.92,0,1)
  a.active.visible=f<1;a.worn.visible=fraction>0&&fraction<.61;a.ruin.visible=fraction===0
  a.shell.color.setScalar(.14+.86*fraction)
  a.active.rotation.z=f*f*(h?-.34:.47);a.active.position.y=-f*f*(h?56:34)
  if(fraction>0){
   const pulse=opts.calm?.63:.56+.44*sin(time*5)
   light(h?'#ffeac2':'#ff6335',x,h?74.3:46.8,z,h?9:14+pulse*16)

  }else for(let n=0;n<3;n++)light('#fe8b3f',x+(n-1)*(h?23:10),h?34:27,z+sin(n*12)*7,opts.calm?7:8+4*sin(n+time*5))
 }
}

// Project game effects into the same moving view as the ship and cockpit.
function flare(x,y,size,alpha=1,hot=true){
 const g=ctx.createRadialGradient(x,y,0,x,y,size)
 g.addColorStop(0,hot?'#fffce8':'#ffdb73');g.addColorStop(.17,'#ffcb54');g.addColorStop(.44,'#ff6913ad');g.addColorStop(1,'#f5490300')
 ctx.save();ctx.globalAlpha=clamp(alpha,0,1);circle(x,y,size,g);ctx.restore()
}
const cloudTiles=[]
function effectTile(type){
 if(cloudTiles[type])return cloudTiles[type]
 const a=document.createElement('canvas');a.width=a.height=192
 const c=a.getContext('2d');let seed=1752
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<78;i++){
  let r=rand()*31+8,t=rand()*TAU,d=rand()*(88-r),x=96+cos(t)*d,y=96+sin(t)*d
  let g=c.createRadialGradient(x,y,0,x,y,r)
  const k=Math.floor(25+rand()*32)
  g.addColorStop(0,type===0?'rgba('+k+','+(k-2)+','+(k-4)+',.54)':type===1?'#fff7b1ce':'#f5f7fbcf')
  g.addColorStop(.59,type===0?'#26262948':type===1?'#ff721493':'#e9f3f889')
  g.addColorStop(1,type===0?'#241e2000':type===1?'#bc270300':'#a2b3b700')
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 return cloudTiles[type]=a
}
function puff(type,x,y,r,alpha){
 if(alpha<=.002||r<1)return
 ctx.save();ctx.globalAlpha=min(1,alpha);ctx.drawImage(effectTile(type),x-r,y-r,2*r,2*r);ctx.restore()
}
function burnShip(t,ageBlast=detonation,wear=1-shipHP/shipMax){
 const r=t.r
 ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a)
 if(wear>.1){
  for(let j=0;j<min(4,Math.floor(wear*4+.64));j++){
   let a=[-.26,.48,-.66,.11][j]*r
   const intensity=(.4+wear*.65)*min(1,6-ageBlast)
   for(let k=9;k>=0;k--){
    let f=(time*.51+k*.1)%1
    puff(0,a+r*(f*f*.42+sin(k*17)*f*.09),-r*(.055+f*.58),r*(.09+.19*f)*intensity,(1-f)*.6)
   }
   for(let k=0;k<6;k++){
    let f=(time*1.8+k/6)%1
    puff(1,a+sin(k*3.92)*r*.064,-r*(.023+f*.145),r*(.066+f*.04)*intensity,1-f)
   }
   flare(a,-r*.04,.108*r,.86)
  }
 }
 if(ageBlast){
  const b=ageBlast
  ctx.save()
  for(let k=0;k<30;k++){
   const a=k*45.7,f=b-(k%8)*.13
   if(f<=0)continue
   let z=r*(.35+.65*Math.abs(sin(a*5))),q=clamp(f*2.8,0,1)
   const px=cos(a)*z*q+r*f*.04,py=-abs(sin(a))*.43*z*q-f*r*.16
   puff(0,px,py,r*(.22+f*.17)*q,.84-f*.125)
   if(f<2.1)puff(1,px,py+.06*r,(.24+.16*abs(sin(k)))*r*q*(1+f*.25),min(1,1.75-f))
  }
  if(b<2.15){
   flare(0,-.13*r,r*(.9+b*.72),.67-b*.31)
   for(let k=0;k<142;k++){
    let f=b-(k%7)*.084;if(f<0)continue
    let vx=sin(k*73.56)*1.21,vy=.4+abs(cos(k*52))*.92
    let xx=r*(vx*f+.48*sin(k)),yy=r*(.72*f*f-vy*f)
    if(yy>0)continue
    line(xx,yy,xx-r*vx*.043,yy+r*(vy-1.44*f)*.043,k%4?'#ffcd79':'#292220',k%4?1.45:3)
   }
  }
  for(let k=0;k<15;k++){
   let f=b-(k%4)*.2;if(f<0)continue
   puff(2,r*cos(k*7)*(.45+f*.57),r*(f*.06-.04),r*.23,clamp(1.22-f*.65,0,.55))
  }
  ctx.restore()
 }
 ctx.restore()
}

// Wing smoke is projected from the Swordfish in chase view. In the cockpit
// it passes the struck side of the windshield, clear of the sight.
function airframeEffects(){
 const t=age-lastHurt
 if(t<0||!damage||fall||detonation||level&&sortie.finish)return
 const chase=dash?!dash.inside:level&&flyby(),s=viewScale,side=hitWing
 const smoky=damage>=.56
 if(!smoky&&t>2.3)return
 const origin=chase?projectPoint(...new T.Vector3(4.65*side,1.66,-.81).applyMatrix4(pool.Swordfish[0].matrixWorld).toArray()):{x:W*(.5+.326*side),y:H*.679}
 const X=origin.x,Y=origin.y
 const strength=(opts.calm?.45:1)*max(smoky?.29+.3*damage:0,clamp(1-t/2.3,0,1))
 const n=chase?21:14
 for(let i=n-1;i>=0;i--){
  const u=(i/n+t*(chase?1.13:1.52))%1
  if(u>t*(chase?1.13:1.52))continue
  const drift=sin(i*53.9)*u
  const a=X+side*s*((chase?122:242)*u+drift*33)
  const b=Y+s*((chase?254:-138)*u+cos(i*17)*23*u-13*sin(u*3))
  puff(0,a,b,s*(chase?16+71*u:49+110*u),strength*(1-u)*(chase?.82:.62))
 }
 if(opts.calm||t>.63)return
 flare(X,Y,(chase?52:108)*s,clamp(1-t*2.6,0,1))
 ctx.save()
 for(let j=0;j<21;j++){
  const f=(t-j%5*.035)*2.1
  if(f<0||f>1)continue
  const dx=(side*(chase?62:125)+sin(j*73)*132)*s,dy=((chase?87:-83)+cos(85*j)*104)*s
  const a=X+f*dx,b=Y+f*dy+f*f*92*s
  ctx.globalAlpha=(1-f)*.96
  line(a,b,a+dx*.075,b+(dy+184*f)*.075,'#ff713575',4*s)
  line(a,b,a+dx*.075,b+(dy+184*f)*.075,j%3?'#ffca72':'#fff6ce',1.65*s)
 }
 ctx.restore()
}

function flightEffects(){
 if(fall||mode!=='flight')return
 if(arcade){
  const t=targetFrame()
  if(dash)dashFX();else if(level)renderRaidEffects();else if(detonation)burnShip(t,0,1);else burnShip(t)
  airframeEffects()
  if(!detonation)for(let shot of shots){
   let f=(age-shot.t)/.115
   if(f<1){
    let a=W*(.5+shot.side*.27),b=H*.74,k=1-(1-f)**2,z=1-(1-min(1,f+.24))**2
    let x1=mix(a,shot.x,k),y1=mix(b,shot.y,k),x2=mix(a,shot.x,z),y2=mix(b,shot.y,z)
    line(x1,y1,x2,y2,'#f9842977',5);line(x1,y1,x2,y2,'#ffe69c',1.8)
    if(!opts.calm)flare(a,b,100*viewScale,.54*(1-f))
   }else if(shot.landed){
    const q=f-1
    flare(shot.x,shot.y,(opts.calm?13:30)*viewScale,max(0,1-q*.62))
    for(let k=0;k<6;k++){
     let a=k*13.7+shot.x,xx=shot.x+cos(a)*q*13,yy=shot.y-sin(a)*q*10
     if(q<1.4)line(xx,yy,xx+cos(a)*5,yy-sin(a)*5,'#ffdd85',1.3)
    }
   }else if(shot.y>=t.y&&shot.y<H*.69)puff(2,shot.x,shot.y-(f-1)*6,6+3*f,1-f/4)
  }
  if(encounter&&!encounter.plane){
   let f=clamp(1-(encounter.at-age)/2.5,0,1)
   for(let k=-1;k<=1;k++){
    let origin=encounter.source?unitFrame(encounter.source):t
    let a=origin.x+k*origin.r*.36,b=origin.y
    let tx=W/2+(encounter.x-x)*13+k*86+(dogfight()&&speed>=115?W*.68:0),ty=H*.52+(alt-encounter.alt)*3
    const u=mix(a,tx,f),v=mix(b,ty,f)-sin(f*Math.PI)*H*.155
    if(!encounter.resolved){line(a,b,u,v,'#ff99663d',1.65);flare(u,v,7+f*32,.9)}
    else puff(0,tx,ty,viewScale*165,.8-(age-encounter.at))
   }
  }
 }
 if(encounter?.plane&&!encounter.resolved&&encounter.at-age>.11){
   let f=flightTraffic().at(-1),p=projectPoint(camera.position.x+f.x,camera.position.y+f.y,camera.position.z+f.z)
   const r=clamp(H*7.3/-f.z,15,120)
   if(danger())brackets(p.x,p.y,r,r*.54,'#ffba7a',2)
 }
}
function brackets(x,y,w,h,col,lw){
 for(let u of [-1,1])for(let v of [-1,1]){
  const a=x+u*w,b=y+v*h
  line(a,b,a-u*min(16,w*.26),b,col,lw);line(a,b,a,b-v*min(10,h*.55),col,lw)
 }
}
function plate(x,y,w,h,col='#0a1115dd'){
 rect(x,y,w,h,col);line(x,y+h,x+w,y+h,'#ede0b948')
}
function hudText(s,x,y,size,c='#fff5df',align='center'){
 ctx.save();ctx.font='bold '+size+'px Arial';ctx.fillStyle=c;ctx.textAlign=align;ctx.textBaseline='middle';ctx.shadowColor='#000c';ctx.shadowBlur=3;ctx.fillText(s,x,y);ctx.restore()
}
function meter(left,top,w,name,num,c){
 const s=w/233
 plate(left,top,w,61*s);rect(left,top,3*s,61*s,c)
 hudText(name,left+15*s,top+19*s,13.6*s,'#e8e5d9','left')
 hudText(Math.ceil(clamp(num,0,1)*100-1e-7)+'%',left+w-14*s,top+19*s,16*s,c,'right')
 rect(left+15*s,top+37*s,w-30*s,9*s,'#FFFFFF30')
 rect(left+15*s,top+37*s,(w-30*s)*max(0,num),9*s,c)
 for(let i=1;i<10;i++)rect(left+15*s+(w-30*s)*i/10,top+37*s,1.7*s,9*s,'#071115')
}
function advisory(text,msg,risk=false,y=0){
 let s=clamp(viewScale,.73,1.6)*(opts.large?1.11:1),w=min(W*.59,max(305,text.length*10.5,msg.length*8.55)*s+22)
 y=y||H*.024
 plate(W/2-w/2,y,w,61*s,risk?'#632119ee':'#0a1014d9')
 hudText(text,W/2,y+19*s,17*s,risk?'#ffda99':'#f1d295')
 hudText(msg,W/2,y+42*s,14.5*s)
}
function warn(y){
 if(!encounter||encounter.resolved)return false
 let e=encounter,risk=danger(),d=e.dir<0?'left':'right'
 if(abs(x-e.x)>4)d=x<e.x?'left':'right'
 let head=risk?(e.plane?'COLLISION COURSE':dogfight()?'FIGHTER FIRE':'FLAK BURST')+'   ·   '+max(0,e.at-age).toFixed(1)+' s':'CLEAR'
 let body=risk?(dogfight()?'Bank '+d+' ('+key(d)+') or hold '+key('more')+' for 115 kt':'Hold '+key(d)+' to bank '+d+' until clear'):dogfight()&&speed>=115?'Outrunning the fighters':'Hold your line until it passes'
 advisory(head,body,risk,y);return true
}
function storyInstruments(){
 if(observer()||st===0||!level&&st===5)return
 const s=clamp(viewScale,.74,1.5)
 meter(18*s,15*s,205*s,'AIRCRAFT',1-damage,damage>.64?'#ff865f':'#9cdbcd')
 if(encounter&&!encounter.resolved)warn()
}
function strikeHUD(){
 const s=clamp(viewScale,.72,1.68),size=s*(opts.large?1.1:1)
 if(fall){
  if(fall.water<0){
   const d=fall.t
   for(let k=0;k<10;k++){
    const f=(k*.1+d*.51)%1
    puff(0,W*(.42-f*.35),H*(.68-f*.7),H*(.1+f*.22),.7*(1-f))
   }
   advisory('ENGINE OUT','Aircraft lost',true,H*.13)
  }else{
   let d=fall.t-fall.water
   if(fall.land){rect(0,0,W,H,"rgba(18,13,11,"+min(1,d*1.7)+")");if(!opts.calm)flare(W*.5,H*.62,W*.8,max(0,1-d*2));advisory("AIRCRAFT LOST","Over Brest",true,H*.13);return}
   for(let k=0;k<14;k++)puff(2,W*(k/13),H*(.99-d*(1.45+.35*sin(k))),H*.55,.9)
   rect(0,0,W,H,'rgba(11,24,33,'+clamp(d*1.18,0,1)+')')
  }
  return
 }
 let t=targetFrame(),p=aimPoint(t)
 if(detonation){
  if(!opts.calm&&detonation<.27)rect(0,0,W,H,'rgba(255,194,108,'+(.44-detonation*1.58)+')')
  if(detonation>1.55)advisory(level?'TRANSPORT STOPPED':'DEFENCES BROKEN',level?'Mission III complete':'Mission I complete',false,H*.1)
  return
 }
 if(age-lastHurt<1){
  const v=ctx.createRadialGradient(W/2,H/2,H*.17,W/2,H/2,W*.58)
  v.addColorStop(0,'#af150000');v.addColorStop(1,'rgba(199,37,9,'+max(0,.69*(1-age+lastHurt))+')');rect(0,0,W,H,v)
 }
 meter(20*s,H*.024,230*size,'YOUR AIRCRAFT',1-damage,damage>.61?'#ff8c6c':'#a8e1d7')
 meter(W-250*size,H*.024,230*size,level?(dogfight()?'FIGHTER':focus.name):'DEFENCES',shipHP/shipMax,'#ffac84')
 controlsStrip(size);if(level)raidMarkers(size)

 if(alt<26)advisory('PULL UP','Hold '+key('up')+' to climb',true)
 else if(!warn()){
  if(eventUntil>age)advisory(lastEvent,'Keep firing at Bismarck',age-lastHurt<1.6)
  else if(!flying)advisory('BREAK BISMARCK’S DEFENCES','Hold left click on the ship or hold '+key('act'))
  else if(cooling)advisory('COOLING DOWN','Fire resumes when the bar empties')
  else if(mouseFire&&!aimed(t,p))advisory('SHOTS WIDE','Move the circle onto the marked ship')
  else advisory('I   /   BREAK DEFENCES','Keep firing and dodge the fighters')
 }
 ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.air?0:t.a)
 brackets(0,t.air?0:-t.h*.54,t.r+7*s,t.h*(t.air?1.45:2),'#ffbf88',2*s)
 ctx.restore()
 let c=aimed(t,p)?'#ffc579':'#fffbee',r=14*size
 circle(p.x,p.y,r,null,'#091016a8',4);circle(p.x,p.y,r,null,c,1.8)
 for(let j=0;j<4;j++){let u=cos(j*Math.PI*.5),v=sin(j*Math.PI*.5);line(p.x+u*r*.62,p.y+v*r*.62,p.x+u*r*1.4,p.y+v*r*1.4,c,1.6)}
 circle(p.x,p.y,2.3,c)
 if(age-lastHit<.09)for(let j=0;j<4;j++){let u=cos((j+.5)*Math.PI*.5),v=sin((j+.5)*Math.PI*.5);line(p.x+u*r*1.15,p.y+v*r*1.15,p.x+u*r*1.6,p.y+v*r*1.6,'white',2)}
 const y=H*.615,w=225*size
 plate(W/2-w/2,y,w,34*size)
 hudText(cooling?'COOLING':'HEAT',W/2-w*.44,y+17*size,12.5*size,cooling?'#ff966e':'#ffe0a8','left')
 rect(W/2-w*.1,y+13*size,w*.54,8*size,'#fffaed44');rect(W/2-w*.1,y+13*size,w*.54*heat,8*size,cooling?'#ff8657':'#edc77e')
 if(!portRun()&&(!flying||age<7)){
  const hint=key('left')+' / '+key('right')+'   Bank      '+key('up')+' / '+key('down')+'   Climb / dive      '+key('act')+'   Assisted fire      ESC   Pause'
  plate(W/2-263*size,H-42*size,526*size,36*size)
  hudText(hint,W/2,H-24*size,14*size)
 }
}

// Close formation. The flight's other eight crews share one moving reference
// frame. The same measured offsets drive the 3D view and contact checks.
let forming=false,sectionFlight
// Start time, finish time, lateral position in metres, height in feet.
// Stagger throttle changes and reversals so each direction gets a clear call.
const sectionCourse=[
 [2,3.65,-12,74],[4.12,5.78,0,74],
 [6.12,7.48,0,97],[9.02,11.42,0,53],[11.86,13.04,0,74],
 [14.08,15.63,12,74],[16.07,17.7,0,74]
]
function formationReference(t){
 let lane=0,height=74,bank=0,nose=0,turn=0,aimX=0,aimH=74
 for(const [from,to,endX,endH] of sectionCourse){
   if(t<from-.32)break
   aimX=endX;aimH=endH
   if(t>=to){lane=endX;height=endH;continue}
   // Roll into the turn just before the centre of the formation moves.
   const a=clamp((t-from)/(to-from),0,1)
   const curve=.5-.5*cos(Math.PI*a)
   const lean=sin(Math.PI*clamp((t-from+.24)/(to-from+.14),0,1))
   bank=-Math.sign(endX-lane)*lean*.53
   turn=bank*.28
   nose=Math.sign(endH-height)*lean*.146
   lane=mix(lane,endX,curve);height=mix(height,endH,curve)
   break
 }
 return {lane,height,bank,nose,turn,aimX,aimH}
}
function beginFormation(){
 startStrike(0,false,true)
 forming=true;flying=false;stageTime=18;alt=74;speed=74;power=(speed-40)/90
 sectionFlight={gap:39,target:90,steady:0,peel:0,struck:-1,pre:0,clock:0,ref:formationReference(0),wait:0}
}
// The nearest aircraft ease alongside while the far section stays in view.
function formationTraffic(){
 const f=sectionFlight,air=[],now=age
 const locations=[[0,0,0],[-19,1,16],[19,0,16],[-38,3,38],[38,4,38],[0,6,64],[-23,0,-17],[23,1,-17]]
 for(let i=0;i<locations.length;i++){
   const [lane,h,offset]=locations[i],sign=lane<0||i===0?-1:1
   const r=f.ref
   let px=lane+r.lane+sin(now*.61+i)*.78-x
   let py=(r.height-alt)*.305+h+sin(now*.95+i)*.85
   let pz=-f.gap-offset+sin(now*.71+i)*.7
   let bank=r.bank+sin(now*.83+i)*.045
   // Wingmen draw abreast, then break away. Spacing of the lead
   // section continues to reflect the actual relative airspeed.
   if(i>5)pz+=18*Math.min(now/1.65,1)+.84*(f.gap-39)
   if(f.peel){
     let a=f.peel
     px+=sign*14*a*a;py+=a*3.5;pz+=a*8
     bank=-sign*min(1,a*1.45)*.94
   }
   if(fall&&f.struck===i){
     // A clipped plane spins away in front of the pilot and meets the sea.
     let t=fall.t,away=f.hitX<0?-1:1
     px=f.hitX+away*(5*t+2*t*t)
     py=f.hitY+(fall.initial-alt)*.305-7*t-9*t*t
     pz=f.hitZ-29*t
     bank=away*t*3.84
     if(py+alt*.305< -3)continue
   }
   air.push({name:'Swordfish',x:px,y:py,z:pz,ry:f.peel?-sign*.48*f.peel:r.turn,rx:r.nose,rz:bank,s:1})
 }
 return air
}
function formationFail(reason){
 card('825 Squadron   /   Formation','Try the formation again','<p>'+reason+'</p><p>Use '+key('more')+' to speed up and '+key('less')+' to slow down. Release the key inside the marked band. Leave space on both sides.</p>',primary('Retry formation','beginFormation()')+btn('Main menu','home()'))
}
function formationStep(dt,steer,lift,throttle){
 const f=sectionFlight
 if(!flying){
   if(!throttle&&!steer&&!lift){age=0;return}
   flying=true
 }
 if(f.peel){
   f.peel+=dt;travel+=dt*speed*.515
   roll=mix(roll,0,dt*3);pitch=mix(pitch,0,dt*3)
   if(f.peel>=1.62)startStrike(0)
   return
 }
 const t=f.clock
 // At the extremes, briefly hold course for late pilots. Even a pilot
 // flying clear of the wingtips must follow the lateral turns.
 const mark=sectionCourse.find(([,end,lane,height])=>t>=end&&t<end+.06&&
   (lane?abs(lane-x)>7:height!==74&&abs(height-alt)>12))
 if(mark){
   f.wait+=dt
   if(f.wait>3.25){
     const direction=mark[2]?(x<mark[2]?'right':'left'):(alt<mark[3]?'up':'down')
     const instruction={left:'bank left',right:'bank right',up:'climb',down:'dive'}[direction]
     formationFail('You lost the leader. Hold '+key(direction)+' to '+instruction+' with him, then release to level out.')
     return
   }
 }else{f.clock+=dt;f.wait=0}
 const ref=f.ref=formationReference(f.clock)
 const target=f.clock<7.76?90:f.clock<13.12?78:88
 if(target!==f.target){f.target=target;chime(460,.19,.12)}
 power=clamp(power+throttle*dt*.237,.22,1)
 const setting=40+90*power
 if(!throttle&&abs(setting-target)<7&&opts.assist)power=mix(power,(target-40)/90,dt*2.4)
 speed=mix(speed,40+power*90,dt*5.2)
 // Let go to level out where you are, even when the section is off centre.
 const trim=opts.assist&&!steer&&abs(x-ref.lane)<3.6&&abs(ref.bank)<.1
 const hold=opts.assist&&!lift&&abs(alt-ref.height)<8&&abs(ref.nose)<.04
 roll=mix(roll,steer*22+(trim?(ref.lane-x)*2:0),dt*6)
 pitch=mix(pitch,lift*23+(hold?(ref.height-alt)*1.4:0),dt*6)
 x=clamp(x+dt*roll*.48,-58,58)
 alt=clamp(alt+dt*pitch,0,150)
 travel+=dt*speed*.515;heading=wrap(240+roll*.42)
 f.gap+=(target-speed)*.515*dt
 f.pre=throttle;f.steer=steer;f.lift=lift
 if(alt<=2){beginFall('Your wheels touched the waves. Use '+key('up')+' to climb.');return}
 const group=formationTraffic()
 const idx=group.findIndex(a=>abs(a.x)<13.1&&abs(a.y)<4.25&&abs(a.z)<6.5)
 if(idx!==-1){
   const a=group[idx]
   f.struck=idx;f.hitX=a.x;f.hitY=a.y;f.hitZ=a.z
   beginFall(idx>=6?'Your wing clipped a neighbouring Swordfish. Bank with the arrows and release when the leader levels out.':'You caught a Swordfish ahead. Slow down as the gap closes.')
   fall.side=a.x<0?1:-1
   return
 }
 const locked=abs(speed-target)<=6&&abs(x-ref.lane)<6.6&&abs(alt-ref.height)<14&&f.gap>=16&&f.gap<=70
 if(locked)f.steady+=dt
 f.locked=locked
 if(f.clock>=stageTime&&f.steady>=5&&locked){f.peel=.001;chime(720,.32,.14)}
 else if(f.clock>=21||f.gap>105||f.gap< -6||abs(x)>=50)formationFail('You lost the group. Stay behind the leader and match the changing speed for five seconds in total.')
}
// Use the normal aircraft fall as far as impact, then the formation checkpoint.
function formationFall(dt){
 if(fall.water<0)fallStep(dt)
 else {
   fall.t+=dt
   if(fall.t-fall.water>1.22)formationFail(fall.reason)
 }
}
// Allow for the aircraft rolling level after the player releases a key.
function sectionOrder(){
 const f=sectionFlight,r=f.ref
 const dx=r.aimX-x,dy=r.aimH-alt
 if(alt<32)return 'up'
 if(f.wait&&r.aimH!==74)return dy>0?'up':'down'
 if(abs(dx)>3.45&&dx*(dx-roll*.20)>0)return dx<0?'left':'right'
 if(f.steer)return 'level'
 if(abs(dy)>7.2&&dy*(dy-pitch*.42)>0)return dy<0?'down':'up'
 if(f.lift)return 'level'
 // Allow for the engine catching up to the throttle after release.
 if(f.pre&&f.pre*(40+90*power-f.target)>=-6)return 'release'
 if(abs(speed-f.target)>6)return speed>f.target?'less':'more'
 return f.pre?'release':'hold'
}
function formationHUD(){
 const f=sectionFlight
 if(fall){
   if(fall.water<0){
     let t=fall.t
     if(f.struck>=0){
       const otherY=f.hitY+fall.initial*.305-7*t-9*t*t
       if(otherY<1){
         let side=f.hitX<0?-1:1
         const p=projectPoint(camera.position.x+f.hitX+side*(5*t+2*t*t),1,camera.position.z+f.hitZ-29*t)
         for(let i=0;i<8;i++)puff(2,p.x+sin(i*84)*H*.054,p.y-H*.08*abs(cos(i*4)),H*.08,.76)
       }
     }
     advisory(f.struck<0?'TOO LOW':'MID-AIR COLLISION',f.struck<0?'Aircraft lost':'Both aircraft are going down',true,H*.12)
   }else{
     const d=fall.t-fall.water
     for(let k=0;k<14;k++)puff(2,W*k/13,H*(.99-d*(1.45+.35*sin(k))),H*.55,.92)
     rect(0,0,W,H,'rgba(11,24,33,'+clamp(d*1.29,0,1)+')')
   }
   return
 }
 if(f.peel){
   advisory('FORMATION COMPLETE','Bismarck sighted. Parkinson, take the controls.')
   rect(0,0,W,H,'rgba(10,17,21,'+clamp((f.peel-1.23)*2.6,0,1)+')')
   return
 }
 const s=min(viewScale*(opts.large?1.09:1),1.8),top=H*.024,mid=W/2,gold='#f3d59c',teal='#97e5d4',alert='#ffae89'
 const ref=f.ref,nearWing=abs(x-ref.lane)>6.7&&abs(alt-ref.height)<16,close=f.gap<19
 let risk=false,headline='CLOSE FORMATION',message='Hold '+key('more')+' to 90 kt, then follow the arrows'
 if(flying){
   const order=sectionOrder(),altitude=Math.round(alt)+' ft    •    Target   '+ref.aimH+' ft'
   risk=nearWing||close||alt<32||f.wait>.3
   if(order==='left'||order==='right'){
     headline=(order==='left'?'←   BANK LEFT':'BANK RIGHT   →')+'     '+key(order)
     message=nearWing?'Wingtip close! Move back behind the leader':'Follow the bank, then release to level out'
   }else if(order==='up'||order==='down'){
     headline=(order==='up'?'↑   CLIMB':'↓   DIVE')+'     '+key(order)
     message='Height   '+altitude
   }else if(order==='level'){
     headline='RELEASE TO LEVEL OUT'
     message='Hold position behind the leader'
   }else if(close){headline='TOO CLOSE   /   '+max(0,Math.round(f.gap))+' m';message='Slow down with '+key('less')+' until the gap opens'}
   else if(f.gap>70){headline='CATCH THE GROUP';message='Use '+key('more')+' to close within 70 m'}
   else if(order==='less'||order==='more'){
     headline=(order==='less'?'SLOW TO ':'SPEED UP TO ')+f.target+' KT'
     message='Hold '+key(order)+' and release in the marked band'
   }else{
     headline=f.pre?'RELEASE '+key(f.pre>0?'more':'less'):'HOLD STEADY'
     message='Stay behind the leader   •   '+Math.round(alt)+' ft'
   }
 }
 const left=18*s,w=237*s,right=W-left-w
 plate(left,top,w,75*s);plate(right,top,w,75*s)
 hudText(Math.round(speed)+' KT',left+14*s,top+22*s,21*s,f.locked?teal:gold,'left')
 hudText('MATCH '+f.target+' KT',left+w-14*s,top+22*s,14*s,'#fff4df','right')
 const spacing=(w-30*s)/70,bx=left+15*s,by=top+47*s,px=bx+(speed-60)*spacing
 rect(bx,by,w-30*s,9*s,'#dae5ed47')
 rect(bx+(f.target-66)*spacing,by-3*s,spacing*12,15*s,teal)
 line(px,by-6*s,px,by+15*s,'#080f17',6*s);line(px,by-6*s,px,by+15*s,'#fff8e4',3*s)
 hudText('TIME IN POSITION',right+15*s,top+21*s,13*s,'#e3e4de','left')
 hudText(min(5,f.steady).toFixed(1)+' / 5 s',right+w-14*s,top+21*s,16*s,teal,'right')
 rect(right+15*s,top+41*s,w-30*s,5*s,'#d1edf14a');rect(right+15*s,top+41*s,(w-30*s)*min(1,f.steady/5),5*s,teal)
 hudText('LEAD   '+max(0,Math.round(f.gap))+' m',right+15*s,top+60*s,12*s,close?alert:gold,'left')
 hudText(f.clock>=18?'REJOIN NOW':Math.ceil(18-f.clock)+' s TO BREAK',right+w-14*s,top+60*s,12*s,gold,'right')
 plate(mid-211*s,top,422*s,66*s,risk?'#642820ed':'#071318de')
 hudText(headline,mid,top+21*s,18*s,risk?alert:f.locked?teal:gold)
 hudText(message,mid,top+46*s,15*s)
 const l=formationTraffic()[0]
 if(l.z< -15){
   const p=projectPoint(camera.position.x+l.x,camera.position.y+l.y,camera.position.z+l.z),a=clamp(7*H/-l.z,40*s,250*s)
   brackets(p.x,p.y,a,a*.34,risk?alert:f.locked?teal:gold,1.6*s)
 }
 plate(mid-260*s,H-46*s,520*s,36*s)
 hudText(key('more')+'   Faster       '+key('less')+'   Slower       '+key('left')+' / '+key('right')+'   Bank       '+key('up')+' / '+key('down')+'   Climb / dive',mid,H-28*s,14*s)
}


// Brest loading scene. The quay stays fixed as the ship rolls.
// Coordinates below run along the ship, up, then towards the viewer.
let transportScene=null
function makeTransportScene(){
 const root=new T.Group(),dock=new T.Group(),ship=new T.Group(),loading=new T.Group()
 root.add(dock,ship,loading)
 const rnd=seedNoise(1925),obj=new T.Object3D(),black=0x1e2526,iron=0x494845,
  grey=0x77807a,paint=0xc4bba6,red=0xb44624,straw=0xdfb258,cord=0xb9a68d
 const cube=new T.BoxGeometry(),drum=new T.CylinderGeometry(.5,.5,1,14),tyre=new T.TorusGeometry(.4,.1,6,12)
 const solid=new T.MeshStandardMaterial({roughness:.84}),up=new T.Vector3(0,1,0)
 const buckets=new Map()
 function part(parent,geo,x,y,z,w,h,d,c,angle=0){
  obj.position.set(x,y,z);obj.scale.set(w,h,d)
  if(typeof angle==='number')obj.rotation.set(0,0,angle)
  else obj.quaternion.copy(angle)
  obj.updateMatrix()
  if(!buckets.has(parent))buckets.set(parent,new Map())
  const bin=buckets.get(parent)
  if(!bin.has(geo))bin.set(geo,[])
  bin.get(geo).push([obj.matrix.clone(),c])
 }
 const box=(parent,...v)=>part(parent,cube,...v)
 function beam(parent,a,b,width,c){
  let A=new T.Vector3(...a),B=new T.Vector3(...b),m=A.clone().lerp(B,.5)
  part(parent,cube,...m.toArray(),width,A.distanceTo(B),width,c,new T.Quaternion().setFromUnitVectors(up,B.sub(A).normalize()))
 }
 // Stone coping, planked pier, cast bollards and hanging tyre fenders.
 box(dock,0,3.55,45,154,1.1,24,0x6e6454)
 for(let i=0;i<44;i++){
  let x=i*3.5-75.25
  box(dock,x,4.16,45,3.43,.23,24,[0x8e7f6c,0x978875,0x847765][i%3])
  if(i%2)continue
  for(let z of [34,55.8]){
   box(dock,x,.65,z,1.33,7.66,1.4,iron)
   box(dock,x,3.65,z,1.45,.45,1.52,black)
   box(dock,x,4.57,z,1.5,.23,1.55,grey)
   part(dock,drum,x,5,z,.68,1.01,.68,black)
   part(dock,drum,x,5.55,z,1.15,.28,1.15,straw)
  }
  part(dock,tyre,x+2.4,2.44,57.3,2.34,2.34,2.34,black)
  beam(dock,[x,-1,55.6],[x+7,3.2,55.6],.56,iron)
 }
 // Crate stacks, canvas-covered supply lorries and painted wheel rims.
 for(let base of [-72,-36,15,61]){
  for(let k=0;k<4;k++){
   let x=base+k*3.19,z=51+(k%2)*.26,n=1+Math.floor(rnd()*3)
   for(let j=0;j<n;j++){
    let y=5.4+j*2.27
    box(dock,x,y,z,3.09,2.23,3.2,j%2?0x876344:0xa58152)
    for(let s of [-1,1])box(dock,x+s*1.11,y,z,.19,2.31,3.29,iron)
    box(dock,x,y,z+1.63,3.51,.17,.12,cord,.59)
   }
  }
 }
 const axle=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2)
 for(let [x,z,s] of [[-63,40,1],[-26,40,1],[3,48,-1],[56,39,-1],[-11,50,1]]){
  const y=4.36
  box(dock,x,y+1.42,z,10.7,.68,3.5,black)
  box(dock,x-1.75*s,y+2.3,z,7.12,1.33,3.58,0x52543f)
  box(dock,x-1.75*s,y+3.45,z,7.09,2.03,3.43,0x72745a)
  for(let j=0;j<5;j++)box(dock,x+s*(j*1.5-4.71),y+3.45,z,.15,2.16,3.58,0x444633)
  box(dock,x+2.89*s,y+2.55,z,2.31,2.27,3.42,0x535941)
  box(dock,x+2.89*s,y+3.29,z,1.89,1.03,3.49,0x213337)
  box(dock,x+2.89*s,y+3.94,z,2.51,.31,3.66,0x727056)
  box(dock,x+4.55*s,y+2.12,z,1.89,1.11,3.01,0x66694e)
  box(dock,x+5.52*s,y+2.12,z,.22,.98,1.75,black)
  for(let k of [-3.9,-1.74,3.97])for(let side of [-1,1]){
   part(dock,drum,x+k*s,y+.94,z+side*1.78,1.86,.67,1.86,black,axle)
   part(dock,drum,x+k*s,y+.94,z+side*2.13,.93,.14,.93,grey,axle)
  }
 }
 // Distinctive cream passenger galleries, repeating port lights and two
 // vermilion funnels with broad pale bands. No historical identity implied.
 box(ship,-11,13.15,0,68,3.41,15.1,paint)
 box(ship,-11,15.08,0,70,.53,16.3,0xede0bf)
 box(ship,19,15.36,0,27,7.15,18,paint)
 box(ship,19,18.92,0,29,.46,19.3,0xe3dcc7)
 for(let s of [-1,1]){
  for(let k=0;k<27;k++){
   const x=-42.5+k*2.4
   box(ship,x,13.46,s*7.58,1.51,1.49,.24,0x253135)
   box(ship,x,15.94,s*8.03,.15,1.76,.15,paint)
  }
  for(let k=0;k<9;k++)box(ship,7.45+k*2.7,17.35,s*9.08,1.91,1.59,.29,black)
  box(ship,-18,16.69,s*8.03,54,.14,.16,paint)
  for(let x of [-39,-23,-7]){
   box(ship,x,17.45,s*7.51,11.21,1.73,2.47,0xce793b)
   box(ship,x,18.38,s*7.51,11.36,.37,2.67,0xd6c59f)
   for(let dx of [-4.25,4.25])beam(ship,[x+dx,15,s*6.42],[x+dx,19.22,s*8.9],.29,iron)
  }
 }
 for(let x of [34,48]){
  part(ship,drum,x,22.6,0,8.56,20.6,8.56,red)
  for(let [y,h,c] of [[31.7,3.8,black],[28.73,2.13,paint],[27.23,.94,iron],[33.73,.51,grey]])
   part(ship,drum,x,y,0,8.78,h,8.78,c)
  part(ship,drum,x,34,0,7.86,.15,7.86,black)
 }
 for(let x of [-65,70]){
  beam(ship,[x,13,0],[x,30,0],.37,iron)
  beam(ship,[x,29,0],[x*.695,33,0],.095,cord)
  for(let k=0;k<6;k++){
   const u=(k+1)/7
   box(ship,x*(1-.305*u),28+4*u,0,1.5,2.1,.16,[red,straw,paint,iron][k%4],.14)
  }
 }
 // Two parallel, oblique boarding brows. Make the human figures readable
 // at the same scale as the enlarged transport.
 const paths=[[-54,-22],[44,1]].map(([x,end])=>{
  const a=new T.Vector3(x,4.43,35.6),b=new T.Vector3(end,11.82,10.32)
  const v=b.clone().sub(a),u=v.clone().normalize(),right=new T.Vector3().crossVectors(u,up).normalize()
  const normal=new T.Vector3().crossVectors(right,u)
  const rot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right,u,normal))
  const mid=a.clone().lerp(b,.5)
  part(loading,cube,...mid.toArray(),4.96,v.length(),.46,0xbfa57e,rot)
  for(let side of [-1,1]){
   const offset=right.clone().multiplyScalar(side*2.34)
   const L=a.clone().add(offset),R=b.clone().add(offset)
   for(let j=0;j<=13;j++){
    let p=L.clone().lerp(R,j/13)
    box(loading,p.x,p.y+.96,p.z,.14,1.94,.14,iron)
   }
   for(let h of [.46,1.87])beam(loading,[L.x,L.y+h,L.z],[R.x,R.y+h,R.z],.19,h>1?paint:iron)
  }
  return {a,b,u,right,v}
 })
 for(let [parent,bin] of buckets)for(let [geo,items] of bin){
  const m=new T.InstancedMesh(geo,solid,items.length)
  items.forEach(([matrix,c],j)=>{m.setMatrixAt(j,matrix);m.setColorAt(j,new T.Color(c))})
  parent.add(m)
 }
 // Independent boots swing under packed coats. The file continues onto
 // the dock at one end and disappears inside the passenger gallery.
 const march=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),72*7)
 march.instanceMatrix.setUsage(T.DynamicDrawUsage);march.frustumCulled=false;loading.add(march)
 root.userData={dock,ship,loading,animate(){
  let n=0
  function block(p,w,h,d,c){
   obj.position.copy(p);obj.scale.set(w,h,d).multiplyScalar(.55);obj.rotation.set(0,0,0);obj.updateMatrix()
   march.setMatrixAt(n,obj.matrix)
   if(!march.userData.colors)march.setColorAt(n,new T.Color(c))
   n++
  }
  for(let [idx,path] of paths.entries())for(let j=0;j<36;j++){
   const phase=(time*.061+(j>>1)/18+idx*.16+(j%2)*.027)%1,f=phase*1.43-.26
   const stride=.33*sin(time*6.2+j*51)
   const p=path.a.clone().addScaledVector(path.v,f).addScaledVector(path.right,j%2?.91:-.91)
   p.y=clamp(p.y,4.32,11.78)+.18+Math.abs(stride)*.19
   const point=(y,forward=0,side=0)=>p.clone().addScaledVector(up,y*.55).addScaledVector(path.u,forward*.55).addScaledVector(path.right,side*.55)
   block(point(1.72),.93,1.62,.88,j%3?0x353f32:0x55583b)
   block(point(2.75),.57,.66,.56,0x8e7155)
   block(point(3.05),.82,.42,.79,0x222924)
   block(point(1.87,-.52),.83,.97,.76,0x71674b)
   block(point(1.27),1.01,.25,.97,black)
   for(let s of [-1,1])block(point(.55+max(0,s*stride)*.35,s*stride,s*.25),.42,1.17,.42,black)
  }
  march.userData.colors=true;march.instanceMatrix.needsUpdate=true
 }}
 return root
}
function drawTransport(){
 const u=fleet[0]
 if(!u||u.model!=='Merchant'){if(transportScene)transportScene.visible=false;return}
 if(deckExtras[0])deckExtras[0].visible=false
 if(!transportScene){transportScene=makeTransportScene();scene.add(transportScene)}
 const pos=shipPosition(u),{ship,loading,animate}=transportScene.userData
 transportScene.visible=true
 transportScene.position.set(u.lane,0,u.offset-dist)
 ship.position.set(pos.x-u.lane,pos.y,0)
 ship.rotation.x=pos.rz
 ship.visible=pos.y> -37
 loading.visible=!u.deadAt
 if(loading.visible)animate()
}

// Sinking Bismarck: a fictional one-button rhythm game.
// All movement is on an abstract scrolling track. No real ship vulnerability is modelled.
let timing=false, beat=null
function beginTiming(){
 startStrike(0,false,true);timing=true;flying=true;power=.61;speed=94;alt=117;dist=379;shipHP=42
 beat={left:2,result:'',wait:0,launched:false,offset:0}
 nextPass()
}
function nextPass(){
 const b=beat
 dist=635;b.clock=0;b.launched=false;b.wait=0;b.result='';b.offset=0
 b.impact=0;b.crossing=(b.left===2?10.4:9.6)+Math.random()*1.35
 b.tempo=(b.left===2?22:25)+Math.random()*(b.left===2?11:4)
 b.badge=(Math.random()<.5?-1:1)*(24+Math.random()*32)
 b.width=b.left===2?17:27
}
function beatX(){return (beat.crossing-beat.clock)*beat.tempo}
function timingPose(){
 return {x:beatX()-beat.badge,y:-min(46,detonation*detonation*3.42),z:-dist,ry:Math.PI/2,rz:detonation*.104}
}
function playTiming(){
 const b=beat
 if(!timing||b.launched||b.result||!b.left||age<.35)return
 b.launched=true;b.left--;b.impact=b.clock+6;b.releaseRange=dist
 bump=.12;burst(.72,.39,0,0);chime(202,.48,.25)
}
function timingStep(dt){
 const b=beat
 travel+=dt*29
 if(b.result){
  b.wait+=dt
  if(b.result==='hit'){
    detonation+=dt;b.clock+=dt*.08;dist=b.contactRange-b.wait*(b.contactRange+90)/4.25
    if(b.wait>4.25)card('Mission II   /   North Atlantic','Bismarck sunk',
    '<p>That was your version of the chase. Follow Robert’s real story from the Atlantic to the Channel Dash, then fly the fictional raid over Brest.</p>'+entry('Attempts used',2-b.left+' of 2'),
    primary('The Channel Dash','startBriefing(true)')+btn('Raid Brest','startStrike(1)')+btn('Main menu','home()'))
  }else if(b.wait>2.8){
    if(b.left)nextPass()
    else card('Mission II   /   North Atlantic','Bismarck escaped','<p>Both attempts missed the gold plate. Count the moving dots. Press '+key('act')+' as the plate passes the sixth dot from the centre line.</p>',primary('Try again','beginTiming()')+btn('Main menu','home()'))
  }
  if(b.result==='miss')dist-=dt*36
  return
 }
 b.clock+=dt
 dist=b.launched?mix(b.releaseRange,195,clamp(1-(b.impact-b.clock)/6,0,1)):635-29*b.clock
 if(!b.launched&&b.clock>b.crossing+1.4){nextPass();return}
 if(!b.launched)return
 if(b.clock>=b.impact){
  b.offset=(b.crossing-b.impact)*b.tempo
  if(abs(b.offset)<=b.width){
   b.result='hit';b.contactRange=dist;detonation=.001;shipHP=0;bump=opts.calm?.04:.43
   burst(2.4,1.4,0,0);burst(2.2,.91,.26,.67);chime(72,1.42,.54)
  }else{b.result='miss';burst(.8,.38,0,.05)}
 }
}
function timingFlyover(){
 const s=dashEase(beat.wait/1.18)
 const tilt=dashEase((195-dist)/192)
 const back=32-tilt*15,up=9+tilt*26
 const h=alt*.305+2.35
 camera.position.set(-s*7,h+s*up,s*back)
 camera.rotation.set(-.098-s*(.14+tilt*.85),-s*.13,-s*.09,'YXZ')
 camera.updateMatrixWorld();uni.pos.value.copy(camera.position);uni.pos.value.z-=travel
 if(s>.16)place('Swordfish',0,h,0,0,.12*sin(beat.wait))
}
function timingFX(){
 const b=beat,t=targetFrame()
 if(dist>26)burnShip(t,detonation,detonation?1:.38)
 const p=projectPoint(0,0,-dist)
 if(b.launched&&b.result!=='hit'){
  const f=clamp(1-(b.impact-b.clock)/6,0,1)
  const y=mix(H*.704,p.y,f)
  for(let i=0;i<43;i++){
    const a=i/43,h=y+H*.18*a
    if(h>H*.711)continue
    for(let j of [-1,1])puff(2,W/2+j*(a*17+sin(i*7+time*6)*2)*viewScale,h,viewScale*(3+7*a),.69*(1-a))
  }
  if(!b.result)circle(W/2,y,4*viewScale,'#fff4cf')
  else for(let i=0;i<9;i++)puff(2,p.x+sin(i*38)*8*viewScale,p.y-28*b.wait*viewScale,15*viewScale,1-b.wait*.56)
 }
}
function timingHUD(){
 const b=beat,s=viewScale,m=W/2
 if(b.result==='hit'){if(b.wait>1.55)advisory('BISMARCK SUNK','The way to Brest is open');return}
 const p=projectPoint(beatX(),8,-dist),q=projectPoint(beatX()+b.width,8,-dist)
 const w=q.x-p.x,r=12*s,gold='#ffcd70',mint='#90ebcf'
 const e=b.crossing-b.clock-6,within=abs(e)*b.tempo<=b.width
 const active=b.left===1&&!b.launched&&within
 ctx.save()
 line(m,H*.23,m,H*.613,'#10171c99',4*s);line(m,H*.23,m,H*.613,'#e0f1f2db',1.4*s)
 poly([m-8*s,H*.23,m+8*s,H*.23,m,H*.23+13*s],mint)
 // A clock face unrolled into one-second beats. Marks follow the arcade scrolling speed.
 let mark=projectPoint(b.tempo*6,8,-dist).x
 for(let i=1;i<=7;i++){
  let x=m+(mark-m)*i/6,y=H*.537
  circle(x,y,(i===6?7:3.5)*s,i===6?gold:'#f8ebd9','#142228',2*s)
 }
 line(mark,H*.534,mark,H*.394,'#ffe6a6ad',1.4*s)
 if(!b.launched){
  plate(mark-51*s,H*.551,102*s,26*s)
  hudText('6 SEC',mark,H*.551+13*s,14*s,gold)
 }
 const c=active?mint:gold
 rect(p.x-w,p.y-r,w*2,r*2,active?'#55dfa791':'#efad3973')
 brackets(p.x,p.y,w,r,c,3*s)
 poly([p.x,p.y-10*s,p.x+10*s,p.y,p.x,p.y+10*s,p.x-10*s,p.y],c,'#14191f',2)
 if(!b.launched){
  hudText('‹  ‹  ‹',p.x,p.y-r-13*s,18*s,c)
 }
 ctx.restore()
 plate(20*s,H*.024,216*s,62*s)
 hudText('TORPEDOES',128*s,H*.024+18*s,13*s,gold)
 hudText(b.left+' / 2 left',128*s,H*.024+42*s,18*s)
 plate(W-236*s,H*.024,216*s,62*s)
 hudText('TRAVEL TIME',W-128*s,H*.024+18*s,13*s,gold)
 hudText((b.launched?max(0,b.impact-b.clock):6).toFixed(1)+' s',W-128*s,H*.024+42*s,18*s)
 if(b.result==='miss'){
  const early=b.offset>0
  advisory(early?'TOO EARLY':'TOO LATE',b.left?'Last chance. Watch for green.':'Both attempts used.',true)
 }else if(b.launched)advisory('AWAY   ·   '+max(0,b.impact-b.clock).toFixed(1)+' s','Watch the gold plate and the centre line')
 else advisory('II   /   SINKING BISMARCK','Match the gold plate to the 6 SEC dot, then press '+key('act'))
 const hint=b.result==='miss'?abs(b.offset/b.tempo).toFixed(1)+' seconds '+(b.offset>0?'early':'late'):b.launched?'Keep watching the wake':active?key('act')+'   /   Click to release':e < -b.width/b.tempo?'Wait for the next pass':b.left===1?'Watch for green':'Each dot marks one second'
 plate(m-175*s,H*.627,350*s,40*s,active?'#165947eb':'#08121be0')
 hudText(hint,m,H*.627+20*s,17*s,active?mint:'#ffe6bf')
}

// The chart atlas is an illustration of the historical narrative. Coastlines
// and tracks are hand drawn, simplified and not intended for navigation.
let historyAtlas=null
function historyChart(id,t){
 const sand='#efdfb9',cream='#fff5da',gold='#ffd181',mint='#9fe1d4',tau=Math.PI*2
 const [cx,cy,sx,sy,step]=({
  9:[-34,52.3,15,22,5],10:[-22,55.4,19.5,21.5,5],11:[2.1,51,38,53,2],
  12:[1.8,54.9,26,20.5,5],13:[0,0,1,1,100],14:[-29,55,14.7,21,5],
  15:[-17.4,51,28,39,5],16:[1.60,51.17,620,835,.1],
  18:[-31.6,63.7,32,56,2],19:[-31.6,63.7,32,56,2],20:[-31.6,63.7,32,56,2]
 })[id]
 const point=(a,b)=>[640+(a-cx)*sx,334+(cy-b)*sy]
 let g
 const ink=(a,b,text,size,color=sand,style='normal',face='Georgia',align='center')=>{
  g.save();g.font=style+' '+size+'px '+face;g.textAlign=align;g.textBaseline='middle'
  g.strokeStyle='#0e2930bc';g.lineJoin='round';g.lineWidth=3;g.strokeText(text,a,b)
  g.fillStyle=color;g.fillText(text,a,b);g.restore()
 }
 function path(points,c,w,fill=null,close=false){
   g.beginPath();points.forEach(([a,b],j)=>j?g.lineTo(a,b):g.moveTo(a,b))
   if(close)g.closePath()
   if(fill){g.fillStyle=fill;g.fill()}
   if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 }
 function ring(a,b,r,c,w=1,fill=null){
   g.beginPath();g.arc(a,b,r,0,tau)
   if(fill){g.fillStyle=fill;g.fill()}
   if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 }
 function coast(coords){
   let pts=coords.trim().split(/\s+/).map(pair=>point(...pair.split(',').map(Number)))
   for(let [span,col] of [[34,'#89ceb615'],[20,'#94d1bc1f'],[9,'#9ed3bb35']])path(pts,col,span,null,true)
   path(pts,'#102933',3,'#8a8661',true)
   g.save();g.clip()
   for(let j=0;j<2100;j++){
    const a=(j*413.71)%1610-150,b=(j*321.66)%930-105
    path([[a,b],[a+24,b-22]],'#fcda9a18',1.15)
   }
   path(pts,'#444e3c77',12,null,true);g.restore()
   path(pts,'#e9dcb3',1.18,null,true)
 }
 function rose(a,b){
   g.save();g.translate(a,b)
   for(let r of [14,35,39,49])ring(0,0,r,'#d6c99989',.85)
   for(let j=0;j<32;j++){
    g.rotate(tau/32);path([[0,39],[0,j%4?43:49]],'#e6cc91bd',1)
   }
   for(let j=0;j<8;j++){
    let l=j%2?30:53
    path([[0,0],[-6,-7],[0,-l],[6,-7]],'#eccc93c9',1,'#1d4144',true)
    path([[0,0],[-6,-7],[0,-l]],null,0,'#e9ce96',true)
    g.rotate(tau/8)
   }
   ring(0,0,4,gold,1,'#21383b')
   ink(0,-65,'N',15,gold);g.restore()
 }
 if(historyAtlas?.id!==id){
  const a=document.createElement('canvas');a.width=2400;a.height=1395
  g=a.getContext('2d');g.scale(1.5,1.5);g.translate(160,105)
  g.lineJoin='round';g.lineCap='round'
  let bg=g.createRadialGradient(650,300,55,650,300,783)
  bg.addColorStop(0,'#28525a');bg.addColorStop(.54,'#153d47');bg.addColorStop(1,'#0b1f2a')
  g.fillStyle=bg;g.fillRect(-160,-105,1600,930)
  let seed=825,random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let m=0;m<160;m++){
   let x=random()*1560-150,y=random()*930-105,r=random()*210+30
   const cloud=g.createRadialGradient(x,y,0,x,y,r)
   cloud.addColorStop(0,m%2?'#c3d18910':'#02111922');cloud.addColorStop(1,'#06192000')
   g.fillStyle=cloud;g.fillRect(x-r,y-r,r*2,r*2)
  }
  // Shelf contours and crossing rhumb lines are decorative ink work.
  for(let j=0;j<63;j++){
   const q=[]
   for(let i=-18;i<95;i++)q.push([i*18,330+sin(i*.14+j*.05)*41+cos(i*.31+j*.082)*18+8*sin(i*.75)+13*(j-31)])
   path(q,'#a5d2bb13',.68)
  }
  for(let j=0;j<16;j++)path([[1104,353],[1104+1800*cos(tau*j/16),353+1800*sin(tau*j/16)]],'#ffdd9226',.65)
  if(id===16){
   coast('.44,51.39 1.05,51.36 1.20,51.38 1.30,51.38 1.39,51.39 1.446,51.38 1.45,51.35 1.428,51.327 1.395,51.326 1.37,51.30 1.39,51.25 1.40,51.22 1.395,51.16 1.34,51.127 1.31,51.117 1.25,51.10 1.18,51.08 1.10,51.077 1.02,51.06 .97,50.99 .97,50.91 .81,50.92 .7,50.88 .64,50.8 .4,50.79')
   coast('1.46,50.62 1.58,50.77 1.59,50.86 1.58,50.87 1.66,50.89 1.70,50.91 1.73,50.95 1.86,50.959 1.94,50.976 2.08,51.002 2.2,51.01 2.37,51.047 2.72,51.11 2.94,51.16 2.96,50.57')
  }else if(id===13){
   // A fanciful harbour inset, with no individual real facilities marked.
   coast('-860,540 910,540 910,42 668,72 539,103 413,146 325,106 205,79 96,85 37,65 -65,71 -125,76 -128,183 -158,183 -151,94 -237,78 -286,70 -343,42 -427,19 -467,37 -575,19 -655,57 -865,22')
   coast('-880,-35 -581,-45 -479,-58 -424,-77 -371,-49 -322,-54 -341,-85 -271,-77 -201,-103 -138,-194 -30,-219 15,-152 80,-117 130,-168 216,-208 258,-249 363,-246 516,-194 721,-144 861,-134 861,-570 -862,-570')
   for(let j=0;j<9;j++){
    let a=-310+j*51,z=55+sin(j*.84)*9
    if(j===3||j===4)continue
    path([point(a,93),point(a,z-21)],'#e1d9aa',9)
   }
   path([point(-307,-15),point(-245,-27),point(-130,-24)],'#ebdaa6',4)
   path([point(-92,-21),point(112,-19),point(198,21)],'#ebdaa6',4)
   for(let j=0;j<175;j++){
    g.fillStyle='#4e594444';g.save();g.translate(278+random()*574,95+random()*122);g.rotate(-.24)
    g.fillRect(0,0,9+random()*32,5+random()*6);g.restore()
   }
  }else{
   // Western Europe, British Isles, Scandinavia and the North Atlantic.
   coast('-9,26 -16,28 -13,31 -9,34 -6,35.8 -5.6,36.1 -8.9,36.9 -9.5,38.9 -8.7,41.7 -9.3,43 -8.2,43.8 -6.1,43.5 -3.8,43.4 -1.8,43.4 -1.4,44.5 -1.2,45.6 -.88,45.3 -1.15,46.2 -1.8,46.7 -2.1,47 -2.6,47.3 -3.2,47.57 -4.38,47.8 -4.73,48.04 -4.27,48.24 -4.54,48.39 -4.79,48.54 -4.21,48.63 -3.22,48.87 -2.81,48.6 -2.38,48.51 -1.56,48.63 -1.88,49.7 -1.22,49.7 -1.15,49.34 -.31,49.33 .18,49.43 .09,49.7 1.53,50.17 1.61,50.78 1.88,50.94 2.09,51.03 2.67,51.1 3.43,51.37 4,51.4 3.6,51.64 4.05,51.83 4.58,52.48 4.72,52.96 5.12,53.01 5.96,53.39 6.86,53.43 7.04,53.24 7.19,53.65 8.06,53.7 8.16,53.42 8.41,53.68 8.56,53.87 9.02,53.9 8.62,54.18 8.9,54.52 8.57,54.86 8.21,55.52 8.14,56.34 8.62,56.64 8.9,57.16 10.6,57.74 10.71,57.24 10.38,56.69 10.94,56.54 10.32,56.09 9.85,55.73 9.9,54.89 10.6,54.33 11,54.41 11.44,53.99 12.34,54.42 13.8,54.15 15,54.04 21,55 52,55 64,28')
   coast('-5.71,50.06 -5.05,50.15 -4.72,50.31 -4.19,50.35 -3.74,50.21 -3.45,50.57 -2.95,50.72 -2.45,50.51 -1.99,50.59 -1.74,50.74 -1.4,50.91 -1.08,50.8 -.75,50.73 -.26,50.82 .24,50.75 .73,50.94 .98,50.92 1.32,51.13 1.44,51.38 1.09,51.37 .68,51.38 .43,51.47 .94,51.54 .92,51.76 1.47,52.03 1.73,52.49 1.52,52.87 .57,52.98 .38,52.76 .02,52.96 .29,53.19 .06,53.55 -.27,53.69 .12,54.12 -.8,54.55 -1.37,54.77 -1.61,55.88 -2.77,56.05 -3.56,55.99 -2.87,56.25 -2.6,56.29 -2.1,56.59 -1.82,57.46 -2.49,57.68 -3.57,57.68 -4.29,57.48 -3.88,57.96 -3,58.64 -4.96,58.59 -5.76,57.93 -5.43,57.52 -5.92,56.98 -5.15,56.8 -5.93,56.47 -5.63,55.37 -4.86,55.87 -5.14,54.66 -4.05,54.77 -3.42,54.87 -3.6,54.52 -3.12,54.16 -2.88,53.98 -3.04,53.53 -3.42,53.36 -4.72,53.35 -4.12,52.89 -4.71,52.78 -4.05,52.54 -4.13,52.18 -5.34,51.88 -4.93,51.61 -4.29,51.68 -3.49,51.39 -2.68,51.68 -3.12,51.18 -4.2,51.2 -4.54,50.86 -5.07,50.56')
   coast('-10.35,51.72 -9.48,51.48 -8.37,51.83 -7.34,52.14 -6.34,52.17 -6,52.98 -6.22,53.36 -6.1,53.72 -5.53,54.23 -5.77,54.71 -6.06,55.22 -6.9,55.18 -7.39,55.38 -7.66,55.13 -8.24,55.16 -8.78,54.68 -8.15,54.48 -8.69,54.26 -10.01,54.31 -9.89,53.94 -9.59,53.75 -10.16,53.52 -9.06,53.22 -9.62,52.73 -9.01,52.67 -9.87,52.54 -10.37,52.24 -9.79,52.14 -10.54,51.89')
   coast('-24.45,65.49 -22.3,65.38 -24.49,65.75 -23.47,66.24 -22.1,66.45 -21.3,65.52 -20.3,66.12 -19.53,65.79 -18.44,66.2 -17.38,65.99 -16.26,66.53 -14.57,66.38 -14.96,65.74 -13.47,65.61 -13.91,64.92 -15.5,64.35 -16.46,64.1 -18.89,63.4 -20.52,63.59 -22.64,63.82 -21.9,64.23 -23.92,64.82 -22.02,65.09')
   coast('28,79 33,71 21,70 17,69 15,67 13,65 9,63.8 6,62.7 4.9,61.8 5.92,61.2 4.9,61 5.31,60 5.12,59.2 5.45,58.53 6.73,58.02 7.74,58.01 9.59,59.02 10.44,59.73 10.66,59.12 11.18,58.32 12.31,57.15 12.6,56.21 12.93,55.42 14,55.56 17,58 21,62 24,66 29,68 48,75')
   coast('-41,59.9 -42.91,60.18 -45,60.08 -47,60.93 -50,62.22 -51,64 -53,67 -52,69 -55,70 -63,75 -71,77 -69,84 -17,84 -8,79 -19,76 -23,71 -27,69 -32,68 -36,66 -40,65 -41,63')
   coast('-116,34 -74,39 -73,40.5 -71,41.3 -70,42.1 -69,43.8 -66.9,44.6 -64.8,45.2 -66.2,43.45 -63.2,44.6 -61.1,45.3 -59.9,46.9 -61.6,46.53 -62.9,45.72 -64.6,46.37 -64.5,48.1 -66.34,49.15 -69.3,49.2 -63.7,50.24 -59.21,50.15 -55.9,52.16 -56.2,53.66 -58.81,54.71 -61.52,56.32 -61.75,58.21 -64.6,60.32 -67.5,58.33 -72,62 -78,62.43 -80,58.7 -111,59')
   coast('-59.47,47.56 -58.42,49.49 -56,51.5 -55.64,49.92 -53.45,49.44 -53.65,48.20 -52.6,47.75 -53.28,46.55 -54.32,47.57 -55.88,46.93 -56,47.79')
  }
  const gx=step*sx,gy=step*sy
  for(let x=640-cx*sx%gx-12*gx;x<1460;x+=gx)path([[x,-110],[x,840]],'#e1d3a137',.84)
  for(let y=334+cy*sy%gy-12*gy;y<836;y+=gy)path([[-170,y],[1450,y]],'#e1d3a137',.84)
  for(let j=0;j<135000;j++){
   g.fillStyle=j%2?'#f5d48923':'#080d1942';g.fillRect(random()*1590-154,random()*930-105,random()*1.72,.8)
  }
  if(id!==14&&id<18)rose(id===9?888:id===11?163:id===12?182:id===13?1112:132,id===9?448:id===13?342:339)
  if(id===14||id===19||id===20){g.fillStyle=id===14?'#0d2639ad':'#061c27cf';g.fillRect(-160,-105,1600,930)}
  historyAtlas={id,image:a}
 }
 g=ctx;g.save()
 const s=Math.min(W/1280,H/720),zoom=(1+t*.035)
 g.fillStyle='#102e37';g.fillRect(0,0,W,H)
 g.translate(W*.5,H*.465);g.scale(s*zoom,s*zoom);g.translate(-640,-334)
 g.drawImage(historyAtlas.image,-160,-105,1600,930)
 function place(lon,lat,text,size=16,col=sand){
  ink(...point(lon,lat),text,size,col,'bold','Georgia')
 }
 function dot(x,y,name,dx=12,dy=0){
   let [a,b]=point(x,y)
   ring(a,b,5,cream,1.5,'#9d593b')
   ink(a+dx,b+dy,name,17,cream,'bold','Georgia',dx>0?'left':'right')
 }
 function track(coords,col,progress,ships=false,fade=false){
   const pts=coords.map(q=>point(...q)),length=[0]
   for(let i=1;i<pts.length;i++)length.push(length.at(-1)+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
   function pos(u){
     const d=clamp(u,0,1)*length.at(-1)
     let n=1;while(n<pts.length-1&&length[n]<d)n++
     let [a,b]=pts[n-1],[c,e]=pts[n],f=(d-length[n-1])/(length[n]-length[n-1])
     return [mix(a,c,f),mix(b,e,f),Math.atan2(e-b,c-a),n]
   }
   const u=clamp(progress,.001,1),[x,y,r,j]=pos(u)
   g.save();g.setLineDash([5,6]);path(pts,col+'ad',1.7);g.setLineDash([])
   const seg=pts.slice(0,j).concat([[x,y]])
   path(seg,'#03191fba',5);path(seg,col,2.5)
   const f=t*6%1;g.globalAlpha=1-f
   ring(x,y,9+25*f,col,2);g.globalAlpha=1
   if(fade&&u>=1){ring(x,y,10,col);path([[x-5,y-5],[x+5,y+5]],col,2);path([[x-5,y+5],[x+5,y-5]],col,2)}
   else for(let k=0;k<(ships?3:1);k++){
    const [a,b,theta]=pos(u-k*.058)
    g.save();g.translate(a,b);g.rotate(theta);g.translate(0,k%2?7:0)
    path([[12,0],[-7,-5],[-4,0],[-7,5]],'#08171e',1,col,true);g.restore()
   }
   g.restore()
 }
 function legend(a,b,text,col=gold){
   g.save();g.font='bold 13px monospace';let w=g.measureText(text).width+69
   g.fillStyle='#0b2530dd';g.fillRect(a,b-15,w,30)
   path([[a+11,b],[a+42,b]],col,2.3);ring(a+26,b,3,col,1,col)
   ink(a+54,b,text,13,sand,'bold','monospace','left');g.restore()
 }
 const dash=[[-4.52,48.39],[-5.28,48.37],[-5.43,48.76],[-4.1,49.29],[-2.19,49.97],[-.21,50.2],[.87,50.72],[1.59,51.08],[2.92,51.61],[4.17,52.57],[4.84,53.48],[6.8,53.96],[8.3,53.64]]
 if(id===18){
   // Approximate opposing courses, plotted south-west of Iceland.
   place(-45.4,64.4,'G R E E N L A N D',17)
   place(-18.8,65.12,'I C E L A N D',17)
   place(-31.35,65.85,'D E N M A R K   S T R A I T',15)
   const contact=[-32.2,63.31],u=.15+.85*clamp((t-.04)/.80,0,1)
   track([[-27,65.58],[-29.7,64.3],contact],gold,u)
   track([[-25.7,60.91],[-28.42,62.07],contact],mint,u)
   const [a,b]=point(...contact)
   ring(a,b,16,cream,1.25);ring(a,b,22,cream,.65)
   path([[a-26,b],[a-121,b]],cream,1.1)
   ink(a-130,b-11,'Battle area',19,cream,'normal','Georgia','right')
   ink(a-130,b+14,'24 MAY 1941',13,gold,'bold','monospace','right')
   legend(812,317,'BISMARCK  /  PRINZ EUGEN',gold)
   legend(812,408,'HOOD  /  PRINCE OF WALES',mint)
   ink(640,490,'APPROXIMATE COURSES',13,sand,'bold','monospace')
 }else if(id===19||id===20){
   // Recognition profiles drawn as an illustration on the chart.
   const hood=id===19,light=hood?mint:gold,shadow='#0a2129',edge='#d9dcbe'
   g.save();g.translate(640,362);g.scale(.96,.96)
   function bar(x,y,w,h,c=edge){g.fillStyle=c;g.fillRect(x,y,w,h)}
   function part(pts,col=edge){path(pts,shadow,.8,col,true)}
   function wire(a,b,c,d){path([[a,b],[c,d]],edge,.88)}
   function gun(x,y,d){
     g.save();g.translate(x,y);g.scale(d,1)
     bar(-16,-6,30,8);bar(11,-14,60,4);bar(12,-18,59,2)
     part([[-24,-6],[-22,-23],[11,-23],[24,-13],[22,-5]])
     bar(-19,-20,3,10,shadow);g.restore()
   }
   // Rigging and the two fighting tops.
   for(const [x,top] of [[-120,-153],[123,hood?-138:-117]]){
     wire(x,top,x-36,-52);wire(x,top,x+20,-52)
     bar(x-1,top,2,-top-50)
     bar(x-23,top+22,46,1.7);bar(x-13,top+12,26,2)
     wire(x-23,top+22,x,top+5);wire(x+23,top+22,x,top+5)
     if(hood||x<0)bar(x-9,top+28,19,8)
   }
   wire(-444,-50,-120,-144);wire(-120,-144,123,hood?-133:-110)
   wire(123,hood?-133:-110,436,-36)
   for(const x of hood?[-31,41]:[8]){
     const width=hood?33:53
     part([[x-width/2,-48],[x-width/2+4,-103],[x+width/2+4,-103],[x+width/2,-48]])
     bar(x-width/2+2,-105,width+4,7,shadow);bar(x-width/2+2,-106,width+4,2)
     bar(x+width/2-4,-98,3,42,'#788887')
   }
   bar(-216,-47,438,22)
   bar(-168,-62,331,15)
   bar(-146,-81,67,19);bar(98,-79,46,17)
   bar(-132,-104,hood?26:39,28)
   for(const [x,y,w] of [[-155,-90,63],[-145,-108,53],[-140,-114,41],[94,-83,53]]){
     bar(x,y,w,6);bar(x+4,y+2,w-8,2,shadow)
   }
   if(!hood){bar(-128,-121,23,11);bar(-141,-125,49,5);bar(116,-90,18,8)}
   for(let j=0;j<8;j++){
     const x=-90+j*25
     bar(x,-70,19,6);wire(x,-69,x-10,-80)
   }
   for(const side of [-1,1]){
     gun(278*side,side<0?-36:hood?-25:-34,side)
     gun(211*side,side<0?-50:hood?-41:-49,side)
   }
   part([[-464,-46],[-369,-38],[-135,-36],[142,-36],[hood?165:305,hood?-26:-34],[449,hood?-24:-31],[439,-13],[392,2],[-433,2]],light)
   bar(-428,-7,838,3,'#566968')
   for(let j=-384;j<400;j+=12)ring(j,-17,1.3,null,0,shadow)
   for(let j=-411;j<418;j+=16)bar(j,j<110?-41:-32,.9,6)
   for(let j=0;j<22;j++){
     const x=-480+(j*79)%900,y=7+(j*31)%21
     bar(x,y,23+j%6*13,1,'#f6e1ae66')
   }
   bar(-500,2,1000,1,cream)
   if(hood){
     ink(280,-142,'ROYAL NAVY    /    BATTLECRUISER',14,mint,'bold','monospace')
     ink(280,-111,'HMS Hood',31,cream)
     for(const [x,n,txt] of [[-215,'1,418','ABOARD'],[0,'1,415','LOST'],[215,'3','SURVIVORS']]){
       ink(x,82,n,40,cream);ink(x,114,txt,14,sand,'bold','monospace')
     }
     for(const x of [-108,108])bar(x,63,1,60,'#ecd9a575')
   }else{
     ink(285,-142,'GERMAN NAVY    /    BATTLESHIP',14,gold,'bold','monospace')
     ink(285,-111,'Bismarck',31,cream)
     for(const [k,x,y,tx,ty,tag] of [[0,-388,-18,-368,91,'Bow flooded'],[1,-45,4,-60,91,'Flooding amidships'],[2,76,-51,279,91,'Aircraft catapult disabled']]){
       const u=clamp((t-.04-.085*k)*9,0,1)
       if(!u)continue
       g.save();g.globalAlpha=u
       const col='#ffb17d'
       path([[x,y],[tx,ty-38],[tx,ty-20]],col,1.6)
       ring(x,y,11,col,2,'#562b26');ring(x,y,4,null,0,col)
       ink(tx,ty,tag,20,cream,'bold')
       g.restore()
     }
   }
   g.restore()
 }else if(id===16){
   const plot=[1.855,51.108]
   const [xx,yy]=point(...plot)
   ring(xx,yy,40+6*sin(t*11),gold,1.4,'#ffc87525')
   track([[1.49,50.88],[1.57,50.978],[1.73,51.057],plot,[2.13,51.26]],gold,.08+t*.62,true)
   track([[1.346,51.342],[1.42,51.329],[1.475,51.342],[1.488,51.323],[1.457,51.309],[1.439,51.331],[1.47,51.337],[1.60,51.25],plot],mint,.02+t*1.12,true)
   place(1.13,51.215,'K E N T',20)
   place(2.26,51.053,'F R A N C E',17)
   dot(1.346,51.342,'RAF Manston',-17,9)
   dot(1.42,51.329,'Ramsgate',-12,31)
   dot(1.318,51.125,'Dover',-18,0)
   dot(1.858,50.957,'Calais',15,-14)
   ink(xx+52,yy+2,'Estimated position',18,cream,'bold','Georgia','left')
   ink(xx+52,yy+25,'of the ships',17,cream,'normal','Georgia','left')
   legend(827,182,'APPROX. FLIGHT PATH',mint);legend(827,218,'GERMAN SHIPS',gold)
 }else if(id===9){
   place(-34,55.2,'N O R T H    A T L A N T I C',21)
   place(-65.7,54.55,'CANADA');place(-8.1,53.51,'IRELAND',13);place(-2.76,55.05,'BRITAIN',14)
   track([[-63.6,44.65],[-58,45.1],[-48,48.7],[-37,51.1],[-24,51],[-13,50.3],[-6.9,49.7],[-4.1,50.3]],gold,t*1.04,true)
   track([[-52.74,47.55],[-38,49.7],[-24,53.6],[-14,55.44],[-8,55.94],[-5.43,54.7],[-4.7,53.75],[-3,53.43]],mint,t*.9+.09,true)
   dot(-63.6,44.65,'Halifax',-12,-5);dot(-3,53.43,'Liverpool',31,14)
   legend(476,483,'MERCHANT CONVOYS')
 }else if(id===10||id===15){
   place(-8.23,53.4,'IRELAND',14);place(-2.19,54.48,'BRITAIN',15)
   place(-.89,47.03,'FRANCE',16)
   const raider=[[-33,62.44],[-35.65,60.31],[-36.4,57.87],[-35.14,55.22],[-30.31,52.8],[-24.01,50.3],[-18.25,48.15],[-16.12,48.17]]
   if(id===10){
    dot(-33,62.44,'Denmark Strait',14,3)
    place(-21,61,'South of Iceland',14)
    track(raider.concat([[-10,47.46],[-4.6,47.37],[-2.26,47.25]]),gold,.04+t*.58)
    legend(190,463,'TOWARDS FRANCE')
   }else{
    track(raider,gold,.68+t*.42,false,true)
    if(t>.26)track([[-18,54.62],[-19.68,52.91],[-19.1,50.34],[-16.48,48.54]],mint,(t-.26)*1.36)
    legend(414,227,'BRITISH PURSUIT',mint)
    if(t>.66)dot(-16.12,48.17,'27 MAY',22,9)
   }
   if(id===10)place(-23,56.4,'N O R T H   A T L A N T I C',15)
   dot(-4.49,48.39,'Brest',12,0)
 }else if(id===11||id===12){
   track(dash,gold,take===24?.02+t*.56:.02+t*1.12,true)
   dot(-4.49,48.39,'Brest',14,8)
   if(id===11){
     place(-1.79,52.24,'E N G L A N D',18);place(2.19,48.77,'F R A N C E',17)
     place(8.46,52.21,'G E R M A N Y',17);place(3.18,53.24,'North Sea',15)
     dot(1.32,51.13,'Dover',-12,-13);place(-3.42,49.86,'English Channel',13)
     legend(884,451,'CHANNEL PASSAGE')
   }else{
     place(-3.22,54.88,'BRITAIN',15);place(-8.19,53.25,'IRELAND',13)
     place(9.33,60.76,'N O R W A Y',17);place(9.67,52.19,'GERMANY',16)
     place(2.7,57.26,'North Sea',15)
     let [a,b]=point(8.12,59.96)
     ring(a,b,39+7*sin(t*10),gold,1.6,'#ffce7333')
     legend(969,458,'CHANNEL PASSAGE')
   }
 }else if(id===13){
    track([[-568,-43],[-419,-10],[-343,13],[-140,12],[41,10]],gold,.1+t*.83)
    place(-127,122,'B R E S T',24);place(80,-88,'R A D E   D E   B R E S T',19)
    place(387,126,'BRITTANY',16);legend(190,473,'FICTIONAL HARBOUR')
 }else if(id===14){
   ink(640,204,'ABOARD  BISMARCK',18,sand,'bold','monospace')
   for(let j=0;j<220;j++){
    let a=640+(j%44-21.5)*18,b=258+Math.floor(j/44)*26
    const show=clamp((t*1.35-j/220)*16,0,1)
    g.globalAlpha=.16+.84*show
    ring(a,b-4,2.55,null,0,cream);path([[a,b],[a,b+6]],gold,5)
   }
   g.globalAlpha=1
   ink(640,418,'More than 2,200 men',36,cream)
   ink(640,463,'ONE FIGURE REPRESENTS TEN PEOPLE',14,sand,'bold','monospace')
 }
 g.restore()
}


// The briefing is a dramatisation. The officer and his words are fictional.
// Still tableaux, local dialogue, live weather and a 3D carrier launch.
const prologue=window.squadronData.briefing
const reels=prologue.art.map(src=>{let pic=new Image();pic.decoding='async';return pic})
let take=0,spoken=-1,briefAudio=null,briefStart=0,briefOffset=0,openingTime=0
const durations=prologue.scenes.map((s,i)=>Math.max(i===12?7.7:4,s[5]+(i===29?2.1:.92)))
const merReel=[31,32,33,34,35]
const atlanticReel=[0,1,13,14,28,29,30,15,2,3,4,5,6,16,7,8,9,10,11,12],channelReel=[17,18,19,20,21,22],manstonReel=[23,24,25,26,27]
let reel=atlanticReel,reelLength=0
const filmPart=()=>take<13?take:0
function stopVoice(){
 stopRadio()
 if(briefAudio){briefAudio.onended=null;try{briefAudio.stop()}catch{}briefAudio=null}
}
function filmUi(){
 ui.innerHTML='<div class="skip"><button onclick="nextScene(-1)" aria-label="Back">← Back</button><span id="sceneNumber"></span><button onclick="nextScene()">Next →</button><button onclick="finishFilm()">Skip briefing ↵</button></div>'
 sceneNumber()
}
function sceneNumber(){
 $('sceneNumber').textContent=(reel.indexOf(take)+1)+' / '+reel.length
}
function startBriefing(channel=false){
 webTake=-1
 reel=channel==='meridian'?merReel:channel==='manston'?manstonReel:channel?channelReel:atlanticReel;reelLength=reel.reduce((s,i)=>s+durations[i],0)
 audioStart();arcade=forming=timing=false;startMission(0);mode='film';camera.fov=56;camera.updateProjectionMatrix()
 take=reel[0];openingTime=age=0;spoken=-1;filmUi();updateFilm()
}
function finishFilm(){stopVoice();if(reel===merReel)merBrief();else if(reel===manstonReel)startDash();else if(reel===channelReel)startStrike(1);else beginFormation()}
function nextScene(direction=1){
 if(mode!=='film')return
 // Scene IDs aren't chronological. Rewind by position in this briefing.
 const at=max(0,reel.indexOf(take)+direction)
 if(at>=reel.length){finishFilm();return}
 openingTime=reel.slice(0,at).reduce((total,id)=>total+durations[id],0)
 take=reel[at];age=0;spoken=-1
 sceneNumber();updateFilm()
}
function voiceOver(){
 stopVoice()
 if(!ac||!opts.sound||!opts.voice||prologue.audio[take].endsWith('.json'))return
 // The briefing is bundled as mono PCM. Play each performance at its native rate.
 let raw=Uint8Array.from(atob(prologue.audio[take]),c=>c.charCodeAt(0))
 let samples=new Int16Array(raw.buffer),b=ac.createBuffer(1,samples.length,prologue.scenes[take][6])
 let f=b.getChannelData(0)
 for(let k=0;k<f.length;k++)f[k]=samples[k]/32768
 const offset=max(0,age-.29)
 if(offset>=b.duration)return
 const a=ac.createBufferSource(),gain=ac.createGain()
 a.buffer=b
 const when=ac.currentTime+max(0,.29-age)
 gain.gain.setValueAtTime(0,when)
 gain.gain.linearRampToValueAtTime(1,when+.012)
 a.connect(gain);gain.connect(ac.destination)
 briefAudio=a;briefStart=ac.currentTime;briefOffset=age
 a.start(when,offset)
}
function updateFilm(){
 if(webWait())return
 if(spoken!==take){spoken=take;voiceOver()}
 if(briefAudio&&ac?.state==='running')age=max(age,briefOffset+ac.currentTime-briefStart)
 if(age>=durations[take])nextScene()
}
// Track along the starboard cockpit openings, then cut wide for lift-off.
function crewTrack(p,y,z,winter){
 const u=dashEase(p),aim=winter?mix(.68,-1.16,u):mix(-1.31,.64,u)
 camera.position.set(2.13+.08*cos(Math.PI*p),y+1.46+.1*sin(p*Math.PI),z+aim+(winter?-.38:-.42))
 camera.lookAt(0,y+.99,z+aim)
 camera.fov=38+4*u
 sun.color.set(0xffe2bc);sun.intensity=2.54;env.intensity=1.16
}
function cinematicLaunch(f,deck){
 const t=f*7.7,z=-18-3.5*t*t,climb=max(0,-z-148)*.25
 const y=deck+2.08+climb
 camera.position.set(-20+f*11,deck+8.4+climb*.58,z+18+5*cos(f*3))
 camera.lookAt(0,y+.62,z-6)
 camera.fov=56
 if(f<.39)crewTrack(f/.39,y,z,false)
 camera.updateMatrixWorld();camera.updateProjectionMatrix()
 uni.F.value.set(Math.tan(camera.fov*.5*D)*W/H,Math.tan(camera.fov*.5*D))
 uni.pos.value.set(camera.position.x,camera.position.y,camera.position.z-time*5)
 place('Swordfish',0,y,z,0,.038*sin(time*1.95))
 for(let k=0;k<8;k++){
  let j=k>>1,s=k%2?-1:1
  if(j===0)place('Swordfish',s*(28+t*2),deck+13+t*2,-197-t*24,0,-s*.12)
  else place('Swordfish',s*7.6,deck+2.02,41-21*(j-1)-max(0,t-4-j*.58)**2*4.6)
 }
}
function photoScene(img,scale=1){
 if(!img?.naturalWidth)return
 const z=max(W/img.naturalWidth,H*.82/img.naturalHeight)*scale
 const w=img.naturalWidth*z,h=img.naturalHeight*z
 ctx.drawImage(img,(W-w)/2,(H-h)/2,w,h)
}
function winterLaunch(t){
 if(t<.6){
  for(let list of Object.values(pool))for(let o of list)o.visible=false
  used={};hideSites();if(harbour)harbour.visible=false;if(transportScene)transportScene.visible=false;for(let o of deckExtras)if(o)o.visible=false
  waves3d.visible=false;uni.land.value=1;uni.tm.value=time;uni.night.value=0;uni.day.value=.89
  env.intensity=1.71;sun.intensity=1.58;sun.color.set(0xffe2bc);sun.position.set(130,112,-70)
  scene.fog.color.set(0xb0bcbd);scene.fog.density=.0023
  const a=t/.6,z=260-108*a-91*a*a,h=2.18+max(0,a-.4)**1.6*32
  camera.position.set(21-8*a,4.5+4*a,z-7+26*a)
  camera.lookAt(0,h+.3,z-1);camera.updateMatrixWorld()
  camera.fov=50
  if(a<.36)crewTrack(a/.36,h,z,true)
  camera.updateMatrixWorld();camera.updateProjectionMatrix()
  uni.F.value.set(Math.tan(camera.fov*.5*D)*W/H,Math.tan(camera.fov*.5*D));uni.pos.value.copy(camera.position)
  place('Manston',0,0,0)
  for(let i=0;i<6;i++){
   const s=i%2?1:-1,f=max(0,a-i*.142),y=2.18+max(0,f-.4)**1.6*32
   let ob=place('Swordfish',i===0?0:s*(9+i*4),y,260+i*26-108*f-91*f*f)
   ob.rotation.x=.125*dashEase((f-.3)/.23)
  }
  renderer.render(scene,camera)
 }
 if(t>.49){ctx.save();ctx.globalAlpha=dashEase((t-.49)/.11);photoScene(reels[2]);ctx.restore()}
 for(let k=0;k<160;k++)circle((k*372.18+time*57)%W,(k*65.7+time*97)%H,(k%3+1)*.47,'#f1f8fc79')
}
function cinema(){
 const [id,placeName,heading,speaker,wordsSpoken]=prologue.scenes[take],t=age/durations[take],s=min(W/1280,H/720)
 if(reel===merReel){
  const img=reels[6]
  rect(0,0,W,H,'#080e12')
  if(img.naturalWidth){
   const w=img.naturalWidth/2,h=img.naturalHeight/2
   const z=max(W/(w-8),H*.89/(h-8))*(take===35?1.36:1)
   const dx=(W-(w-8)*z)*(take===35?.69:.5)
   ctx.drawImage(img,(id%2)*w+4,Math.floor(id/2)*h+4,w-8,h-8,dx,(H-(h-8)*z)/2,(w-8)*z,(h-8)*z)
  }
  rect(0,H*.535,W,H*.465,grad(H*.535,H,'transparent','#05090d90','#03070aff'))
 }else if(id===17){winterLaunch(t)}else if(id>=9){historyChart(id,t)}else if(id===8){world()}else{
  const img=reels[id>>2]
  rect(0,0,W,H,'#080e12')
  if(img.naturalWidth){
   const w=img.naturalWidth/2,h=img.naturalHeight/2,z=max(W/(w-6),H*.866/(h-6))
   let a=(id%2)*w,b=((id%4)>>1)*h
   ctx.drawImage(img,a+3,b+3,w-6,h-6,(W-(w-6)*z)/2,(H-(h-6)*z)/2,(w-6)*z,(h-6)*z)
  }
  if(id===0||id>4){
   for(let i=0;i<210;i++){
    const px=(i*123.17+time*24)%W,py=(i*324.06+time*482)%H
    line(px,py,px-1,py+10,'#c4d2de26',1)
   }
  }else{
   for(let k=1;k<68;k++){
    let xx=W*(.5+.48*sin(k*42)+.05*sin(time*.23+k)),yy=H*(.52+.45*sin(k*64)+.03*cos(time*.44+k))
    circle(xx,yy,.53+k%3*.44,'#ffd09e38')
   }
  }
 }
 rect(0,0,W,H,grad(0,H,'#030709bb','transparent','transparent','#0205076b','#020406'))
 rect(0,0,W,H*.058,'#05080a');rect(0,H*.94,W,H*.06,'#05080a')
 label(reel===merReel?'854    /    OPERATION MERIDIAN     •     DRAMATISED':take===23||take===25||take===26?'825    /    MANSTON     •     DRAMATISED':take>=13&&take!==22?'825    /    FLEET AIR ARM     •     HISTORICAL RECORD':take===22?'BREST    /    FICTIONAL MISSION':'825    /    FLEET AIR ARM     •     DRAMATISED',W*.045,H*.03,13*s,'#b9b5a6','monospace','left')
 label(placeName.toUpperCase(),W*.052,H*.126,16*s,'#f1d2a1','monospace','left')
 if(take>=13||[0,1,2,5,9,12].includes(take)){
  ctx.save();ctx.globalAlpha=clamp((1-t)*4,0,1);ctx.shadowColor='#000';ctx.shadowBlur=10
  label(heading,W*.05,H*.196,44*s,'#fff8e7','Georgia','left');ctx.restore()
 }
 if([5,6,16,21].includes(take)&&portrait){
   const mw=W*.31,mh=H*.46,q=min(mw/portrait.naturalWidth,mh/portrait.naturalHeight)
   const w=portrait.naturalWidth*q,h=portrait.naturalHeight*q
   ctx.save();ctx.translate(W*.73,H*.418);ctx.rotate(.036)
   ctx.shadowColor='#000d';ctx.shadowBlur=24;rect(-w/2-7,-h/2-7,w+14,h+14,'#efe2ce')
   ctx.shadowBlur=0;ctx.drawImage(portrait,-w/2,-h/2,w,h);ctx.restore()
 }
 let sz=(opts.large?28:23)*s*(wordsSpoken.length>145?.89:1)
 label(speaker.toUpperCase().split('').join(' '),W/2,H*.752,14*s,speaker==='Narrator'?'#a8ebde':'#ffdb99','Arial')
 ctx.save();ctx.shadowColor='black';ctx.shadowBlur=6
 words(take===34&&age>7.05?'Nobody spoke.':wordsSpoken,W/2,H*.838,W*.83,sz,'#fff8ea')
 ctx.restore()
 for(let i=0;i<reel.length;i++){
  const j=reel.indexOf(take)
  let w=.8*W/reel.length,x=W*.05+w*i
  rect(x,H*.968,w-4,2,'#faedd338')
  rect(x,H*.968,(w-4)*(j>i?1:j===i?clamp(t,0,1):0),2,'#e7be76')
 }
 label(clock(openingTime+age)+'  /  '+clock(reelLength),W*.948,H*.968,13*s,'#ded2bd','monospace','right')
 rect(0,0,W,H,'rgba(4,7,10,'+clamp(1-min(age,durations[take]-age)*4,0,1)+')')
}

// Mission IV. An imagined flight, with a separate ending from ordinary losses.
let dash=null
const gunRange=780,turnDistance=770,earlyTurn=390
const dashEase=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
function dashBrief(){
 card('Mission IV    /    12 February 1942','The Channel Dash',
  '<p>It’s 11.30 am at Manston. Three German warships are racing towards the Dover Strait. Six Swordfish are standing by. You’re in V4523, leading the second flight.</p>'+
  entry('01','Scharnhorst')+entry('02','Gneisenau')+entry('03','Prinz Eugen')+
  '<p>Attack one ship at a time. Hold '+key('act')+' for assisted fire or click the ship marked in red. Bank with '+key('left')+' and '+key('right')+' to escape incoming fire. Fire within 780 m. Turn back whenever you like, or leave the controls centred for an automatic return. Hitting the water ends the flight.</p>'+
  '<p><small>Based on the Channel Dash. The combat, dialogue and final scene are imagined.</small></p>',
  primary('Fly the Channel Dash',"startBriefing('manston')")+btn('Main menu','home()'))
}
function startDash(first=0,atlantic=false){
 if(!atlantic){
  webWarmCalls(10,16)
  for(let i=3;i<=5;i++)if(!reels[i].src)reels[i].src=prologue.art[i]
 }
 startStrike(0,false,true)
 const ships=atlantic?[{model:'Bismarck',id:0,name:'BISMARCK',hp:100,max:100,down:null,half:125}]:['Scharnhorst','Gneisenau','PrinzEugen'].map((model,id)=>{
   const hp=[39,43,80][id]
   return {model,id,name:['SCHARNHORST','GNEISENAU','PRINZ EUGEN'][id],max:hp,hp:id<first?0:hp,down:id<first?-14:null,half:id===2?106:117}
 })
 dash={ships,atlantic,px:0,pz:925,number:1,crossings:0,lean:0,cameraDip:0,phase:'in',mark:ships[first],inside:false,course:0,started:age,stop:null,ending:null,active:false,drift:0,warning:null}
 selectFoe(ships[first]);heading=0;power=.58;speed=91;alt=147;dist=925;flying=true
 dash.course=atlantic?0:first?Math.atan2(-dashPos(focus).x,925):.092
 dash.range=925;dash.inSight=true;dash.closing=true;dash.canFire=false
 dash.next=atlantic?3.58:4.4
 if(!atlantic)dashCall(10+first)
}
function dashCall(i,offset=0){
 if(!ac||!opts.crew||!opts.sound)return
 stopRadio()
 if(webRadio(i,t=>dashCall(i,offset+t)))return
 const data=new Int16Array(Uint8Array.from(atob(prologue.calls[i]),c=>c.charCodeAt(0)).buffer)
 const buf=ac.createBuffer(1,data.length,24000)
 const floats=buf.getChannelData(0)
 for(let j=0;j<data.length;j++)floats[j]=data[j]/32768
 const source=ac.createBufferSource(),vol=ac.createGain()
 if(offset>=buf.duration)return
 source.buffer=buf;vol.gain.value=i===15?.90:.78;source.connect(vol);vol.connect(ac.destination)
 source.onended=()=>{if(crewAudio===source)crewAudio=null};source.start(0,offset);crewAudio=source
}
// Dialogue, captions and cutaways share the same clock, including on resume.
const ditchShots=[
 {image:3,at:4.63,fade:.67,voice:14,say:5.66,until:7.69,text:'“Lifejackets on!”'},
 {image:4,at:8.02,fade:.38},
 {image:5,at:11.94,fade:.56,voice:15,say:12.96,until:16.62,text:'“Shit, it’s a long swim from here.”'}
]
const ditchFade=17.06,ditchClear=18.16,ditchEnd=23.2
function seaCue(t){
 return ditchShots.find(frame=>frame.voice&&t>=frame.say&&t<frame.until)
}
function syncSeaVoice(e,resume=false){
 const line=seaCue(e.t)
 if(resume||e.voice!==line?.voice){
   e.voice=line?.voice
   if(line)dashCall(line.voice,e.t-line.say)
   else if(e.t>7.65)stopRadio()
 }
}
function seekDitch(direction){
 const e=dash.ending
 const i=e.t>=ditchClear?ditchShots.length:ditchShots.filter(frame=>e.t>=frame.at).length-1
 const frame=ditchShots[max(0,i+direction)]
 stopRadio()
 if(!frame&&i===ditchShots.length){dashFinish();return}
 e.t=frame?frame.at+frame.fade:ditchClear
 e.voice=undefined
}
function seaSlides(t,s,bar){
 if(t<ditchShots[0].at||t>=ditchClear)return
 const i=t>=ditchShots[2].at?2:t>=ditchShots[1].at?1:0
 const frame=ditchShots[i],blend=dashEase((t-frame.at)/frame.fade)
 const end=1-dashEase((t-ditchFade)/(ditchClear-ditchFade))
 ctx.save()
 ctx.beginPath();ctx.rect(0,bar,W,H-2*bar);ctx.clip()
 function still(n,opacity){
  const img=reels[ditchShots[n].image]
  if(!img?.naturalWidth)return
  // Preserve faces across window sizes. Crop only the safe edges of the still.
  const k=min(max(W/img.naturalWidth,(H-2*bar)/img.naturalHeight),
              W/(img.naturalWidth*.90),(H-2*bar)/(img.naturalHeight*.76))
  const w=img.naturalWidth*k,h=img.naturalHeight*k
  ctx.globalAlpha=opacity
  if(w<W){rect(0,0,(W-w)/2,H,'#060b0f');rect((W+w)/2,0,(W-w)/2,H,'#060b0f')}
  if(h<H-2*bar){rect(0,0,W,(H-h)/2,'#060b0f');rect(0,(H+h)/2,W,(H-h)/2,'#060b0f')}
  ctx.save()
  // Keep the injury on the same shoulder in the reverse angle.
  if(n===1){ctx.translate(W,0);ctx.scale(-1,1)}
  ctx.drawImage(img,(W-w)/2,(H-h)/2,w,h)
  ctx.restore()
 }
 if(i>0&&blend<1)still(i-1,1)
 still(i,blend*end)
 ctx.restore()
 ctx.save()
 ctx.globalAlpha=end*(i?1:blend)
 hudText('V4523    /    DRAMATISED',W/2,H*.054,13*s,'#d5b781')
 const line=seaCue(t)
 if(line){
  ctx.globalAlpha*=dashEase((t-line.say)/.12)*dashEase((line.until-t)/.21)
  ctx.shadowColor='#000';ctx.shadowBlur=7
  label(line.text,W/2,H*.946,(opts.large?34:29)*min(s,W/900,H/620),'#fff2d5','Georgia')
 }
 ctx.restore()
}
// Integrate the aeroplane through the formation. The graphics origin follows
// its translation. A coordinated turn outside the convoy sets up the next pass.
function passGeometry(u){
 const p=dashPos(u),s=sin(dash.course),c=cos(dash.course)
 return {ahead:-p.x*s-p.z*c,side:p.x*c-p.z*s}
}
// Positive roll banks right. Three.js looks along -Z, so a right turn
// decreases course. Only one pilot (manual or assisted) commands the bank.
function passMotion(dt,steer){
 const d=dash,g=passGeometry(d.mark),q=passGeometry(focus)
 const error=Math.atan2(-q.side,q.ahead),range=Math.hypot(q.ahead,q.side)
 const rate=clamp(.79-(speed-92)*.002,.69,.9)
 if(d.phase==='in'&&g.ahead<=0){
  d.crossings++;d.phase='out';d.exit=0;d.turnNow=false;d.handFlown=false;d.outCourse=d.course
  d.warning=null;d.next=age+2.2
 }
 // Bank at any distance, including during an automatic turn. Cancel the
 // pending return and leave the fly-by camera for the rest of this pass.
 if(steer&&d.phase!=='in'){
  d.handFlown=true;d.turnNow=false;d.phase='out'
 }
 const align=()=>{
  d.phase='in';d.mark=focus;d.number++;d.next=age+1.5
  d.active=false;d.turnNow=false;d.handFlown=false
 }
 if(d.phase==='out'&&d.stop===null){
  // A hand-flown circuit may bring the guns back on target well before
  // either automatic distance. Do not wait for an invisible waypoint.
  if(d.handFlown&&q.ahead>80&&abs(error)<.61)align()
  else if(!steer&&range>120+speed*.8&&(d.exit>=turnDistance||d.turnNow&&d.exit>=earlyTurn||
    d.handFlown&&(abs(error)<1.65||cos(d.course-d.outCourse)<.42))){
   d.phase='turn'
   d.turnDir=error<0?-1:1
  }
 }
 let yaw=0,lean=0
 if(steer){
  // Follow the bank with a little direct rudder for quick reversals.
  yaw=-rate*dt*(.64*steer+.36*roll/37)
 }else if(d.phase==='turn'){
  const dir=d.turnDir
  let left=dir*error
  if(left<-.03)left+=TAU
  yaw=dir*min(max(left,0),dt*.76)
  lean=-dir*38*(1-abs(roll)/37)
  if(left<.04){yaw=error;align();lean=0}
 }else if(d.phase==='in'&&q.ahead>130&&d.mark===focus){
  // Relax the stick after a dodge to settle back onto the attack line.
  const correction=clamp(error*1.55,-.71,.71)
  yaw=correction*dt;lean=-correction*33
 }
 d.course+=yaw
 heading=wrap(-d.course/D)
 d.lean=mix(d.lean,lean,min(1,dt*(steer?10:5)))

 const s=sin(d.course),c=cos(d.course),forward=speed*.56*dt
 d.px-=s*forward;d.pz-=c*forward
 // Retain the existing evasion threshold, without strafing the aircraft.
 x+=roll*.98*dt
 if(d.phase==='out')d.exit+=forward
 const f=passGeometry(focus)
 dist=f.ahead
 d.range=Math.hypot(f.ahead,f.side)
 d.closing=d.phase==='in'&&d.mark===focus
 d.inSight=d.closing&&dist>max(80,alt*.34)&&abs(f.side)<dist*.71
 d.canFire=d.inSight&&d.range<=gunRange
 const p=passGeometry(d.mark)
 d.over=dashEase(1-Math.hypot(p.ahead,p.side)/205)*(d.phase==='turn'?0:1)
 d.cameraDip=mix(d.cameraDip,d.over,dt*6)
 // Keep enough height to clear the superstructure on a low pass.
 if(d.atlantic&&d.over>.05&&alt<132)alt=min(132,alt+64*dt)
}
function atlanticCard(){
 card('Mission I   /   North Atlantic','Defences broken',
  '<p>Bismarck is burning but still afloat. You have two torpedoes. Each takes six seconds to arrive. Press '+key('act')+' when the gold plate reaches the 6 SEC dot.</p>'+
  entry('Aircraft remaining',Math.round((1-damage)*100)+'%')+entry('Flying passes',dash.number)+entry('Shots on target',Math.round(100*hits/max(1,shotsFired))+'%'),
  primary('Sinking Bismarck','beginTiming()')+btn('Main menu','home()'))
}
function dashPos(u){
 const b=u.down===null?0:max(0,age-u.down)
 return {x:(dash.atlantic?0:(u.id-1)*245)+23*sin(age*.13)-dash.px,y:.48*sin(time*1.37+u.id)-min(85,b*b*.77),z:-dash.pz+(dash.atlantic?0:[16,-72,23][u.id]),yaw:1.34,tilt:.017*sin(time+u.id)+b*.073}
}
function dashFrame(u){
 const a=dashPos(u),p=projectPoint(a.x,a.y+8,a.z)
 const edge=s=>projectPoint(a.x+s*u.half*sin(a.yaw),a.y+8,a.z+s*u.half*cos(a.yaw))
 const l=edge(-1),r=edge(1),radius=clamp(Math.hypot(r.x-l.x,r.y-l.y)*.5,15*viewScale,.42*W)
 return {...p,r:radius,h:max(17*viewScale,radius*.132),a:Math.atan((r.y-l.y)/(r.x-l.x||.1))}
}
function dashRisk(){
 const e=dash.warning
 return e&&abs(e.x-x)<19&&abs(e.alt-alt)<39
}
function dashEnd(lost,water=false){
 if(dash.ending)return
 const d=dash
 d.ending={lost,water,t:water?3.94:0,height:alt*.305+2.35,bank:roll*D,yaw:d.course,voice:false}
 d.warning=null;d.inside=false;damage=1;shotDelay=0;shots=[];hitCue=null
 resetInput();impact();if(!lost)dashCall(13);burst(.45,.8,-.51,.36)
}
function dashFinish(){
 const d=dash
 if(d.atlantic){card('I   /   Bismarck','Aircraft lost','<p>Bank when the warning appears. Hold until CLEAR. Keep your fire for the inbound pass.</p>',primary('Fly again','startStrike(0)')+btn('Main menu','home()'));return}
 if(d.ending.lost){
  card('Mission IV    /    The Channel Dash','Aircraft lost',
   '<p>Your Swordfish went down before reaching the last ship. When the warning appears, hold the indicated bank until you see CLEAR.</p>'+
   entry('Ships disabled',focus.id+' / 3'),primary('Retry this pass','startDash('+focus.id+')')+btn('Main menu','home()'))
 }else{
  card('12 February 1942    /    825 Naval Air Squadron','The last flight',
   '<p>In memory of the crew of Swordfish V4523</p>'+entry('Pilot','John Chute Thompson')+entry('Observer','Robert Laurens Parkinson')+entry('Air gunner','Ernest Tapping / Topping')+
   '<p>The three Swordfish of the second flight were last seen heading towards the German ships. None of those nine men returned.</p>'+
   '<p>All three ships reached Germany. The ditching, the injury and the crew’s words are imagined. No account survives of Robert’s final moments.</p>',
   primary('In memory','home();dialog(4)')+btn('Fly again','startDash()')+btn('Main menu','home()'))
 }
}
function dashStep(dt,steer,lift,throttle){
 const d=dash,e=d.ending
 if(e){
  e.t+=dt
  const t=e.t
  speed=max(0,78-11*t-30*max(0,t-4));power=0
  alt=max(0,e.height*(1-dashEase(t/4))/.305)
  if(t>=4&&!e.splash){e.splash=true;burst(1.85,1.06,0,0);burst(1.6,.64,.6,.37);burst(1.9,.51,-.6,1.1)}
  if(!e.lost)syncSeaVoice(e)
  if(t>(e.lost?6.7:ditchEnd))dashFinish()
  return
 }
 power=clamp(power+throttle*dt*.62,0,1)
 speed=mix(speed,42+power*88-9*damage,dt*2.1)
 travel+=speed*dt*.53
 roll=mix(roll,steer*37,dt*4)

 pitch=mix(pitch,lift?lift*53:d.atlantic&&opts.assist?clamp((147-alt)*.25,-9,14):0,dt*4)
 alt=clamp(alt+pitch*dt,d.atlantic?17:0,298)
 if(!d.atlantic&&alt<=0){dashEnd(false,true);return}
 passMotion(dt,steer)
 shots=shots.filter(o=>age-o.t<.43)
 if(d.stop!==null){
  if(d.atlantic){
   if(d.phase!=='in'&&age-d.stop>3.1)atlanticCard()
   return
  }
  if(age-d.stop>1.82&&d.phase!=='in'){
   selectFoe(d.ships[focus.id+1]);d.stop=null;d.started=age;d.next=age+3.5;d.active=false
   damage=max(0,damage-.13);heat=0;cooling=false;shotDelay=.5;dashCall(10+focus.id)
  }
  return
 }
 if(!d.warning&&age>=d.next&&d.closing&&dist>speed*1.25+44){
   d.warning={fighter:d.atlantic&&d.number%2===0,at:age+2.26,x,alt,side:x>12?-1:x< -12?1:sin(age*17)>0?1:-1}
   chime(398,.17,.18)
 }
 if(d.warning&&age>=d.warning.at){
   const {side}=d.warning
   if(dashRisk()){
    hitAirframe(-side)
    damage=min(1,damage+(d.warning.fighter?.42:focus.id===0?.30:.33))
    eventText('WE’RE HIT   /   '+Math.round(100*(1-damage))+'% LEFT',1.35)
    if(damage>=.999){dashEnd(focus.id<2);return}
   }else eventText('CLEAR OF THE BURST',.86)
   d.warning=null;d.next=age+2.25-focus.id*.38
 }
 shotDelay-=dt
 const fire=mouseFire||pressed('act')
 if(cooling||!fire||!d.canFire){heat=max(0,heat-dt*(cooling?.64:.78));if(heat<=.01)cooling=false}
 if(fire&&d.canFire&&!cooling&&shotDelay<=0){
  const t=dashFrame(focus),a=aimPoint(t),landed=aimed(t,a)
  shotDelay=.125;heat=min(1,heat+.045);shotsFired++
  const side=shotsFired%2?1:-1
  shots.push({x:a.x,y:a.y,side,t:age,landed})
  burst(.094,.24,side*.32,0);chime(101,.09,.16)
  if(landed){
   hits++;lastHit=age;d.active=true
   shipHP=focus.hp=max(focus.id===2?22:0,shipHP-(!a.assist&&hits%3===0?2:1))
   confirmHit(a.x,a.y,!shipHP)
   if(!shipHP){
    d.stop=age;if(!d.atlantic)focus.down=age;d.warning=null;bump=opts.calm?.04:.23
    burst(1.92,1,0,.03);burst(1.3,.87,-.35,.52)
   }
  }
  if(heat>=.999)cooling=true
 }
 // The final ship survives, even with perfect dodging or sustained manual hits.
 if(focus.id===2&&d.active&&d.phase==='out'&&d.exit>91)dashEnd(false)
}

function seaAt(X,Z,y){
 const a=dashEase(y/5)
 let h=0
 for(let [dx,dz,v,k] of [[.049,.094,1.03,1.23],[.117,-.10,1.24,.68],[-.073,.239,1.56,.59],[.202,.307,1.88,.28],[-.385,.351,2.25,.17]])h+=sin(X*dx+Z*dz+time*v)*k*a
 return h+.123*h*h
}
function dashSea(){
 const d=dash,e=d.ending,t=e?e.t:0
 for(const list of Object.values(pool))for(const o of list)o.visible=false
 used={};hideSites();if(harbour)harbour.visible=false;if(transportScene)transportScene.visible=false
 for(const o of deckExtras)if(o)o.visible=false

 const outside=!d.inside||!!e
 const h=alt*.305+2.35,course=d.course
 const dip=e?0:d.cameraDip
 let hull=dashPos(focus)
 let y=h,angle=course
 const slide=e?max(0,min(t,4)-(e.water?3.94:0))*23+min(2,max(0,t-4))*10:0
 let z=-slide*cos(course),X=-slide*sin(course)
 const orbit=dashEase((t-.25)/4.2),close=dashEase((t-4.75)/1.52),wide=dashEase((t-15.67)/4.4)
 const dive=dashEase((t-17.7)/4.55)
 const back=outside?mix(28,12,orbit)+2*close+8*wide-dip*10:0
 const around=angle+orbit*1.15+close*.14-wide*.53
 const camHeight=e?mix(8.75,2.52,orbit)-.65*close+2.3*wide:outside?8.75+dip*23:0
 if(e)y=e.height*(1-dashEase(t/4))
 camera.position.set(X+sin(around)*back,y+camHeight+sin(time*1.4)*.11+sin(time*38)*bump,z+cos(around)*back)
 if(!e){
  camera.rotation.set((outside?-.249-dip*.82:-.178-dip*.48)+pitch*.0016,angle,-(roll+d.lean)*D*(outside?.25:.67),'YXZ')
 }else{
  const surface=seaAt(X+d.px,z+d.pz,camera.position.y)
  y+=dashEase((t-3.5)/.53)*(surface+.46-.36*dashEase((t-4)/.85))-dive*6.9
  const rise=mix(1.18,.34,orbit)+close*.62-wide*.69
  camera.lookAt(X,max(y,-.25)+rise,z)
 }
 camera.fov=outside?54-close*9+wide*10:59
 // Leave the gunsight alone on approach. Track the airframe for a few
 // seconds going outbound, well before the earliest possible return.
 if(outside&&!e&&!opts.calm&&d.phase==='out'&&!d.handFlown&&d.exit>150&&d.exit<376&&alt>48&&d.stop===null){
  const f=(d.exit-150)/226,side=12.7+1.8*sin(f*Math.PI),along=-12+f*18
  camera.position.set(cos(angle)*side+sin(angle)*along,y+1.26+.8*cos(f*4),cos(angle)*along-sin(angle)*side)
  camera.lookAt(0,y+.25,0);camera.fov=38
 }
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 uni.F.value.set(Math.tan(camera.fov*D*.5)*W/H,Math.tan(camera.fov*D*.5))
 uni.tm.value=time;uni.pos.value.copy(camera.position);uni.pos.value.x+=d.px;uni.pos.value.z+=d.pz
 uni.hull.value.set(hull.x,hull.z,hull.yaw,focus.half)
 uni.wash.value.set(X,z,2.3+max(0,t-4)*.76,dashEase((t-3.85)/.37)*(1-dashEase((t-16.8)/4)))
 uni.fire.value=1-shipHP/shipMax;uni.day.value=.37;uni.night.value=.09;uni.land.value=0
 waves3d.visible=true;scene.fog.color.set(0x9a9da0);scene.fog.density=.00073
 env.intensity=1.74;sun.intensity=2.06;sun.color.set(0xffdfb4);sun.position.set(240,160,-150)
 const plane=outside?place('Swordfish',X,y,z):null
 if(plane){
  plane.position.set(X,y,z)
  const bank=e?mix(-e.bank,-.27,dashEase(t/1.3))+.27*dashEase((t-1.6)/2.1)+.037*sin(t*3)+.68*dive:-(roll+d.lean)*D
  const nose=e?-.24*sin(Math.PI*min(1,t/3.5))+.13*sin((t-3.5)*4)*clamp(1-abs(t-4)/1.4,0,1)-dive*.51:pitch*.006
  plane.rotation.set(nose,angle,bank,'YXZ')
  if(e){
   const prop=plane.getObjectByName('Propeller')
   if(prop){prop.rotation.z=18*(1-Math.exp(-2*t));prop.visible=t>.73;plane.getObjectByName('Airscrew blur').visible=!prop.visible}
   if(t<4.2){
    for(let k=0;k<21;k++){
     const f=(time*1.43+k/21)%1
     const ob=place('mist',X+f*18*sin(angle),y+1+f*9,z+f*18*cos(angle))
     ob.scale.set(3+7*f,4+9*f,1)
    }
    light('#ff792e',X-1,y+.7,z,opts.calm?1.7:4+sin(t*25))
   }
   if(t>3.91&&t<6.05){
    const crest=clamp((t-3.91)*5,0,1)*clamp((6.05-t)*.7,0,1)
    for(let k=0;k<34;k++){
     const r=k/34,a=k*2.4+t*.45,l=1.3+5.5*r+max(0,t-10)*.58
     const xx=X+sin(a)*l,zz=z+cos(a)*l+crest*r*6
     const yy=seaAt(xx+d.px,zz+d.pz,camera.position.y)

     if(crest>.018&&k<24){
      const w=place('spray',xx,yy+.3,zz)
      w.scale.set(1.5+3*r,crest*(3+6*r),1)
     }
    }
   }
  }
 }
 for(const u of d.ships){
  const p=dashPos(u);if(p.y<-55)continue
  place(u.model,p.x,p.y,p.z,p.yaw,p.tilt)
  if(u.hp)for(let k=0;k<6;k++){
   const f=(age*.28+k/6)%1,sm=place('mist',p.x+f*60,17+f*32,p.z)
   sm.scale.set(9+f*22,22+f*44,1)
  }
 }
 if(!e){
  if(d.warning?.fighter){
   const k=d.warning.at-age,v=d.warning.side,xx=d.warning.x-x+v*k*24,zz=-k*81
   place('Fw190',xx*cos(angle)+zz*sin(angle),d.warning.alt*.305+4+sin(4*k)*3,zz*cos(angle)-xx*sin(angle),angle+Math.PI+.31*v,v*.7)
  }
  for(let j=0;j<(d.atlantic?2:5);j++){
   const s=j%2?1:-1,fly=age-(6+4.3*j),tail=max(0,fly)
   if(tail>4)continue
   const lateral=s*(37+j*17)+tail*s*16,ahead=98+j*38+tail*42
   const xx=lateral*cos(angle)-ahead*sin(angle),yy=max(0,32+j*5+sin(time*.73+j)*5-tail*tail*4.5),zz=-ahead*cos(angle)-lateral*sin(angle)
   if(yy>1){
    const wing=place('Swordfish',xx,yy,zz,angle+tail*s*-.09,s*(.18*sin(time+j)+tail*.34))
    wing.rotation.x=-tail*.14
    if(tail>.05){
     for(let m=0;m<12;m++){
      const f=(age*1.63+m/12)%1
      place('mist',xx-f*s*12,yy+f*tail*6,zz+f*34).scale.set(3+6*f,4+7*f,1)
     }
     light('#fe802e',xx,yy,zz,5)
    }
   }else place('spray',xx,1,zz).scale.set(17,23,1)
  }
 }
 renderer.render(scene,camera)
}

function dashFX(){
 const d=dash,s=viewScale
 for(const u of d.ships){
  const t=dashFrame(u),b=u.down===null?0:age-u.down
  if(b>6||passGeometry(u).ahead<42||t.x<-t.r||t.x>W+t.r)continue
  burnShip(t,b,1-u.hp/u.max)
 }
 // Outgoing flak follows the fleet as the camera slews across the line.
 for(let k=0;k<12;k++){
  const u=d.ships[k%d.ships.length];if(!u.hp||passGeometry(u).ahead<70)continue
  const t=dashFrame(u),f=(age*.75+k*.191)%1,dx=t.x+t.r*.56*sin(k*5.3)
  const end=W*(.5+.48*cos(k*23)),y=H*(.21+.29*sin(k*2))
  if(f<.67){
    const a=f/.67,b=max(0,a-.068)
    line(mix(dx,end,b),mix(t.y,y,b)-sin(b*Math.PI)*66*s,mix(dx,end,a),mix(t.y,y,a)-sin(a*Math.PI)*66*s,'#ffb85c',1.8*s)
  }else{
    puff(0,end,y,(16+100*(f-.67))*s,(1-f)*2.2)
    if(!opts.calm&&f<.76)flare(end,y,23*s,(.76-f)*10)
  }
 }
 const e=d.warning
 if(e&&!e.fighter&&dist>36){
  const p=targetFrame(),k=clamp(1-(e.at-age)/2.26,0,1)
  for(let j=-1;j<=1;j++){
    const X=mix(p.x+j*p.r*.62,W*.5+s*((e.x-x)*10+j*85),k),Y=mix(p.y,H*.52+(alt-e.alt)*4*s,k)-H*.19*sin(k*Math.PI)
    puff(0,X,Y,8*s+k*22*s,.46);flare(X,Y,opts.calm?7*s:(8+26*k)*s,.93)
  }
 }
}
function dashHUD(){
 const d=dash,s=clamp(viewScale,.64,1.72),e=d.ending
 if(e){
   const t=e.t
   const bar=H*.1*dashEase(t/.82)
   rect(0,0,W,bar,'#060b0f');rect(0,H-bar,W,bar,'#060b0f')
   if(t<.55&&!opts.calm){flare(W*.5,H*.54,H*.37,max(0,.97-t*2));rect(0,0,W,H,'rgba(244,99,32,'+max(0,.32-t*.86)+')')}
   if(t<3.6)hudText('ENGINE OUT    /    BRACE FOR THE WATER',W/2,H*.86,18*s,'#ffe5b3')
   if(t>4&&t<5.22)for(let k=0;k<12;k++)puff(2,W*k/11,H*(.84-(t-4)*(.36+.49*cos(k*3)**2)),H*.3,.65*clamp(1-(t-4),0,1))
   if(!e.lost)seaSlides(t,s,bar)
   rect(0,0,W,H,'rgba(4,9,13,'+dashEase((t-(e.lost?5.6:ditchEnd-1.6))/(e.lost?1:1.53))+')')
   return
 }
 const top=H*.024,red='#ff484f',mint='#99e2ce'
 if(age-lastHurt<1){
  const g=ctx.createRadialGradient(W/2,H/2,H*.19,W/2,H/2,W*.62)
  g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(203,46,18,'+.72*(1-age+lastHurt)+')');rect(0,0,W,H,g)
 }
 meter(18*s,top,215*s,'SWORDFISH',1-damage,damage>.6?red:mint)
 plate(18*s,top+58*s,215*s,32*s)
 hudText(Math.round(speed)+' KT   /   '+Math.round(alt)+' FT',125*s,top+74*s,15*s)
 const L=W-255*s
 plate(L,top,238*s,(d.atlantic?65:123)*s)
 hudText(d.atlantic?'I   /   SHIP DEFENCES':'IV   /   THE CHANNEL DASH',L+13*s,top+18*s,14*s,'#f6d498','left')
 for(const u of d.ships){
  const y=top+(45+30*u.id)*s,active=u===focus&&u.hp
  if(active)rect(L+5*s,y-13*s,228*s,26*s,'#ae1324')
  hudText((u.id+1)+'   '+u.name,L+12*s,y,13*s,u.hp?'#fff':mint,'left')
  hudText(!u.hp?'DOWN':active?Math.ceil(u.hp*100/u.max)+'%':'—',L+223*s,y,13*s,u.hp?'#fff':mint,'right')
 }
 if(d.stop===null&&d.inSight){
  const t=dashFrame(focus),p=aimPoint(t)
  raidPennant(t,s,false)
  circle(p.x,p.y,13*s,null,'#071016bb',4*s);circle(p.x,p.y,13*s,null,'#ffda92',1.7*s);circle(p.x,p.y,2*s,'#fff')
 }
 if(!d.atlantic&&alt<35&&pitch<0)advisory('PULL UP   /   '+Math.ceil(alt)+' FT','Climb now   ↑   '+key('up')+'     •     Water contact ends the mission',true)
 else if(d.warning){
   const risk=dashRisk(),dir=d.warning.side<0?'left':'right'
   advisory(risk?(d.warning.fighter?'FIGHTER':'FLAK')+'   /   '+max(0,d.warning.at-age).toFixed(1)+' s':'CLEAR',risk?'Bank '+dir+' ('+key(dir)+') or climb ('+key('up')+')':'Hold your line',risk)
 }else if(d.stop!==null)advisory(d.atlantic?'DEFENCES BROKEN':focus.name+' DOWN',d.atlantic?'Clearing Bismarck': 'Next ship   /   '+d.ships[focus.id+1].name)
 else if(!d.closing){
   const turning=d.phase==='turn',remain=max(0,Math.ceil(turnDistance-d.exit))
   const g=passGeometry(focus),angle=Math.atan2(g.side,g.ahead)/D
   if(d.handFlown&&!turning&&!d.turnNow){
    const dir=angle<0?'left':'right'
    advisory(focus.name+'   /   '+Math.round(abs(angle))+'° '+dir.toUpperCase(),
      abs(angle)<90?'Release to line up   •   Hold to keep turning':key('left')+' / '+key('right')+'   Turn     •     R   Guided return')
   }else advisory(turning?'BANKING ROUND':d.turnNow?'EARLY TURN   /   '+max(0,Math.ceil(earlyTurn-d.exit))+' m':'AUTO TURN IN   '+remain+' m',
    turning?'Steer to take control':(key('left')+' / '+key('right')+'   Turn now     •     R   Early auto turn'))
 }
 else if(dist<max(80,alt*.34))advisory('PULL THROUGH','Hold your fire. The ship is below you.')
 else if(!d.inSight)advisory('OFF LINE','Release the bank to line up again')
 else if(!d.canFire)advisory('CLOSING   /   '+Math.round(d.range)+' m','Open fire at 780 m. Slow down with '+key('less')+' for a longer pass.')
 else if(age<eventUntil)advisory(lastEvent,'Keep flying. Stay on the red target.',age-lastHurt<1.2)
 else advisory(focus.id===2?'LAST SHIP    /    PRINZ EUGEN':'ATTACK    /    '+focus.name,'Hold '+key('act')+' or click the ship marked in red')
 plate(18*s,top+90*s,215*s,29*s)
 hudText('PASS '+d.number+'    /    '+Math.round(d.range)+' m',125*s,top+105*s,13*s,d.canFire?'#96e5d0':'#f6d498')
 const y=H-72*s
 plate(W/2-277*s,y,554*s,57*s)
 hudText(key('left')+' / '+key('right')+'   Turn      '+key('up')+' / '+key('down')+'   Height      C   View      '+key('act')+'   Fire',W/2,y+17*s,14*s)
 hudText(cooling?'COOLING':'HEAT',W/2-119*s,y+40*s,12*s,cooling?'#ff9771':'#f9d58b')
 rect(W/2-70*s,y+37*s,204*s,6*s,'#586467');rect(W/2-70*s,y+37*s,204*s*heat,6*s,cooling?'#f39a7a':'#f9d58b')
 hitFlash()
}

// 854 NAS Avenger. Body axes are metres, nose towards -Z.
// Wing and body paint share one atlas. All copies in the flight reuse it.
const avengerHalfSpan=8.26
function buildAvenger(){
 const {abs,PI,sin,cos,sqrt,pow}=Math,TAU=2*PI,V=T.Vector3
 const root=new T.Group();root.name='Grumman Avenger'
 let seed=854,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sheet=document.createElement('canvas');sheet.width=sheet.height=2048
 const c=sheet.getContext('2d')
 const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const disk=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 const navy='#142c51',ivory='#e9eadb',slate='#405263',lower='#afbfba'
 fill(0,0,2048,2048,lower)
 function camo(y,h){
  c.save();c.beginPath();c.rect(0,y,2048,h);c.clip()
  fill(0,y,2048,h,slate)
  for(let j=-1;j<5;j++){
   const x=j*462+rand()*164
   c.fillStyle='#505c50';c.beginPath();c.moveTo(x,y-3)
   c.bezierCurveTo(x+373,y+h*.37,x-227,y+h*.6,x+36,y+h+12)
   c.lineTo(x+246,y+h+12)
   c.bezierCurveTo(x+37,y+h*.6,x+512,y+h*.49,x+210,y-3)
   c.fill()
  }
  c.restore()
 }
 function seam(x,y,n,horizontal=false,hard=false){
  c.save();c.translate(x,y);if(horizontal)c.rotate(-PI/2)
  fill(-2,0,hard?4:2,n,hard?'#081321ba':'#111b277e')
  fill(2,0,1.5,n,'#ebefda45')
  for(let i=3;i<n;i+=7){fill(-6,i,2,2,'#10172191');fill(-5,i+1,1,1,'#ffffff80')}
  c.restore()
 }
 function roundel(x,y,r){
  disk(x,y,r,navy);disk(x,y,r*.418,ivory)
 }
 camo(0,430);camo(970,607);camo(1705,343)
 for(const y of [0,430]){
  for(let side of [-1,1]){
   const X=d=>1024+side*d
   for(let j=0;j<14;j++){
    const d=j*71
    fill(X(d),y,71*side,422,'rgba(200,214,212,'+(rand()*.065)+')')
    seam(X(d),y+3,419)
    if(j>2)for(let m=0;m<2;m++){
     const x=X(d+22+m*25)
     disk(x,y+229,7,'#15243199');disk(x,y+229,5,'#aabaad69')
    }
   }
   for(let v of [71,198,310])seam(side<0?7:1024,y+v,1017,true,v===310)
   seam(X(296),y+6,413,false,true);seam(X(537),y+310,104,false,true)
   for(let v=0;v<8;v++)fill(X(120+v*114),y+305,16,12,'#23303a')
   for(let j=0;j<320;j++)fill(X(120+rand()*860),y+11+rand()*18,rand()*7,rand()*3,'#e6e1cd50')
   roundel(X(714),y+164,117)
   // Foot grip and chipped high-traffic areas beside the cockpit.
   if(!y){
    fill(X(100),112,side*52,280,'#192128bf')
    for(let j=0;j<190;j++)fill(X(101+rand()*51),131+rand()*250,3,rand()*7,'#dbd8be45')
   }
  }
 }
 const tx=z=>8+(z+5.29)*178
 for(let side of [-1,1]){
  const y=1274+side*211
  c.save();c.translate(tx(2.81),y);c.scale(1,1.27)
  roundel(0,0,97);c.restore()
  // Past the exhaust ports the upper cowling has a dark soot wash.
  const g=c.createLinearGradient(273,y,864,y)
  g.addColorStop(0,'#1b110dce');g.addColorStop(1,'#1c171400')
  for(let j=0;j<180;j++)fill(263+rand()*57,y+side*33+(rand()+rand()-1)*65,rand()*641,2+rand()*3,g)
 }
 for(let x=117;x<2010;x+=109)seam(x,867,813)
 for(let y of [951,1054,1132,1243,1305,1416,1494,1597])seam(1,y,2044,true)
 for(let i=0;i<2;i++){
  for(let x=43;x<1000;x+=76)seam(x+i*1024,1715,318)
  seam(4+i*1024,1930,1013,true,true)
 }
 for(let j=0;j<2500;j++)fill(rand()*2048,rand()*2048,rand()*4,rand()*9,'#d9d0bd22')
 let pixels=c.getImageData(0,0,2048,2048),data=pixels.data
 for(let i=0;i<data.length;i+=4){
  let grit=(rand()-.5)*24;data[i]+=grit;data[i+1]+=grit;data[i+2]+=grit
 }
 c.putImageData(pixels,0,0)
 const paint=new T.CanvasTexture(sheet)
 paint.colorSpace=T.SRGBColorSpace;paint.flipY=false;paint.anisotropy=4
 const buffers=[]
 function batch(name){
  const b={name,p:[],uv:[],colors:[],index:[]};buffers.push(b);return b
 }
 const skin=batch('Weathered panels'),body=batch('Structure'),windows=batch('Glazing'),gear=batch('LandingGear'),prop=batch('Propeller')
 const port=batch('Port wing'),starboard=batch('Starboard wing')
 const painted=b=>b===skin||b===port||b===starboard
 const frame=0x223039,rail=0x536455,metal=0x9da499,carbon=0x15191c,lead=0x4d5558
 const point=(b,p,color,u=0,v=0)=>{
  let n=b.p.length/3
  b.p.push(...p);b.colors.push(color.r,color.g,color.b)
  if(painted(b))b.uv.push(u/2048,v/2048)
  return n
 }
 function join(b,old,row){
  if(old)for(let i=1;i<row.length;i++)b.index.push(old[i-1],old[i],row[i],row[i],row[i-1],old[i-1])
  return row
 }
 function face(b,col,...pts){
  const ids=pts.map(p=>point(b,p,new T.Color(col)))
  for(let i=2;i<ids.length;i++)b.index.push(ids[0],ids[i-1],ids[i])
 }
 function rod(a,z,r,col,b=body,r2=r,n=7,cap=false){
  const dir=new V(...z).sub(new V(...a)).normalize()
  const e=new V().crossVectors(dir,abs(dir.x)>.85?new V(0,1,0):new V(1,0,0)).normalize(),f=new V().crossVectors(dir,e)
  const tint=new T.Color(col),u=[],v=[]
  for(let i=0;i<n;i++){
   let t=TAU*i/n,d=e.clone().multiplyScalar(cos(t)).addScaledVector(f,sin(t))
   u.push(point(b,new V(...a).addScaledVector(d,r).toArray(),tint))
   v.push(point(b,new V(...z).addScaledVector(d,r2).toArray(),tint))
  }
  u.push(u[0]);v.push(v[0]);join(b,u,v)
  if(cap)for(let i=2;i<n;i++)b.index.push(u[0],u[i],u[i-1],v[0],v[i-1],v[i])
 }
 function oval(x,y,z,rx,ry,rz,col,b=body,N=10){
  let old;const tint=new T.Color(col)
  for(let j=0;j<=N/2;j++){
   let a=PI*(2*j/N-.5),row=[]
   for(let i=0;i<=N;i++){
    let u=TAU*i/N
    row.push(point(b,[x+rx*cos(u)*cos(a),y+ry*sin(a),z+rz*sin(u)*cos(a)],tint))
   }
   old=join(b,old,row)
  }
 }
 // Loft the broad fuselage, leaving a cutout for the greenhouse.
 let last
 const stations=[[-5.24,.84,.83,.03],[-5.12,.97,.95,.03],[-4.83,1,1,.03],[-3.94,1,1,.03],[-3.82,.939,.982,.019],[-3.46,.972,1.045,0],[-3.08,.992,1.113,-.021,.44],[-2.62,1,1.17,-.046,.595],[-2,1.01,1.19,-.062,.67],[-.6,.993,1.21,-.078,.695],[.54,.938,1.169,-.071,.64],[1.55,.85,1.083,-.05,.61],[1.98,.792,.994,-.028,.493],[2.21,.74,.93,0,0],[2.82,.62,.816,.057],[3.53,.466,.688,.12],[4.34,.316,.527,.19],[5.1,.203,.365,.23],[5.78,.12,.208,.25],[6.1,.027,.046,.275]]
 for(const [z,w,h,y,gap=0] of stations){
  const row=[],a=Math.asin(gap/w)
  for(let i=0;i<=28;i++){
   let t=a+(TAU-2*a)*i/28
   const Y=y+cos(t)*h,shade=.82+.15*cos(t)-.24*(gap>.35&&i%28===0)
   row.push(point(skin,[w*sin(t),Y,z],new T.Color().setScalar(shade),tx(z),1274+422*(t<=PI?t:t-TAU)/PI))
  }
  if(last){
   // Split the UV seam beneath the aircraft.
   const n=14,id=row[n],prev=last[n]
   join(skin,last.slice(0,n+1),row.slice(0,n+1))
   const dup=k=>point(skin,skin.p.slice(k*3,k*3+3),new T.Color().setScalar(.67),skin.uv[k*2]*2048,862)
   join(skin,[dup(prev),...last.slice(n+1)],[dup(id),...row.slice(n+1)])
  }
  last=row
 }
 // Airfoil sections, separate upper and lower surfaces, elliptical tips.
 for(const s of [-1,1])for(const tail of [false,true])for(const sign of [1,-1]){
  let old
  const panel=tail?skin:s<0?port:starboard
  for(let i=0;i<=22;i++){
   let f=i<=17?i/19:[.938,.965,.982,.996,1][i-18],x=f*(tail?3.28:avengerHalfSpan)
   const chord=(tail?1.87-.53*f:3.52-1.09*f)*sqrt(1-.9985*pow(f,tail?13:22))
   const z=tail?4.51+.36*f:-.765+.29*f,y=tail?.438:-.393+Math.max(0,x-1.89)*.087
   const row=[]
   for(const h of [0,.023,.085,.18,.3,.46,.61,.73,.81,.938,1]){
    const rise=Math.sqrt(h)*(1-h)*(tail?.157:.183)*chord*(sign>.5?1:-.6)
    const tint=(sign>0?.945:.755)*(.69+.31*Math.min(1,x*.64))
    row.push(point(panel,[s*x,y+rise,z+(h-.5)*chord],new T.Color().setScalar(tint),tail?512+508*s*f:1024+s*1017*f,tail?1713+h*317:(sign>0?5:435)+h*412))
   }
   old=join(panel,old,row)
  }
 }
 // The Avenger's large vertical stabiliser and separate rudder.
 last=null
 for(let [y,z,d,w] of [[.28,4.91,1.23,.149],[.84,4.99,1.12,.128],[1.53,5.10,1.025,.108],[2.22,5.17,.876,.075],[2.63,5.21,.673,.052],[2.78,5.21,.461,.033],[2.835,5.18,.16,.017]]){
  const row=[]
  for(let i=0;i<=20;i++){
   const t=TAU*i/20
   row.push(point(skin,[w*sin(t),y,z+d*cos(t)],new T.Color().setScalar(.88),1031+(z+d*cos(t)-3.53)*365,1713+(y-.28)*124))
  }
  last=join(skin,last,row)
 }
 for(let s of [-1,1]){
  for(const [z,col] of [[4.707,0xe3e7dd],[5.06,0x192c4d]])face(body,col,[s*.104,1.63,z],[s*.104,1.63,z+.35],[s*.074,2.36,z+.35],[s*.074,2.36,z])
  rod([s*.135,.66,5.45],[s*.055,2.65,5.51],.014,frame)
  const y=.038
  oval(s*7.99,.16,-.474,.108,.068,.18,s<0?0xc82f26:0x338d72)
  rod([s*3.3,-.274,-2.22],[s*3.3,-.274,-2.78],.049,carbon)
  rod([s*3.3,-.274,-2.735],[s*3.3,-.274,-2.816],.061,lead)
  for(let k=0;k<4;k++)rod([s*.896,-.254-k*.094,-3.96],[s*.984,-.271-k*.094,-3.67],.06,0x463425,body,.07,8,true)
  for(let z of [-2.17,-1.57,-.96]){
   oval(s*.977,-.24,z,.038,.255,.206,frame)
   oval(s*.993,-.24,z,.041,.208,.164,0x455960)
  }
  for(let i=0;i<3;i++)rod([s*.41,-1.135,-2.3+i*.88],[s*.42,-1.135,-1.49+i*.88],.027,lead)
  // Oleo struts, wheel doors, tyre and stepped hubs.
  let axle=[s*1.91,-1.936,-1.54]
  rod([s*1.76,-.421,-1.53],axle,.088,metal,gear)
  rod([s*1.76,-.421,-1.53],[s*1.84,-1.357,-1.533],.119,rail,gear)
  rod([s*2.25,-.375,-.34],[s*1.84,-1.12,-1.54],.055,lead,gear)
  rod([s*1.17,-.4,-1.08],[s*1.84,-1.21,-1.54],.05,lead,gear)
  face(gear,0x889995,[s*1.67,-.46,-1.92],[s*1.67,-.46,-1.152],[s*1.765,-1.65,-1.339],[s*1.765,-1.75,-1.822])
  const h=(a,b,r,r2,col)=>rod([s*a,axle[1],axle[2]],[s*b,axle[1],axle[2]],r,col,gear,r2,20,true)
  h(1.865,1.91,.362,.414,carbon);h(1.91,2.076,.414,.414,carbon);h(2.076,2.121,.414,.358,carbon)
  h(2.121,2.145,.246,.218,metal);h(2.146,2.153,.169,.16,lead);h(2.153,2.18,.072,.067,metal)
  rod([s*.1,-.1,4.19],[s*.084,-.68,4.52],.042,lead,gear)
 }
 rod([-.079,-.675,4.52],[.079,-.675,4.52],.198,carbon,gear,.198,14,true)
 rod([0,-.4,3.49],[0,-2.29,6.07],.047,lead,gear)
 rod([0,-2.29,6.07],[0,-2.29,5.838],.06,frame,gear)
 rod([0,-2.29,5.838],[0,-2.179,5.792],.051,frame,gear)
 // Cowling lip, intake, radial heads and prop bosses.
 const axial=(z,r,col)=>rod([0,.03,z],[0,.03,z-.065],r,col,body,r,32,true)
 axial(-5.21,.83,lead);axial(-5.247,.753,carbon)
 for(let j=0;j<7;j++){
  const a=j*TAU/7
  rod([.21*cos(a),.03+.21*sin(a),-5.315],[.68*cos(a),.03+.68*sin(a),-5.315],.119,lead,body,.166)
  rod([.17*cos(a),.03+.17*sin(a),-5.45],[.664*cos(a),.03+.664*sin(a),-5.472],.018,metal)
 }
 oval(0,.926,-4.68,.313,.186,.62,rail)
 oval(0,.948,-5.088,.253,.125,.186,carbon)
 for(let j=0;j<3;j++){
  let a=j*TAU/3,p=(r,b)=>[r*cos(a)-b*sin(a),r*sin(a)+b*cos(a),-5.566-.23*b]
  face(prop,carbon,p(.15,.066),p(.83,.168),p(1.844,.138),p(1.844,-.059),p(.77,-.116),p(.15,-.06))
  face(prop,0xffcf62,p(1.844,-.059),p(1.844,.138),p(1.975,.098),p(1.995,-.014))
 }
 rod([0,0,-5.315],[0,0,-5.675],.32,lead,body,.225,17,true)
 oval(0,0,-5.681,.228,.226,.24,metal)
 // Open greenhouse framing follows the curved cross section of each window.
 let previous
 const arches=[[-3.04,.54,1.044],[-2.56,.63,1.661],[-1.83,.677,1.754],[-1.18,.684,1.75],[-.44,.676,1.733],[.26,.661,1.665],[.84,.632,1.473],[1,.6,1.165]]
 for(let [z,w,h] of arches){
  const arc=[]
  for(let i=0;i<=10;i++){
   const a=PI*i/10,p=[w*cos(a),.801+(h-.801)*pow(sin(a),.65),z]
   arc.push(p)
   if(i)rod(arc[i-1],p,.032,frame)
   if(previous){
    if(i)face(windows,0x95b6c7,previous[i-1],previous[i],p,arc[i-1])
    if([0,2,5,8,10].includes(i))rod(previous[i],p,i%10===0?.048:.025,rail)
   }
  }
  previous=arc
 }
 face(body,carbon,[-.68,.788,-2.94],[.68,.788,-2.94],[.68,.788,1.93],[-.68,.788,1.93])
 for(let [i,z] of [-1.97,-.15,1.51].entries()){
  const y=i===2?1.328:1.415,dir=i===2?-1:1
  oval(0,y-.292,z,.247,.308,.202,0x634931)
  oval(0,y-.199,z,.228,.11,.208,0xe5ac4d)
  oval(0,y,z,.138,.178,.156,0x3b2c23)
  oval(0,y-.034,z-.065*dir,.109,.126,.115,0xc18b63)
  for(const s of [-1,1]){
   oval(s*.124,y,z,.04,.07,.066,carbon)
   oval(s*.055,y+.007,z-.16*dir,.06,.044,.03,frame)
   rod([s*.18,y-.228,z],[s*.124,y-.368,z-.274*dir],.072,0x523d30)
   rod([s*.108,y-.148,z+.144*dir],[s*.054,y-.439,z+.183*dir],.032,0xc8ae7e)
  }
 }
 oval(0,1.084,1.49,.671,.704,.685,0x9bbac8,windows,24)
 for(let i=0;i<28;i++){
  let p=a=>[.685*cos(a),1.034,1.49+.69*sin(a)],q=a=>[.684*cos(a),1.072+.717*sin(a),1.49]
  rod(p(i*TAU/28),p((i+1)*TAU/28),.044,frame)
  if(i<14)rod(q(i*TAU/28),q((i+1)*TAU/28),.022,rail)
 }
 rod([0,1.244,1.694],[0,1.542,3.344],.05,carbon)
 rod([0,1.244,1.694],[0,1.404,2.566],.083,lead)
 rod([0,1.695,.108],[0,2.338,.256],.041,frame,body,.018)
 rod([0,2.338,.256],[0,2.724,5.014],.006,carbon,body,.006,3)
 for(const b of buffers){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(b.colors,3))
  if(painted(b))g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  g.setIndex(b.index);g.computeVertexNormals()
  const glass=b===windows,blade=b===prop
  const mat=new T.MeshStandardMaterial({vertexColors:true,map:painted(b)?paint:null,roughness:glass?.19:painted(b)?.66:.49,metalness:glass?.12:.11,side:T.DoubleSide,transparent:glass||blade,opacity:glass?.34:blade?.44:1,depthWrite:!(glass||blade)})
  const mesh=new T.Mesh(g,mat);mesh.name=b.name;root.add(mesh)
 }
 return root
}

// The Palembang run. Metres in the mission's compressed, fictional landscape.
// The jungle, refinery and river all use deterministic local textures.
function buildSumatra(island){
 let seed=19450129
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)]
 const {sin,cos,PI,abs,min,max,floor}=Math,tau=2*PI
 const clamp01=t=>max(0,min(1,t)),smooth=t=>(t=clamp01(t),t*t*(3-2*t))
 const src=Float32Array.from({length:65536},rnd)
 function noise(u,v){
  const i=floor(u),j=floor(v),a=smooth(u-i),b=smooth(v-j)
  const n=(x,z)=>src[(x&255)+((z&255)<<8)]
  return ((1-a)*n(i,j)+a*n(i+1,j))*(1-b)+((1-a)*n(i,j+1)+a*n(i+1,j+1))*b
 }
 function texture(w,h,draw,repeat=1){
  const cv=document.createElement('canvas')
  cv.width=w;cv.height=h
  draw(cv.getContext('2d'))
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace
  tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;tx.repeat.set(repeat,repeat)
  return tx
 }
 function mottled(c,n){
  const image=c.createImageData(n,n)
  for(let i=0;i<n*n;i++){
   const u=i%n,v=floor(i/n)
   const p=95+52*noise(u/64,v/64)+45*noise(u/16,v/16)+51*noise(u/4,v/4)+42*rnd()
   image.data[i*4]=image.data[i*4+1]=image.data[i*4+2]=p
   image.data[i*4+3]=255
  }
  c.putImageData(image,0,0)
 }
 const grit=texture(512,512,c=>mottled(c,512))
 const steel=texture(512,512,c=>{
  mottled(c,512)
  for(let i=0;i<360;i++){
   c.fillStyle='rgba(64,39,24,'+rnd()*.22+')'
   c.fillRect(rnd()*512,rnd()*512,1+rnd()*5,5+rnd()*103)
  }
  for(let i=0;i<512;i+=32){
   c.fillStyle='#29252055';c.fillRect(i,0,1,512)
   c.fillStyle='#ffffff44';c.fillRect(i+1,0,1,512)
   for(let j=0;j<512;j+=11){c.fillStyle='#241f1c77';c.fillRect(i+3,j,2,2)}
  }
  c.fillStyle='#2925204a'
  for(let i=0;i<512;i+=128)c.fillRect(0,i,512,2)
 })
 const wall=new T.MeshLambertMaterial({map:steel}),plain=new T.MeshLambertMaterial()
 const fixed=new Map(),pump=new Map(),fuel=new Map()
 let batches=fixed
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,20)
 const thin=new T.CylinderGeometry(.5,.5,1,7),cone=new T.CylinderGeometry(.23,.5,1,14)
 function add(geo,color,x,y,z,w,h,d,material=plain){
  let list=batches.get(geo)
  if(!list){list=new Map();batches.set(geo,list)}
  if(!list.has(material))list.set(material,[])
  const o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d)
  list.get(material).push([o,color])
  return o
 }
 function beam(c,x,y,z,X,Y,Z,r){
  const v=new T.Vector3(X-x,Y-y,Z-z)
  const ob=add(thin,c,(x+X)/2,(y+Y)/2,(z+Z)/2,r,v.length(),r)
  ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
 }
 const box=(...v)=>add(cube,...v),iron=0x403d36,rust=0x8c4f32,glass=0x273438
 function surface(nx,nz,point,map,unlit=false){
  const g=new T.PlaneGeometry(1,1,nx,nz)
  const colors=[],p=g.attributes.position,uv=g.attributes.uv
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const [x,y,z,col,u,v]=point(i/nx,j/nz),k=j*(nx+1)+i
   p.setXYZ(k,x,y,z);uv.setXY(k,u,v)
   colors.push(col.r,col.g,col.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const mat=unlit?T.MeshBasicMaterial:T.MeshLambertMaterial
  island.add(new T.Mesh(g,new mat({map,vertexColors:true})))
 }
 const river=x=>484+57*sin(x*.003)+18*sin(x*.0103),width=x=>81+13*sin(.009*x+.7)
 const yard=(x,z)=>abs(x)<490&&abs(z)<min(337,river(x)-width(x)-14)||abs(x)<332&&z< -330&&z> -830
 function heights(x,z){
  const k=smooth((abs(x)-235+74*sin(z*.006)-210*smooth((-z-160)/200))/900),end=smooth((-z-875)/1060)
  const rough=noise(x/271,z/270)*.61+noise(x/92,z/100)*.27+noise(x/36,z/36)*.12
  const high=smooth((z-345)/265)*smooth((abs(z-river(x))-width(x)-16)/165)
  const bed=(abs(z-river(x))-width(x))
  return -2.2+smooth(bed/36)*(2.5+high*(rough*38+4*sin(x*.026))+max(k,end)*(93+353*rough))
 }
 // Undulating canopy floor and receding ridges beyond the oilfields.
 surface(230,257,(a,b)=>{
  const x=(a-.5)*4470,z=b*5210-2390,y=heights(x,z)
  const col=new T.Color(0x173829).lerp(new T.Color(0x627c41),noise(x/55,z/43))
  col.lerp(new T.Color(0x475049),smooth((y-232)/235)*.7)
  col.lerp(new T.Color(0x957b4c),1-smooth((abs(z-river(x))-width(x))/17))
  return [x,y,z,col,x/177,z/177]
 },grit)
 const water=texture(512,512,c=>{
  mottled(c,512)
  for(let i=0;i<4500;i++){
   c.fillStyle=rnd()<.72?'#f9eece40':'#19373d29'
   c.fillRect(rnd()*512,rnd()*512,rnd()*45,1+1.2*rnd())
  }
 })
 surface(154,18,(a,b)=>{
  const x=(a-.5)*3840,z=river(x)+(2*b-1)*(width(x)+28)
  const c=new T.Color(0x346265).lerp(new T.Color(0x92afa0),noise(x/91,z/39))
  c.lerp(new T.Color(0xd4d7bd),.5*clamp01(1-abs(x-176)/143))
  return [x,.1,z,c,x/160,z/90]
 },water,true)
 // Layered foliage silhouettes. Shaded branch masses break
 // up the outlines and pale leaflets light the top of each crown.
 const crown=texture(384,384,c=>{
  function dot(x,y,r,v){
   c.fillStyle='rgb('+v+','+v+','+v+')'
   c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  c.fillStyle='#363636';c.fillRect(183,145,17,239)
  for(let i=0;i<75;i++){
   const a=i*2.4,r=123*Math.sqrt(rnd()),x=192+r*cos(a),y=154+r*sin(a)*.79
   const rad=29+27*rnd()
   c.strokeStyle='#323232';c.lineWidth=5;c.beginPath();c.moveTo(191,325);c.lineTo(x,y);c.stroke()
   dot(x,y,rad*.82,58)
  }
  for(let i=0;i<92;i++){
   const x=42+300*rnd(),y=235-i*2.21,rad=19+28*rnd()
   if((x-192)**2+(y-154)**2*1.42>22000)continue
   const k=116+rnd()*48-.29*y
   dot(x,y,rad*.78,k)
   for(let j=0;j<132;j++){
    const a=tau*rnd(),f=rad*Math.sqrt(rnd()),dy=sin(a)*f
    dot(x+cos(a)*f,y+dy*.85,1+6*rnd(),floor(k+70+rnd()*49-1.5*dy))
   }
  }
 })
 const leaf=new T.MeshBasicMaterial({map:crown,alphaTest:.43,side:T.DoubleSide})
 const plane=new T.PlaneGeometry()
 for(let j=0;j<10500;j++){
  const x=j<5800?rnd()*1050-525:rnd()*2580-1290,z=rnd()*3520-860
  if(yard(x,z)||abs(z-river(x))<width(x)+13||abs(x-269)<20&&z<1200)continue
  const y=heights(x,z),h=(14+27*rnd())*(abs(x)>535?1.74:1)
  const c=pick([0x506b30,0x608440,0x587a35,0x4a713c,0x709449,0x365e32,0x557e43,0x7d8945])
  const ob=add(plane,c,x,y+.36*h,z,h*1.19,h,1,leaf)
  ob.rotation.set(-.28-rnd()*.37,rnd()*1.32-.66,0)
  if(abs(x)<390)add(plane,c,x,y+.31*h,z,h*.97,h,1,leaf).rotation.set(-1.1,rnd()*1.3,0)
 }
 const frond=texture(256,128,c=>{
  c.strokeStyle='#b2b2b2';c.lineWidth=3
  for(let j=0;j<99;j++){
   const a=j/99,x=248*a+4,y=106-279*a*(1-a)
   c.strokeStyle=j%2?'#eee':'#b1b1b1'
   c.beginPath();c.moveTo(x,y);c.lineTo(x+17*(1-a),y+7+sin(a*PI)*(11+43*rnd()));c.stroke()
  }
 })
 const palm=new T.MeshLambertMaterial({map:frond,alphaTest:.32,side:T.DoubleSide})
 for(let i=0;i<186;i++){
  const x=rnd()*957-476,z=i<123?river(x)+(i%2?1:-1)*(width(x)+13+31*rnd()):689+1560*rnd()
  if(yard(x,z))continue
  const y=heights(x,z),h=22+rnd()*16
  beam(0x664f37,x-3,y-3,z,x,h+y,z,.75)
  for(let j=0;j<8;j++){
   const a=tau*j/8,L=8+rnd()*4
   const o=add(plane,0x537536,x+cos(a)*L*.475,y+h,z-sin(a)*L*.475,L,7,1,palm)
   o.rotation.set(-.55,a,rnd()*.5-.22,'YXZ')
  }
 }
 // Timber barges and a steel truss service bridge.
 const bridge=269
 box(0x665b4a,bridge,8,601,15,1.45,555)
 for(let s of [-1,1])for(let j=0;j<24;j++){
  const x=bridge+s*7.4,z=356+j*15
  box(iron,x,12,z,.65,8,.65);box(iron,x,15.8,z+7.5,.7,.7,15)
  beam(iron,x,8,z,x,16,z+7.5,.69);beam(iron,x,16,z+7.5,x,8,z+15,.69)
  if(j%3===0)add(tube,0x726655,x,2,z,3.2,13,3.2)
 }
 for(let i=0;i<10;i++){
  const x=-400+79*i,z=river(x)-35+63*rnd(),s=i%2?-1:1
  box(0x322d29,x,1,z,40,2.4,9);box(0x886853,x,2.35,z,39,.3,8.6,wall)
  box(0xb9a185,x-13*s,4,z,6,3.5,6,wall)
  box(glass,x-13*s,5,z,6.1,1.25,6.1)
  box(0x433a30,x-13*s,6,z,7,.5,7);box(iron,x-17*s,6,z,1,10,1)
  for(let j=0;j<4;j++){
   box(i%3?0x443f39:0x5b5946,x+s*(j*6.6-5),2.93,z,6,.97,7.4,wall)
   box(0x73604a,x+s*(j*6.6-5),3.44,z,5,.15,6.6,wall)
  }
  for(let k of [-1,1]){
   box(0x171d1b,x,.16,z+k*4.59,40,.06,.45)
   box(0x5b5042,x,2.77,z+k*4.3,40,1,.25)
   box(iron,x+s*21,1.45,z+k*2.4,6,2.8,.45).rotation.y=k*s*.78
   for(let v=0;v<4;v++)
    box(0xa2babc,x-s*(24+v*2.4),.18,z+k*(4.8+v*.76),13,.08,.26).rotation.y=s*k*.29
  }
 }
 // Baked contact shadows and the worn roads crossing the refinery compound.
 const ground=texture(1536,1536,c=>{
  mottled(c,1536);c.scale(1.5,2);c.translate(512,384)
  c.fillStyle='#85765cb8';c.fillRect(-512,-384,1024,768)
  for(let i=-5;i<=5;i++){
   c.fillStyle='#453c34bc';c.fillRect(i*96-6,-384,12,768);c.fillRect(-512,i*94-6,1024,12)
   c.fillStyle='#a0967a80';c.fillRect(i*96-4,-384,1,768);c.fillRect(-512,i*94-4,1024,1)
  }
  for(let j=0;j<13000;j++){
   c.fillStyle=rnd()<.5?'#2c271e40':'#efe3c634'
   c.fillRect(1024*rnd()-512,768*rnd()-384,rnd()*6,rnd()*2)
  }
 })
 const gc=ground.image.getContext('2d')
 function shadow(x,z,w,d,h){
  gc.fillStyle='#16141061';gc.shadowColor='#1c1816bf';gc.shadowBlur=7
  gc.fillRect(x-w/2-h*.85,z-d/2-h*.23,w+h*.88,d+h*.25)
 }
 surface(1,1,(a,b)=>[1024*a-512,1,768*b-384,new T.Color(0xffffff),a,1-b],ground)
 function tank(x,z,r,h){
  shadow(x,z,2*r,2*r,h)
  const col=pick([0xadac9b,0xb2aca3,0x7c8581,0xada28c,0xbab9ae,0x877868])
  add(tube,0x403e35,x,1.8,z,2*r+3,1.65,2*r+3)
  add(tube,col,x,2+h/2,z,2*r,h,2*r,wall)
  for(let f of [.1,.52,.96])add(tube,0x5a5043,x,2+h*f,z,2*r+.45,.42,2*r+.45)
  add(cone,col,x,3+h,z,2*r,2.3,2*r,wall)
  add(thin,iron,x,4.4+h,z,2.8,.8,2.8)
  box(iron,x,4.5+h,z+r*.5,1.6,.24,r)
  for(let i of [-.77,.77])box(iron,x+i,2+h*.5,z+r,.22,h+5,.22)
  for(let i=2;i<h+3;i+=1.35)box(iron,x,i,z+r,1.6,.16,.16)
 }
 function shed(x,z,w,h,d,main=false){
  shadow(x,z,w,d,h)
  const roof=main?0xa93821:pick([0x654e3f,0x73807e,0x995639,0x61584e])
  box(main?0xd49a60:0xb59d73,x,h*.5+1,z,w,h,d,wall)
  for(let s of [-1,1]){
   box(roof,x,h+2,z+s*d*.25,w+3,1.4,d*.52+2,wall).rotation.x=s*.17
   for(let i=-w/2+4;i<w/2;i+=8){
    box(glass,x+i,h*.56+1,z+s*d*.5,5.9,h*.64,.42)
    box(iron,x+i,h*.61+1,z+s*(d*.5+.19),6,.43,.3)
    box(iron,x+i,h*.56+1,z+s*(d*.5+.19),.32,h*.64,.33)
    box(0x9c6e44,x+i-3.8,h*.5+1,z+s*d*.5,.8,h,1.1)
   }
  }
  box(iron,x,h+4,z,w+1,2,3)
  box(roof,x,h+5.1,z,w+1.6,.6,4)
 }
 for(let j=-5;j<5;j++)for(let k=-4;k<4;k++){
  let x=96*j+48,z=94*k+47
  if(abs(x)<88&&abs(z)<85)continue
  if(abs(x)<90&&z>0||rnd()<.19){
   for(let i of [-1,1])shed(x,z+i*20,70,9+rnd()*7,31)
  }else if(rnd()<.52){
   for(let u of [-21,21])for(let v of [-21,21])tank(x+u,z+v,16,14+6*rnd())
  }else tank(x,z,34,24+rnd()*4)
 }
 // Distillation towers, narrow catwalks, flues and overhead pipelines.
 island.userData.stacks=[[-262,88,241],[245,92,180],[-172,73,92],[154,77,-87],[-213,80,-158],[314,85,-259]]
 for(let [x,h,z] of island.userData.stacks){
  shadow(x,z,11,11,h)
  add(cone,0x995a3e,x,h/2,z,11,h,11,wall)
  for(let n of [1,4,10,13])add(tube,n<5?iron:0xc6b397,x,h-n,z,5.7+n*.09,2,5.7+n*.09)
  add(tube,0x191d19,x,h,z,5,.3,5)
  for(let s of [-1,1]){
   const X=x+13*s
   add(tube,0x989087,X,h*.34,z,8,h*.68,8,wall)
   for(let i=0;i<5;i++){
    const yy=h*(.13+.12*i)
    box(iron,X,yy,z,12,.7,12)
    for(let v of [-5,5]){
     box(iron,X+v,yy,z+5,.56,h*.22,.56)
     beam(iron,X+v,yy,z+5,X-v,yy+h*.12,z+5,.32)
    }
   }
  }
 }
 for(let x of [-290,-100,96,287]){
  for(let t=0;t<4;t++)beam(t===1?rust:0x998f7d,x+t*2,8,-350,x+t*2,8,386,1.47)
  for(let z=-350;z<380;z+=18){
   box(iron,x+3,7,z,11,1,1.1)
   for(let a of [-1,7])box(iron,x+a,4,z,.85,7,.85)
  }
 }
 for(let z of [-190,96,286]){
  for(let a=0;a<3;a++)beam(a===0?iron:0x988d7c,-475,11,z+a*2.2,475,11,z+a*2.2,1.78)
  for(let x=-470;x<475;x+=23){
   box(iron,x,9.5,z+2,1,1,8);box(iron,x,5,z+2,1,10,1)
  }
 }
 // A spur of the refinery beyond the pump house. The two target batches
 // have independent transforms so the roofs can collapse after a strike.
 surface(1,1,(a,b)=>[672*a-336,1,480*b-848,new T.Color(0xc8c9c0),a,1-b],ground)
 for(let x of [-275,-175,-75,25,125,225]){
  for(let z of [-455,-555,-655,-755]){
   if(x===-75&&z===-655)continue
   if(z===-455&&x> -150)shed(x,z,72,12,53)
   else tank(x,z,29,15+8*rnd())
  }
 }
 for(let x of [-131,76,179]){
  for(let i=0;i<3;i++)beam(i?iron:rust,x+3*i,9,-783,x+3*i,9,-330,2)
  for(let z=-775;z<-325;z+=23)box(iron,x+3,4.5,z,9,9,1.5)
 }
 batches=fuel
 tank(-75,-655,41,34)
 for(let h of [19,31])add(tube,0xaa3c21,-75,h,-655,83,4.6,83)
 batches=pump
 shed(30,0,82,21,51,true)
 for(let s of [-1,1]){
  for(let i of [-2,-1,0,1,2])box(0x8e3826,30+i*16,24.3,s*14,2,1,26,wall).rotation.x=s*.17
  for(let i=0;i<4;i++){
   const x=30+s*(45+5*i)
   beam(0x796b55,x,6,-69,x,6,68,2.9)
   beam(0x665f52,x,6,68,x,1,68,3)
  }
 }
 // Separate the near and far field geometry by material and source shape.
 const targets=[new T.Group(),new T.Group()]
 island.add(...targets);island.userData.targets=targets
 for(const [bank,owner] of [[fixed,island],[pump,targets[0]],[fuel,targets[1]]])
 for(let [geo,materials] of bank)for(let [mat,list] of materials){
  const m=new T.InstancedMesh(geo,mat,list.length)
  list.forEach(([obj,c],i)=>{obj.updateMatrix();m.setMatrixAt(i,obj.matrix);m.setColorAt(i,new T.Color(c))})
  owner.add(m)
 }
}

// Operation Meridian. Joe's squadron and its aircraft are documented.
// The formation, timings, target assignment and recovery are a dramatisation.
let meridian=null,merWorld=null
const merGaps=[[1860,-71],[1330,69],[810,-58]]
// The inner cable faces leave two metres beyond each level wingtip.
const merCableRadius=.305,merMargin=2,merPost=avengerHalfSpan+merCableRadius+merMargin
const merTight=merGaps[1]
const merTargets=[
 {name:'Pump house',x:30,y:25,z:0},
 {name:'Fuel tank',x:-75,y:37,z:-655}
]
function merAim(m){
 const target=merTargets[m.hits]
 const distance=m.z-target.z,dx=target.x-x
 // Release earlier at higher speed. The sight and the scoring use the same envelope.
 const near=60+.38*speed,far=near+218
 return {target,distance,dx,near,far,ready:abs(dx)<42&&distance<=far&&distance>=near}
}
function merBombs(m,edge){
 const blast=m.blast
 if(blast){
  if(age-blast.t<(m.hits===2?3.0:1.86))return
  m.blast=null
  if(m.hits===2)return merReturn()
 }
 const {target,distance,dx,near,ready}=merAim(m)
 if(m.drop){
  if(distance>48)return
  m.blast={...target,t:age,index:m.hits++}
  m.drop=null
  const pan=clamp(dx/60,-.5,.5)
  burst(1.7,1.35,pan,0);burst(.24,.69,-pan,.07);burst(1.68,1.06,-pan,.28)
  if(m.hits===2)burst(1.96,1.32,.25,.68)
  bump=opts.calm?0:.44
  return
 }
 if(distance<near)return merFail('You missed the '+target.name.toLowerCase()+'. Slow down with '+key('less')+' to give yourself more time. Centre the red marker, then tap '+key('act')+' on green. Each press drops one pair.')
 if(edge&&m.gate===3){
  if(!ready){
   m.reject=age+.78
   chime(145,.14,.12)
   return
  }
  m.drop={x,y:alt,z:m.z,t:age,target}
  burst(.24,.36,-.4,0);burst(.21,.29,.4,.13)
 }
}
function merBrief(){
 const familyNote=''
 card('Optional mission    /    854 Naval Air Squadron','Operation Meridian',
  '<p class="mer-order">29 January 1945. Forty-eight Avengers have orders to strike Japan’s aviation fuel supply at Palembang. You fly as Sub-Lieutenant Joe Phillips, the future Captain.'+familyNote+'</p>'+
  '<p>Fly single file through gap 2. You have two metres to spare on each side. Slow down and tap to centre. A clipped cable will bring you down. Hit the red-roofed pump house, then bank left for the striped fuel tank. Drop two bombs on each.</p>'+
  entry('Steer   /   Climb and dive',key('left')+' / '+key('right')+'     •     '+key('up')+' / '+key('down'))+
  entry('Slow down   /   Speed up',key('less')+' / '+key('more')+' or scroll')+
  entry('Tap once per green cue',key('act')+'    •    2 bombs')+
  '<p><small>The briefing draws on Eric Rickman’s account. The pump house was his target. Joe’s assignment is unknown. The second target is fictional.</small></p>',
  primary('Fly as Joe Phillips','merStart()')+btn('Practise landing','merStart(true,0,true)')+btn('Main menu','home()'))
}
function merStart(deck=false,loss=0,practice=false){
 audioStart();arcade=true;forming=timing=false;level=0;stage(3)
 meridian={phase:deck?'recover':'launch',practice,loss,z:deck?890:78,dx:0,vy:deck?-2:0,gate:0,flash:0,
  drop:null,wasFire:false,hits:0,blast:null,reject:0,warning:null,threat:0,bursts:[],wire:0,smoke:[],fires:[]}
 damage=loss;speed=deck?109:18;power=deck?.71:.5;alt=deck?84:16.9;x=deck?-35:0
 if(!merWorld)merWorld=merBuild()
}
function merRetryGap(loss){
 merStart(false,loss)
 const m=meridian
 m.phase='run';m.gapDamage=loss;m.gate=1;m.threat=1;m.z=merGaps[0][0]-12
 x=merGaps[0][1];alt=104;speed=144;age=6.5
}
function merBuild(){
 const world=new T.Scene(),island=new T.Group(),navy=new T.Group()
 world.add(island,navy,sky.clone(),new T.HemisphereLight(0xfff8ec,0x829896,1.42))
 const sun=new T.DirectionalLight(0xffdfab,2.62);sun.position.set(145,118,-105);world.add(sun)
 world.fog=new T.FogExp2(0xcacfc5,.00093)
 const sea=waves3d.clone(),ship=model('Victorious').clone()
 navy.add(sea,ship)
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,10),orb=new T.SphereGeometry(.5,20,14)
 function obj(parent,geo,c,X,Y,Z,w,h,d){
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.72}))
  mesh.position.set(X,Y,Z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh
 }
 // Soft contact shadow aligned with the deck and the Avenger's wheels.
 const mask=document.createElement('canvas');mask.width=512;mask.height=384
 const pen=mask.getContext('2d')
 pen.filter='blur(9px)'
 for(const [cx,cy,rx,ry] of [[256,182,223,36],[256,192,40,159],[256,315,81,20]]){
  pen.beginPath();pen.ellipse(cx,cy,rx,ry,0,0,TAU);pen.fill()
 }
 pen.filter='blur(3px)'
 for(const cx of [206,306]){
  pen.beginPath();pen.ellipse(cx,153,7,13,0,0,TAU);pen.fill()
 }
 const shade=new T.Mesh(new T.PlaneGeometry(20,15),new T.MeshBasicMaterial({map:new T.CanvasTexture(mask),transparent:true,depthWrite:false,color:0x100c08}))
 shade.rotation.x=-Math.PI/2;navy.add(shade)
 const lines=[85,72,59,46].map(z=>obj(navy,cube,0x292825,0,14.62,z,26,.115,.22))
 const wire=[-1,1].map(()=>obj(navy,cube,0x26272b,0,14.67,0,1,.13,.18))
 const lights=[]
 for(let i=0;i<14;i++)for(let side of [-1,1]){
   const m=obj(navy,cube,0xffffff,side*12,14.67,103-i*14,.42,.27,.8)
   m.material.emissive.set(i<5?0xf0a534:0xa4ffc9);lights.push(m)
 }
 for(let side of [-1,1])for(let k=0;k<3;k++){
  let crew=obj(navy,tube,k%2?0xc57433:0xc4c29e,side*13.2,15.41,-26-6*k,.58,1.46,.47)
  obj(navy,orb,0x473932,crew.position.x,16.26,crew.position.z,.4,.45,.43)
 }
 buildSumatra(island)
 // Ribbed gas envelopes, stabilising fins, bridle and mooring cable.
 const balloons=new T.Group();island.add(balloons)
 const silver=new T.MeshStandardMaterial({color:0xaaa999,metalness:.21,roughness:.6,vertexColors:true})
 const bag=new T.SphereGeometry(1,48,28),v=bag.attributes.position,colors=[]
 for(let i=0;i<v.count;i++){
  const f=v.getY(i),h=(.92+.19*f)*(1-.15*abs(f)),shade=.72+.14*cos(Math.acos(f)*36)
  v.setXYZ(i,v.getX(i)*h*13,f*28,v.getZ(i)*h*12)
  colors.push(shade,shade,shade)
 }
 bag.setAttribute('color',new T.Float32BufferAttribute(colors,3));bag.computeVertexNormals()
 const tie=new T.MeshStandardMaterial({color:0x272b27})
 const strand=(a,b,w)=>{
  const d=b.clone().sub(a),mesh=new T.Mesh(tube,tie)
  mesh.position.copy(a).lerp(b,.5);mesh.scale.set(w,d.length(),w)
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());balloons.add(mesh)
 }
 for(const [z,gap] of merGaps)for(const offset of [-236,-149,-65,65,149,236]){
  const tight=z===merTight[0]&&abs(offset)===65
  const xx=gap+(tight?Math.sign(offset)*merPost:offset),h=tight?(offset<0?175:207):147+11*cos(offset*8+z)
  const gas=new T.Mesh(bag,silver)
  gas.rotation.set(-1.48,.82,.06,'YXZ');gas.position.set(xx,h,z);balloons.add(gas)
  for(let i=0;i<3;i++){
   const a=i*TAU/3,fin=obj(gas,orb,0x787f77,7*cos(a),-19,7*sin(a),12,19,4)
   fin.rotation.y=-a
  }
  const joint=new T.Vector3(xx,h-21,z)
  for(let i of [-11,11])for(let j of [-6,6])strand(joint,new T.Vector3(i,j,0).applyQuaternion(gas.quaternion).add(gas.position),.24)
  strand(new T.Vector3(xx,0,z),joint,2*merCableRadius)
  if(tight){
   // A curtain of droppers leaves only the marked passage open.
   const side=Math.sign(offset)
   strand(joint,new T.Vector3(xx+side*260,h-21,z),.42)
   for(let i=1;i<=17;i++){
    const X=xx+side*i*15
    strand(new T.Vector3(X,0,z),new T.Vector3(X,h-21,z),.4)
   }
   for(let y=52;y<=137;y+=6){
    const band=obj(balloons,tube,0xff9f31,xx,y,z,.86,2,.86)
    band.material.emissive.set(0xa74705)
   }
  }
  obj(balloons,tube,0x65543d,xx,3,z,12,6,12)
 }
 const batteries=[]
 for(const [a,b,h] of [[-180,1790,16],[215,1510,16],[-214,1140,16],[162,880,16],[-172,535,16],[177,327,14],[-99,192,18],[97,80,18],[-203,-408,18],[136,-560,24]]){
  const g=new T.Group();island.add(g);g.position.set(a,h,b)
  obj(g,tube,0x766f60,0,-h/2,0,16,h,16)
  obj(g,tube,0x373c31,0,1,0,9,3,9)
  const gun=new T.Group();g.add(gun);gun.position.y=2
  obj(gun,cube,0x474b40,0,0,1,7,4,4)
  for(let j of [-1,1])obj(gun,tube,0x282a25,1.72*j,.1,6,.58,11,.58).rotation.x=Math.PI/2
  batteries.push({g,gun})
 }
 const plane=buildAvenger(),gear=plane.getObjectByName('LandingGear'),flight=[plane]
 for(let i=1;i<=5;i++){const a=plane.clone();a.getObjectByName('LandingGear').visible=false;flight.push(a)}
 const props=flight.map(p=>p.getObjectByName('Propeller'))
 const wings=['Port wing','Starboard wing'].map(name=>plane.getObjectByName(name))
 const fragments=wings.map(wing=>{const part=wing.clone();part.visible=false;world.add(part);return part})
 world.add(...flight)
 return {world,plane,wings,fragments,shade,flight,props,navy,ship,sea,island,gear,wire,lines,lights,batteries}
}
function merFail(reason,deck=false){
 const m=meridian;meridian=null
 if(m.crash){
  card('854    /    Gap 2','Wing clipped','<p>'+reason+'</p>',
   primary('Retry gap','merRetryGap('+m.gapDamage+')')+btn('Fly again','merStart()')+btn('Main menu','home()'))
  return
 }
 const retry=deck?'merStart(true,'+m.loss+','+m.practice+')':'merStart()'
 card('854    /    Flight report',deck?'Wave off':'Run aborted','<p>'+reason+'</p>',
 primary(deck?'Retry landing':'Fly again',retry)+btn('Briefing',"startBriefing('meridian')")+btn('Main menu','home()'))
}
const merDeck=t=>16.92+.44*sin(t*1.41)+.17*sin(t*2.3)
function merApproach(m){
 const gap=alt-merDeck(age),path=max(0,m.z-70)*.061
 return {gap,error:gap-path,centred:abs(x)<9.2,safe:speed>=72&&speed<=90,sink:-m.vy}
}
function merLanding(dt,m,steer,lift,throttle){
 // Energy and pitch both affect descent. With the stick centred the
 // aircraft is trimmed for a shallow descent at roughly 80 knots.
 power=clamp(power+throttle*dt*.30,0,1)
 speed=mix(speed,62+power*65-4*lift,dt*1.27)
 roll=mix(roll,steer*22,dt*4.1)
 m.dx=mix(m.dx,roll*.71+1.64+.67*sin(age*.81),dt*3.4)
 x=clamp(x+m.dx*dt,-175,175)
 m.z-=speed*.5144*dt
 const sink=2.48+(80-speed)*.082+max(0,69-speed)*.28+abs(roll)*.021
 m.vy=mix(m.vy,lift*5.8-sink+.29*sin(age*1.53),dt*2.25)
 alt+=m.vy*dt
 const r=merApproach(m)
 if(alt<3.1||m.z>110&&r.gap< -1.2)return merFail('You came in short of the stern. Tap '+key('up')+' to raise the nose and keep the glide indicator near the middle.',true)
 if(m.z<=110&&r.gap<=.6){
  if(m.z>95)return merFail('Too low over the stern. Aim to touch down between the four wires, just beyond the deck edge.',true)
  if(!r.centred)return merFail('Off the centre line. Bank gently against the crosswind and level the wings over the deck.',true)
  if(!r.safe)return merFail('You crossed the deck at '+Math.round(speed)+' knots. Aim for 80 knots. Use '+key('less')+' to slow down and '+key('more')+' to add power.',true)
  if(r.sink>5.25||abs(roll)>13||abs(m.dx)>9)return merFail('Hard landing. Level the wings and ease the nose up on short final. Keep the descent below 1,000 feet per minute.',true)
  if(m.z<39)return merFail('The hook missed the last wire. Start descending earlier and follow the glide indicator.',true)
  m.wire=clamp(Math.ceil((78.9-m.z)/13)+1,1,4)
  m.phase='caught';m.hook=85-13*(m.wire-1);power=0;chime(145,.46,.35);burst(.54,.6);bump=.14
 }else if(m.z<39)merFail('Too high. You flew over the wires. Tap '+key('down')+' to lower the nose when the glide indicator shows HIGH.',true)
}

function merDanger(m){const e=m.warning;return e&&abs(e.x-x)<23&&abs(e.alt-alt)<15}
function merStep(dt,steer,lift,throttle){
 const m=meridian,fire=pressed('act')||mouseFire,edge=fire&&!m.wasFire
 m.wasFire=fire
 if(m.crash){
  const c=m.crash,t=age-c.t
  power=0;speed=max(0,speed-dt*22)
  if(!c.ground){
   m.z-=speed*.56*dt
   x+=c.side*dt*min(t*15,20)
   roll+=c.side*dt*(108+60*t)
   alt=max(22,alt-dt*(9+t*37))
   if(alt<=22){c.ground=age;impact();burst(1.5,1.1)}
  }else if(age-c.ground>.85){
   merFail('The '+(c.side<0?'left':'right')+' wing caught a cable. Slow down with '+key('less')+', then tap '+key('left')+' or '+key('right')+' to centre the little aircraft between the gold lines. Hold that line through gap 2.')
  }
  return
 }
 if(m.phase==='launch'){
  speed=23+age*16;m.z-=speed*.56*dt;alt=merDeck(age)+max(0,age-4.45)**2*8
  if(age>6.2){m.phase='run';m.z=2370;speed=144;alt=110;age=0}
  return
 }
 if(m.phase==='caught'){
  speed=max(0,speed-47*dt);m.z-=speed*.515*dt;alt=merDeck(age);roll*=1-5*dt
  if(speed<=0){
   const score=Math.round((1-damage)*100)
   meridian=null
   card('854    /    HMS Illustrious','Back aboard',
   entry('Wire caught','No. '+m.wire)+entry('Airframe integrity',score+'%')+(m.practice?'<p>Landing practice complete. You’re cleared for Operation Meridian.</p>':entry('Pump house','Destroyed')+entry('Fuel tank','Destroyed')+
   '<p>Sub-Lieutenant Joe Phillips was mentioned in despatches for the Palembang raids. He was promoted to Captain in 1968.</p><p><small>This is a dramatisation. The pumping station was fellow 854 pilot Eric Rickman’s target.</small></p>'),
   primary(m.practice?'Fly the raid':'Fly again','merStart()')+btn('Practise landing','merStart(true,0,true)')+btn('Main menu','home()'))
  }
  return
 }
 if(m.phase==='recover')return merLanding(dt,m,steer,lift,throttle)
 power=clamp(power+throttle*dt*.48,0,1)
 speed=mix(speed,98+power*92,dt*1.65)
 if(m.blast){steer=0;lift=0}
 roll=mix(roll,steer*36,dt*4.6)
 const narrow=m.gate===1
 // Short taps give fine control. Holding a key still gives full travel.
 m.press=narrow&&steer?((steer*m.press>0?m.press:0)+Math.sign(steer)*dt):0
 const rate=narrow?15+41*dashEase((abs(m.press)-.11)/.24):56
 const oldX=x,step=speed*.56*dt
 m.dx=mix(m.dx,steer*rate,dt*(narrow?10:5));x=clamp(x+m.dx*dt,-185,185)
 m.z-=step
 const h=clamp(56+m.z*.026,68,109)+clamp(110-m.z,0,138)*.096+max(0,-560-m.z)*.11
 m.vy=mix(m.vy,lift*43+(h-alt)*1.48,dt*4.5)
 alt=max(m.z<370?54:37,alt+dt*m.vy)
 const hurt=(loss,msg)=>{
  damage=min(1,damage+loss);lastHurt=age;m.flash=age+.93;m.hurt=msg;impact()
  if(damage>=1)merFail('Your Avenger went down. Follow the open lanes between the cables. When flak tracks you, bank or climb and keep moving until the burst passes.')
 }
 const gate=merGaps[m.gate]
 if(gate&&m.z<gate[0]){
  // Sample at the cable plane even if one physics step crossed it.
  const offset=mix(oldX,x,clamp(1-(gate[0]-m.z)/step,0,1))-gate[1]
  if(narrow&&abs(offset)>=merMargin){
   const side=Math.sign(offset)
   m.crash={side,t:age,x,y:alt,z:m.z}
   damage=1;m.warning=null;lastHurt=age;impact();burst(.19,.75,side,0)
   return
  }
  m.gate++
  if(m.gate===1)m.gapDamage=damage
  if(!narrow&&[65,149,236].some(d=>abs(abs(offset)-d)<10))hurt(.48,'BALLOON CABLE')
  else chime(435,.16,.1)
 }
 if(!meridian)return
 if(!m.warning&&m.threat<5&&m.z<[2290,1740,1250,990,742][m.threat]){
  m.warning={x,alt,t:age+2.32,gun:[0,2,3,4,5][m.threat++]}
  chime(288,.22,.14)
 }
 if(m.warning&&age>=m.warning.t){
  const e=m.warning
  m.bursts.push({x:e.x,y:e.alt,z:m.z-23,t:age})
  if(merDanger(m))hurt(.31,'FLAK')
  else burst(.54,.24,e.x<x?-.75:.75,0)
  m.warning=null
 }
 if(!meridian)return
 if(m.z<1270&&!m.lossAt){m.lossAt=age;burst(.82,.48,.65,0)}
 merBombs(m,edge)
}
function merReturn(){
  card('854    /    Return to the fleet','Find the wires',
   '<p class="mer-order">Both targets are burning. Now get your crew home. The wind is pushing you to the right. Fly the descent yourself and touch down across the wires.</p>'+
   entry('Aim for 80 knots',key('less')+' slower  /  '+key('more')+' faster')+
   entry('Follow the glide path',key('down')+' down  /  '+key('up')+' up')+
   entry('Line up and level the wings',key('left')+' / '+key('right'))+
   '<p>Keep the diamond inside the green band with short taps. Cross the deck at 72–90 knots and ease back if the sink rate goes red. Missed the wires? Retry from here.</p>',primary('Approach carrier','merStart(true,damage)')+btn('Main menu','home()'))
}
// A lead section follows the same cable lanes at different times.
// The closest aircraft split around the target on their individual runs.
function merFormation(m){
 const z=m.z,w=merWorld
 function track(d){
  const pts=[[2450,0],...merGaps,[335,30],[0,30]]
  for(let i=1;i<pts.length;i++)if(d>=pts[i][0]){
   const [a,x1]=pts[i-1],[b,x2]=pts[i]
   return mix(x1,x2,dashEase((a-d)/(a-b)))
  }
  return 30
 }
 for(let i=1;i<=5;i++){
  const plane=w.flight[i],side=i%2?1:-1
  const lead=[0,66,86,151,179,252][i],d=z-lead
  const slot=[0,31,36,24,29,2][i]
  const path=track(d),turn=track(d-16)-track(d+16)
  const split=dashEase((670-d)/605)
  const fall=i===3&&m.lossAt?age-m.lossAt:0
  const spread=dashEase((abs(d-merTight[0])-24)/281)
  const X=path+(side*slot+2*sin(time+i))*spread+side*split*37+side*max(0,-d)*.37+fall*22
  const Y=clamp(58+d*.027,60,115)+i*3+sin(time*.84+i)*1.8+max(0,130-d)*.21-11*fall*fall
  plane.visible=m.phase==='run'&&d> -440&&Y>1
  plane.position.set(X,Y,d+fall*8)
  plane.rotation.set(.023*sin(time+i)+.17*dashEase((130-d)/160)-fall*.29,-turn*.03-side*.31*split,-turn*.042+.08*cos(time+i)-fall*.84,'YXZ')
  if(fall&&plane.visible&&(age-(m.trailAt||0)>.045)){
   m.trailAt=age;m.smoke.push({x:X,y:Y,z:d+fall*8,t:age})
  }
  if(!fall&&d<92&&!m.fires[i]&&m.phase==='run'){
   m.fires[i]={x:side*(i===5?155:73+i*18),z:i*46-130,t:age}
   burst(.69,.24,side*.75,0)
  }
 }
}
function merFlak(m){
 const z=m.z,s=viewScale
 const at=(p)=>projectPoint(p.x,p.y,p.z)
 // Tracers originate at the rendered twin barrels. A rising salvo converges
 // on the position marked when the warning sounded.
 for(const [j,{g,gun}] of merWorld.batteries.entries()){
  const p=g.position,e=m.warning,live=e?.gun===j
  if(!live&&(z-p.z<22||z-p.z>980))continue
  const base=at(p),a=live?e.x:45*sin(j*9),h=live?e.alt:93+cos(j*2)*36
  const t=live?z-23-(e.t-age)*speed*.56:z-170
  const dx=a-p.x,dz=t-p.z,dy=h-p.y
  gun.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0,'YXZ')
  for(let n=0;n<4;n++){
   const f=(age*1.58+j*.76+n*.25)%1
   const pos=u=>projectPoint(p.x+dx*u+u*10*sin(17*n+j),p.y+dy*u+5*sin(u*Math.PI)+u*cos(n*3)*9,p.z+dz*u)
   const b=pos(f),c=pos(f+.044)
   if(!opts.calm&&f<.085)flare(base.x,base.y,s*(live?27:14),.7)
   line(b.x,b.y,c.x,c.y,'#ff72244a',(live?7:4)*s)
   line(b.x,b.y,c.x,c.y,live?'#ffeb97':'#ffb65a',s*(live?2.1:1.4))
  }
 }
 for(let j=0;j<11;j++){
  const f=(age*.46+j*.213)%1,depth=690-f*540
  const p=projectPoint(191*sin(j*61+Math.floor(age*.46+j*.213)),100+24*cos(j*19),z-depth)
  const size=s*(9+f*36)
  if(f<.12&&!opts.calm)flare(p.x,p.y,size*2.6,1-f*7)
  puff(0,p.x,p.y,size*1.31,.83*(1-f**3))
 }
 for(const q of m.bursts){
  const u=age-q.t
  if(u>.6||q.z>z+6)continue
  const p=at(q),r=(16+u*318)*s
  for(let k=0;k<7;k++)puff(0,p.x+r*cos(k*6.9),p.y+r*sin(k*6.9),r*1.15,.62*(1-u))
  if(!opts.calm&&u<.26)flare(p.x,p.y,r*3,1-u*3.6)
 }
 for(const q of m.smoke){
  const u=age-q.t
  if(u>1.4||q.z>z-6)continue
  const p=at(q),r=clamp(H*9/(z-q.z+30),6,95)
  puff(u<.22?1:0,p.x+6*sin(24*q.t),p.y-16*u,r*(.66+u),1-u*.62)
 }
 if(damage>.2){
  for(let k=0;k<12;k++){
   const u=(k/12+age*1.45)%1
   const p=projectPoint(x-3,alt+u*3,z+16*u)
   puff(0,p.x+u*13*cos(k),p.y,s*(6+u*34),(.21+damage*.42)*(1-u))
  }
 }
}

function merInstruments(m){
 const s=viewScale,r=merApproach(m),X=W-126*s,Y=H*.48,good='#90ebc3',warn='#ffbc78'
 const v=(n)=>n*s
 const pathOk=abs(r.error)<(m.z<220?2:4.1)
 plate(X-v(102),Y-v(117),v(204),v(247))
 hudText('GLIDE PATH',X,Y-v(97),v(13),'#ffda9d')
 rect(X-v(77),Y-v(16),v(154),v(32),'#39877570')
 for(let i=-2;i<=2;i++){
  const u=Y+i*v(29)
  line(X-v(77),u,X+v(77),u,i?'#a5c6c24e':good,i?1:2)
 }
 const dy=clamp(-r.error/(m.z<220?2:4.1),-4,4)*v(16)
 const col=pathOk?good:warn
 poly([X-v(11),Y+dy,X,Y+dy-v(8),X+v(11),Y+dy,X,Y+dy+v(8)],col)
 hudText(pathOk?'ON PATH':r.error>0?'HIGH   /   '+key('down')+'  ↓':'LOW   /   '+key('up')+'  ↑',X,Y+v(87),v(15),col)
 hudText((r.sink<0?'CLIMB ':'SINK ')+Math.round(abs(r.sink)*197)+' FPM',X,Y+v(111),v(13),r.sink>5.25?warn:good)
 const L=18*s,top=109*s
 plate(L,top,206*s,69*s)
 hudText('POWER    '+Math.round(power*100)+'%',L+103*s,top+17*s,14*s)
 rect(L+17*s,top+32*s,172*s,5*s,'#626a6d')
 rect(L+17*s,top+32*s,172*s*power,5*s,'#f7d08b')
 hudText('72 – 90 KT   /   '+(r.safe?'GOOD':speed>90?'FAST':'SLOW'),L+103*s,top+52*s,14*s,r.safe?good:warn)
}
// Cut to a tracking view of the impact. Keep the aircraft moving while
// the player sees the structure buckle and both charges detonate.
function merBlast(q){
 const t=age-q.t,tank=q.index===1
 const at=(dx,h,dz)=>projectPoint(q.x+dx,h,q.z+dz)
 const base=at(0,7,0),s=H/720
 const scale=tank?1.16:1
 for(let j=0;j<22;j++){
  const u=t-j*.049
  if(u<0)break
  const pos=at(12*sin(j*8)+u*u*9,10+u*51,15*cos(j*13))
  puff(0,pos.x,pos.y,(36+64*u)*s,.93)
 }
 for(let j=0;j<(tank?3:2);j++){
  const u=t-[0,.26,.69][j]
  if(u<0)continue
  const ox=[-16,17,2][j],oz=[8,-6,1][j]
  const core=at(ox,16,oz)
  const wave=clamp(u*1.25,0,1)
  if(wave<1){
   ctx.save();ctx.globalAlpha=.8*(1-wave);ctx.beginPath()
   ctx.ellipse(base.x,base.y,480*s*wave,195*s*wave,0,0,TAU)
   ctx.lineWidth=s*(3+17*wave);ctx.strokeStyle='#ffdba3';ctx.stroke();ctx.restore()
  }
  for(let i=0;i<14;i++){
   const f=(u*.76+i/14)%1
   const r=(14+f*28)*min(1,u*4)
   const pos=at(ox+r*sin(i*17),12+min(u*74,f*51)*scale,oz+cos(i*7)*r)
   puff(f<.68?1:0,pos.x,pos.y,(33+f*80)*s*scale*min(1,u*6),.92-f*.49)
  }
  for(let i=0;i<9;i++){
   const f=(u+i*.43)%1,point=at(ox+16*sin(i*8),6+14*f,oz+13*cos(i*7))
   puff(1,point.x,point.y,(46+f*18)*s,.81*(1-f))
  }
  if(!opts.calm)flare(core.x,core.y,s*(140+220*min(u,.32)),clamp(1.37-1.26*u,.2,1))
  for(let k=0;k<44;k++){
   const a=k*71.2+j,v=16+32*(1+sin(k*52)),vy=21+38*(1+cos(a*2))
   const point=f=>at(ox+cos(a)*v*f,17+f*(vy-44*f),oz+sin(a)*v*f)
   if(17+u*(vy-44*u)<1)continue
   const p=point(u),b=point(max(0,u-.055))
   line(p.x,p.y,b.x,b.y,k%3?'#ffd485':'#231b16',s*(k%3?1.7:4.4))
  }
 }
 if(!opts.calm&&t<.18)rect(0,0,W,H,'rgba(255,230,167,'+(.29-t*1.6)+')')
}
function merClearance(dx,s){
 const X=W/2,Y=H-110*s,u=10*s,clear=abs(dx)<merMargin
 const offset=clamp(-dx,-15,15)*u
 const ink=clear?'#80ffda':'#ff9063'
 plate(X-258*s,Y-29*s,516*s,58*s)
 for(const sign of [-1,1]){
  const post=X+sign*merPost*u
  line(post,Y-22*s,post,Y+22*s,'#ffd074',2*merCableRadius*u)
 }
 const cx=X+offset,span=avengerHalfSpan*u
 line(cx-span,Y,cx+span,Y,ink,5*s)
 line(cx,Y-12*s,cx,Y+16*s,ink,6*s)
 line(cx-21*s,Y+14*s,cx+21*s,Y+14*s,ink,3*s)
 if(clear)hudText('CLEAR',X-184*s,Y,14*s,ink)
 hudText(abs(dx).toFixed(1)+' m',X+(clear||dx>0?1:-1)*185*s,Y,15*s,ink)
}
function merDraw(){
 const m=meridian,w=merWorld,{world,plane,navy,island,ship,gear}=w
 const crash=m.crash,elapsedCrash=crash?age-crash.t:0
 const z=m.z,start=m.phase==='launch',deck=m.phase==='recover',run=m.phase==='run',caught=m.phase==='caught',s=viewScale
 navy.visible=!run;island.visible=run;gear.visible=!run
 ship.position.y=merDeck(age)-16.92
 for(const ob of [...w.lights,...w.lines])ob.position.y=14.69+ship.position.y
 w.lines.forEach((ob,i)=>{ob.visible=!caught||i+1!==m.wire})
 const above=max(0,alt-merDeck(age))
 w.shade.visible=abs(x)<5&&abs(z)<103&&above<16
 w.shade.position.set(x-.09*above,14.72+ship.position.y,z+.2*above)
 w.shade.material.opacity=.54*clamp(1-above/16,0,1)
 for(let j=0;j<2;j++){
  const wire=w.wire[j],dx=(j?13:-13)-x,dz=(m.hook||70)-z-6.1
  wire.visible=caught;wire.scale.x=Math.hypot(dx,dz)
  wire.position.set(x+dx/2,14.71+ship.position.y,z+6.1+dz/2);wire.rotation.y=-Math.atan2(dz,dx)
 }
 merFormation(m)
 for(const [i,prop] of w.props.entries())prop.rotation.z=time*(caught?10:41)+i
 plane.visible=!crash?.ground
 for(const [i,wing] of w.wings.entries()){
  const side=i?1:-1,part=w.fragments[i]
  part.visible=crash?.side===side&&elapsedCrash<1.55
  wing.visible=crash?.side!==side
  if(part.visible){
   const t=elapsedCrash
   part.position.set(crash.x+side*12*t,crash.y+8*t-18*t*t,crash.z-speed*.31*t)
   part.rotation.set(t*3,side*t*2,side*t*5)
  }
 }
 plane.position.set(x,alt,z)
 plane.rotation.set(start?.045:deck?.048+m.vy*.014:caught?.024:clamp(m.vy*.004,-.12,.14),-roll*(deck?.003:.005),-roll*D,'YXZ')
 camera.fov=deck?46:53;camera.updateProjectionMatrix()
 camera.position.set(x,alt+(deck?8:10)+sin(time*32)*bump,z+(deck?33:29))
 camera.rotation.set(deck?-.154:-.175,-roll*.002,-roll*.004,'YXZ')
 if(crash){
  const t=elapsedCrash
  plane.rotation.set(-min(1,t*.59),-crash.side*t*.21,-roll*D,'YXZ')
  camera.position.set(x-crash.side*min(22,t*14),alt+10+min(38,t*t*16),z+29+min(32,t*16))
  camera.lookAt(x,alt+4,z-3)
 }
 if(start||caught){
  camera.position.set(x+(caught?16:19),alt+5.5,z+(start?age*4-12:10))
  camera.lookAt(x,alt,z-2)
 }
 island.userData.targets.forEach((obj,i)=>{
  const collapse=m.blast?.index===i?dashEase((age-m.blast.t)*1.6):i<m.hits?1:0
  obj.scale.y=1-.92*collapse
 })
 if(run&&m.blast){
  const q=m.blast,t=age-q.t,side=q.index===1?-1:1
  const shake=opts.calm?0:sin(45*t)*max(0,.62-t)*3.5
  camera.position.set(q.x+side*(104+t*12),102+t*10+shake,q.z+161-t*17)
  camera.lookAt(q.x,27+t*6,q.z)
 }
 camera.updateMatrixWorld()
 uni.pos.value.copy(camera.position);uni.tm.value=time;uni.land.value=0;uni.day.value=run?.55:.65;uni.night.value=0;uni.wash.value.w=0;uni.fire.value=0
 uni.hull.value.set(0,0,0,113)
 uni.F.value.set(Math.tan(camera.fov*.5*D)*W/H,Math.tan(camera.fov*.5*D))
 renderer.render(world,camera)
 const mark=(X,Y,Z,r,col,name)=>{
  const a=projectPoint(X,Y,Z),px=clamp(a.x,76*s,W-76*s),py=clamp(a.y,H*.18,H*.81)
  ctx.strokeStyle=col;ctx.lineWidth=2.8*s
  for(const j of [-1,1])for(const k of [-1,1]){
   ctx.beginPath();ctx.moveTo(px+r*j,py+r*k*.18);ctx.lineTo(px+r*j,py+r*k*.53);ctx.lineTo(px+r*j*.7,py+r*k*.53);ctx.stroke()
  }
  const width=(name.length*8+18)*s
  rect(px-width/2,py-r*.53-26*s,width,23*s,'#071b27ef')
  hudText(name,px,py-r*.53-15*s,13*s,col)
 }
 let a,b,risk=false
 if(crash){
  const t=elapsedCrash
  for(let i=0;i<22;i++){
   const f=(i/22+t*.84)%1
   const p=projectPoint(x+crash.side*(2+4*f)+sin(i*34)*f*3,alt+f*(crash.ground?37:16),z+f*18)
   puff(f<.28?1:0,p.x,p.y,s*(11+f*39),min(t*8,1)*(.9-.78*f))
  }
  if(crash.ground){
   const p=projectPoint(x,alt,z),u=age-crash.ground
   for(let i=0;i<18;i++)puff(i%3?1:0,p.x+cos(i*17)*u*205*s,p.y-u*(155+125*sin(i*12))*s,(32+u*110)*s,.94)
   if(!opts.calm)flare(p.x,p.y,236*s,1-u)
  }
  a='WING CLIPPED';b=crash.ground?'Aircraft lost':'Going down';risk=true
 }else if(run){
  for(const [xx,yy,zz] of island.userData.stacks){
   if(m.blast||z<zz+8)continue
   const p=projectPoint(xx,yy,zz),scale=s*clamp(420/(z-zz+31),.15,1.25)
   for(let k=0;k<16;k++){
    const v=(k/16+age*.16+abs(xx)*.1)%1
    puff(0,p.x+v*v*148*scale,p.y-v*170*scale,scale*(11+v*51),.47*(1-v))
   }
  }
  for(const q of m.fires)if(!m.blast&&q&&z>q.z+7){
   const p=projectPoint(q.x,17,q.z),u=age-q.t,r=clamp(22*H/(z-q.z+27),12,173)
   for(let k=0;k<12;k++){
    const v=(k/12+u*.5)%1
    puff(v<.27?1:0,p.x+r*(v*v+.27*cos(5*k)),p.y-4*r*v,r*(.61+v),.83*(1-v))
   }
   if(u<.54&&!opts.calm)flare(p.x,p.y,r*2,.92-u)
  }
  if(m.drop){
   const d=m.drop,q=d.target
   const f=clamp((d.z-z)/(d.z-q.z-48),0,1)
   for(let k of [-1,1]){
    const j=clamp(f+(k===1?-.032:0),0,1)
    const point=u=>projectPoint(mix(d.x+k*1.9,q.x+14*k,u),mix(d.y-2,q.y,u*u),mix(d.z,q.z,u))
    const p=point(j),b=point(max(0,j-.015))
    line(p.x,p.y,b.x,b.y,'#121616',(10-6*j)*s)
    circle(b.x,b.y,(5-3*j)*s,'#99957b')
   }
  }
  if(m.blast)merBlast(m.blast)
  else merFlak(m)
  plate(18*s,110*s,206*s,53*s)
  hudText('POWER    '+Math.round(power*100)+'%',121*s,127*s,14*s)
  rect(35*s,144*s,172*s,6*s,'#646d70')
  rect(35*s,144*s,power*172*s,6*s,'#f7d08b')
  plate(W-230*s,80*s,212*s,62*s)
  hudText('TARGETS    '+m.hits+' / 2',W-124*s,99*s,14*s,'#cde9e3')
  hudText('BOMBS    '+(4-2*m.hits-(m.drop?2:0))+' / 4',W-124*s,123*s,14*s,'#ffd296')
  if(m.gate===1){
   const [range,gap]=merTight,dx=gap-x,left=z-range,clear=abs(dx)<merMargin
   const r=H*merPost/(left+29)
   if(left>42)mark(gap,alt-4,range,max(r,18*s),clear?'#88ffe3':'#ffb455','GAP 2 / 3')
   merClearance(dx,s)
   a='TIGHT GAP   /   '+Math.ceil(left)+' m'
   b=clear?'Hold steady   •   Wings clear':(dx<0?'Left   '+key('left'):'Right   '+key('right'))+'   •   '+(abs(dx)<18?'Tap to centre':'Slow down   '+key('less'))
   risk=!clear&&left<160
  }else if(m.gate<3){
   const [range,gap]=merGaps[m.gate],dx=gap-x,ok=abs(dx)<56
   mark(gap,alt-9,range,min(224*s,max(36*s,H*54/(z-range+31))),ok?'#88ffe3':'#ffcd72','GAP '+(1+m.gate)+' / 3')
   a='BALLOON CABLES   /   '+Math.ceil(z-range)+' m'
   b=abs(dx)<15?'Hold this line':(dx<0?'Left   '+key('left'):'Right   '+key('right'))+'   •   '+Math.round(abs(dx))+' m to centre'
  }else if(m.blast){
   a=m.blast.name.toUpperCase()+' DESTROYED'
   b=m.hits===1?'1 / 2    •    Next, fuel tank on the left':'2 / 2    •    Return to the fleet'
  }else if(m.drop){
   a='TWO AWAY';b=m.drop.target.name+'   •   Hold steady'
  }else{
   const {target,dx,distance,far,near,ready}=merAim(m)
   const aligned=abs(dx)<42
   mark(target.x,target.y,target.z,clamp(H*40/(distance+31),32*s,152*s),ready?'#78ffd9':'#ff5449',target.name.toUpperCase())
   a=ready?'RELEASE NOW    /    '+key('act'):target.name.toUpperCase()+'    /    '+Math.ceil(distance)+' m'
   b=!aligned?(dx<0?'Bank left   '+key('left'):'Bank right   '+key('right'))+'   •   '+Math.round(abs(dx))+' m to centre':ready?'Tap once   •   Two bombs':(age<m.reject?'Too soon   •   ':'Wait for green   •   ')+Math.round(far)+' m'
   if(ready)rect(W*.5-154*s,H*.024+62*s,308*s*clamp((distance-near)/(far-near),0,1),5*s,'#76ffd3')
  }
  if(m.warning){
   const dx=(merGaps[m.gate]?.[1]??30)-x
   risk=merDanger(m)
   a=(risk?'FLAK TRACKING':'CLEAR OF FLAK')+'   /   '+(m.warning.t-age).toFixed(1)+' s'
   if(risk)b=abs(dx)<26?'Climb   '+key('up')+'   or dive   '+key('down')+'   until clear':'Bank '+(dx<0?'left   '+key('left'):'right   '+key('right'))+' or climb   '+key('up')
  }
  if(m.flash>age){
   a=m.hurt+' HIT';risk=true
   if(!opts.calm)rect(0,0,W,H,'rgba(142,29,4,'+max(0,(m.flash-age-.36)*.61)+')')
  }
 }else if(deck){
  const r=merApproach(m)
  merInstruments(m)
  mark(0,16,65,clamp(H*12/(z-34),23*s,120*s),r.centred?'#82ffcf':'#ffdb80','WIRES')
  a=!r.safe?(speed>90?'SLOW   /   '+key('less'):'ADD POWER   /   '+key('more')):'FINAL   /   '+max(0,Math.ceil(z-70))+' m'
  if(r.safe&&abs(r.error)>(z<220?2:4))a=r.error>0?'HIGH   /   TAP '+key('down'):'LOW   /   TAP '+key('up')
  if(r.sink>5.25&&z<215)a='EASE BACK   /   '+key('up')
  b=abs(x)<6?'Centred   •   Level the wings':(x<0?'Right   '+key('right'):'Left   '+key('left'))+'   •   '+Math.ceil(abs(x))+' m to centre'
  risk=!r.safe||z<240&&(!r.centred||abs(r.error)>4||r.sink>5.25)
 }else{
  a=start?'HMS ILLUSTRIOUS    /    SUMATRA':'HOOK ENGAGED    /    WIRE '+m.wire
  b=start?'Sub-Lieutenant Joe Phillips    •    854 NAS':'Welcome back, Phillips'
 }
 meter(18*s,18*s,206*s,'AVENGER',1-damage,damage>.5?'#ff6955':'#8edccc')
 plate(18*s,76*s,206*s,32*s)
 hudText(Math.round(speed)+' KT    /    '+Math.round((deck?max(0,alt-merDeck(age)):alt)/.305)+(deck?' FT AGL':' FT'),121*s,92*s,14*s)
 plate(W-230*s,18*s,212*s,60*s)
 hudText('MERIDIAN',W-124*s,37*s,16*s,'#ffd296')
 hudText(run?'PALEMBANG':deck||caught?'RECOVERY':'LAUNCH',W-124*s,61*s,13*s)
 advisory(a,b,risk)
 plate(W/2-335*s,H-63*s,670*s,42*s)
 hudText(crash?'GAP 2    /    BALLOON CABLE':caught?'WHEELS DOWN    /    DECK CREW STANDING BY':key('left')+' / '+key('right')+'   Steer     '+key('up')+' / '+key('down')+'   Height     '+key('less')+' / '+key('more')+'   Power'+(run?'     '+key('act')+'   Drop pair':''),W/2,H-42*s,15*s)
}

const crews=[
 ['Eugene Esmonde †','William Williams †','William Clinton †'],
 ['Brian Rose','Edgar Lee','Ambrose Johnson †'],
 ['Charles Kingsmill','Reginald Samples','Donald Bunce'],
 ['John Thompson †','Robert Parkinson †','Ernest Topping / Tapping * †'],
 ['Ralph Wood †','Eric Fuller-Wright †','Henry Wheeler †'],
 ['Peter Bligh †','William / David Robert Beynon * †','William Smith †']]
function words(text,x,y,w,size,col){
 let rows=[],row='';ctx.font=size+'px Georgia'
 for(let s of text.split(' ')){if(ctx.measureText(row+' '+s).width>w){rows.push(row);row=''}row+=(row?' ':'')+s}rows.push(row)
 for(let i=0;i<rows.length;i++)label(rows[i],x,y+(i-(rows.length-1)/2)*size*1.38,size,col)
}
function memorial(){
 if(mode==='water'||age<7){world();rect(0,0,W,H,'rgba(104,116,119,'+min(.94,age*.21)+')');if(mode==='water')return}
 else rect(0,0,W,H,'#080b0d')
 let s=viewScale,x=W/2,y=H/2
 ctx.save()
 if(age<7){
 rect(0,0,W,H,'#11181bbd');label('Eighteen',x,y-32*s,62*s,'#fff')
 label('Thirteen were lost. Five were rescued.',x,y+43*s,25*s)
 }else if(age<31){
 let j=Math.floor((age-7)/12)
 label('12  FEBRUARY  1942      /      '+(j?'SECOND':'FIRST')+' SUB-FLIGHT',x,y-244*s,16*s,brass,'monospace')
 for(let a=0;a<3;a++)label(['Pilot','Observer','Air gunner'][a],x+(a-1)*375*s,y-156*s,19*s,brass)
 for(let k=0;k<3;k++)for(let a=0;a<3;a++)label(crews[k+j*3][a],x+(a-1)*375*s,y+(k-1)*85*s,(crews[k+j*3][a].length>28?21:25)*s,'#eee')
 label('†   Lost in the Channel Dash',x,y+178*s,19*s)
 if(j)label('*   The records differ on these names.',x,y+220*s,17*s)
 }else if(age<39){
 label('Lieutenant Commander Eugene Esmonde',x,y-32*s,38*s,'#fff')
 label('Victoria Cross, posthumous',x,y+38*s,24*s,ivory)
 }else{
 label('S U B - L I E U T E N A N T',x,y-152*s,17*s,brass)
 label('Robert Laurens Parkinson',x,y-69*s,53*s,'white')
 label('Royal Navy   ·   825 Naval Air Squadron   ·   Aged 21',x,y+4*s,22*s)
 label('Mentioned in Despatches, posthumously',x,y+59*s,23*s)
 label('Lee-on-Solent Memorial   ·   Bay 3, Panel 1',x,y+158*s,19*s,brass)
 }
 ctx.restore()
}
// The engine is a bank of detuned oscillators, with a filtered noise loop for wind.
let ac,master,engine,wind,noiseBuffer,osc=[]
function audioStart(){
 if(ac){ac.resume();return}
 try{
 ac=new (window.AudioContext||window.webkitAudioContext)()
 master=ac.createGain();master.gain.value=0;master.connect(ac.destination)
 engine=ac.createGain();engine.connect(master);wind=ac.createGain();wind.connect(master)
 for(let i=0;i<4;i++){let a=ac.createOscillator(),g=ac.createGain();a.type=i===2?'triangle':'sine';g.gain.value=.32/(1+i*.5);a.connect(g);g.connect(engine);osc.push(a);a.start()}
 noiseBuffer=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
 let data=noiseBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 let a=ac.createBufferSource(),b=ac.createBiquadFilter();b.frequency.value=730;a.buffer=noiseBuffer;a.loop=true;a.connect(b);b.connect(wind);a.start()
 }catch{ac=null}
}
function sound(){
 if(!ac)return
 let t=ac.currentTime,on=opts.sound&&['flight','film','epilogue','water'].includes(mode),rpm=mode==='flight'?power:mode==='film'&&filmPart()>=11?.65:.13
 const stutter=mode==='flight'&&arcade&&!fall&&!forming&&!timing?clamp(1-(age-lastHurt)/.86,0,1)*(.69+.3*sin(36*(age-lastHurt))):0
 rpm*=1-.66*stutter
 const narration=mode==='film'&&briefAudio&&age<prologue.scenes[take][5]+.29
 master.gain.setTargetAtTime(on?(narration?.215:.41):0,t,.075)
 wind.gain.setTargetAtTime(mode==='flight'&&dash?.ending?.t>4?(.20+.115*(.5+.5*sin(dash.ending.t*2.17)))*(seaCue(dash.ending.t)?.58:1):mode==='water'?max(0,.65-age*.2):mode==='epilogue'?.215:.19+rpm*.17,t,.18)
 engine.gain.setTargetAtTime(fall||dash?.ending?0:mode==='flight'?(.32+rpm*.53)*(1-.6*stutter):mode==='film'?(filmPart()>=11?.42:filmPart()>=9?.17:.006):0,t,.06)
 osc.forEach((o,i)=>o.frequency.setTargetAtTime((32+rpm*46+sin(t*8)*.76-(damage>.35&&sin(t*13)>.79?12:0))*[1,1.033,2,3.52][i],t,.036))
}
function burst(len,vol,pan=0,delay=.17){
 if(!ac||!opts.sound)return
 let a=ac.createBufferSource(),g=ac.createGain(),b=ac.createBiquadFilter(),p=ac.createStereoPanner(),t=ac.currentTime+delay
 a.buffer=noiseBuffer;p.pan.value=pan;b.frequency.value=len>.3?178:2050
 g.gain.setValueAtTime(vol*3,t);g.gain.exponentialRampToValueAtTime(.001,t+len)
 a.connect(b);b.connect(p);p.connect(g);g.connect(master);a.start(t);a.stop(t+len)
}
function impact(){bump=.47;burst(.23,.63,0,0);burst(.83,.72,0,.04)}
function clickSound(){burst(.065,.27,0,0)}
function draw(){
 ctx.clearRect(0,0,W,H)
 if(mode==='film')cinema()
 if(['epilogue','water'].includes(mode))memorial()
 if(mode==='flight'&&meridian){merDraw();return}
 if(mode==='flight'&&dash){dashSea();if(!dash.ending){air();flightEffects();if(dash.inside)cockpit()}dashHUD();return}
 if(mode==='flight'){world();if(!forming&&!timing){air();flightEffects()}else if(timing)timingFX();if(level&&arcade&&!fall){if(!flyby())cockpit();brestHUD();hitFlash();return}if(!(timing&&beat.result==='hit'&&beat.wait>.21))cockpit();if(forming)formationHUD();else if(timing)timingHUD();else if(arcade||fall){strikeHUD();if(!fall)hitFlash()}else{if(!encounter||encounter.resolved)overlay();storyInstruments()}}
}
let last=performance.now(),benchmark=[]
function tick(now){
 let dt=min(.2,(now-last)/1000);last=now
 if(!pausedTest){
 gamepad()
 if(['flight','film','epilogue','water'].includes(mode)){
 if(mode==='film'||mode==='epilogue'||mode==='water')update(dt)
 else {
 const fast=nav()&&st!==2&&pressed('more')&&abs(diff(course[leg],heading))<8&&stageTime/course.length-elapsed>4
 for(let t=dt*(fast?4:1);t>0&&mode==='flight';t-=.02)update(min(.02,t))
 }
 if(['flight','film','epilogue','water'].includes(mode))draw()
 if(mode==='flight'&&benchmark.length<45){
  benchmark.push(dt)
  if(benchmark.length===45){let v=benchmark.slice(8).sort((a,b)=>a-b)[18];autoQuality=v>.029?'low':v<.019?'high':'medium';resize()}
 }
 }
 sound()
 }
 requestAnimationFrame(tick)
}
resize();home();requestAnimationFrame(tick)

webScene(0)
