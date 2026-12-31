(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zd=0,iu=1,kd=2;var rr=1,Hd=2,qr=3,Fs=0,Un=1,Ze=2,Gi=0,Yr=1,Zr=2,su=3,ru=4,Vd=5;var or=100,Gd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,Jd=202,Kd=203,ou=204,au=205,$d=206,jd=207,Qd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,xl=0,vl=1,_l=2,Or=3,yl=4,Ml=5,bl=6,Sl=7,lu=0,op=1,ap=2,ai=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7;var gu=300,Bs=301,ar=302,Yl=303,Zl=304,$o=306,zr=1e3,Bi=1001,El=1002,fn=1003,lp=1004;var jo=1005;var dn=1006,Jl=1007;var Pi=1008;var Kn=1009,xu=1010,vu=1011,Jr=1012,Kl=1013,li=1014,$n=1015,Wn=1016,$l=1017,jl=1018,Kr=1020,_u=35902,yu=35899,Mu=1021,bu=1022,vi=1023,Oi=1026,Os=1027,$r=1028,Ql=1029,zs=1030,tc=1031;var ec=1033,Qo=33776,ta=33777,ea=33778,na=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37488,hc=37489,ia=37490,uc=37491,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,vc=37814,_c=37815,yc=37816,Mc=37817,bc=37818,Sc=37819,Ec=37820,wc=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,sa=36285,Ic=36286;var Co=2300,wl=2301,ml=2302,Zh=2303,Jh=2400,Kh=2401,$h=2402;var cp=3200;var Lc=0,hp=1,os="",An="srgb",Po="srgb-linear",Io="linear",Ne="srgb";var gl=7680;var up=519,fp=512,dp=513,pp=514,Dc=515,mp=516,gp=517,Nc=518,xp=519,vp=35044,Su=35048;var Eu="300 es",Ri=2e3,kr=2001;function T0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function A0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){let n=Lo("canvas");return n.style.display="block",n}var pd={},Hr=null;function wu(...n){let t="THREE."+n.shift();Hr?Hr("log",t,...n):console.log(t,...n)}function yp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=yp(n);let t="THREE."+n.shift();if(Hr)Hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=yp(n);let t="THREE."+n.shift();if(Hr)Hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function tr(...n){let t=n.join(" ");t in pd||(pd[t]=!0,ie(...n))}function Mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bp={[xl]:vl,[_l]:bl,[yl]:Sl,[Or]:Ml,[vl]:xl,[bl]:_l,[Sl]:yl,[Ml]:Or},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wh=Math.PI/180,Do=180/Math.PI;function ra(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function R0(n,t){return(n%t+t)%t}function Th(n,t,e){return(1-e)*n+e*t}function bo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Pu=class Pu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pu.prototype.isVector2=!0;var Yt=Pu,Zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,a=Math.sin(a*M)/A,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+v*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Iu=class Iu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Iu.prototype.isVector3=!0;var H=Iu,Ah=new H,md=new Zn,Lu=class Lu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],A=s[4],y=s[7],S=s[2],w=s[5],C=s[8];return r[0]=o*v+a*M+l*S,r[3]=o*m+a*A+l*w,r[6]=o*p+a*y+l*C,r[1]=c*v+h*M+u*S,r[4]=c*m+h*A+u*w,r[7]=c*p+h*y+u*C,r[2]=f*v+d*M+g*S,r[5]=f*m+d*A+g*w,r[8]=f*p+d*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(t,e)),this}rotate(t){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-t)),this}translate(t,e){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lu.prototype.isMatrix3=!0;var ce=Lu,Rh=new ce,gd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){let n={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Po]:{primaries:t,whitePoint:i,transfer:Io,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var be=C0();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Sr===void 0&&(Sr=Lo("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},P0=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var I0=0,Ph=new H,Gn=class n extends zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=dn,o=Pi,a=vi,l=Kn,c=n.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ra(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=gu;Gn.DEFAULT_ANISOTROPY=1;var Du=class Du{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,y=(d+1)/2,S=(p+1)/2,w=(h+f)/4,C=(u+v)/4,_=(g+m)/4;return A>y&&A>S?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=w/i,r=C/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=_/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Du.prototype.isVector4=!0;var He=Du,Al=class extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Gn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},No=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ql=class ql{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L0,t,D0)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),bs.crossVectors(i,ni),bs.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),bs.crossVectors(i,ni)),bs.normalize(),Ya.crossVectors(ni,bs),s[0]=bs.x,s[4]=Ya.x,s[8]=ni.x,s[1]=bs.y,s[5]=Ya.y,s[9]=ni.y,s[2]=bs.z,s[6]=Ya.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],A=i[7],y=i[11],S=i[15],w=s[0],C=s[4],_=s[8],T=s[12],I=s[1],F=s[5],B=s[9],L=s[13],P=s[2],U=s[6],V=s[10],X=s[14],tt=s[3],j=s[7],K=s[11],et=s[15];return r[0]=o*w+a*I+l*P+c*tt,r[4]=o*C+a*F+l*U+c*j,r[8]=o*_+a*B+l*V+c*K,r[12]=o*T+a*L+l*X+c*et,r[1]=h*w+u*I+f*P+d*tt,r[5]=h*C+u*F+f*U+d*j,r[9]=h*_+u*B+f*V+d*K,r[13]=h*T+u*L+f*X+d*et,r[2]=g*w+v*I+m*P+p*tt,r[6]=g*C+v*F+m*U+p*j,r[10]=g*_+v*B+m*V+p*K,r[14]=g*T+v*L+m*X+p*et,r[3]=M*w+A*I+y*P+S*tt,r[7]=M*C+A*F+y*U+S*j,r[11]=M*_+A*B+y*V+S*K,r[15]=M*T+A*L+y*X+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15],M=l*d-c*f,A=a*d-c*u,y=a*f-l*u,S=o*d-c*h,w=o*f-l*h,C=o*u-a*h;return e*(v*M-m*A+p*y)-i*(g*M-m*S+p*w)+s*(g*A-v*S+p*C)-r*(g*y-v*w+m*C)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=e*a-i*o,A=e*l-s*o,y=e*c-r*o,S=i*l-s*a,w=i*c-r*a,C=s*c-r*l,_=h*v-u*g,T=h*m-f*g,I=h*p-d*g,F=u*m-f*v,B=u*p-d*v,L=f*p-d*m,P=M*L-A*B+y*F+S*I-w*T+C*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(a*L-l*B+c*F)*U,t[1]=(s*B-i*L-r*F)*U,t[2]=(v*C-m*w+p*S)*U,t[3]=(f*w-u*C-d*S)*U,t[4]=(l*I-o*L-c*T)*U,t[5]=(e*L-s*I+r*T)*U,t[6]=(m*y-g*C-p*A)*U,t[7]=(h*C-f*y+d*A)*U,t[8]=(o*B-a*I+c*_)*U,t[9]=(i*I-e*B-r*_)*U,t[10]=(g*w-v*y+p*M)*U,t[11]=(u*y-h*w-d*M)*U,t[12]=(a*T-o*F-l*_)*U,t[13]=(e*F-i*T+s*_)*U,t[14]=(v*A-g*S-m*M)*U,t[15]=(h*S-u*A+f*M)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,A=l*h,y=l*u,S=i.x,w=i.y,C=i.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(g-A)*S,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+A)*C,s[9]=(m-M)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Er.set(s[0],s[1],s[2]).length(),a=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);let c=1/o,h=1/a,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Ri)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Ri)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ql.prototype.isMatrix4=!0;var he=ql,Er=new H,wi=new he,L0=new H(0,0,0),D0=new H(1,1,1),bs=new H,Ya=new H,ni=new H,vd=new he,_d=new Zn,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N0=0,yd=new H,wr=new Zn,Ji=new he,Za=new H,So=new H,U0=new H,F0=new Zn,Md=new H(1,0,0),bd=new H(0,1,0),Sd=new H(0,0,1),Ed={type:"added"},B0={type:"removed"},Tr={type:"childadded",child:null},Ih={type:"childremoved",child:null},gn=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new gi,i=new Zn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ce}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(So,Za,this.up):Ji.lookAt(Za,So,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ji),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,U0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,F0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new H(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ts;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Lh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=R0(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=Sp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return be.workingToColorSpace(zn.copy(this),t),Math.round(ye(zn.r*255,0,255))*65536+Math.round(ye(zn.g*255,0,255))*256+Math.round(ye(zn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(zn.copy(this),e);let i=zn.r,s=zn.g,r=zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=An){be.workingToColorSpace(zn.copy(this),t);let e=zn.r,i=zn.g,s=zn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(Ja);let i=Th(Ss.h,Ja.h,e),s=Th(Ss.s,Ja.s,e),r=Th(Ss.l,Ja.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ae;ae.NAMES=Sp;var Fo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var er=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new H,Ki=new H,Dh=new H,$i=new H,Ar=new H,Rr=new H,wd=new H,Nh=new H,Uh=new H,Fh=new H,Bh=new He,Oh=new He,zh=new He,As=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ti.subVectors(s,e),Ki.subVectors(i,e),Dh.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(Ki),l=Ti.dot(Dh),c=Ki.dot(Ki),h=Ki.dot(Dh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Bh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),Ki.subVectors(t,e),Ti.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ti.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),Nh.subVectors(t,i);let l=Ar.dot(Nh),c=Rr.dot(Nh);if(l<=0&&c<=0)return e.copy(i);Uh.subVectors(t,s);let h=Ar.dot(Uh),u=Rr.dot(Uh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ar,o);Fh.subVectors(t,r);let d=Ar.dot(Fh),g=Rr.dot(Fh);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Rr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wd.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(wd,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),$a.subVectors(this.max,Eo),Cr.subVectors(t.a,Eo),Pr.subVectors(t.b,Eo),Ir.subVectors(t.c,Eo),Es.subVectors(Pr,Cr),ws.subVectors(Ir,Pr),Ks.subVectors(Cr,Ir);let e=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-Ks.z,Ks.y,Es.z,0,-Es.x,ws.z,0,-ws.x,Ks.z,0,-Ks.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-Ks.y,Ks.x,0];return!kh(e,Cr,Pr,Ir,$a)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,Cr,Pr,Ir,$a))?!1:(ja.crossVectors(Es,ws),e=[ja.x,ja.y,ja.z],kh(e,Cr,Pr,Ir,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new H,new H,new H,new H,new H,new H,new H,new H],Ai=new H,Ka=new ki,Cr=new H,Pr=new H,Ir=new H,Es=new H,ws=new H,Ks=new H,Eo=new H,$a=new H,ja=new H,$s=new H;function kh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new H,Qa=new Yt,z0=0,Qe=class extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vp,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array),s=Yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),i=Yn(i,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},k0=new ki,wo=new H,Hh=new H,ns=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):k0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Hh)),this.expandByPoint(wo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},H0=0,mi=new he,Vh=new gn,Lr=new H,ii=new ki,To=new ki,Tn=new H,Se=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?Oo:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ii.min,To.min),ii.expandByPoint(Tn),Tn.addVectors(ii.max,To.max),ii.expandByPoint(Tn)):(ii.expandByPoint(To.min),ii.expandByPoint(To.max))}ii.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tn.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),Tn.add(Lr)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new H,l[_]=new H;let c=new H,h=new H,u=new H,f=new Yt,d=new Yt,g=new Yt,v=new H,m=new H;function p(_,T,I){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,I),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(F),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(F),a[_].add(v),a[T].add(v),a[I].add(v),l[_].add(m),l[T].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,T=M.length;_<T;++_){let I=M[_],F=I.start,B=I.count;for(let L=F,P=F+B;L<P;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let A=new H,y=new H,S=new H,w=new H;function C(_){S.fromBufferAttribute(s,_),w.copy(S);let T=a[_];A.copy(T),A.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(w,T);let F=y.dot(l[_])<0?-1:1;o.setXYZW(_,A.x,A.y,A.z,F)}for(let _=0,T=M.length;_<T;++_){let I=M[_],F=I.start,B=I.count;for(let L=F,P=F+B;L<P;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Qe(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new H,V0=new H,G0=new ce,si=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gh.subVectors(i,e).cross(V0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||G0.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},W0=0,is=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=Yr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new H,Wh=new H,tl=new H,el=new H,zo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wh.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),el.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tl),a=el.dot(this.direction),l=-el.dot(tl),c=el.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(tl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,p=i.x-o.x,M=i.y-o.y,A=i.z-o.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(h),C,_,T,I,F,B,L,P,U,V,X,tt;if(y>=S&&y>=w?(T=l,B=u,U=g,tt=p,l>=0?(C=c,_=h,I=f,F=d,L=v,P=m,V=M,X=A):(C=h,_=c,I=d,F=f,L=m,P=v,V=A,X=M)):S>=w?(T=c,B=f,U=v,tt=M,c>=0?(C=h,_=l,I=d,F=u,L=m,P=g,V=A,X=p):(C=l,_=h,I=u,F=d,L=g,P=m,V=p,X=A)):(T=h,B=d,U=m,tt=A,h>=0?(C=l,_=c,I=u,F=f,L=g,P=v,V=p,X=M):(C=c,_=l,I=f,F=u,L=v,P=g,V=M,X=p)),T===0)return null;let j=C/T,K=_/T,et=1/T,Lt=I-j*B,vt=F-K*B,ue=L-j*U,fe=P-K*U,le=V-j*tt,nt=X-K*tt,b=le*fe-nt*ue,k=Lt*nt-vt*le,W=ue*vt-fe*Lt;if(s){if(b<0||k<0||W<0)return null}else if((b<0||k<0||W<0)&&(b>0||k>0||W>0))return null;let q=b+k+W;if(q===0)return null;let ht=et*(b*B+k*U+W*tt);return(q>0?ht<0:ht>0)?null:this.at(ht/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new he,js=new zo,nl=new ns,Ad=new H,il=new H,sl=new H,rl=new H,Xh=new H,ol=new H,Rd=new H,al=new H,we=class extends gn{constructor(t=new Se,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xh.fromBufferAttribute(u,t),o?ol.addScaledVector(Xh,h):ol.addScaledVector(Xh.sub(e),h))}e.add(ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(nl.containsPoint(js.origin)===!1&&(js.intersectSphere(nl,Ad)===null||js.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),js.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,S=A;y<S;y+=3){let w=a.getX(y),C=a.getX(y+1),_=a.getX(y+2);s=ll(this,p,t,i,c,h,u,w,C,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),A=a.getX(m+1),y=a.getX(m+2);s=ll(this,o,t,i,c,h,u,M,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,S=A;y<S;y+=3){let w=y,C=y+1,_=y+2;s=ll(this,p,t,i,c,h,u,w,C,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=m,A=m+1,y=m+2;s=ll(this,o,t,i,c,h,u,M,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function X0(n,t,e,i,s,r,o,a){let l;if(t.side===Un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fs,a),l===null)return null;al.copy(a),al.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:n}}function ll(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,il),n.getVertexPosition(l,sl),n.getVertexPosition(c,rl);let h=X0(n,t,e,i,il,sl,rl,Rd);if(h){let u=new H;As.getBarycoord(Rd,il,sl,rl,u),s&&(h.uv=As.getInterpolatedAttribute(s,a,l,c,u,new Yt)),r&&(h.uv1=As.getInterpolatedAttribute(r,a,l,c,u,new Yt)),o&&(h.normal=As.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};As.getNormal(il,sl,rl,f.normal),h.face=f,h.barycoord=u}return h}var Rs=class extends Gn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=fn,h=fn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new he,Cd=new he,cl=[],Pd=new ki,q0=new he,Ao=new we,Ro=new ns,xi=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Pd.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Ro.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),t.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Cd.multiplyMatrices(i,Dr),Ao.matrixWorld=Cd,Ao.raycast(t,cl);for(let o=0,a=cl.length;o<a;o++){let l=cl[o];l.instanceId=r,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,$r,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new ns,Y0=new Yt(.5,.5),hl=new H,Cs=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],A=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-g,S-M).normalize(),s[1].setComponents(c+o,d+h,p+g,S+M).normalize(),s[2].setComponents(c+a,d+u,p+v,S+A).normalize(),s[3].setComponents(c-a,d-u,p-v,S-A).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,S-y).normalize(),e===Ri)s[5].setComponents(c+l,d+f,p+m,S+y).normalize();else if(e===kr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=Y0.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cl=class extends is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Id=new he,jh=new zo,ul=new ns,fl=new H,ko=class extends gn{constructor(t=new Se,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Id.copy(s).invert(),jh.copy(t.ray).applyMatrix4(Id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);fl.fromBufferAttribute(u,m),Ld(fl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)fl.fromBufferAttribute(u,g),Ld(fl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ld(n,t,e,i,s,r,o){let a=jh.distanceSqToPoint(n);if(a<e){let l=new H;jh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends Gn{constructor(t=[],e=Bs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ps=class extends Gn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Gn{constructor(t,e,i=li,s,r,o,a=fn,l=fn,c,h=Oi,u=1){if(h!==Oi&&h!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pl=class extends Hi{constructor(t,e=li,i=Bs,s,r,o=fn,a=fn,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vo=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(v,m,p,M,A,y,S,w,C,_,T){let I=y/C,F=S/_,B=y/2,L=S/2,P=w/2,U=C+1,V=_+1,X=0,tt=0,j=new H;for(let K=0;K<V;K++){let et=K*F-L;for(let Lt=0;Lt<U;Lt++){let vt=Lt*I-B;j[v]=vt*M,j[m]=et*A,j[p]=P,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(Lt/C),u.push(1-K/_),X+=1}}for(let K=0;K<_;K++)for(let et=0;et<C;et++){let Lt=f+et+U*K,vt=f+et+U*(K+1),ue=f+(et+1)+U*(K+1),fe=f+(et+1)+U*K;l.push(Lt,vt,fe),l.push(vt,ue,fe),tt+=6}a.addGroup(d,tt,T),d+=tt,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Go=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;M(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function M(){let y=new H,S=new H,w=0,C=(e-t)/i;for(let _=0;_<=r;_++){let T=[],I=_/r,F=I*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,P=L*l+a,U=Math.sin(P),V=Math.cos(P);S.x=F*U,S.y=-I*i+m,S.z=F*V,u.push(S.x,S.y,S.z),y.set(U,C,V).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-I),T.push(g++)}v.push(T)}for(let _=0;_<s;_++)for(let T=0;T<r;T++){let I=v[T][_],F=v[T+1][_],B=v[T+1][_+1],L=v[T][_+1];(t>0||T!==0)&&(h.push(I,F,L),w+=3),(e>0||T!==r-1)&&(h.push(F,B,L),w+=3)}c.addGroup(p,w,0),p+=w}function A(y){let S=g,w=new Yt,C=new H,_=0,T=y===!0?t:e,I=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let P=B/s*l+a,U=Math.cos(P),V=Math.sin(P);C.x=T*V,C.y=m*I,C.z=T*U,u.push(C.x,C.y,C.z),f.push(0,I,0),w.x=U*.5+.5,w.y=V*.5*I+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){let L=S+B,P=F+B;y===!0?h.push(P,P+1,L):h.push(P+1,P,L),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class n extends ss{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Il=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let A=new H,y=new H,S=new H;for(let w=0;w<e.length;w+=3)d(e[w+0],A),d(e[w+1],y),d(e[w+2],S),l(A,y,S,M)}function l(M,A,y,S){let w=S+1,C=[];for(let _=0;_<=w;_++){C[_]=[];let T=M.clone().lerp(y,_/w),I=A.clone().lerp(y,_/w),F=w-_;for(let B=0;B<=F;B++)B===0&&_===w?C[_][B]=T:C[_][B]=T.clone().lerp(I,B/F)}for(let _=0;_<w;_++)for(let T=0;T<2*(w-_)-1;T++){let I=Math.floor(T/2);T%2===0?(f(C[_][I+1]),f(C[_+1][I]),f(C[_][I])):(f(C[_][I+1]),f(C[_+1][I+1]),f(C[_+1][I]))}}function c(M){let A=new H;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(M),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let M=new H;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let y=m(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(y,1-S)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let A=o[M+0],y=o[M+2],S=o[M+4],w=Math.max(A,y,S),C=Math.min(A,y,S);w>.9&&C<.1&&(A<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,A){let y=M*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function g(){let M=new H,A=new H,y=new H,S=new H,w=new Yt,C=new Yt,_=new Yt;for(let T=0,I=0;T<r.length;T+=9,I+=6){M.set(r[T+0],r[T+1],r[T+2]),A.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(o[I+0],o[I+1]),C.set(o[I+2],o[I+3]),_.set(o[I+4],o[I+5]),S.copy(M).add(A).add(y).divideScalar(3);let F=m(S);v(w,I+0,M,F),v(C,I+2,A,F),v(_,I+4,y,F)}}function v(M,A,y,S){S<0&&M.x===1&&(o[A]=M.x-1),y.x===0&&y.z===0&&(o[A]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Xo=class n extends Il{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},nr=class n extends Se{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new H,f=new Yt,d=new H,g=new H,v=new H,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){let A=i+M*h*s,y=Math.sin(A),S=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*S,o.push(u.x,u.y,u.z),f.x=M/e,f.y=w/(t.length-1),a.push(f.x,f.y);let C=l[3*w+0]*y,_=l[3*w+1],T=l[3*w+0]*S;c.push(C,_,T)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let y=A+M*t.length,S=y,w=y+t.length,C=y+t.length+1,_=y+1;r.push(S,w,_),r.push(C,_,w)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var rs=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let A=0;A<c;A++){let y=A*u-r;g.push(y,-M,0),v.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let A=M+c*p,y=M+c*(p+1),S=M+1+c*(p+1),w=M+1+c*p;d.push(A,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vi=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],A=p/i,y=o+A*a,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),C=0;p===0&&o===0?C=.5/e:p===i&&l===Math.PI&&(C=-.5/e);for(let _=0;_<=e;_++){let T=_/e,I=s+T*r;u.x=-w*Math.cos(I),u.y=S,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+C,1-A),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let A=h[p][M+1],y=h[p][M],S=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(A,y,w),(p!==i-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new H,d=new H,g=new H;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,A=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(p,M,y),l.push(M,A,y)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Dd(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Z0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Ep={clone:lr,merge:kn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new he().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ll=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ls=class extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ir=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-i;break;case $h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,l=2*i-e;break;case $h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,A=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[c+S]+A*o[l+S]+y*o[u+S];return r}},Ul=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Fl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bl=class extends Ds{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=d*f+g*2,M=u[p],A=u[p+1],y=t*f+g*2,S=h[y],w=h[y+1],C=j0(i,e,M,S,s);r[g]=wp(C,v,A,w,m)}return r}};function wp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function j0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=wp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=$0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),qh(t.settings)&&(i.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;qh(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&A0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,qh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=wl;var Ns=class extends oi{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Co;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var zl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="number";var kl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends oi{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Co;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Vl,Gl=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yo=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new he,Ud=new H,Fd=new H,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new H,pl=new Zn,Fi=new H,sr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(dl,pl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new H,Bd=new Yt,Od=new Yt,Rn=class extends sr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,Od),e.subVectors(Od,Bd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Zo{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Do*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Jo=class extends Wr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Xr=class extends sr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Zo{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,Fr=1,Wl=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Au="\\[\\]\\.:\\/",Q0=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",tg="[^"+Au.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",Ru),ng=/(WCOD+)?/.source.replace("WCOD",tg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),rg=new RegExp("^"+eg+ng+ig+sg+"$"),og=["material","materials","bones","map"],eu=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(t){let e=rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);og.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=eu;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Nu=class Nu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Nu.prototype.isMatrix2=!0;var nu=Nu;function Cu(n,t,e,i){let s=ag(i);switch(e){case Mu:return n*t;case $r:return n*t/s.components*s.byteLength;case Ql:return n*t/s.components*s.byteLength;case zs:return n*t*2/s.components*s.byteLength;case tc:return n*t*2/s.components*s.byteLength;case bu:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case ec:return n*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(n,8)*Math.max(t,8)/2;case oc:case ac:case cc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lc:case ia:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sa:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(n){switch(n){case Kn:case xu:return{byteLength:1,components:1};case Jr:case vu:case Wn:return{byteLength:2,components:1};case $l:case jl:return{byteLength:2,components:4};case li:case Kl:case $n:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function pg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,ax=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,dx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,px=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bv=`#define PHONG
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
}`,Ov=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,zv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Hv=`#define TOON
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
}`,Vv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Gv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:vg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:Mg,aomap_pars_fragment:bg,batching_pars_vertex:Sg,batching_vertex:Eg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ng,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Bg,common:Og,cube_uv_reflection_fragment:zg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Vg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:ax,envmap_vertex:$g,fog_vertex:jg,fog_pars_vertex:Qg,fog_fragment:tx,fog_pars_fragment:ex,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:Mx,map_fragment:bx,map_pars_fragment:Sx,map_particle_fragment:Ex,map_particle_pars_fragment:wx,metalnessmap_fragment:Tx,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Px,morphtarget_pars_vertex:Ix,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Bx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Vx,opaque_fragment:Gx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:jx,shadowmap_vertex:Qx,shadowmask_pars_fragment:tv,skinbase_vertex:ev,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:ov,tonemapping_fragment:av,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:fv,uv_vertex:dv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:xv,backgroundCube_frag:vv,cube_vert:_v,cube_frag:yv,depth_vert:Mv,depth_frag:bv,distance_vert:Sv,distance_frag:Ev,equirect_vert:wv,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Pv,meshlambert_vert:Iv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Nv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:Bv,meshphong_frag:Ov,meshphysical_vert:zv,meshphysical_frag:kv,meshtoon_vert:Hv,meshtoon_frag:Vv,points_vert:Gv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},Tt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:kn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:kn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:kn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:kn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:kn([Tt.points,Tt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:kn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:kn([Tt.common,Tt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:kn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:kn([Tt.sprite,Tt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:kn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:kn([Tt.lights,Tt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Uc={r:0,b:0,g:0},Jv=new he,Jp=new ce;Jp.set(-1,0,0,0,1,0,0,0,1);function Kv(n,t,e,i,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let y=M.backgroundBlurriness>0;A=t.get(A,y)}return A}function g(M){let A=!1,y=d(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),A=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,A){let y=d(A);y&&(y.isCubeTexture||y.mapping===$o)?(c===void 0&&(c=new we(new ri(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:lr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=be.getTransfer(y.colorSpace)!==Ne,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new rs(2,2),new xn({name:"BackgroundMaterial",uniforms:lr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=be.getTransfer(y.colorSpace)!==Ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,A){M.getRGB(Uc,Tu(n)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:v,dispose:p}}function $v(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(F,B,L,P,U){let V=!1,X=u(F,P,L,B);r!==X&&(r=X,c(r.object)),V=d(F,P,L,U),V&&g(F,P,L,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(F,B,L,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,B,L,P){let U=P.wireframe===!0,V=i[B.id];V===void 0&&(V={},i[B.id]=V);let X=F.isInstancedMesh===!0?F.id:0,tt=V[X];tt===void 0&&(tt={},V[X]=tt);let j=tt[L.id];j===void 0&&(j={},tt[L.id]=j);let K=j[U];return K===void 0&&(K=f(l()),j[U]=K),K}function f(F){let B=[],L=[],P=[];for(let U=0;U<e;U++)B[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:P,object:F,attributes:{},index:null}}function d(F,B,L,P){let U=r.attributes,V=B.attributes,X=0,tt=L.getAttributes();for(let j in tt)if(tt[j].location>=0){let et=U[j],Lt=V[j];if(Lt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Lt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Lt=F.instanceColor)),et===void 0||et.attribute!==Lt||Lt&&et.data!==Lt.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function g(F,B,L,P){let U={},V=B.attributes,X=0,tt=L.getAttributes();for(let j in tt)if(tt[j].location>=0){let et=V[j];et===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(et=F.instanceColor));let Lt={};Lt.attribute=et,et&&et.data&&(Lt.data=et.data),U[j]=Lt,X++}r.attributes=U,r.attributesNum=X,r.index=P}function v(){let F=r.newAttributes;for(let B=0,L=F.length;B<L;B++)F[B]=0}function m(F){p(F,0)}function p(F,B){let L=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;L[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),U[F]!==B&&(n.vertexAttribDivisor(F,B),U[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let L=0,P=B.length;L<P;L++)B[L]!==F[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function A(F,B,L,P,U,V,X){X===!0?n.vertexAttribIPointer(F,B,L,U,V):n.vertexAttribPointer(F,B,L,P,U,V)}function y(F,B,L,P){v();let U=P.attributes,V=L.getAttributes(),X=B.defaultAttributeValues;for(let tt in V){let j=V[tt];if(j.location>=0){let K=U[tt];if(K===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let et=K.normalized,Lt=K.itemSize,vt=t.get(K);if(vt===void 0)continue;let ue=vt.buffer,fe=vt.type,le=vt.bytesPerElement,nt=fe===n.INT||fe===n.UNSIGNED_INT||K.gpuType===Kl;if(K.isInterleavedBufferAttribute){let b=K.data,k=b.stride,W=K.offset;if(b.isInstancedInterleavedBuffer){for(let q=0;q<j.locationSize;q++)p(j.location+q,b.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let q=0;q<j.locationSize;q++)m(j.location+q);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let q=0;q<j.locationSize;q++)A(j.location+q,Lt/j.locationSize,fe,et,k*le,(W+Lt/j.locationSize*q)*le,nt)}else{if(K.isInstancedBufferAttribute){for(let b=0;b<j.locationSize;b++)p(j.location+b,K.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let b=0;b<j.locationSize;b++)m(j.location+b);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let b=0;b<j.locationSize;b++)A(j.location+b,Lt/j.locationSize,fe,et,Lt*le,Lt/j.locationSize*b*le,nt)}}else if(X!==void 0){let et=X[tt];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(j.location,et);break;case 3:n.vertexAttrib3fv(j.location,et);break;case 4:n.vertexAttrib4fv(j.location,et);break;default:n.vertexAttrib1fv(j.location,et)}}}}M()}function S(){T();for(let F in i){let B=i[F];for(let L in B){let P=B[L];for(let U in P){let V=P[U];for(let X in V)h(V[X].object),delete V[X];delete P[U]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let B=i[F.id];for(let L in B){let P=B[L];for(let U in P){let V=P[U];for(let X in V)h(V[X].object),delete V[X];delete P[U]}}delete i[F.id]}function C(F){for(let B in i){let L=i[B];for(let P in L){let U=L[P];if(U[F.id]===void 0)continue;let V=U[F.id];for(let X in V)h(V[X].object),delete V[X];delete U[F.id]}}}function _(F){for(let B in i){let L=i[B],P=F.isInstancedMesh===!0?F.id:0,U=L[P];if(U!==void 0){for(let V in U){let X=U[V];for(let tt in X)h(X[tt].object),delete X[tt];delete U[V]}delete L[P],Object.keys(L).length===0&&delete i[B]}}}function T(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function jv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==vi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let _=C===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Kn&&C!==$n&&!_&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:S,samples:w}}function t_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,A=M*4,y=p.clippingState||null;l.value=y,y=h(g,f,A,d);for(let S=0;S!==A;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,y=d;A!==v;++A,y+=4)o.copy(u[A]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Qr=4,e_=6,n_=20,i_=256,oa=new Xr,Ap=new ae,Uu=null,Fu=0,Bu=0,Ou=!1,s_=new H,cr=new H,eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=s_}=r;Uu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Uu,Fu,Bu),this._renderer.xr.enabled=Ou,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Bu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Wn,format:vi,colorSpace:Po,depthBuffer:!1},s=Rp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=r_(r)),this._blurMaterial=a_(r,t,e),this._ggxMaterial=o_(r,t,e)}return s}_compileMaterial(t){let e=new we(new Se,t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,i,s,r){let l=new Rn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ap),u.toneMapping=ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new ri,new Jn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Ap),p=!0);for(let A=0;A<6;A++){let y=A%3;y===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):y===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));let S=this._cubeSize;jr(s,y*S,A>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(v,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bs||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,oa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=c*1.25,d=u*f,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-Qr?i-g+Qr:0),p=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,jr(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(a,oa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,jr(t,m,p,3*v,2*v),s.setRenderTarget(t),s.render(a,oa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Qr?s-this._lodMax+Qr:0),f=4*(this._cubeSize-h);jr(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(l,oa)}};function r_(n){let t=[],e=[],i=n,s=n-Qr+1+e_;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,f=6,d=3,g=new Float32Array(d*f*u),v=new Float32Array(d*f*u);for(let p=0;p<u;p++){let M=p%3*2/3-1,A=p>2?0:-1,y=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];g.set(y,d*f*p);for(let S=0;S<f;S++){let w=h[S*2]*2-1,C=h[S*2+1]*2-1;p===0?cr.set(1,C,w):p===1?cr.set(-w,1,-C):p===2?cr.set(-w,C,1):p===3?cr.set(-1,C,-w):p===4?cr.set(-w,-1,C):cr.set(w,C,-1),cr.toArray(v,(p*f+S)*d)}}let m=new Se;m.setAttribute("position",new Qe(g,d)),m.setAttribute("outputDirection",new Qe(v,d)),e.push(new we(m,null)),i>Qr&&i--}return{lodMeshes:e,sizeLods:t}}function Rp(n,t,e){let i=new mn(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function o_(n,t,e){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:i_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function a_(n,t,e){return new xn({name:"SphericalGaussianBlur",defines:{SAMPLES:n_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Cp(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Pp(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bc=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Gi});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=dn),new Wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function l_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Yl||d===Zl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Bc(g.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,g=d===Yl||d===Zl,v=d===Bs||d===ar;if(g||v){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new eo(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new eo(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Yl?f.mapping=Bs:d===Zl&&(f.mapping=ar),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function c_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&tr("WebGLRenderer: "+i+" extension not supported."),s}}}function h_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(g===void 0)return;if(d!==null){let M=d.array;v=d.version;for(let A=0,y=M.length;A<y;A+=3){let S=M[A+0],w=M[A+1],C=M[A+2];f.push(S,w,w,C,C,S)}}else{let M=g.array;v=g.version;for(let A=0,y=M.length/3-1;A<y;A+=3){let S=A+0,w=A+1,C=A+2;f.push(S,w,w,C,C,S)}}let m=new(g.count>=65535?Oo:Bo)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function u_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,t,e){let i=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let y=a.attributes.position.count*A,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*u),C=new No(w,y,S,u);C.type=$n,C.needsUpdate=!0;let _=A*4;for(let I=0;I<u;I++){let F=m[I],B=p[I],L=M[I],P=y*S*4*I;for(let U=0;U<F.count;U++){let V=U*_;d===!0&&(s.fromBufferAttribute(F,U),w[P+V+0]=s.x,w[P+V+1]=s.y,w[P+V+2]=s.z,w[P+V+3]=0),g===!0&&(s.fromBufferAttribute(B,U),w[P+V+4]=s.x,w[P+V+5]=s.y,w[P+V+6]=s.z,w[P+V+7]=0),v===!0&&(s.fromBufferAttribute(L,U),w[P+V+8]=s.x,w[P+V+9]=s.y,w[P+V+10]=s.z,w[P+V+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Yt(y,S)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function p_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var m_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function g_(n,t,e,i,s,r){let o=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Se;c.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new oe([0,2,0,0,2,0],2));let h=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new we(c,h),f=new Xr(-1,1,1,-1,0,1),d=null,g=null,v=!1,m,p=null,M=[],A=!1;this.setSize=function(y,S){o.setSize(y,S),a!==null&&a.setSize(y,S),l!==null&&l.setSize(y,S);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(y,S)}},this.setEffects=function(y){M=y,A=M.length>0&&M[0].isRenderPass===!0;let S=o.width,w=o.height;M.length>0&&a===null&&(a=new mn(S,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(S,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<M.length;C++){let _=M[C];_.setSize&&_.setSize(S,w)}},this.begin=function(y,S){if(v||y.toneMapping===ai&&M.length===0)return!1;if(p=S,S!==null){let w=S.width,C=S.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return A===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=ai,!0},this.hasRenderPass=function(){return A},this.end=function(y,S){y.toneMapping=m,v=!0;let w=o,C=a;for(let _=0;_<M.length;_++){let T=M[_];T.enabled!==!1&&(T.render(y,C,w,S),T.needsSwap!==!1&&(w=C,C=C===a?l:a))}if(d!==y.outputColorSpace||g!==y.toneMapping){d=y.outputColorSpace,g=y.toneMapping,h.defines={},be.getTransfer(d)===Ne&&(h.defines.SRGB_TRANSFER="");let _=m_[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(p),y.render(u,f),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Kp=new Gn,Hu=new Hi(1,1),$p=new No,jp=new Rl,Qp=new Ho,Ip=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kc(n,t){let e=Lp[t];e===void 0&&(e=new Int32Array(t),Lp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function x_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function M_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Up.set(i),n.uniformMatrix2fv(this.addr,!1,Up),_n(e,i)}}function b_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Np.set(i),n.uniformMatrix3fv(this.addr,!1,Np),_n(e,i)}}function S_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Dp.set(i),n.uniformMatrix4fv(this.addr,!1,Dp),_n(e,i)}}function E_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function R_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function L_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=e.isReversedDepthBuffer()?Nc:Dc,r=Hu):r=Kp,e.setTexture2D(t||r,s)}function D_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jp,s)}function N_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qp,s)}function U_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$p,s)}function F_(n){switch(n){case 5126:return x_;case 35664:return v_;case 35665:return __;case 35666:return y_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function B_(n,t){n.uniform1fv(this.addr,t)}function O_(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function z_(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function k_(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function H_(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function V_(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function G_(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function W_(n,t){n.uniform1iv(this.addr,t)}function X_(n,t){n.uniform2iv(this.addr,t)}function q_(n,t){n.uniform3iv(this.addr,t)}function Y_(n,t){n.uniform4iv(this.addr,t)}function Z_(n,t){n.uniform1uiv(this.addr,t)}function J_(n,t){n.uniform2uiv(this.addr,t)}function K_(n,t){n.uniform3uiv(this.addr,t)}function $_(n,t){n.uniform4uiv(this.addr,t)}function j_(n,t,e){let i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hu:o=Kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Q_(n,t,e){let i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jp,r[o])}function t1(n,t,e){let i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qp,r[o])}function e1(n,t,e){let i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function n1(n){switch(n){case 5126:return B_;case 35664:return O_;case 35665:return z_;case 35666:return k_;case 35674:return H_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}var Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}},Gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n1(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Fp(n,t){n.seq.push(t),n.map[t.id]=t}function i1(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fp(e,c===void 0?new Vu(a,n,t):new Gu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Wu(a),Fp(e,u)),e=u}}}var to=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);i1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var s1=37297,r1=0;function o1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Op=new ce;function a1(n){be._getMatrix(Op,be.workingColorSpace,n);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case Io:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o1(n.getShaderSource(t),a)}else return r}function l1(n,t){let e=a1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var c1={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[fu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function h1(n,t){let e=c1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new H;function u1(){be.getLuminanceCoefficients(Fc);let n=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function d1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function la(n){return n!==""}function kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(m1,x1)}var g1=new Map;function x1(n,t){let e=ve[t];if(e===void 0){let i=g1.get(t);if(i!==void 0)e=ve[i],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Xu(e)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(n){return n.replace(v1,_1)}function _1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var y1={[rr]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function M1(n){return y1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b1={[Bs]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE",[$o]:"ENVMAP_TYPE_CUBE_UV"};function S1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":b1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var E1={[ar]:"ENVMAP_MODE_REFRACTION"};function w1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":E1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T1={[lu]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function A1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":T1[n.combine]||"ENVMAP_BLENDING_NONE"}function R1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function C1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=M1(e),c=S1(e),h=w1(e),u=A1(e),f=R1(e),d=f1(e),g=d1(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),p.length>0&&(p+=`
`)):(m=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?ve.tonemapping_pars_fragment:"",e.toneMapping!==ai?h1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),u1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),o=Xu(o),o=kp(o,e),o=Hp(o,e),a=Xu(a),a=kp(a,e),a=Hp(a,e),o=Vp(o),a=Vp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=M+m+o,y=M+p+a,S=Bp(s,s.VERTEX_SHADER,A),w=Bp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(F){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",U=B.trim(),V=L.trim(),X=P.trim(),tt=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,w);else{let K=zp(s,S,"vertex"),et=zp(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+U+`
`+K+`
`+et)}else U!==""?ie("WebGLProgram: Program Info Log:",U):(V===""||X==="")&&(j=!1);j&&(F.diagnostics={runnable:tt,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(w),_=new to(s,v),T=p1(s,v)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,s1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var P1=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yu(t),e.set(t,i)),i}},Yu=class{constructor(t){this.id=P1++,this.code=t,this.usedTimes=0}};function I1(n){return n===zs||n===ia||n===sa}function L1(n,t,e,i,s,r){let o=new Uo,a=new qu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,T,I,F,B,L){let P=F.fog,U=B.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,tt=t.get(_.envMap||V,X),j=tt&&tt.mapping===$o?tt.image.height:null,K=d[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Lt=et!==void 0?et.length:0,vt=0;U.morphAttributes.position!==void 0&&(vt=1),U.morphAttributes.normal!==void 0&&(vt=2),U.morphAttributes.color!==void 0&&(vt=3);let ue,fe,le,nt;if(K){let qe=Xi[K];ue=qe.vertexShader,fe=qe.fragmentShader}else{ue=_.vertexShader,fe=_.fragmentShader;let qe=a.getVertexShaderStage(_),Le=a.getFragmentShaderStage(_);a.update(_,qe,Le),le=qe.id,nt=Le.id}let b=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),W=B.isInstancedMesh===!0,q=B.isBatchedMesh===!0,ht=!!_.map,at=!!_.matcap,lt=!!tt,rt=!!_.aoMap,mt=!!_.lightMap,ut=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,_t=!!_.displacementMap,kt=!!_.emissiveMap,yt=!!_.metalnessMap,Dt=!!_.roughnessMap,D=_.anisotropy>0,se=_.clearcoat>0,Qt=_.dispersion>0,R=_.retroreflectivity>0,x=_.iridescence>0,G=_.sheen>0,Y=_.transmission>0,$=D&&!!_.anisotropyMap,dt=se&&!!_.clearcoatMap,gt=se&&!!_.clearcoatNormalMap,it=se&&!!_.clearcoatRoughnessMap,st=x&&!!_.iridescenceMap,Mt=x&&!!_.iridescenceThicknessMap,Kt=G&&!!_.sheenColorMap,wt=G&&!!_.sheenRoughnessMap,bt=!!_.specularMap,$t=!!_.specularColorMap,ne=!!_.specularIntensityMap,de=Y&&!!_.transmissionMap,z=Y&&!!_.thicknessMap,St=!!_.gradientMap,ot=!!_.alphaMap,Et=_.alphaTest>0,Pt=!!_.alphaHash,ct=!!_.extensions,jt=ai;_.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(jt=n.toneMapping);let Gt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:fe,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:q,batchingColor:q&&B._colorsTexture!==null,instancing:W,instancingColor:W&&B.instanceColor!==null,instancingMorph:W&&B.morphTexture!==null,outputColorSpace:b===null?n.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:at,envMap:lt,envMapMode:lt&&tt.mapping,envMapCubeUVHeight:j,aoMap:rt,lightMap:mt,bumpMap:ut,normalMap:pt,displacementMap:_t,emissiveMap:kt,normalMapObjectSpace:pt&&_.normalMapType===hp,normalMapTangentSpace:pt&&_.normalMapType===Lc,packedNormalMap:pt&&_.normalMapType===Lc&&I1(_.normalMap.format),metalnessMap:yt,roughnessMap:Dt,anisotropy:D,anisotropyMap:$,clearcoat:se,clearcoatMap:dt,clearcoatNormalMap:gt,clearcoatRoughnessMap:it,dispersion:Qt,retroreflection:R,iridescence:x,iridescenceMap:st,iridescenceThicknessMap:Mt,sheen:G,sheenColorMap:Kt,sheenRoughnessMap:wt,specularMap:bt,specularColorMap:$t,specularIntensityMap:ne,transmission:Y,transmissionMap:de,thicknessMap:z,gradientMap:St,opaque:_.transparent===!1&&_.blending===Yr&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:Et,alphaHash:Pt,combine:_.combine,mapUv:ht&&g(_.map.channel),aoMapUv:rt&&g(_.aoMap.channel),lightMapUv:mt&&g(_.lightMap.channel),bumpMapUv:ut&&g(_.bumpMap.channel),normalMapUv:pt&&g(_.normalMap.channel),displacementMapUv:_t&&g(_.displacementMap.channel),emissiveMapUv:kt&&g(_.emissiveMap.channel),metalnessMapUv:yt&&g(_.metalnessMap.channel),roughnessMapUv:Dt&&g(_.roughnessMap.channel),anisotropyMapUv:$&&g(_.anisotropyMap.channel),clearcoatMapUv:dt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:wt&&g(_.sheenRoughnessMap.channel),specularMapUv:bt&&g(_.specularMap.channel),specularColorMapUv:$t&&g(_.specularColorMap.channel),specularIntensityMapUv:ne&&g(_.specularIntensityMap.channel),transmissionMapUv:de&&g(_.transmissionMap.channel),thicknessMapUv:z&&g(_.thicknessMap.channel),alphaMapUv:ot&&g(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||D),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(ht||ot),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:k,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&be.getTransfer(_.map.colorSpace)===Ne,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&be.getTransfer(_.emissiveMap.colorSpace)===Ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(T,_),M(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function A(_){let T=d[_.type],I;if(T){let F=Xi[T];I=Ep.clone(F.uniforms)}else I=_.uniforms;return I}function y(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new C1(n,T,_,s),c.push(I),h.set(T,I)),I}function S(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function C(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:A,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:C}}function D1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,m,p){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},n[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=m,M.group=p),t++,M}function l(f,d,g,v,m,p,M){M.reversedDepth===!0&&(m=-m);let A=a(f,d,g,v,m,p);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(f,d,g,v,m,p){let M=a(f,d,g,v,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||N1),i.length>1&&i.sort(d||Wp),s.length>1&&s.sort(d||Wp)}function u(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function U1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function F1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ae};break;case"SpotLight":e={position:new H,direction:new H,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function B1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var O1=0;function z1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function k1(n){let t=new F1,e=B1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new he,o=new he;function a(c){let h=0,u=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,A=0,y=0,S=0,w=0,C=0,_=0,T=0,I=0;c.sort(z1);for(let B=0,L=c.length;B<L;B++){let P=c[B],U=P.color,V=P.intensity,X=P.distance,tt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zs?tt=P.shadow.map.texture:tt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],V);I++}else if(P.isSunLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=tt;let Lt=K.getViewportCount();for(let vt=0;vt<Lt;vt++)i.sunShadowMatrix[v+vt]=K.getMatrix(vt),i.sunShadowCascade[v+vt]=K._cascadeData[vt];v+=Lt,g++}i.sun[d]=j,d++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=tt,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=j,m++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(U).multiplyScalar(V),j.distance=X,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[M]=j;let K=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,K.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[M]=K.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.spotShadow[M]=et,i.spotShadowMap[M]=tt,C++}M++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(U).multiplyScalar(V),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=j,A++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=tt,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=j,p++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(V),j.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[y]=j,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let F=i.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==A||F.hemiLength!==y||F.numSunShadows!==g||F.numDirectionalShadows!==S||F.numPointShadows!==w||F.numSpotShadows!==C||F.numSpotMaps!==_||F.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=A,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,F.sunLength=d,F.directionalLength=m,F.pointLength=p,F.spotLength=M,F.rectAreaLength=A,F.hemiLength=y,F.numSunShadows=g,F.numDirectionalShadows=S,F.numPointShadows=w,F.numSpotShadows=C,F.numSpotMaps=_,F.numLightProbes=I,i.version=O1++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let y=c[M];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function qp(n){let t=new k1(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function l(f){s.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function H1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qp(n),t.set(s,[a])):r>=o.length?(a=new qp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],X1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Yp=new he,aa=new H,ku=new H;function q1(n,t,e){let i=new Cs,s=new Yt,r=new Yt,o=new He,a=new ir,l=new Dl,c={},h=e.maxTextureSize,u={[Fs]:Un,[Un]:Fs,[Ze]:Ze},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(w,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Hd&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let T=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Gi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=p!==this.type;L&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=w.length;P<U;P++){let V=w[P],X=V.shadow;if(X===void 0){ie("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let tt=X.getFrameExtents();s.multiply(tt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,X.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===qr){if(V.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:zs,type:Wn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new Hi(s.x,s.y,$n),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=Oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn}else V.isPointLight?(X.map=new Bc(s.x),X.map.depthTexture=new Pl(s.x,li)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new Hi(s.x,s.y,li)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=Oi,this.type===rr?(X.map.depthTexture.compareFunction=j?Nc:Dc,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,_);for(let et=0;et<K;et++){let Lt=X.getCamera(et);if(V.isPointLight){let vt=X.camera,ue=X.matrix,fe=V.distance||vt.far;fe!==vt.far&&(vt.far=fe,vt.updateProjectionMatrix()),aa.setFromMatrixPosition(V.matrixWorld),vt.position.copy(aa),ku.copy(vt.position),ku.add(W1[et]),vt.up.copy(X1[et]),vt.lookAt(ku),vt.updateMatrixWorld(),ue.makeTranslation(-aa.x,-aa.y,-aa.z),Yp.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Yp,vt.coordinateSystem,vt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,et),n.clear();else{et===0&&(n.setRenderTarget(X.map),n.clear());let vt=X.getViewport(et);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),B.viewport(o)}i=X.getFrustum(et),y(C,_,Lt,V,this.type)}X.isPointLightShadow!==!0&&this.type===qr&&M(X,_),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,I,F)};function M(w,C){let _=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:zs,type:Wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,_,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,_,d,v,null)}function A(w,C,_,T){let I=null,F=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=_.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=I.uuid,L=C.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let U=P[L];U===void 0&&(U=I.clone(),P[L]=U,C.addEventListener("dispose",S)),I=U}if(I.visible=C.visible,I.wireframe=C.wireframe,T===qr?I.side=C.shadowSide!==null?C.shadowSide:C.side:I.side=C.shadowSide!==null?C.shadowSide:u[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=_}return I}function y(w,C,_,T,I){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===qr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let L=t.update(w),P=w.material;if(Array.isArray(P)){let U=L.groups;for(let V=0,X=U.length;V<X;V++){let tt=U[V],j=P[tt.materialIndex];if(j&&j.visible){let K=A(w,j,T,I);w.onBeforeShadow(n,w,C,_,L,K,tt),n.renderBufferDirect(_,null,L,K,w,tt),w.onAfterShadow(n,w,C,_,L,K,tt)}}}else if(P.visible){let U=A(w,P,T,I);w.onBeforeShadow(n,w,C,_,L,U,null),n.renderBufferDirect(_,null,L,U,w,null),w.onAfterShadow(n,w,C,_,L,U,null)}}let B=w.children;for(let L=0,P=B.length;L<P;L++)y(B[L],C,_,T,I)}function S(w){w.target.removeEventListener("dispose",S);for(let _ in c){let T=c[_],I=w.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function Y1(n,t){function e(){let z=!1,St=new He,ot=null,Et=new He(0,0,0,0);return{setMask:function(Pt){ot!==Pt&&!z&&(n.colorMask(Pt,Pt,Pt,Pt),ot=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,ct,jt,Gt,qe){qe===!0&&(Pt*=Gt,ct*=Gt,jt*=Gt),St.set(Pt,ct,jt,Gt),Et.equals(St)===!1&&(n.clearColor(Pt,ct,jt,Gt),Et.copy(St))},reset:function(){z=!1,ot=null,Et.set(-1,0,0,0)}}}function i(){let z=!1,St=!1,ot=null,Et=null,Pt=null;return{setReversed:function(ct){if(St!==ct){let jt=t.get("EXT_clip_control");ct?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),St=ct;let Gt=Pt;Pt=null,this.setClear(Gt)}},getReversed:function(){return St},setTest:function(ct){ct?b(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(ct){ot!==ct&&!z&&(n.depthMask(ct),ot=ct)},setFunc:function(ct){if(St&&(ct=bp[ct]),Et!==ct){switch(ct){case xl:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=ct}},setLocked:function(ct){z=ct},setClear:function(ct){Pt!==ct&&(Pt=ct,St&&(ct=1-ct),n.clearDepth(ct))},reset:function(){z=!1,ot=null,Et=null,Pt=null,St=!1}}}function s(){let z=!1,St=null,ot=null,Et=null,Pt=null,ct=null,jt=null,Gt=null,qe=null;return{setTest:function(Le){z||(Le?b(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(Le){St!==Le&&!z&&(n.stencilMask(Le),St=Le)},setFunc:function(Le,Ei,Ni){(ot!==Le||Et!==Ei||Pt!==Ni)&&(n.stencilFunc(Le,Ei,Ni),ot=Le,Et=Ei,Pt=Ni)},setOp:function(Le,Ei,Ni){(ct!==Le||jt!==Ei||Gt!==Ni)&&(n.stencilOp(Le,Ei,Ni),ct=Le,jt=Ei,Gt=Ni)},setLocked:function(Le){z=Le},setClear:function(Le){qe!==Le&&(n.clearStencil(Le),qe=Le)},reset:function(){z=!1,St=null,ot=null,Et=null,Pt=null,ct=null,jt=null,Gt=null,qe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,A=null,y=null,S=null,w=null,C=null,_=new ae(0,0,0),T=0,I=!1,F=null,B=null,L=null,P=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=tt>=1):j.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=tt>=2);let K=null,et={},Lt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),ue=new He().fromArray(Lt),fe=new He().fromArray(vt);function le(z,St,ot,Et){let Pt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(z,ct),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<ot;jt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(St+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return ct}let nt={};nt[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),b(n.DEPTH_TEST),o.setFunc(Or),ut(!1),pt(iu),b(n.CULL_FACE),rt(Gi);function b(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function k(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function W(z,St){return f[z]!==St?(n.bindFramebuffer(z,St),f[z]=St,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=St),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=St),!0):!1}function q(z,St){let ot=g,Et=!1;if(z){ot=d.get(St),ot===void 0&&(ot=[],d.set(St,ot));let Pt=z.textures;if(ot.length!==Pt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,jt=Pt.length;ct<jt;ct++)ot[ct]=n.COLOR_ATTACHMENT0+ct;ot.length=Pt.length,Et=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,Et=!0);Et&&n.drawBuffers(ot)}function ht(z){return v!==z?(n.useProgram(z),v=z,!0):!1}let at={[or]:n.FUNC_ADD,[Gd]:n.FUNC_SUBTRACT,[Wd]:n.FUNC_REVERSE_SUBTRACT};at[Xd]=n.MIN,at[qd]=n.MAX;let lt={[Yd]:n.ZERO,[Zd]:n.ONE,[Jd]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[$d]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(z,St,ot,Et,Pt,ct,jt,Gt,qe,Le){if(z===Gi){m===!0&&(k(n.BLEND),m=!1);return}if(m===!1&&(b(n.BLEND),m=!0),z!==Vd){if(z!==p||Le!==I){if((M!==or||S!==or)&&(n.blendEquation(n.FUNC_ADD),M=or,S=or),Le)switch(z){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",z);break}else switch(z){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case su:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",z);break}A=null,y=null,w=null,C=null,_.set(0,0,0),T=0,p=z,I=Le}return}Pt=Pt||St,ct=ct||ot,jt=jt||Et,(St!==M||Pt!==S)&&(n.blendEquationSeparate(at[St],at[Pt]),M=St,S=Pt),(ot!==A||Et!==y||ct!==w||jt!==C)&&(n.blendFuncSeparate(lt[ot],lt[Et],lt[ct],lt[jt]),A=ot,y=Et,w=ct,C=jt),(Gt.equals(_)===!1||qe!==T)&&(n.blendColor(Gt.r,Gt.g,Gt.b,qe),_.copy(Gt),T=qe),p=z,I=!1}function mt(z,St){z.side===Ze?k(n.CULL_FACE):b(n.CULL_FACE);let ot=z.side===Un;St&&(ot=!ot),ut(ot),z.blending===Yr&&z.transparent===!1?rt(Gi):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Et=z.stencilWrite;a.setTest(Et),Et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),kt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?b(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(z){F!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),F=z)}function pt(z){z!==zd?(b(n.CULL_FACE),z!==B&&(z===iu?n.cullFace(n.BACK):z===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),B=z}function _t(z){z!==L&&(X&&n.lineWidth(z),L=z)}function kt(z,St,ot){z?(b(n.POLYGON_OFFSET_FILL),(P!==St||U!==ot)&&(P=St,U=ot,o.getReversed()&&(St=-St),n.polygonOffset(St,ot))):k(n.POLYGON_OFFSET_FILL)}function yt(z){z?b(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function Dt(z){z===void 0&&(z=n.TEXTURE0+V-1),K!==z&&(n.activeTexture(z),K=z)}function D(z,St,ot){ot===void 0&&(K===null?ot=n.TEXTURE0+V-1:ot=K);let Et=et[ot];Et===void 0&&(Et={type:void 0,texture:void 0},et[ot]=Et),(Et.type!==z||Et.texture!==St)&&(K!==ot&&(n.activeTexture(ot),K=ot),n.bindTexture(z,St||nt[z]),Et.type=z,Et.texture=St)}function se(){let z=et[K];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Qt(){try{n.compressedTexImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function x(){try{n.texSubImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function G(){try{n.texSubImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function dt(){try{n.texStorage2D(...arguments)}catch(z){re("WebGLState:",z)}}function gt(){try{n.texStorage3D(...arguments)}catch(z){re("WebGLState:",z)}}function it(){try{n.texImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function st(){try{n.texImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function Mt(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function Kt(z,St){u[z]!==St&&(n.pixelStorei(z,St),u[z]=St)}function wt(z){ue.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function bt(z){fe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function $t(z,St){let ot=c.get(St);ot===void 0&&(ot=new WeakMap,c.set(St,ot));let Et=ot.get(z);Et===void 0&&(Et=n.getUniformBlockIndex(St,z.name),ot.set(z,Et))}function ne(z,St){let Et=c.get(St).get(z);l.get(St)!==Et&&(n.uniformBlockBinding(St,Et,z.__bindingPointIndex),l.set(St,Et))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,et={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,A=null,y=null,S=null,w=null,C=null,_=new ae(0,0,0),T=0,I=!1,F=null,B=null,L=null,P=null,U=null,ue.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:b,disable:k,bindFramebuffer:W,drawBuffers:q,useProgram:ht,setBlending:rt,setMaterial:mt,setFlipSided:ut,setCullFace:pt,setLineWidth:_t,setPolygonOffset:kt,setScissorTest:yt,activeTexture:Dt,bindTexture:D,unbindTexture:se,compressedTexImage2D:Qt,compressedTexImage3D:R,texImage2D:it,texImage3D:st,pixelStorei:Kt,getParameter:Mt,updateUBOMapping:$t,uniformBlockBinding:ne,texStorage2D:dt,texStorage3D:gt,texSubImage2D:x,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:$,scissor:wt,viewport:bt,reset:de}}function Z1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,x){return g?new OffscreenCanvas(R,x):Lo("canvas")}function m(R,x,G){let Y=1,$=Qt(R);if(($.width>G||$.height>G)&&(Y=G/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(Y*$.width),gt=Math.floor(Y*$.height);f===void 0&&(f=v(dt,gt));let it=x?v(dt,gt):f;return it.width=dt,it.height=gt,it.getContext("2d").drawImage(R,0,0,dt,gt),ie("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+dt+"x"+gt+")."),it}else return"data"in R&&ie("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function p(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,x,G,Y,$,dt=!1){if(R!==null){if(n[R]!==void 0)return n[R];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;Y&&(gt=t.get("EXT_texture_norm16"),gt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=x;if(x===n.RED&&(G===n.FLOAT&&(it=n.R32F),G===n.HALF_FLOAT&&(it=n.R16F),G===n.UNSIGNED_BYTE&&(it=n.R8),G===n.UNSIGNED_SHORT&&gt&&(it=gt.R16_EXT),G===n.SHORT&&gt&&(it=gt.R16_SNORM_EXT)),x===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.R8UI),G===n.UNSIGNED_SHORT&&(it=n.R16UI),G===n.UNSIGNED_INT&&(it=n.R32UI),G===n.BYTE&&(it=n.R8I),G===n.SHORT&&(it=n.R16I),G===n.INT&&(it=n.R32I)),x===n.RG&&(G===n.FLOAT&&(it=n.RG32F),G===n.HALF_FLOAT&&(it=n.RG16F),G===n.UNSIGNED_BYTE&&(it=n.RG8),G===n.UNSIGNED_SHORT&&gt&&(it=gt.RG16_EXT),G===n.SHORT&&gt&&(it=gt.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RG8UI),G===n.UNSIGNED_SHORT&&(it=n.RG16UI),G===n.UNSIGNED_INT&&(it=n.RG32UI),G===n.BYTE&&(it=n.RG8I),G===n.SHORT&&(it=n.RG16I),G===n.INT&&(it=n.RG32I)),x===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RGB8UI),G===n.UNSIGNED_SHORT&&(it=n.RGB16UI),G===n.UNSIGNED_INT&&(it=n.RGB32UI),G===n.BYTE&&(it=n.RGB8I),G===n.SHORT&&(it=n.RGB16I),G===n.INT&&(it=n.RGB32I)),x===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),G===n.UNSIGNED_INT&&(it=n.RGBA32UI),G===n.BYTE&&(it=n.RGBA8I),G===n.SHORT&&(it=n.RGBA16I),G===n.INT&&(it=n.RGBA32I)),x===n.RGB&&(G===n.UNSIGNED_SHORT&&gt&&(it=gt.RGB16_EXT),G===n.SHORT&&gt&&(it=gt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),x===n.RGBA){let st=dt?Io:be.getTransfer($);G===n.FLOAT&&(it=n.RGBA32F),G===n.HALF_FLOAT&&(it=n.RGBA16F),G===n.UNSIGNED_BYTE&&(it=st===Ne?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&gt&&(it=gt.RGBA16_EXT),G===n.SHORT&&gt&&(it=gt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function S(R,x){let G;return R?x===null||x===li||x===Kr?G=n.DEPTH24_STENCIL8:x===$n?G=n.DEPTH32F_STENCIL8:x===Jr&&(G=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===li||x===Kr?G=n.DEPTH_COMPONENT24:x===$n?G=n.DEPTH_COMPONENT32F:x===Jr&&(G=n.DEPTH_COMPONENT16),G}function w(R,x){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==fn&&R.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function C(R){let x=R.target;x.removeEventListener("dispose",C),T(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&u.delete(x)}function _(R){let x=R.target;x.removeEventListener("dispose",_),F(x)}function T(R){let x=i.get(R);if(x.__webglInit===void 0)return;let G=R.source,Y=d.get(G);if(Y){let $=Y[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&I(R),Object.keys(Y).length===0&&d.delete(G)}i.remove(R)}function I(R){let x=i.get(R);n.deleteTexture(x.__webglTexture);let G=R.source,Y=d.get(G);delete Y[x.__cacheKey],o.memory.textures--}function F(R){let x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let $=0;$<x.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(x.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)n.deleteFramebuffer(x.__webglFramebuffer[Y]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let G=R.textures;for(let Y=0,$=G.length;Y<$;Y++){let dt=i.get(G[Y]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(R)}let B=0;function L(){B=0}function P(){return B}function U(R){B=R}function V(){let R=B;return R>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function X(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function tt(R,x){let G=i.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let Y=R.image;if(Y===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{k(G,R,x);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+x)}function j(R,x){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){k(G,R,x);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+x)}function K(R,x){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){k(G,R,x);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+x)}function et(R,x){let G=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version){W(G,R,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+x)}let Lt={[zr]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[El]:n.MIRRORED_REPEAT},vt={[fn]:n.NEAREST,[lp]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},ue={[fp]:n.NEVER,[xp]:n.ALWAYS,[dp]:n.LESS,[Dc]:n.LEQUAL,[pp]:n.EQUAL,[Nc]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function fe(R,x){if(x.type===$n&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===dn||x.magFilter===Jl||x.magFilter===jo||x.magFilter===Pi||x.minFilter===dn||x.minFilter===Jl||x.minFilter===jo||x.minFilter===Pi)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Lt[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Lt[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Lt[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,vt[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,vt[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ue[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==jo&&x.minFilter!==Pi||x.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function le(R,x){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",C));let Y=x.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let dt=X(x);if(dt!==R.__cacheKey){$[dt]===void 0&&($[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[dt].usedTimes++;let gt=$[R.__cacheKey];gt!==void 0&&($[R.__cacheKey].usedTimes--,gt.usedTimes===0&&I(x)),R.__cacheKey=dt,R.__webglTexture=$[dt].texture}return G}function nt(R,x,G){return Math.floor(Math.floor(R/G)/x)}function b(R,x,G,Y){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,G,Y,x.data);else{dt.sort((Kt,wt)=>Kt.start-wt.start);let gt=0;for(let Kt=1;Kt<dt.length;Kt++){let wt=dt[gt],bt=dt[Kt],$t=wt.start+wt.count,ne=nt(bt.start,x.width,4),de=nt(wt.start,x.width,4);bt.start<=$t+1&&ne===de&&nt(bt.start+bt.count-1,x.width,4)===ne?wt.count=Math.max(wt.count,bt.start+bt.count-wt.start):(++gt,dt[gt]=bt)}dt.length=gt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Kt=0,wt=dt.length;Kt<wt;Kt++){let bt=dt[Kt],$t=Math.floor(bt.start/4),ne=Math.ceil(bt.count/4),de=$t%x.width,z=Math.floor($t/x.width),St=ne,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,de),e.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,de,z,St,ot,G,Y,x.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function k(R,x,G){let Y=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=n.TEXTURE_3D);let $=le(R,x),dt=x.source;e.bindTexture(Y,R.__webglTexture,n.TEXTURE0+G);let gt=i.get(dt);if(dt.version!==gt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ot=be.getPrimaries(be.workingColorSpace),Et=x.colorSpace===os?null:be.getPrimaries(x.colorSpace),Pt=x.colorSpace===os||ot===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let st=m(x.image,!1,s.maxTextureSize);st=se(x,st);let Mt=r.convert(x.format,x.colorSpace),Kt=r.convert(x.type),wt=y(x.internalFormat,Mt,Kt,x.normalized,x.colorSpace,x.isVideoTexture);fe(Y,x);let bt,$t=x.mipmaps,ne=x.isVideoTexture!==!0,de=gt.__version===void 0||$===!0,z=dt.dataReady,St=w(x,st);if(x.isDepthTexture)wt=S(x.format===Os,x.type),de&&(ne?e.texStorage2D(n.TEXTURE_2D,1,wt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,wt,st.width,st.height,0,Mt,Kt,null));else if(x.isDataTexture)if($t.length>0){ne&&de&&e.texStorage2D(n.TEXTURE_2D,St,wt,$t[0].width,$t[0].height);for(let ot=0,Et=$t.length;ot<Et;ot++)bt=$t[ot],ne?z&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,Kt,bt.data):e.texImage2D(n.TEXTURE_2D,ot,wt,bt.width,bt.height,0,Mt,Kt,bt.data);x.generateMipmaps=!1}else ne?(de&&e.texStorage2D(n.TEXTURE_2D,St,wt,st.width,st.height),z&&b(x,st,Mt,Kt)):e.texImage2D(n.TEXTURE_2D,0,wt,st.width,st.height,0,Mt,Kt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ne&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,wt,$t[0].width,$t[0].height,st.depth);for(let ot=0,Et=$t.length;ot<Et;ot++)if(bt=$t[ot],x.format!==vi)if(Mt!==null)if(ne){if(z)if(x.layerUpdates.size>0){let Pt=Cu(bt.width,bt.height,x.format,x.type);for(let ct of x.layerUpdates){let jt=bt.data.subarray(ct*Pt/bt.data.BYTES_PER_ELEMENT,(ct+1)*Pt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,ct,bt.width,bt.height,1,Mt,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,st.depth,Mt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,wt,bt.width,bt.height,st.depth,0,bt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,st.depth,Mt,Kt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,wt,bt.width,bt.height,st.depth,0,Mt,Kt,bt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ne&&de&&e.texStorage2D(n.TEXTURE_2D,St,wt,$t[0].width,$t[0].height);for(let ot=0,Et=$t.length;ot<Et;ot++)bt=$t[ot],x.format!==vi?Mt!==null?ne?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,wt,bt.width,bt.height,0,bt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?z&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,bt.width,bt.height,Mt,Kt,bt.data):e.texImage2D(n.TEXTURE_2D,ot,wt,bt.width,bt.height,0,Mt,Kt,bt.data)}else if(x.isDataArrayTexture)if(ne){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,wt,st.width,st.height,st.depth),z)if(x.layerUpdates.size>0){let ot=Cu(st.width,st.height,x.format,x.type);for(let Et of x.layerUpdates){let Pt=st.data.subarray(Et*ot/st.data.BYTES_PER_ELEMENT,(Et+1)*ot/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,st.width,st.height,1,Mt,Kt,Pt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Kt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,st.width,st.height,st.depth,0,Mt,Kt,st.data);else if(x.isData3DTexture)ne?(de&&e.texStorage3D(n.TEXTURE_3D,St,wt,st.width,st.height,st.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Kt,st.data)):e.texImage3D(n.TEXTURE_3D,0,wt,st.width,st.height,st.depth,0,Mt,Kt,st.data);else if(x.isFramebufferTexture){if(de)if(ne)e.texStorage2D(n.TEXTURE_2D,St,wt,st.width,st.height);else{let ot=st.width,Et=st.height;for(let Pt=0;Pt<St;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,wt,ot,Et,0,Mt,Kt,null),ot>>=1,Et>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),st.parentNode!==ot){ot.appendChild(st),u.add(x),ot.onpaint=Et=>{let Pt=Et.changedElements;for(let ct of u)Pt.includes(ct.image)&&(ct.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let Pt=n.RGBA,ct=n.RGBA,jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pt,ct,jt,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if($t.length>0){if(ne&&de){let ot=Qt($t[0]);e.texStorage2D(n.TEXTURE_2D,St,wt,ot.width,ot.height)}for(let ot=0,Et=$t.length;ot<Et;ot++)bt=$t[ot],ne?z&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Mt,Kt,bt):e.texImage2D(n.TEXTURE_2D,ot,wt,Mt,Kt,bt);x.generateMipmaps=!1}else if(ne){if(de){let ot=Qt(st);e.texStorage2D(n.TEXTURE_2D,St,wt,ot.width,ot.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Kt,st)}else e.texImage2D(n.TEXTURE_2D,0,wt,Mt,Kt,st);p(x)&&M(Y),gt.__version=dt.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function W(R,x,G){if(x.image.length!==6)return;let Y=le(R,x),$=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let dt=i.get($);if($.version!==dt.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);let gt=be.getPrimaries(be.workingColorSpace),it=x.colorSpace===os?null:be.getPrimaries(x.colorSpace),st=x.colorSpace===os||gt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=x.isCompressedTexture||x.image[0].isCompressedTexture,Kt=x.image[0]&&x.image[0].isDataTexture,wt=[];for(let ct=0;ct<6;ct++)!Mt&&!Kt?wt[ct]=m(x.image[ct],!0,s.maxCubemapSize):wt[ct]=Kt?x.image[ct].image:x.image[ct],wt[ct]=se(x,wt[ct]);let bt=wt[0],$t=r.convert(x.format,x.colorSpace),ne=r.convert(x.type),de=y(x.internalFormat,$t,ne,x.normalized,x.colorSpace),z=x.isVideoTexture!==!0,St=dt.__version===void 0||Y===!0,ot=$.dataReady,Et=w(x,bt);fe(n.TEXTURE_CUBE_MAP,x);let Pt;if(Mt){z&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,de,bt.width,bt.height);for(let ct=0;ct<6;ct++){Pt=wt[ct].mipmaps;for(let jt=0;jt<Pt.length;jt++){let Gt=Pt[jt];x.format!==vi?$t!==null?z?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt,0,0,Gt.width,Gt.height,$t,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt,de,Gt.width,Gt.height,0,Gt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt,0,0,Gt.width,Gt.height,$t,ne,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt,de,Gt.width,Gt.height,0,$t,ne,Gt.data)}}}else{if(Pt=x.mipmaps,z&&St){Pt.length>0&&Et++;let ct=Qt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,de,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Kt){z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,wt[ct].width,wt[ct].height,$t,ne,wt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,de,wt[ct].width,wt[ct].height,0,$t,ne,wt[ct].data);for(let jt=0;jt<Pt.length;jt++){let qe=Pt[jt].image[ct].image;z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt+1,0,0,qe.width,qe.height,$t,ne,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt+1,de,qe.width,qe.height,0,$t,ne,qe.data)}}else{z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,$t,ne,wt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,de,$t,ne,wt[ct]);for(let jt=0;jt<Pt.length;jt++){let Gt=Pt[jt];z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt+1,0,0,$t,ne,Gt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,jt+1,de,$t,ne,Gt.image[ct])}}}p(x)&&M(n.TEXTURE_CUBE_MAP),dt.__version=$.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function q(R,x,G,Y,$,dt){let gt=r.convert(G.format,G.colorSpace),it=r.convert(G.type),st=y(G.internalFormat,gt,it,G.normalized,G.colorSpace),Mt=i.get(x),Kt=i.get(G);if(Kt.__renderTarget=x,!Mt.__hasExternalTextures){let wt=Math.max(1,x.width>>dt),bt=Math.max(1,x.height>>dt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,dt,st,wt,bt,x.depth,0,gt,it,null):e.texImage2D($,dt,st,wt,bt,0,gt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,Kt.__webglTexture,0,yt(x)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,Kt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(R,x,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){let Y=x.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,dt=S(x.stencilBuffer,$),gt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Dt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(x),dt,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(x),dt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,dt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let Y=x.textures;for(let $=0;$<Y.length;$++){let dt=Y[$],gt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),st=y(dt.internalFormat,gt,it,dt.normalized,dt.colorSpace);Dt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(x),st,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(x),st,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,st,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(R,x,G){let Y=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(x.depthTexture);if($.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),fe(n.TEXTURE_CUBE_MAP,x.depthTexture);let Mt=r.convert(x.depthTexture.format),Kt=r.convert(x.depthTexture.type),wt;x.depthTexture.format===Oi?wt=n.DEPTH_COMPONENT24:x.depthTexture.format===Os&&(wt=n.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,wt,x.width,x.height,0,Mt,Kt,null)}}else tt(x.depthTexture,0);let dt=$.__webglTexture,gt=yt(x),it=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,st=x.depthTexture.format===Os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Oi)Dt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,it,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,st,it,dt,0);else if(x.depthTexture.format===Os)Dt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,it,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,st,it,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(R){let x=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=Y}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)at(x.__webglFramebuffer[Y],R,Y);else{let Y=R.texture.mipmaps;Y&&Y.length>0?at(x.__webglFramebuffer[0],R,0):at(x.__webglFramebuffer,R,0)}else if(G){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=n.createRenderbuffer(),ht(x.__webglDepthbuffer[Y],R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ht(x.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(R,x,G){let Y=i.get(R);x!==void 0&&q(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&lt(R)}function mt(R){let x=R.texture,G=i.get(R),Y=i.get(x);R.addEventListener("dispose",_);let $=R.textures,dt=R.isWebGLCubeRenderTarget===!0,gt=$.length>1;if(gt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=x.version,o.memory.textures++),dt){G.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer[it]=[];for(let st=0;st<x.mipmaps.length;st++)G.__webglFramebuffer[it][st]=n.createFramebuffer()}else G.__webglFramebuffer[it]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)G.__webglFramebuffer[it]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let it=0,st=$.length;it<st;it++){let Mt=i.get($[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Dt(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let it=0;it<$.length;it++){let st=$[it];G.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),Kt=r.convert(st.type),wt=y(st.internalFormat,Mt,Kt,st.normalized,st.colorSpace,R.isXRRenderTarget===!0),bt=yt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,wt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,G.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),fe(n.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)q(G.__webglFramebuffer[it][st],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else q(G.__webglFramebuffer[it],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(x)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let it=0,st=$.length;it<st;it++){let Mt=$[it],Kt=i.get(Mt),wt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,Kt.__webglTexture),fe(wt,Mt),q(G.__webglFramebuffer,R,Mt,n.COLOR_ATTACHMENT0+it,wt,0),p(Mt)&&M(wt)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,Y.__webglTexture),fe(it,x),x.mipmaps&&x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)q(G.__webglFramebuffer[st],R,x,n.COLOR_ATTACHMENT0,it,st);else q(G.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,it,0);p(x)&&M(it),e.unbindTexture()}R.depthBuffer&&lt(R)}function ut(R){let x=R.textures;for(let G=0,Y=x.length;G<Y;G++){let $=x[G];if(p($)){let dt=A(R),gt=i.get($).__webglTexture;e.bindTexture(dt,gt),M(dt),e.unbindTexture()}}}let pt=[],_t=[];function kt(R){if(R.samples>0){if(Dt(R)===!1){let x=R.textures,G=R.width,Y=R.height,$=n.COLOR_BUFFER_BIT,dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),it=x.length>1;if(it)for(let Mt=0;Mt<x.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let st=R.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let Kt=i.get(x[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,$,n.NEAREST),l===!0&&(pt.length=0,_t.length=0,pt.push(n.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(pt.push(dt),_t.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_t)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<x.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let Kt=i.get(x[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function yt(R){return Math.min(s.maxSamples,R.samples)}function Dt(R){let x=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function D(R){let x=o.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function se(R,x){let G=R.colorSpace,Y=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Po&&G!==os&&(be.getTransfer(G)===Ne?(Y!==vi||$!==Kn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",G)),x}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.getTextureUnits=P,this.setTextureUnits=U,this.setTexture2D=tt,this.setTexture2DArray=j,this.setTexture3D=K,this.setTextureCube=et,this.rebindTextures=rt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function J1(n,t){function e(i,s=os){let r,o=be.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return n.BYTE;if(i===vu)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===bu)return n.RGB;if(i===vi)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===$r)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===Qo||i===ta||i===ea||i===na)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===ia||i===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===ac)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cc)return r.COMPRESSED_R11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c||i===yc||i===Mc||i===bc||i===Sc||i===Ec||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===Ac||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Tc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===sa||i===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:K1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Zu,p={},M=e.getContextAttributes(),A=null,y=null,S=[],w=[],C=new Yt,_=null,T=null,I=new Rn;I.viewport=new He;let F=new Rn;F.viewport=new He;let B=[I,F],L=new Xl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let b=S[nt];return b===void 0&&(b=new Gr,S[nt]=b),b.getTargetRaySpace()},this.getControllerGrip=function(nt){let b=S[nt];return b===void 0&&(b=new Gr,S[nt]=b),b.getGripSpace()},this.getHand=function(nt){let b=S[nt];return b===void 0&&(b=new Gr,S[nt]=b),b.getHandSpace()};function V(nt){let b=w.indexOf(nt.inputSource);if(b===-1)return;let k=S[b];k!==void 0&&(k.update(nt.inputSource,nt.frame,c||o),k.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",tt);for(let nt=0;nt<S.length;nt++){let b=w[nt];b!==null&&(w[nt]=null,S[nt].disconnect(b))}P=null,U=null,m.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,y=null,le.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),T!==null){let nt=T.camera;nt.fov=T.fov,nt.zoom=T.zoom,nt.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,W=null,q=null;M.depth&&(q=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=M.stencil?Os:Oi,W=M.stencil?Kr:li);let ht={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new mn(f.textureWidth,f.textureHeight,{format:vi,type:Kn,depthTexture:new Hi(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(nt){for(let b=0;b<nt.removed.length;b++){let k=nt.removed[b],W=w.indexOf(k);W>=0&&(w[W]=null,S[W].disconnect(k))}for(let b=0;b<nt.added.length;b++){let k=nt.added[b],W=w.indexOf(k);if(W===-1){for(let ht=0;ht<S.length;ht++)if(ht>=w.length){w.push(k),W=ht;break}else if(w[ht]===null){w[ht]=k,W=ht;break}if(W===-1)break}let q=S[W];q&&q.connect(k)}}let j=new H,K=new H;function et(nt,b,k){j.setFromMatrixPosition(b.matrixWorld),K.setFromMatrixPosition(k.matrixWorld);let W=j.distanceTo(K),q=b.projectionMatrix.elements,ht=k.projectionMatrix.elements,at=q[14]/(q[10]-1),lt=q[14]/(q[10]+1),rt=(q[9]+1)/q[5],mt=(q[9]-1)/q[5],ut=(q[8]-1)/q[0],pt=(ht[8]+1)/ht[0],_t=at*ut,kt=at*pt,yt=W/(-ut+pt),Dt=yt*-ut;if(b.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Dt),nt.translateZ(yt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),q[10]===-1)nt.projectionMatrix.copy(b.projectionMatrix),nt.projectionMatrixInverse.copy(b.projectionMatrixInverse);else{let D=at+yt,se=lt+yt,Qt=_t-Dt,R=kt+(W-Dt),x=rt*lt/se*D,G=mt*lt/se*D;nt.projectionMatrix.makePerspective(Qt,R,x,G,D,se),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Lt(nt,b){b===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(b.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let b=nt.near,k=nt.far;m.texture!==null&&(m.depthNear>0&&(b=m.depthNear),m.depthFar>0&&(k=m.depthFar)),L.near=F.near=I.near=b,L.far=F.far=I.far=k,(P!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,U=L.far),L.layers.mask=nt.layers.mask|6,I.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let W=nt.parent,q=L.cameras;Lt(L,W);for(let ht=0;ht<q.length;ht++)Lt(q[ht],W);q.length===2?et(L,I,F):L.projectionMatrix.copy(I.projectionMatrix),T===null&&nt.isPerspectiveCamera&&(T={camera:nt,fov:nt.fov,zoom:nt.zoom}),vt(nt,L,W)};function vt(nt,b,k){k===null?nt.matrix.copy(b.matrixWorld):(nt.matrix.copy(k.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(b.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(b.projectionMatrix),nt.projectionMatrixInverse.copy(b.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Do*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(nt){return p[nt]};let ue=null;function fe(nt,b){if(h=b.getViewerPose(c||o),g=b,h!==null){let k=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let W=!1;k.length!==L.cameras.length&&(L.cameras.length=0,W=!0);for(let lt=0;lt<k.length;lt++){let rt=k[lt],mt=null;if(d!==null)mt=d.getViewport(rt);else{let pt=u.getViewSubImage(f,rt);mt=pt.viewport,lt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let ut=B[lt];ut===void 0&&(ut=new Rn,ut.layers.enable(lt),ut.viewport=new He,B[lt]=ut),ut.matrix.fromArray(rt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(rt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(mt.x,mt.y,mt.width,mt.height),lt===0&&(L.matrix.copy(ut.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),W===!0&&L.cameras.push(ut)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let lt=u.getDepthInformation(k[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(q&&q.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let lt=0;lt<k.length;lt++){let rt=k[lt].camera;if(rt){let mt=p[rt];mt||(mt=new Vo,p[rt]=mt);let ut=u.getCameraImage(rt);mt.sourceTexture=ut}}}}for(let k=0;k<S.length;k++){let W=w[k],q=S[k];W!==null&&q!==void 0&&q.update(W,b,c||o)}ue&&ue(nt,b),b.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:b}),g=null}let le=new Zp;le.setAnimationLoop(fe),this.setAnimationLoop=function(nt){ue=nt},this.dispose=function(){}}},j1=new he,tm=new ce;tm.set(-1,0,0,0,1,0,0,0,1);function Q1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Tu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,A,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),A=M.envMap,y=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let w=S.program;i.uniformBlockBinding(y,w)}function c(y,S){let w=s[y.id];w===void 0&&(m(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",M));let C=S.program;i.updateUBOMapping(y,C);let _=t.render.frame;r[y.id]!==_&&(f(y),r[y.id]=_)}function h(y){let S=u();y.__bindingPointIndex=S;let w=n.createBuffer(),C=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let S=s[y.id],w=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,T=w.length;_<T;_++){let I=w[_];if(Array.isArray(I))for(let F=0,B=I.length;F<B;F++)d(I[F],_,F,C);else d(I,_,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,S,w,C){if(v(y,S,w,C)===!0){let _=y.__offset,T=y.value;if(Array.isArray(T)){let I=0;for(let F=0;F<T.length;F++){let B=T[F],L=p(B);g(B,y.__data,I),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(I+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function g(y,S,w){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,w)}function v(y,S,w,C){let _=y.value,T=S+"_"+w;if(C[T]===void 0)return typeof _=="number"||typeof _=="boolean"?C[T]=_:ArrayBuffer.isView(_)?C[T]=_.slice():C[T]=_.clone(),!0;{let I=C[T];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return C[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function m(y){let S=y.uniforms,w=0,C=16;for(let T=0,I=S.length;T<I;T++){let F=Array.isArray(S[T])?S[T]:[S[T]];for(let B=0,L=F.length;B<L;B++){let P=F[B],U=Array.isArray(P.value)?P.value:[P.value];for(let V=0,X=U.length;V<X;V++){let tt=U[V],j=p(tt),K=w%C,et=K%j.boundary,Lt=K+et;w+=et,Lt!==0&&C-Lt<j.storage&&(w+=C-Lt),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=j.storage}}}let _=w%C;return _>0&&(w+=C-_),y.__size=w,y.__cache={},this}function p(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),S}function M(y){let S=y.target;S.removeEventListener("dispose",M);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function A(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:A}}var ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function ny(){return Wi===null&&(Wi=new Rs(ey,16,16,zs,Wn),Wi.name="DFG_LUT",Wi.minFilter=dn,Wi.magFilter=dn,Wi.wrapS=Bi,Wi.wrapT=Bi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Oc=class{constructor(t={}){let{canvas:e=_p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,m=new Set([ec,tc,Ql]),p=new Set([Kn,li,Jr,Kr,$l,jl]),M=new Uint32Array(4),A=new Int32Array(4),y=new H,S=null,w=null,C=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,L=null,P=null,U=null;this._outputColorSpace=An;let V=0,X=0,tt=null,j=-1,K=null,et=new He,Lt=new He,vt=null,ue=new ae(0),fe=0,le=e.width,nt=e.height,b=1,k=null,W=null,q=new He(0,0,le,nt),ht=new He(0,0,le,nt),at=!1,lt=new Cs,rt=!1,mt=!1,ut=new he,pt=new H,_t=new He,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Dt(){return tt===null?b:1}let D=i;function se(E,O){return e.getContext(E,O)}let Qt,R,x,G,Y,$,dt,gt,it,st,Mt,Kt,wt,bt,$t,ne,de,z,St,ot,Et,Pt,ct;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",qe,!1),e.addEventListener("webglcontextrestored",Le,!1),e.addEventListener("webglcontextcreationerror",Ei,!1),D===null){let O="webgl2";if(D=se(O,E),D===null)throw se(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(E){throw e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",Ei,!1),re("WebGLRenderer: "+E.message),E}function jt(){Qt=new c_(D),Qt.init(),Et=new J1(D,Qt),R=new Qv(D,Qt,t,Et),x=new Y1(D,Qt),R.reversedDepthBuffer&&f&&x.buffers.depth.setReversed(!0),L=D.createFramebuffer(),P=D.createFramebuffer(),U=D.createFramebuffer(),G=new f_(D),Y=new D1,$=new Z1(D,Qt,x,Y,R,Et,G),dt=new l_(I),gt=new pg(D),Pt=new $v(D,gt),it=new h_(D,gt,G,Pt),st=new p_(D,it,gt,Pt,G),z=new d_(D,R,$),$t=new t_(Y),Mt=new L1(I,dt,Qt,R,Pt,$t),Kt=new Q1(I,Y),wt=new U1,bt=new H1(Qt),de=new Kv(I,dt,x,st,g,l),ne=new q1(I,st,R),ct=new ty(D,G,R,x),St=new jv(D,Qt,G),ot=new u_(D,Qt,G),G.programs=Mt.programs,I.capabilities=R,I.extensions=Qt,I.properties=Y,I.renderLists=wt,I.shadowMap=ne,I.state=x,I.info=G}v!==Kn&&(T=new g_(v,e.width,e.height,a,s,r));let Gt=new Ju(I,D);this.xr=Gt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(E){E!==void 0&&(b=E,this.setSize(le,nt,!1))},this.getSize=function(E){return E.set(le,nt)},this.setSize=function(E,O,Q=!0){if(Gt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}le=E,nt=O,e.width=Math.floor(E*b),e.height=Math.floor(O*b),Q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(le*b,nt*b).floor()},this.setDrawingBufferSize=function(E,O,Q){le=E,nt=O,b=Q,e.width=Math.floor(E*Q),e.height=Math.floor(O*Q),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===Kn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,O,Q,Z){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,O,Q,Z),x.viewport(et.copy(q).multiplyScalar(b).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,O,Q,Z){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,O,Q,Z),x.scissor(Lt.copy(ht).multiplyScalar(b).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){x.setScissorTest(at=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){W=E},this.getClearColor=function(E){return E.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Q=!0){let Z=0;if(E){let J=!1;if(tt!==null){let Rt=tt.texture.format;J=m.has(Rt)}if(J){let Rt=tt.texture.type,Ut=p.has(Rt),At=de.getClearColor(),Ot=de.getClearAlpha(),qt=At.r,xe=At.g,_e=At.b;Ut?(M[0]=qt,M[1]=xe,M[2]=_e,M[3]=Ot,D.clearBufferuiv(D.COLOR,0,M)):(A[0]=qt,A[1]=xe,A[2]=_e,A[3]=Ot,D.clearBufferiv(D.COLOR,0,A))}else Z|=D.COLOR_BUFFER_BIT}O&&(Z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qe,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",Ei,!1),de.dispose(),wt.dispose(),bt.dispose(),Y.dispose(),dt.dispose(),st.dispose(),Pt.dispose(),ct.dispose(),Mt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",rd),Gt.removeEventListener("sessionend",od),Js.stop()};function qe(E){E.preventDefault(),wu("WebGLRenderer: Context Lost."),F=!0}function Le(){wu("WebGLRenderer: Context Restored."),F=!1;let E=G.autoReset,O=ne.enabled,Q=ne.autoUpdate,Z=ne.needsUpdate,J=ne.type;jt(),G.autoReset=E,ne.enabled=O,ne.autoUpdate=Q,ne.needsUpdate=Z,ne.type=J}function Ei(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ni(E){let O=E.target;O.removeEventListener("dispose",Ni),_0(O)}function _0(E){y0(E),Y.remove(E)}function y0(E){let O=Y.get(E).programs;O!==void 0&&(O.forEach(function(Q){Mt.releaseProgram(Q)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Q,Z,J,Rt){O===null&&(O=kt);let Ut=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=S0(E,O,Q,Z,J);x.setMaterial(Z,Ut);let Ot=Q.index,qt=1;if(Z.wireframe===!0){if(Ot=it.getWireframeAttribute(Q),Ot===void 0)return;qt=2}let xe=Q.drawRange,_e=Q.attributes.position,zt=xe.start*qt,De=(xe.start+xe.count)*qt;Rt!==null&&(zt=Math.max(zt,Rt.start*qt),De=Math.min(De,(Rt.start+Rt.count)*qt)),Ot!==null?(zt=Math.max(zt,0),De=Math.min(De,Ot.count)):_e!=null&&(zt=Math.max(zt,0),De=Math.min(De,_e.count));let hn=De-zt;if(hn<0||hn===1/0)return;Pt.setup(J,Z,At,Q,Ot);let $e,Ve=St;if(Ot!==null&&($e=gt.get(Ot),Ve=ot,Ve.setIndex($e)),J.isMesh)Z.wireframe===!0?(x.setLineWidth(Z.wireframeLinewidth*Dt()),Ve.setMode(D.LINES)):Ve.setMode(D.TRIANGLES);else if(J.isLine){let Bn=Z.linewidth;Bn===void 0&&(Bn=1),x.setLineWidth(Bn*Dt()),J.isLineSegments?Ve.setMode(D.LINES):J.isLineLoop?Ve.setMode(D.LINE_LOOP):Ve.setMode(D.LINE_STRIP)}else J.isPoints?Ve.setMode(D.POINTS):J.isSprite&&Ve.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Bn=J._multiDrawStarts,Nt=J._multiDrawCounts,Vn=J._multiDrawCount,Te=Ot?gt.get(Ot).bytesPerElement:1,pi=Y.get(Z).currentProgram.getUniforms();for(let Ui=0;Ui<Vn;Ui++)pi.setValue(D,"_gl_DrawID",Ui),Ve.render(Bn[Ui]/Te,Nt[Ui])}else if(J.isInstancedMesh)Ve.renderInstances(zt,hn,J.count);else if(Q.isInstancedBufferGeometry){let Bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nt=Math.min(Q.instanceCount,Bn);Ve.renderInstances(zt,hn,Nt)}else Ve.render(zt,hn)};function sd(E,O,Q,Z){B!==null&&E.isNodeMaterial&&B.setObject(Z,E),rt===!0&&$t.setState(E,Q,!1),E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=Un,E.needsUpdate=!0,qa(E,O,Z),E.side=Fs,E.needsUpdate=!0,qa(E,O,Z),E.side=Ze):qa(E,O,Z)}this.compile=function(E,O,Q=null){Q===null&&(Q=E),B!==null&&B.renderStart(E,O,Q),w=bt.get(Q),w.init(O),_.push(w),Q.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),E!==Q&&E.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),mt=this.localClippingEnabled,rt=$t.init(this.clippingPlanes,mt),rt===!0&&$t.setGlobalState(this.clippingPlanes,O),B!==null&&ne.render(w.state.shadowsArray,Q,O);let Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Rt=J.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let At=Rt[Ut];sd(At,Q,O,J),Z.add(At)}else sd(Rt,Q,O,J),Z.add(Rt)}),w=_.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(E,O,Q=null){let Z=this.compile(E,O,Q);return new Promise(J=>{function Rt(){if(Z.forEach(function(Ut){let Ot=Y.get(Ut).currentProgram;(Ot===void 0||Ot.isReady())&&Z.delete(Ut)}),Z.size===0){J(E);return}setTimeout(Rt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Sh=null;function M0(E){Sh&&Sh(E)}function rd(){Js.stop()}function od(){Js.start()}let Js=new Zp;Js.setAnimationLoop(M0),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(E){Sh=E,Gt.setAnimationLoop(E),E===null?Js.stop():Js.start()},Gt.addEventListener("sessionstart",rd),Gt.addEventListener("sessionend",od),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(E,O);let Q=Gt.enabled===!0&&Gt.isPresenting===!0,Z=T!==null&&(tt===null||Q)&&T.begin(I,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(O),O=Gt.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,O,tt),w=bt.get(E,_.length),w.init(O),w.state.textureUnits=$.getTextureUnits(),_.push(w),ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),lt.setFromProjectionMatrix(ut,Ri,O.reversedDepth),mt=this.localClippingEnabled,rt=$t.init(this.clippingPlanes,mt),S=wt.get(E,C.length),S.init(),C.push(S),Gt.enabled===!0&&Gt.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&Eh(Ut,O,-1/0,I.sortObjects)}Eh(E,O,0,I.sortObjects),S.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&S.sort(k,W),yt=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,yt&&de.addToRenderList(S,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&$t.beginShadows();let J=w.state.shadowsArray;if(ne.render(J,E,O),rt===!0&&$t.endShadows(),(Z&&T.hasRenderPass())===!1){let Ut=S.opaque,At=S.transmissive;if(w.setupLights(),O.isArrayCamera){let Ot=O.cameras;if(At.length>0)for(let qt=0,xe=Ot.length;qt<xe;qt++){let _e=Ot[qt];ld(Ut,At,E,_e)}yt&&de.render(E);for(let qt=0,xe=Ot.length;qt<xe;qt++){let _e=Ot[qt];ad(S,E,_e,_e.viewport)}}else At.length>0&&ld(Ut,At,E,O),yt&&de.render(E),ad(S,E,O)}tt!==null&&X===0&&($.updateMultisampleRenderTarget(tt),$.updateRenderTargetMipmap(tt)),Z&&T.end(I),E.isScene===!0&&E.onAfterRender(I,E,O),Pt.resetDefaultState(),j=-1,K=null,_.pop(),_.length>0?(w=_[_.length-1],$.setTextureUnits(w.state.textureUnits),rt===!0&&$t.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,B!==null&&B.renderEnd()};function Eh(E,O,Q,Z){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(lt)){Z&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);let Ut=st.update(E),At=E.material;At.visible&&S.push(E,Ut,At,Q,_t.z,null,O)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(lt))){let Ut=st.update(E),At=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),_t.copy(Ut.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(At)){let Ot=Ut.groups;for(let qt=0,xe=Ot.length;qt<xe;qt++){let _e=Ot[qt],zt=At[_e.materialIndex];zt&&zt.visible&&S.push(E,Ut,zt,Q,_t.z,_e,O)}}else At.visible&&S.push(E,Ut,At,Q,_t.z,null,O)}}let Rt=E.children;for(let Ut=0,At=Rt.length;Ut<At;Ut++)Eh(Rt[Ut],O,Q,Z)}function ad(E,O,Q,Z){let{opaque:J,transmissive:Rt,transparent:Ut}=E;w.setupLightsView(Q),rt===!0&&$t.setGlobalState(I.clippingPlanes,Q),Z&&x.viewport(et.copy(Z)),J.length>0&&Xa(J,O,Q),Rt.length>0&&Xa(Rt,O,Q),Ut.length>0&&Xa(Ut,O,Q),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function ld(E,O,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let zt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new mn(1,1,{generateMipmaps:!0,type:zt?Wn:Kn,minFilter:Pi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[Z.id],Ut=Z.viewport||et;Rt.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let At=I.getRenderTarget(),Ot=I.getActiveCubeFace(),qt=I.getActiveMipmapLevel();I.setRenderTarget(Rt),I.getClearColor(ue),fe=I.getClearAlpha(),fe<1&&I.setClearColor(16777215,.5),I.clear(),yt&&de.render(Q);let xe=I.toneMapping;I.toneMapping=ai;let _e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),rt===!0&&$t.setGlobalState(I.clippingPlanes,Z),Xa(E,Q,Z),$.updateMultisampleRenderTarget(Rt),$.updateRenderTargetMipmap(Rt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let De=0,hn=O.length;De<hn;De++){let $e=O[De],{object:Ve,geometry:Bn,material:Nt,group:Vn}=$e;if(Nt.side===Ze&&Ve.layers.test(Z.layers)){let Te=Nt.side;Nt.side=Un,Nt.needsUpdate=!0,cd(Ve,Q,Z,Bn,Nt,Vn),Nt.side=Te,Nt.needsUpdate=!0,zt=!0}}zt===!0&&($.updateMultisampleRenderTarget(Rt),$.updateRenderTargetMipmap(Rt))}I.setRenderTarget(At,Ot,qt),I.setClearColor(ue,fe),_e!==void 0&&(Z.viewport=_e),I.toneMapping=xe}function Xa(E,O,Q){let Z=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Rt=E.length;J<Rt;J++){let Ut=E[J],{object:At,geometry:Ot,group:qt}=Ut,xe=Ut.material;xe.allowOverride===!0&&Z!==null&&(xe=Z),At.layers.test(Q.layers)&&cd(At,O,Q,Ot,xe,qt)}}function cd(E,O,Q,Z,J,Rt){B!==null&&J.isNodeMaterial&&B.setObject(E,J),E.onBeforeRender(I,O,Q,Z,J,Rt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(I,O,Q,Z,E,Rt),J.transparent===!0&&J.side===Ze&&J.forceSinglePass===!1?(J.side=Un,J.needsUpdate=!0,I.renderBufferDirect(Q,O,Z,J,E,Rt),J.side=Fs,J.needsUpdate=!0,I.renderBufferDirect(Q,O,Z,J,E,Rt),J.side=Ze):I.renderBufferDirect(Q,O,Z,J,E,Rt),E.onAfterRender(I,O,Q,Z,J,Rt)}function qa(E,O,Q){O.isScene!==!0&&(O=kt);let Z=Y.get(E),J=w.state.lights,Rt=w.state.shadowsArray,Ut=J.state.version,At=Mt.getParameters(E,J.state,Rt,O,Q,w.state.lightProbeGridArray),Ot=Mt.getProgramCacheKey(At),qt=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=dt.get(E.envMap||Z.environment,xe),Z.envMapRotation=Z.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",Ni),qt=new Map,Z.programs=qt);let _e=qt.get(Ot);if(_e!==void 0){if(Z.currentProgram===_e&&Z.lightsStateVersion===Ut)return ud(E,At),_e}else At.uniforms=Mt.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Q,At),E.onBeforeCompile(At,I),_e=Mt.acquireProgram(At,Ot),qt.set(Ot,_e),Z.uniforms=At.uniforms;let zt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=$t.uniform),ud(E,At),Z.needsLights=w0(E),Z.lightsStateVersion=Ut,Z.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.lightProbe.value=J.state.probe,zt.sunLights.value=J.state.sun,zt.sunLightShadows.value=J.state.sunShadow,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.sunShadowMatrix.value=J.state.sunShadowMatrix,zt.sunShadowCascade.value=J.state.sunShadowCascade,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=w.state.lightProbeGridArray.length>0,Z.currentProgram=_e,Z.uniformsList=null,_e}function hd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=to.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ud(E,O){let Q=Y.get(E);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function b0(E,O){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(O.matrixWorld);for(let Q=0,Z=E.length;Q<Z;Q++){let J=E[Q];if(J.texture!==null&&J.boundingBox.containsPoint(y))return J}return null}function S0(E,O,Q,Z,J){O.isScene!==!0&&(O=kt),$.resetTextureUnits();let Rt=O.fog,Ut=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,At=tt===null?I.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:be.workingColorSpace,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=dt.get(Z.envMap||Ut,Ot),xe=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_e=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!Q.morphAttributes.position,De=!!Q.morphAttributes.normal,hn=!!Q.morphAttributes.color,$e=ai;Z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&($e=I.toneMapping);let Ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bn=Ve!==void 0?Ve.length:0,Nt=Y.get(Z),Vn=w.state.lights;if(rt===!0&&(mt===!0||E!==K)){let Ye=E===K&&Z.id===j;$t.setState(Z,E,Ye)}let Te=!1;Z.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Vn.state.version||Nt.outputColorSpace!==At||J.isBatchedMesh&&Nt.batching===!1||!J.isBatchedMesh&&Nt.batching===!0||J.isBatchedMesh&&Nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Nt.instancing===!1||!J.isInstancedMesh&&Nt.instancing===!0||J.isSkinnedMesh&&Nt.skinning===!1||!J.isSkinnedMesh&&Nt.skinning===!0||J.isInstancedMesh&&Nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Nt.instancingMorph===!1&&J.morphTexture!==null||Nt.envMap!==qt||Z.fog===!0&&Nt.fog!==Rt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==$t.numPlanes||Nt.numIntersection!==$t.numIntersection)||Nt.vertexAlphas!==xe||Nt.vertexTangents!==_e||Nt.morphTargets!==zt||Nt.morphNormals!==De||Nt.morphColors!==hn||Nt.toneMapping!==$e||Nt.morphTargetsCount!==Bn||!!Nt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Te=!0):(Te=!0,Nt.__version=Z.version);let pi=Nt.currentProgram;Te===!0&&(pi=qa(Z,O,J),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,pi,Nt));let Ui=!1,_s=!1,Mr=!1,ke=pi.getUniforms(),rn=Nt.uniforms;if(x.useProgram(pi.program)&&(Ui=!0,_s=!0,Mr=!0),Z.id!==j&&(j=Z.id,_s=!0),Nt.needsLights){let Ye=b0(w.state.lightProbeGridArray,J);Nt.lightProbeGrid!==Ye&&(Nt.lightProbeGrid=Ye,_s=!0)}if(Ui||K!==E){x.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(D,"projectionMatrix",E.projectionMatrix),ke.setValue(D,"viewMatrix",E.matrixWorldInverse);let Ms=ke.map.cameraPosition;Ms!==void 0&&Ms.setValue(D,pt.setFromMatrixPosition(E.matrixWorld)),R.logarithmicDepthBuffer&&ke.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ke.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,_s=!0,Mr=!0)}if(Nt.needsLights&&(Vn.state.sunShadowMap.length>0&&ke.setValue(D,"sunShadowMap",Vn.state.sunShadowMap,$),Vn.state.directionalShadowMap.length>0&&ke.setValue(D,"directionalShadowMap",Vn.state.directionalShadowMap,$),Vn.state.spotShadowMap.length>0&&ke.setValue(D,"spotShadowMap",Vn.state.spotShadowMap,$),Vn.state.pointShadowMap.length>0&&ke.setValue(D,"pointShadowMap",Vn.state.pointShadowMap,$)),J.isSkinnedMesh){ke.setOptional(D,J,"bindMatrix"),ke.setOptional(D,J,"bindMatrixInverse");let Ye=J.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ke.setValue(D,"boneTexture",Ye.boneTexture,$))}J.isBatchedMesh&&(ke.setOptional(D,J,"batchingTexture"),ke.setValue(D,"batchingTexture",J._matricesTexture,$),ke.setOptional(D,J,"batchingIdTexture"),ke.setValue(D,"batchingIdTexture",J._indirectTexture,$),ke.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&ke.setValue(D,"batchingColorTexture",J._colorsTexture,$));let ys=Q.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&z.update(J,Q,pi),(_s||Nt.receiveShadow!==J.receiveShadow)&&(Nt.receiveShadow=J.receiveShadow,ke.setValue(D,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(rn.envMapIntensity.value=O.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ny()),_s){if(ke.setValue(D,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&E0(rn,Mr),Rt&&Z.fog===!0&&Kt.refreshFogUniforms(rn,Rt),Kt.refreshMaterialUniforms(rn,Z,b,nt,w.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.lightProbeGrid){let Ye=Nt.lightProbeGrid;rn.probesSH.value=Ye.texture,rn.probesMin.value.copy(Ye.boundingBox.min),rn.probesMax.value.copy(Ye.boundingBox.max),rn.probesResolution.value.copy(Ye.resolution)}to.upload(D,hd(Nt),rn,$)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(to.upload(D,hd(Nt),rn,$),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ke.setValue(D,"center",J.center),ke.setValue(D,"modelViewMatrix",J.modelViewMatrix),ke.setValue(D,"normalMatrix",J.normalMatrix),ke.setValue(D,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ye=Z.uniformsGroups;for(let Ms=0,br=Ye.length;Ms<br;Ms++){let dd=Ye[Ms];ct.update(dd,pi),ct.bind(dd,pi)}}return pi}function E0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function w0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,O,Q){let Z=Y.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=O,Y.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Q=Y.get(E);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Q=0){tt=E,V=O,X=Q;let Z=null,J=!1,Rt=!1;if(E){let At=Y.get(E);if(At.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(D.FRAMEBUFFER,At.__webglFramebuffer),et.copy(E.viewport),Lt.copy(E.scissor),vt=E.scissorTest,x.viewport(et),x.scissor(Lt),x.setScissorTest(vt),j=-1;return}else if(At.__webglFramebuffer===void 0)$.setupRenderTarget(E);else if(At.__hasExternalTextures)$.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let xe=E.depthTexture;if(At.__boundDepthTexture!==xe){if(xe!==null&&Y.has(xe)&&(E.width!==xe.image.width||E.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);let qt=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?Z=qt[O][Q]:Z=qt[O],J=!0):E.samples>0&&$.useMultisampledRTT(E)===!1?Z=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[Q]:Z=qt,et.copy(E.viewport),Lt.copy(E.scissor),vt=E.scissorTest}else et.copy(q).multiplyScalar(b).floor(),Lt.copy(ht).multiplyScalar(b).floor(),vt=at;if(Q!==0&&(Z=L),x.bindFramebuffer(D.FRAMEBUFFER,Z)&&x.drawBuffers(E,Z),x.viewport(et),x.scissor(Lt),x.setScissorTest(vt),J){let At=Y.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,Q)}else if(Rt){let At=O;for(let Ot=0;Ot<E.textures.length;Ot++){let qt=Y.get(E.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,qt.__webglTexture,Q,At)}}else if(E!==null&&Q!==0){let At=Y.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,Q)}j=-1};function fd(E){let O=Y.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=R.textureFormatReadable(E.format),O.__typeReadable=R.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Q,Z,J,Rt,Ut,At=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){x.bindFramebuffer(D.FRAMEBUFFER,Ot);try{let qt=E.textures[At],xe=qt.format,_e=qt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let zt=fd(qt);if(zt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-Z&&Q>=0&&Q<=E.height-J&&D.readPixels(O,Q,Z,J,Et.convert(xe),Et.convert(_e),Rt)}finally{let qt=tt!==null?Y.get(tt).__webglFramebuffer:null;x.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Q,Z,J,Rt,Ut,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot)if(O>=0&&O<=E.width-Z&&Q>=0&&Q<=E.height-J){x.bindFramebuffer(D.FRAMEBUFFER,Ot);let qt=E.textures[At],xe=qt.format,_e=qt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let zt=fd(qt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.bufferData(D.PIXEL_PACK_BUFFER,Rt.byteLength,D.STREAM_READ),D.readPixels(O,Q,Z,J,Et.convert(xe),Et.convert(_e),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let hn=tt!==null?Y.get(tt).__webglFramebuffer:null;x.bindFramebuffer(D.FRAMEBUFFER,hn);let $e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mp(D,$e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Rt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(De),D.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(E.image.width*Z),Rt=Math.floor(E.image.height*Z),Ut=O!==null?O.x:0,At=O!==null?O.y:0;$.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Ut,At,J,Rt),x.unbindTexture()},this.copyTextureToTexture=function(E,O,Q=null,Z=null,J=0,Rt=0){let Ut,At,Ot,qt,xe,_e,zt,De,hn,$e=E.isCompressedTexture?E.mipmaps[Rt]:E.image;if(Q!==null)Ut=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,xe=Q.min.y,_e=Q.isBox3?Q.min.z:0;else{let rn=Math.pow(2,-J);Ut=Math.floor($e.width*rn),At=Math.floor($e.height*rn),E.isDataArrayTexture?Ot=$e.depth:E.isData3DTexture?Ot=Math.floor($e.depth*rn):Ot=1,qt=0,xe=0,_e=0}Z!==null?(zt=Z.x,De=Z.y,hn=Z.z):(zt=0,De=0,hn=0);let Ve=Et.convert(O.format),Bn=Et.convert(O.type),Nt;O.isData3DTexture?($.setTexture3D(O,0),Nt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($.setTexture2DArray(O,0),Nt=D.TEXTURE_2D_ARRAY):($.setTexture2D(O,0),Nt=D.TEXTURE_2D),x.activeTexture(D.TEXTURE0),x.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),x.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),x.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Vn=x.getParameter(D.UNPACK_ROW_LENGTH),Te=x.getParameter(D.UNPACK_IMAGE_HEIGHT),pi=x.getParameter(D.UNPACK_SKIP_PIXELS),Ui=x.getParameter(D.UNPACK_SKIP_ROWS),_s=x.getParameter(D.UNPACK_SKIP_IMAGES);x.pixelStorei(D.UNPACK_ROW_LENGTH,$e.width),x.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$e.height),x.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),x.pixelStorei(D.UNPACK_SKIP_ROWS,xe),x.pixelStorei(D.UNPACK_SKIP_IMAGES,_e);let Mr=E.isDataArrayTexture||E.isData3DTexture,ke=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let rn=Y.get(E),ys=Y.get(O),Ye=Y.get(rn.__renderTarget),Ms=Y.get(ys.__renderTarget);x.bindFramebuffer(D.READ_FRAMEBUFFER,Ye.__webglFramebuffer),x.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let br=0;br<Ot;br++)Mr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,J,_e+br),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(O).__webglTexture,Rt,hn+br)),D.blitFramebuffer(qt,xe,Ut,At,zt,De,Ut,At,D.DEPTH_BUFFER_BIT,D.NEAREST);x.bindFramebuffer(D.READ_FRAMEBUFFER,null),x.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Y.has(E)){let rn=Y.get(E),ys=Y.get(O);x.bindFramebuffer(D.READ_FRAMEBUFFER,P),x.bindFramebuffer(D.DRAW_FRAMEBUFFER,U);for(let Ye=0;Ye<Ot;Ye++)Mr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,J,_e+Ye):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,J),ke?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ys.__webglTexture,Rt,hn+Ye):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ys.__webglTexture,Rt),J!==0?D.blitFramebuffer(qt,xe,Ut,At,zt,De,Ut,At,D.COLOR_BUFFER_BIT,D.NEAREST):ke?D.copyTexSubImage3D(Nt,Rt,zt,De,hn+Ye,qt,xe,Ut,At):D.copyTexSubImage2D(Nt,Rt,zt,De,qt,xe,Ut,At);x.bindFramebuffer(D.READ_FRAMEBUFFER,null),x.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ke?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Nt,Rt,zt,De,hn,Ut,At,Ot,Ve,Bn,$e.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,Rt,zt,De,hn,Ut,At,Ot,Ve,$e.data):D.texSubImage3D(Nt,Rt,zt,De,hn,Ut,At,Ot,Ve,Bn,$e):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Rt,zt,De,Ut,At,Ve,Bn,$e.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Rt,zt,De,$e.width,$e.height,Ve,$e.data):D.texSubImage2D(D.TEXTURE_2D,Rt,zt,De,Ut,At,Ve,Bn,$e);x.pixelStorei(D.UNPACK_ROW_LENGTH,Vn),x.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),x.pixelStorei(D.UNPACK_SKIP_PIXELS,pi),x.pixelStorei(D.UNPACK_SKIP_ROWS,Ui),x.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),Rt===0&&O.generateMipmaps&&D.generateMipmap(Nt),x.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&$.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$.setTextureCube(E,0):E.isData3DTexture?$.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$.setTexture2DArray(E,0):$.setTexture2D(E,0),x.unbindTexture()},this.resetState=function(){V=0,X=0,tt=null,x.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function ci(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Se,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=em(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=em(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function em(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ca=new H;function _i(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ca.copy(t),ca[i]=0,ca.normalize();let c=.5*o/(o+a),h=1-ca.angleTo(n)/l;return Math.sign(ca[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ha=class n extends ri{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new H,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[M+0]=_i(v,c,"z","y",r,i),d[M+1]=1-_i(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[M+0]=1-_i(v,c,"z","y",r,i),d[M+1]=1-_i(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[M+0]=1-_i(v,c,"x","z",r,t),d[M+1]=_i(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[M+0]=1-_i(v,c,"x","z",r,t),d[M+1]=1-_i(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[M+0]=1-_i(v,c,"x","y",r,t),d[M+1]=1-_i(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[M+0]=_i(v,c,"x","y",r,t),d[M+1]=1-_i(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Ht=n=>document.getElementById(n),{sin:xt,cos:Bt,abs:ft,min:Vt,max:Ft,PI:It,sqrt:yo,floor:ee,hypot:Xt,exp:Xs,atan2:qn,sign:wn,round:Xe}=Math,Wt=(n,t,e)=>n<t?t:n>e?e:n,te=(n,t,e)=>n+(t-n)*e,Fe=(n,t,e)=>(e=Wt((e-n)/(t-n),0,1),e*e*(3-2*e)),Ae=n=>(n=(n+It)%(2*It),(n<0?n+2*It:n)-It),Me=(n,t,e,i)=>te(n,t,1-Xs(-e*i)),ua=20,pe=()=>{ua=ua+1831565813|0;let n=Math.imul(ua^ua>>>15,1|ua);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},Zt=(n,t)=>n+(t-n)*pe(),ln=n=>n[ee(pe()*n.length)],Jt=n=>new ae(n),Pe=(n,t,e)=>new H(n,t,e),an=null;var qi=3;var th=7,pr=Pe(0,.185,-1).normalize(),We={pbr:1,normal:1,alpha:1,shadow:1,ibl:1,emissive:1,planar:1,particles:1,clearcoat:1,volumetric:1,bloom:1,blur:1},ro=Ht("view"),Sn=new Oc({canvas:ro,antialias:!1,powerPreference:"high-performance"});Sn.shadowMap.enabled=!0;Sn.shadowMap.type=rr;Sn.shadowMap.autoUpdate=!1;Sn.toneMapping=ai;Sn.info.autoReset=!1;var Oe=new er;Oe.fog=new Fo(15316108,.0021);var ge=new Rn(60,1,.25,2600);function Gf(n,t,e){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<e;o++,t*=2,s*=.5){let a=new Float32Array(t*t).map(()=>pe());for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=c/n*t,u=l/n*t,f=ee(h),d=ee(u),g=Fe(0,1,h-f),v=Fe(0,1,u-d),m=d%t*t,p=(d+1)%t*t,M=(f+1)%t;i[l*n+c]+=s*te(te(a[m+f],a[m+M],g),te(a[p+f],a[p+M],g),v)}r+=s}return i.map(o=>o/r)}function Wf(n,t,e){let i=new Uint8Array(n*n*4);for(let r=0;r<n*n;r++){let o=t(r%n,ee(r/n),r);i[r*4]=o[0],i[r*4+1]=o[1],i[r*4+2]=o[2],i[r*4+3]=o[3]??255}let s=new Rs(i,n,n);return s.wrapS=s.wrapT=zr,s.magFilter=dn,s.minFilter=Pi,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=An),s.needsUpdate=!0,s}function uh(n,t,e){return Wf(n,(i,s)=>{let r=(c,h)=>t[(h+n)%n*n+(c+n)%n],o=(r(i-1,s)-r(i+1,s))*e,a=(r(i,s-1)-r(i,s+1))*e,l=127.5/yo(o*o+a*a+1);return[127.5+o*l,127.5+a*l,127.5+l]})}var co=256,vm=61,_m=Gf(co,5,4),Mo=Wf(co,(n,t,e)=>{let i=_m[e]*255;return[i,i,i]});Mo.generateMipmaps=!1;Mo.minFilter=dn;var ym=(n,t)=>{let e=i=>ft(((i+40)%80+80)%80-40);return[e(n),e(t)]};function go(n,t){let[e,i]=an?[ft(h0(n,t)[1]),40]:ym(n,t);if(!an&&(e>th&&i>th||ft(n)>248||ft(t)>248))return 0;let s=a=>(a/vm%1+1)%1*co,r=_m[ee(s(t))%co*co+ee(s(n))%co],o=Vt(e,i);return Fe(.54,.585,r+.07*Fe(4,7,o))}var Mm=(()=>{let t=Gf(256,8,3),e=new Float32Array(256*256);for(let i=0;i<e.length;i++)e[i]=t[i]*.5;for(let i=0;i<2600;i++){let s=pe()*256,r=pe()*256,o=Zt(1.5,4.2),a=Zt(.2,.6);for(let l=-5;l<=5;l++)for(let c=-5;c<=5;c++){let h=Xt(c,l)/o;if(h<1){let u=(ee(r)+l+256)%256*256+(ee(s)+c+256)%256;e[u]=Ft(e[u],.2+a*yo(1-h*h))}}}return e})(),bm=uh(256,Mm,2.4),sy=Wf(256,(n,t,e)=>{let i=58+Mm[e]*62;return[i,i*.98,i*.97]},!0),Sm=(()=>{let t=new Float32Array(16384).fill(9),e=[];for(let i=0;i<260;i++)e.push([pe()*128,pe()*128]);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=99,o=99;for(let a of e){let l=ft(a[0]-s),c=ft(a[1]-i);l=Vt(l,128-l),c=Vt(c,128-c);let h=Xt(l,c);h<r?(o=r,r=h):h<o&&(o=h)}t[i*128+s]=Vt(1,(o-r)*.55)}return uh(128,t,1.6)})(),ry=uh(64,(()=>{let n=new Float32Array(4096);for(let t=0;t<64;t++)for(let e=0;e<64;e++)n[t*64+e]=(e+(t<32?t:64-t))%16<4||ft(t-32)<3?0:1;return n})(),2),Em=uh(256,Gf(256,6,5),9),cn={uGold:{value:0},uNight:{value:0},uSun:{value:pr},uMorph:{value:0},uEnv:{value:0},uTime:{value:0},uN:{value:Mo}},wm=new xn({uniforms:cn,side:Un,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 uSun; uniform float uMorph,uEnv,uTime,uGold,uNight; uniform sampler2D uN;
  float n2(vec2 p){return texture2D(uN,p).r;}
  vec3 slice(vec2 q,float r,out float a){
    float ang=atan(q.y,q.x); a=1.-smoothstep(.985,1.,r);
    vec3 rind=vec3(1.,.25,.01)*1.25, pith=vec3(1.,.80,.5)*1.25;
    float s=6.2831853/10., k=abs(mod(ang+.12,s)-s*.5); float gap=(s*.5-k)*r;
    float seg=smoothstep(.018,.034,gap)*smoothstep(.86,.835,r)*smoothstep(.06,.09,r);
    float fib=n2(vec2(ang*1.3,r*.22))*.6+n2(vec2(ang*3.1,r*.5+.3))*.4;
    vec3 pulp=mix(vec3(1.0,.20,.005),vec3(1.55,.50,.03),smoothstep(.3,.7,fib));
    vec3 c=mix(pith,pulp,seg); return mix(c,rind,smoothstep(.925,.94,r)); }
  void main(){ vec3 d=normalize(vD); float h=d.y; float sd=max(dot(d,uSun),0.);
    vec3 c=mix(vec3(1.02,.60,.36),vec3(.62,.72,.80),smoothstep(-.02,.22,h)); c=mix(c,vec3(.13,.33,.62),smoothstep(.12,.75,h));
    c=mix(c,vec3(.95,.50,.42),.35*smoothstep(.25,.0,h)*(1.-sd));
    vec3 gz=mix(mix(vec3(1.35,.40,.10),vec3(.95,.36,.30),smoothstep(0.,.18,h)),mix(vec3(.42,.27,.46),vec3(.07,.12,.30),smoothstep(.3,.9,h)),smoothstep(.06,.42,h)); c=mix(c,gz,uGold);
    vec3 nz=mix(vec3(.085,.045,.13),vec3(.006,.010,.032),smoothstep(-.02,.45,h))+vec3(.42,.10,.20)*pow(sd,5.)*smoothstep(.3,0.,h)*.8;
    if(h>0.&&uEnv<.5){ vec3 q=floor(d*170.); float st=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5); vec3 fq=fract(d*170.)-.5; nz+=vec3(.9,.95,1.1)*step(.9965,st)*smoothstep(.45,.1,length(fq))*smoothstep(.05,.3,h); }
    c=mix(c,nz,uNight);
    c+=(vec3(1.,.42,.12)*pow(sd,7.)*(.55+uGold*.5)+mix(vec3(1.,.62,.28),vec3(1.,.34,.10),uGold)*pow(sd,60.)*1.1)*(1.-uNight);
    if(h>.01){ vec2 p=d.xz/(h+.14); float w=n2(p*.045+uTime*.0004)*.62+n2(p*.13-uTime*.0006)*.38; float cl=smoothstep(.5,.72,w)*smoothstep(.01,.2,h);
      vec3 lit=mix(vec3(.86,.62,.58),vec3(1.5,1.12,.82),smoothstep(.75,.5,w)+.3*pow(sd,4.)); lit=mix(lit,mix(vec3(.50,.22,.32),vec3(1.9,.66,.26),smoothstep(.75,.5,w)),uGold); lit=mix(lit,vec3(.045,.035,.075),uNight); c=mix(c,lit,cl*.75); }
    if(h<0.) c=mix(c,mix(vec3(.30,.27,.25),vec3(.62,.42,.30),pow(sd,2.))*mix(1.,.12,uNight),smoothstep(0.,-.06,h));
    if(uEnv<.5){ vec3 rt=normalize(cross(uSun,vec3(0,1,0))), up=cross(rt,uSun);
      float R0=mix(.128,mix(.036,.056,uGold),smoothstep(0.,1.,uMorph)); vec2 q=vec2(dot(d,rt),dot(d,up))/R0; float r=length(q)+(dot(d,uSun)<0.?9.:0.);
      float a; float spin=uMorph*2.; q=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q; vec3 s=slice(q,r,a);
      s=mix(s,mix(vec3(46.,25.,9.),vec3(34.,9.,1.6),uGold),smoothstep(.45,1.,uMorph)*smoothstep(1.,.55,r*.8)+0.*r); a*=smoothstep(-.004,.002,h); c=mix(c,s,a); }
    gl_FragColor=vec4(c,1.); }`}),Fa=new we(new Vi(1,48,32),wm);Fa.frustumCulled=!1;Fa.renderOrder=-10;Oe.add(Fa);var Hc=null,Tm=[],df=new er,oy=new eo(Sn);{let n=wm.clone();n.uniforms={...cn,uEnv:{value:1}},df.add(new we(Fa.geometry,n));for(let t=0;t<26;t++){let e=t/26*2*It,i=ft(Ae(e-It));if(i<.22)continue;let s=.5+t*7%5*.34,r=new we(new ri(.95,s,.3),new Jn);r.position.set(xt(e)*5,s/2-.1,Bt(e)*5),r.lookAt(0,s/2-.1,0),r.userData={lit:i<1.4?.22:.8,neon:Jt(["#ff2f86","#16d8d0","#ff8a1a","#7a3cff"][t%4])},df.add(r),Tm.push(r)}}function Am(){let n=cn.uNight.value,t=cn.uGold.value;for(let i of Tm){let s=i.userData.lit*(1-n);i.material.color.setRGB(.62*s,.47*s*(1-.3*t),.42*s*(1-.4*t)).lerp(i.userData.neon,n*.16)}let e=Hc;Hc=oy.fromScene(df,.004,.1,10),Oe.environment=Hc.texture,Je&&(Je.paint.envMap=Je.chrome.envMap=Je.rim.envMap=Hc.texture),e?.dispose()}var Je;Am();Oe.environmentIntensity=.95;var Xf=new Yo(9413816,4864560,0);Oe.add(Xf);var Hs=new Jo(16769720,0,46,.52,.65,1.1);Oe.add(Hs,Hs.target);var En=new Ko(16758904,5.2);En.castShadow=!0;En.shadow.mapSize.set(2048,2048);En.shadow.bias=-6e-4;En.shadow.normalBias=.06;En.shadow.radius=2;{let n=En.shadow.camera;n.left=n.bottom=-62,n.right=n.top=62,n.near=10,n.far=620}Oe.add(En,En.target);var qf=new mn(512,256,{type:Wn,generateMipmaps:!0,minFilter:Pi}),xr={uNight:cn.uNight,uLamp:{value:0},tRefl:{value:qf.texture},uReflM:{value:new he},tPud:{value:Mo},tWat:{value:Em},uTime:cn.uTime,uPlanar:{value:1},uRip:{value:Array.from({length:8},()=>Pe(0,0,-99))}},Ta=new tn({map:sy,normalMap:bm,normalScale:new Yt(.7,.7),roughness:.93,metalness:0});Ta.onBeforeCompile=n=>{Object.assign(n.uniforms,xr),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
  varying vec3 vWp; uniform sampler2D tRefl,tPud,tWat; uniform mat4 uReflM; uniform float uTime,uPlanar,uNight,uLamp; uniform vec3 uRip[8];
  float gPud,gWet; vec2 gTilt;
  float bx(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`).replace("#include <map_fragment>",`#include <map_fragment>
  { vec2 p=vWp.xz; vec2 g=abs(mod(p+40.,80.)-40.); float n=texture2D(tPud,p/${vm}.).r; float big=texture2D(tPud,p/211.).r;
    diffuseColor.rgb*=mix(.75,1.15,big);
    float fade=1.; vec3 white=vec3(.72,.70,.66), yel=vec3(.80,.47,.06); float w=0.,y=0.;
    // the road we are on runs along the axis whose distance is larger
    vec2 q=g.x<g.y?g:g.yx; float al=g.x<g.y?p.y:p.x; float ac=g.x<g.y?p.x:p.y;
    float seg=step(12.6,q.y);
    y=max(bx(q.x,.10,.22),0.)*seg; w=max(w,bx(q.x,3.72,3.86)*seg*step(.5,fract(al/6.)));
    w=max(w,bx(q.y,12.3,12.8)*step(q.x,3.7)); 
    float cw=mod(ac+.45,1.3); w=max(w,bx(q.y,8.1,11.4)*bx(cw,.25,.9)*step(q.x,6.6));
    float wear=smoothstep(.28,.5,texture2D(tPud,p/3.1).r+.12);
    diffuseColor.rgb=mix(diffuseColor.rgb,white,w*wear*.9); diffuseColor.rgb=mix(diffuseColor.rgb,yel,y*wear*.9);
    float e=min(g.x,g.y); gPud=smoothstep(.54,.585,n+.07*smoothstep(4.,7.,e)); gWet=max(smoothstep(.32,.54,n+.05*smoothstep(3.,7.,e)),uNight*.62);
    // tyre tracks dry first
    float tr=bx(abs(q.x-1.9),.55,1.0); gWet*=1.-.35*tr;
    diffuseColor.rgb*=mix(1.,.48,gWet); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.020,.018),gPud*.85); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.42,gWet); roughnessFactor=mix(roughnessFactor,.06,gPud);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  { gTilt=(texture2D(tWat,vWp.xz*.35+uTime*.03).xy+texture2D(tWat,vWp.xz*.23-uTime*.024).xy-1.)*.05;
    for(int i=0;i<8;i++){ vec3 r=uRip[i]; float t=uTime-r.z; if(t<1.6){ vec2 dv=vWp.xz-r.xy; float dd=length(dv)+.001; float wv=sin((dd-t*1.7)*16.)*exp(-abs(dd-t*1.7)*5.)*(1.-t/1.6); gTilt+=dv/dd*wv*.3; } }
    vec3 flatN=normalize((viewMatrix*vec4(gTilt.x,1.,gTilt.y,0.)).xyz); normal=normalize(mix(normal,nonPerturbedNormal,gWet*.45)); normal=normalize(mix(normal,flatN,gPud)); }`).replace("#include <opaque_fragment>",`{ vec4 rp=uReflM*vec4(vWp,1.); float ndv=clamp(dot(normalize(vViewPosition),nonPerturbedNormal),0.,1.); float F=pow(1.-ndv,3.2);
    vec2 uvR=rp.xy/rp.w+gTilt*.35; 
    vec3 sharp=textureLod(tRefl,uvR,0.4).rgb; vec2 jit=(texture2D(normalMap,vWp.xz*.33).xy-.5)*.05;
    vec3 soft=textureLod(tRefl,uvR+jit,3.2).rgb;
    float kp=gPud*clamp(.16+.16*uNight+1.05*F,0.,.94)*uPlanar, kw=(1.-gPud)*gWet*clamp(.04+.09*uNight+(.62+.25*uNight)*F,0.,.72)*uPlanar;
    { vec2 c1=vec2(abs(mod(vWp.x,80.)-40.)-32.,mod(vWp.z,80.)-40.); float pool=exp(-dot(c1,c1)/46.); outgoingLight+=diffuseColor.rgb*vec3(1.,.62,.30)*pool*3.2*uLamp*(1.-gPud); }
    outgoingLight=mix(outgoingLight,min(sharp,vec3(14.))*(1.+.35*uNight),kp); outgoingLight=mix(outgoingLight,min(soft,vec3(3.))*(1.+.9*uNight),kw); }
  #include <opaque_fragment>`)};var Rm=(n,t,e,i,s,r)=>{let o=new Se;return o.setAttribute("position",new oe([n,s,t,n,s,i,e,s,i,e,s,t],3)),o.setAttribute("normal",new oe([0,1,0,0,1,0,0,1,0,0,1,0],3)),o.setAttribute("uv",new oe([n,t,n,i,e,i,e,t].map(a=>a/r),2)),o.setIndex([0,1,2,0,2,3]),o},Yf=new we(Rm(-248,-248,248,248,0,1.7),Ta);Yf.receiveShadow=!0;Oe.add(Yf);var fh=new we((()=>{let n=new rs(760,90,40,12);n.rotateX(-It/2),n.translate(0,0,-302);let t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getZ(e);t.setY(e,te(.12,-1.6,Fe(-275,-340,i))+.12*xt(t.getX(e)*.13)*xt(i*.21))}return n.computeVertexNormals(),n})(),new tn({color:14267530,roughness:.95,normalMap:bm,normalScale:new Yt(.5,.5)}));fh.geometry.attributes.uv.array.forEach((n,t,e)=>e[t]=n*(t%2?22:190));fh.receiveShadow=!0;Oe.add(fh);var dh=new tn({color:744038,roughness:.16,metalness:.1,normalMap:Em.clone(),normalScale:new Yt(.55,.55)}),Ba=new we(Rm(-1800,-2300,1800,1300,-.75,17),dh);Oe.add(Ba);var ms=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.s=[],this.i=[]}quad(t,e,i,s,r,o,a,l){let c=this.p.length/3;this.p.push(...t,...e,...i,...s);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(a.r,a.g,a.b),this.s.push(l);this.u.push(...o),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,i,s,r,o,a,l=0,c=0){let h=t-s/2,u=t+s/2,f=i-o/2,d=i+o/2,g=e+r;this.quad([h,e,d],[u,e,d],[u,g,d],[h,g,d],[0,0,1],[0,e,s,e,s,g,0,g],a,l),this.quad([u,e,f],[h,e,f],[h,g,f],[u,g,f],[0,0,-1],[0,e,s,e,s,g,0,g],a,l),this.quad([u,e,d],[u,e,f],[u,g,f],[u,g,d],[1,0,0],[0,e,o,e,o,g,0,g],a,l),this.quad([h,e,f],[h,e,d],[h,g,d],[h,g,f],[-1,0,0],[0,e,o,e,o,g,0,g],a,l),this.quad([h,g,d],[u,g,d],[u,g,f],[h,g,f],[0,1,0],[h,d,u,d,u,f,h,f],a,c)}cyl(t,e,i,s,r,o,a=0,l=20,c=0,h=2*It){let u=0;for(let f=0;f<l;f++){let d=te(c,h,f/l),g=te(c,h,(f+1)/l),v=(d+g)/2,m=s*(g-d),p=(M,A)=>[t+xt(M)*s,A,i+Bt(M)*s];this.quad(p(d,e),p(g,e),p(g,e+r),p(d,e+r),[xt(v),0,Bt(v)],[u,e,u+m,e,u+m,e+r,u,e+r],o,a),this.quad([t,e+r,i],p(d,e+r),p(g,e+r),[t,e+r,i],[0,1,0],[0,0,0,0,0,0,0,0],o,0),u+=m}}build(){let t=new Se,e=(i,s)=>new oe(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aS",e(this.s,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},Cm={uNight:cn.uNight,uLamp:xr.uLamp,tPud:{value:Mo},uEmi:{value:1}},ur=new tn({vertexColors:!0,roughness:.85,metalness:0});ur.onBeforeCompile=n=>{Object.assign(n.uniforms,Cm),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aS; varying float vS; varying vec2 vM; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vM=uv; vWp=position;`).replace("#include <common>",`#define USE_UV
#include <common>`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
  varying float vS; varying vec2 vM; varying vec3 vWp; uniform sampler2D tPud; uniform float uEmi,uNight,uLamp; float gRo,gMe; vec3 gEm;
  float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
  float bb(float x,float a,float b){float w=fwidth(x)*.7+.001;return clamp(smoothstep(a-w,a+w,x)-smoothstep(b-w,b+w,x),0.,1.);}`).replace("#include <color_fragment>",`#include <color_fragment>
  { gRo=.86;gMe=0.;gEm=vec3(0.); vec3 col=diffuseColor.rgb; int st=int(vS+.5); vec2 m=vM; float gl=0.; vec2 cell=vec2(0.); vec3 glass=vec3(.10,.17,.21);
    float dirt=texture2D(tPud,m*.031+vWp.xz*.007).r;
    if(st==1){ vec2 q=m/vec2(1.6,3.6); cell=floor(q); vec2 f=fract(q); gl=bb(f.x,.045,.955)*bb(f.y,.07,.93); float sp=1.-bb(f.y,.24,1.); glass=mix(col*.55,col*.32,sp); col*=.55; }
    else if(st==2){ vec2 q=m/vec2(3.2,3.3); cell=floor(q); vec2 f=fract(q); gl=bb(f.y,.34,.80)*bb(f.x,.03,.97); float mu=bb(fract(f.x*2.),.04,.96); gl*=mu; float band=bb(f.y,.10,.17)+bb(f.y,.88,.95); col=mix(col,vec3(.93,.90,.84),band*.9); }
    else if(st==3){ vec2 q=m/vec2(3.6,3.2); cell=floor(q); vec2 f=fract(q); float fr=bb(f.x,.17,.83)*bb(f.y,.22,.86); gl=bb(f.x,.21,.79)*bb(f.y,.26,.82)*bb(abs(f.x-.5),.018,.6); col=mix(col,vec3(.94,.92,.87),fr); }
    else if(st==4){ vec2 q=m/vec2(4.2,4.); cell=floor(q); vec2 f=fract(q); gl=bb(f.x,.04,.96)*bb(m.y,.55,3.3)*bb(abs(f.x-.5),.012,.6); glass=vec3(.09,.11,.12); if(hh(cell+3.)>.3) gEm=vec3(1.,.62,.30)*.55*gl*smoothstep(3.6,.8,m.y)*(.6+.8*hh(floor(m*vec2(3.1,1.15)))); }
    else if(st==5){ vec2 f=fract(vWp.xz/1.5); float j=(1.-bb(f.x,.012,.988))+(1.-bb(f.y,.012,.988)); col*=mix(1.,.72,clamp(j,0.,1.)); float n=texture2D(tPud,vWp.xz/37.).r; col*=.8+.4*n; float w=smoothstep(.45,.62,n); col*=mix(1.,.55,w); gRo=mix(.9,.28,w); vec2 c1=vec2(abs(mod(vWp.x,80.)-40.)-32.,mod(vWp.z,80.)-40.); gEm+=col*vec3(1.,.62,.30)*exp(-dot(c1,c1)/46.)*2.6*uLamp; }
    else if(st==6){ float n=texture2D(tPud,vWp.xz/9.).r*.6+texture2D(tPud,vWp.xz/1.3).r*.4; col*=.55+n*.95; gRo=.95; }
    else if(st==7){ col=mix(col,vec3(.96,.93,.86),step(.5,fract(m.x/.9))); }
    if(st<5&&st!=1) col*=mix(.86,1.06,dirt);
    if(st>=1&&st<=4){ float r=hh(cell+floor(vWp.xz/27.)); vec3 gc=glass*(.6+.8*r); if(st==2||st==3){ if(r>.72) gc=mix(gc,vec3(.75,.68,.58),.55); } { float r2=hh(cell*1.7+floor(vWp.zx/27.)+5.); if(r2<.05+.40*uNight) gEm+=mix(vec3(1.,.58,.26),vec3(.45,.75,1.),step(.8,hh(cell+9.)))*mix(.45,.62,uNight)*gl*(.4+.6*hh(cell+2.)); }
      col=mix(col,gc,gl); gRo=mix(gRo,.07+.08*r,gl); gMe=mix(0.,st==1?.72:.35,gl); }
    diffuseColor.rgb=col; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRo;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMe;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gEm*uEmi;")};var eh=["#f2c9b8","#f6e0b5","#bfe0d3","#f3b7b0","#cfe3ea","#f5ead8","#e8c3d2","#ffd9a0","#a9d5cf"].map(Jt),nh=["#9fc4cc","#a8bfc9","#c9b7a2","#8fb9b4","#b8c8d8"].map(Jt),Ie=Jt("#f2ece0"),ba=Jt("#b9ada0"),Yc=Jt("#5f8a3a"),ih=Jt("#8d8a86"),ay=Jt("#2a2c30"),sh=[],Zc=new Map;function Zf(n,t,e,i,s=20){let r={x0:n-e/2,x1:n+e/2,z0:t-i/2,z1:t+i/2,h:s};sh.push(r);for(let o=ee(r.x0/20);o<=ee(r.x1/20);o++)for(let a=ee(r.z0/20);a<=ee(r.z1/20);a++){let l=o*1e3+a;Zc.has(l)?Zc.get(l).push(r):Zc.set(l,[r])}}var ly=[],rh=(n,t)=>Zc.get(ee(n/20)*1e3+ee(t/20))||ly,ph=[],uo=[],Aa=[],pf=[];function fa(n,t,e,i,s,r,o){let a=ln(eh),l=ln(eh);Zf(t,e,i,s,r);let c=.15;if(o==="tower"){let h=ln(nh),u=9;n.box(t,c,e,i,u,s,Ie,4),n.box(t,c+u,e,i+.8,.7,s+.8,Ie);let f=i*.8,d=s*.8;if(pe()<.4){n.cyl(t,c+u,e,Vt(f,d)*.52,r-u,h,1,28);for(let v=u+12;v<r;v+=14)n.cyl(t,v,e,Vt(f,d)*.54,.5,Ie,0,28);n.cyl(t,r,e,Vt(f,d)*.36,4,Ie,0,20)}else{n.box(t,c+u,e,f,r-u,d,h,1);for(let v of[-1,1])for(let m of[-1,1])n.box(t+v*f/2,c+u,e+m*d/2,1.3,r-u+2.5,1.3,Ie);if(pe()<.6)for(let v=u+6;v<r-2;v+=3.6)n.box(t,v,e+d/2+.7,f*.62,.22,1.5,Ie);n.box(t,r,e,f*.5,5,d*.5,ih),n.box(t,r+5,e,.3,9,.3,ay)}}else if(o==="deco"){n.box(t,c,e,i,4.2,s,a,4),n.box(t,c+4.2,e,i,r-4.2,s,a,2);let u=t+(i/2-3)*(t<0?1:-1);n.box(u,c,e+s/2+.3,4.2,r+4.5,1.4,Ie);for(let f=-1;f<=1;f++)n.box(u+f*1.2,c+4.2,e+s/2+1.1,.28,r+1.6,.5,l);for(let f=4.2+3.3+c;f<r;f+=3.3)n.box(t,f-1.05,e+s/2+.35,i*.98,.16,.8,Ie),n.box(t,f-1.05,e-s/2-.35,i*.98,.16,.8,Ie),n.box(t+i/2+.35,f-1.05,e,.8,.16,s*.98,Ie),n.box(t-i/2-.35,f-1.05,e,.8,.16,s*.98,Ie);n.box(t,r,e,i+.5,.9,s+.5,Ie),n.box(t,r+.9,e,i*.4,2.6,s*.4,a)}else{let u=pe()<.75;if(n.box(t,c,e,i,4.2,s,u?Ie:a,u?4:3),n.box(t,c+4.2,e,i,r-4.2,s,a,3),n.box(t,r,e,i+.4,.7,s+.4,Ie),u&&(n.box(t,3.3,e+s/2+.8,i*.9,.16,1.8,l,7,7),n.box(t,3.3,e-s/2-.8,i*.9,.16,1.8,l,7,7),n.box(t+i/2+.8,3.3,e,1.8,.16,s*.9,l,7,7),n.box(t-i/2-.8,3.3,e,1.8,.16,s*.9,l,7,7)),r>9)for(let f=4.2+3.2;f<r-1;f+=3.2)for(let d=-1;d<=1;d++)n.box(t+d*i*.3,f,e+s/2+.7,2.6,.16,1.4,Ie),n.box(t+d*i*.3,f+.16,e+s/2+1.35,2.6,.9,.06,nh[0])}for(let h=0;h<3;h++)o!=="tower"&&n.box(t+Zt(-.3,.3)*i,r+.6,e+Zt(-.3,.3)*s,Zt(1,2.4),Zt(.8,1.6),Zt(1,2.4),ih)}var Jf=[new ms,new ms,new ms,new ms],Kf=[];for(let n=-3;n<3;n++)for(let t=-3;t<3;t++){let e=n*80+40,i=t*80+40,s=Jf[(n>=0?1:0)+(t>=0?2:0)];s.box(e,0,i,66,.15,66,ba,5,5);let r=n===-1||n===0;if(n===-2&&t===0||n===1&&t===-2||n===2&&t===2){Kf.push([e,i]),s.box(e,.15,i,52,.06,52,Yc,6,6),s.box(e,.21,i,52,.03,4,ba,5,5),s.box(e,.21,i,4,.035,52,ba,5,5),s.cyl(e,.2,i,6,.7,Ie,0,28),s.cyl(e,.9,i,5.4,.02,Jt("#2f8f93"),0,28),s.cyl(e,.9,i,.8,2.6,Ie,0,12),Zf(e,i,10,10,1);for(let a=0;a<14;a++){let l=a/14*2*It,c=Zt(12,23);uo.push([e+Bt(l)*c,i+xt(l)*c,Zt(.8,1.15)])}}else if(r&&t<1){let a=n?-1:1;fa(s,e+a*-14,i-14,25,25,Zt(52,88),"tower"),fa(s,e+a*-14,i+14,25,25,Zt(34,62),"tower"),fa(s,e+a*14,i-14,24,25,Zt(12,24),"deco"),fa(s,e+a*14,i+14,24,25,Zt(10,22),"apt")}else for(let a of[-1,1])for(let l of[-1,1]){let c=pe();fa(s,e+a*14,i+l*14,Zt(21,25.5),Zt(21,25.5),t===-3?Zt(14,27):c<.12?Zt(30,46):Zt(8.5,20),c<.12?"tower":c<.6?"deco":"apt")}let o=r?[-24,-8,8,24]:[-18,18];for(let a of o)for(let l of[-1,1])uo.push([e+l*31.4,i+a,Zt(.85,1.2)]),ft(a)>12&&uo.push([e+a,i+l*31.4,Zt(.8,1.05)]);for(let a of[-1,1])Aa.push([e+a*32,i,a>0?0:It])}{let n=Jf[0];for(let[t,e,i,s]of[[0,253,516,12],[253,0,12,494],[-253,0,12,494],[0,-253,516,12]])n.box(t,-2,e,i,2.15,s,ba,5,5);for(let[t,e,i,s]of[[0,258.6,518,.7],[258.6,0,.7,518],[-258.6,0,.7,518]])n.box(t,-2,e,i,3,s,Ie);for(let t=-240;t<=240;t+=20)ft(t)>10&&uo.push([t+Zt(-2,2),-256+Zt(-3,0),Zt(1,1.35)]),ft(t)>14&&uo.push([t+9,-266-Zt(0,6),Zt(.8,1.2)]);for(let t of[-120,44,170]){let e=ln(eh);for(let i of[-1.4,1.4])for(let s of[-1.4,1.4])n.box(t+i,-.5,-284+s,.25,2.7,.25,Ie);n.box(t,2.1,-284,4.2,.2,4.2,Ie),n.box(t,2.3,-284.3,2.8,2.3,2.8,e,7),n.box(t,4.6,-284,4.2,.25,4.2,Ie),Zf(t,-284,3.2,3.2,5)}for(let t=0;t<46;t++)pf.push([Zt(-230,230),Zt(-298,-270),Zt(0,6),ln(["#ff5a4a","#ff9a2a","#1fa3a0","#ffd24a","#ff7f9a"])])}var JE=Jf.map(n=>{let t=new we(n.build(),ur);return t.castShadow=t.receiveShadow=!0,Oe.add(t),t}),qs=(n,t=0,e=0,i=0,s=0,r=0,o=0)=>(n=n.index?n.toNonIndexed():n,(s||r||o)&&n.applyMatrix4(new he().makeRotationFromEuler(new gi(s,r,o))),n.translate(t,e,i),n),pn=(n,t,e,...i)=>qs(new ri(n,t,e),...i),Ct=(n,t,e,i,...s)=>qs(new ha(n,t,e,2,i),...s),Pn=(n,t,e,i,...s)=>qs(new ss(n,t,e,i),...s),mf,gf;{let n=["HOTEL CORALINE","THE TANGERINE","PELICAN CLUB","SOL Y SAL","GUAVA ROOM","CAF\xC9 MAREA","BAY RECORDS","CITRUS & CO"],t=["#ff4f64","#ff9a2a","#2fd6cf","#ffd45a","#ff6fae","#6fe0a8","#5ab8ff","#ff7a1a"],e=document.createElement("canvas");e.width=512,e.height=1024;let i=e.getContext("2d");i.fillStyle="#120f14",i.fillRect(0,0,512,1024),i.textAlign="center",i.textBaseline="middle",n.forEach((h,u)=>{i.strokeStyle=t[u],i.lineWidth=6,i.strokeRect(12,u*128+12,488,104),i.fillStyle=t[u];let f=58;do i.font=`italic 700 ${f--}px Georgia,serif`;while(i.measureText(h).width>440);i.fillText(h,256,u*128+67)});let s=new Ps(e);s.colorSpace=An,s.anisotropy=8;let r=[],o=0;for(let h of sh){if(h.h<8||h.h>60||pe()<.2)continue;let u=new rs(9,2.25),f=u.attributes.uv,d=o++%8;for(let m=0;m<4;m++)f.setY(m,1-(d+1-f.getY(m))/8);let g=(h.x0+h.x1)/2;if(ee(pe()*2))u.translate(g,5.9,h.z1+2.3);else{let m=((g+40)%80+80)%80>40?1:-1,p=m>0?h.x0-1.4:h.x1+1.4;u.rotateY(m>0?-It/2:It/2),u.translate(p,5.9,(h.z0+h.z1)/2)}r.push(u)}xf=new tn({map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:1.7,roughness:.4,side:Ze});let a=new we(ci(r),xf);Oe.add(a);let l=[],c=["#ff1f6e","#12d6cc","#ff7a12","#8a3dff","#2f8bff","#ff3bd0"].map(Jt);for(let h of sh){if(h.h<8)continue;let u=ln(c),f=ln(c),d=h.x1-h.x0,g=h.z1-h.z0,v=(h.x0+h.x1)/2,m=(h.z0+h.z1)/2,p=(A,y)=>{let S=A.attributes.position.count,w=new Float32Array(S*3);for(let C=0;C<S;C++)w.set([y.r,y.g,y.b],C*3);A.setAttribute("color",new Qe(w,3)),l.push(A)};for(let A of[4.42])p(pn(d*.96,.09,.09,v,A,h.z1+.5),u),p(pn(d*.96,.09,.09,v,A,h.z0-.5),u),p(pn(.09,.09,g*.96,h.x1+.5,A,m),u),p(pn(.09,.09,g*.96,h.x0-.5,A,m),u);let M=Vt(h.h,24)-5;for(let A of[h.x0-.12,h.x1+.12])for(let y of[h.z0-.12,h.z1+.12])pe()<.6&&p(pn(.1,M,.1,A,5+M/2,y),f)}mf=new Jn({vertexColors:!0}),Oe.add(new we(ci(l),mf))}var xf,cy={uTime:cn.uTime},Pm=(()=>{let n=document.createElement("canvas");n.width=128,n.height=512;let t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,512),t.strokeStyle="#fff",t.lineCap="round",t.lineWidth=6,t.beginPath(),t.moveTo(64,512),t.lineTo(64,6),t.stroke();for(let i=500;i>8;i-=11){let s=62*yo(xt(Wt((512-i)/512,.03,.985)*It));for(let r of[-1,1])t.lineWidth=6.2,t.beginPath(),t.moveTo(64,i),t.quadraticCurveTo(64+r*s*.6,i-14,64+r*s,i-40+pe()*8),t.stroke()}let e=new Ps(n);return e.anisotropy=8,e})(),mr=new tn({color:8364101,vertexColors:!0,roughness:.55,side:Ze,alphaMap:Pm,alphaTest:.38,emissive:2898438,emissiveIntensity:.8}),hy=n=>{n.onBeforeCompile=t=>{t.uniforms.uTime=cy.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float ph=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4; float r=length(position.xz); transformed.y+=sin(uTime*1.6+ph+position.x*1.3)*.07*r; transformed.x+=sin(uTime*.9+ph)*.05*r; }`)}};hy(mr);var Im=(()=>{let n=[],t=[],e=[],i=[];for(let a=0;a<13;a++){let l=a/13*2*It+Zt(-.15,.15),c=Zt(2.7,3.5),h=a%2?.95:.35,u=Zt(1.7,2.3),f=n.length/3,d=Bt(l),g=xt(l);for(let v=0;v<=6;v++){let m=v/6,p=c*(m-.12*m*m),M=h*m*1.7-u*m*m*1.25,A=.62*(1-.25*m),y=.55+.5*m;for(let S of[-1,0,1])n.push(d*p-g*S*A,M-ft(S)*A*.5,g*p+d*S*A),t.push((S+1)/2,m),e.push(y,y,y*.8);if(v<6){let S=f+v*3;for(let w of[0,1])i.push(S+w,S+w+1,S+w+4,S+w,S+w+4,S+w+3)}}}let o=new Se;return o.setAttribute("position",new oe(n,3)),o.setAttribute("uv",new oe(t,2)),o.setAttribute("color",new oe(e,3)),o.setIndex(i),o.computeVertexNormals(),o})(),Lm=(()=>{let n=new ss(.13,.23,7.6,8,10,!0);n.translate(0,3.8,0);let t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e),s=1+(Xe(i/.76)%2?.1:-.04),r=.9*(i/7.6)**2;t.setXYZ(e,t.getX(e)*s+r,i,t.getZ(e)*s)}return n.computeVertexNormals(),n})(),Dm=new tn({color:10125415,roughness:.9}),Si=new he,Re=new Zn,Di=Pe(0,1,0),me=Pe(),sn=Pe(),ui=Pe(),Vs=new gi,Nm={};uo.forEach(n=>(Nm[(n[0]>0?1:0)+(n[1]>0?2:n[1]<-245?4:0)]??=[]).push(n));var uy=[];for(let n of Object.values(Nm)){let t=new xi(Lm,Dm,n.length),e=new xi(Im,mr,n.length);n.forEach(([i,s,r],o)=>{Re.setFromAxisAngle(Di,pe()*2*It),sn.set(r,r,r),t.setMatrixAt(o,Si.compose(me.set(i,0,s),Re,sn)),ui.set(.9*r,7.55*r,0).applyQuaternion(Re),e.setMatrixAt(o,Si.compose(me.add(ui),Re,sn)),ft(s)<262&&ph.push([i,s,.24])}),t.castShadow=e.castShadow=!0,t.receiveShadow=e.receiveShadow=!0,t.computeBoundingSphere(),e.computeBoundingSphere(),Oe.add(t,e),uy.push(e)}var Xn=(n,t,e,i=!0)=>{let s=new xi(n,t,e);return s.castShadow=i,s.receiveShadow=!0,s.frustumCulled=!1,Oe.add(s),s},Um=new tn({color:4157296,roughness:.45,metalness:.7});{let n=ci([Pn(.06,.1,6.5,8,0,3.25,0),pn(1.8,.08,.1,.9,6.4,0),pn(.7,.1,.25,1.7,6.33,0),Pn(.16,.2,.5,8,0,.3,0)]),t=Xn(n,Um,Aa.length);Aa.forEach(([e,i,s],r)=>{t.setMatrixAt(r,Si.compose(me.set(e,0,i),Re.setFromAxisAngle(Di,s),sn.set(1,1,1))),ph.push([e,i,.15])}),t.frustumCulled=!0,t.computeBoundingSphere()}{let n=ci([qs(new Wo(1.5,.6,10),0,2.2,0),Pn(.04,.04,2.4,6,0,1,0),Ct(.7,.08,1.9,.03,1.3,.25,0)]),t=Xn(n,new tn({roughness:.8,side:Ze}),pf.length);t.frustumCulled=!0,pf.forEach(([e,i,s,r],o)=>{t.setMatrixAt(o,Si.compose(me.set(e,te(.12,-1.6,Fe(-275,-340,i)),i),Re.setFromAxisAngle(Di,s),sn.set(1,1,1))),t.setColorAt(o,Jt(r))}),t.computeBoundingSphere()}{gf=new Jn({color:0});let n=Xn(pn(.62,.05,.2,1.7,6.26,0),gf,Aa.length,!1);Aa.forEach(([t,e,i],s)=>n.setMatrixAt(s,Si.compose(me.set(t,0,e),Re.setFromAxisAngle(Di,i),sn.set(1,1,1)))),n.frustumCulled=!0,n.computeBoundingSphere()}var Oa=[];for(let n=-3;n<=3;n++)for(let t=-3;t<=3;t++)for(let e=0;e<4;e++){let i=[1,0,-1,0][e],s=[0,1,0,-1][e];ft(n-i)>3||ft(t-s)>3||ft(n)===3&&ft(t)===3||Oa.push({x:n*80-s*7.9+i*7.6,z:t*80+i*7.9+s*7.6,axis:e%2,h:qn(-i,-s)})}var fy=Xn(ci([Pn(.07,.09,5.4,8,0,2.7,0),pn(4.6,.1,.1,2.2,5.3,0),pn(.42,1.25,.3,4.2,5.1,0)]),new tn({color:2371631,roughness:.6,metalness:.3}),Oa.length),vf=Xn(qs(new Go(.14,14),0,0,.16),new Jn({toneMapped:!1}),Oa.length*3,!1);Oa.forEach((n,t)=>{Re.setFromAxisAngle(Di,n.h),fy.setMatrixAt(t,Si.compose(me.set(n.x,0,n.z),Re,sn.set(1,1,1))),ph.push([n.x,n.z,.15]);for(let e=0;e<3;e++)ui.set(4.2,5.5-e*.4,0).applyQuaternion(Re),vf.setMatrixAt(t*3+e,Si.compose(me.set(n.x,0,n.z).add(ui),Re,sn))});var nm=-1,Jc=(n,t)=>{t%=18;let e=t<7?2:t<9?1:0,i=t>=9&&t<16?2:t>=16?1:0;return n?e:i},dy=[[Jt("#ff2208").multiplyScalar(5),0],[Jt("#ff9a08").multiplyScalar(4),1],[Jt("#12ff8a").multiplyScalar(2.6),2]],Fm=Jt("#101010");function _f(n){let t=Jc(0,n)*3+Jc(1,n)+We.emissive*10;t!==nm&&(nm=t,Oa.forEach((e,i)=>{let s=Jc(e.axis,n);for(let r=0;r<3;r++)vf.setColorAt(i*3+r,We.emissive&&s===r?dy[r][0]:Fm)}),vf.instanceColor.needsUpdate=!0)}var io=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[i,s]=n[e-1],[r,o]=n[e],a=(t-i)/(r-i);return te(s,o,a*a*(3-2*a))}return n[n.length-1][1]},ze=[{name:"Solana Roadster",L:4.35,W:.93,sill:.2,wb:1.3,wr:.335,deck:[[-1,.66],[-.9,.8],[-.55,.86],[-.2,.8],[.18,.82],[.5,.81],[.74,.755],[.9,.64],[1,.5]],flare:.055,open:[-.95,.52],top:58,acc:15},{name:"Marlin Sedan",L:4.7,W:.92,sill:.24,wb:1.42,wr:.34,deck:[[-1,.74],[-.93,.92],[-.5,.95],[.3,.92],[.55,.88],[.92,.74],[1,.62]],flare:.02,cab:{rf:.25,rr:-1,H:1.43,bw:.84,rw:.62,sm:1,zr:-1.8,wr:-1.05,bz:-.34,wf:.32,zf:1.15,roof:[[-1.8,.94],[-1.42,1.17],[-1,1.36],[-.4,1.43],[0,1.42],[.32,1.35],[.7,1.14],[1.15,.9]]},top:45,acc:9.5},{name:"Pelican Wagon",L:4.75,W:.97,sill:.3,wb:1.42,wr:.385,deck:[[-1,.82],[-.95,1.06],[.2,1.06],[.5,1.04],[.92,.92],[1,.76]],flare:.035,cab:{zf:1.02,rf:.38,rr:-1.95,zr:-2.2,H:1.78,bw:.88,rw:.74},top:42,acc:8.5},{name:"Patrol Cruiser",L:4.7,W:.92,sill:.24,wb:1.42,wr:.34,deck:[[-1,.74],[-.93,.92],[-.5,.95],[.3,.92],[.55,.88],[.92,.74],[1,.62]],flare:.02,cab:{rf:.25,rr:-1,H:1.43,bw:.84,rw:.62,sm:1,zr:-1.8,wr:-1.05,bz:-.34,wf:.32,zf:1.15,roof:[[-1.8,.94],[-1.42,1.17],[-1,1.36],[-.4,1.43],[0,1.42],[.32,1.35],[.7,1.14],[1.15,.9]]},top:50,acc:11,patrol:1},{name:"Tamarind GT",L:4.5,W:.97,sill:.19,wb:1.36,wr:.35,deck:[[-1,.72],[-.92,.9],[-.5,.93],[.1,.86],[.45,.82],[.74,.74],[.9,.62],[1,.48]],flare:.06,cab:{rf:.02,rr:-.62,zr:-1.9,H:1.27,bw:.82,rw:.58,sm:1,wr:-.75,bz:-.45,wf:.12,zf:.95,roof:[[-1.9,.91],[-1.4,1.06],[-.75,1.23],[-.25,1.27],[.12,1.22],[.5,1.05],[.95,.8]]},top:62,acc:16.5,wing:1,hump:.07},{name:"Mangrove Pickup",L:5,W:.99,sill:.36,wb:1.55,wr:.41,deck:[[-1,1.02],[-.96,1.08],[.2,1.08],[.5,1.08],[.9,1],[1,.84]],flare:.045,cab:{zf:1.12,rf:.62,rr:-.32,zr:-.5,H:1.82,bw:.88,rw:.74},top:43,acc:10,bed:1},{name:"Cormorant R",L:4.52,W:.985,sill:.15,wb:1.33,wr:.36,deck:[[-1,.84],[-.95,.915],[-.72,.925],[-.45,.87],[-.1,.8],[.25,.765],[.5,.745],[.72,.705],[.87,.635],[.955,.56],[1,.47]],flare:.075,cab:{sm:1,zr:-1.98,wr:-.62,bz:-.38,wf:.34,zf:1.12,roof:[[-1.98,.9],[-1.5,.99],[-1,1.105],[-.45,1.185],[-.05,1.2],[.34,1.155],[.75,.97],[1.12,.74]],bw:.8,rw:.52,H:1.2,but:1},top:80,acc:20,hyper:1,hump:.15},{name:"Petrel X",L:4.6,W:1,sill:.13,wb:1.36,wr:.365,deck:[[-1,.8],[-.95,.86],[-.7,.88],[-.42,.84],[-.1,.77],[.25,.73],[.5,.7],[.72,.65],[.87,.57],[.955,.49],[1,.4]],flare:.1,cab:{sm:1,zr:-1.7,wr:-.5,bz:-.3,wf:.46,zf:1.24,roof:[[-1.7,.87],[-1.2,1],[-.75,1.1],[-.25,1.165],[.1,1.17],[.46,1.115],[.86,.92],[1.24,.7]],bw:.74,rw:.44,H:1.17,but:1},top:84,acc:22,hyper:2,hump:.19},{name:"Sandpiper 400",bike:1,L:2.1,W:.36,sill:.3,wb:.71,wr:.32,top:54,acc:17}];function $f(n,t){n.computeBoundingBox();let e=n.boundingBox,i=e.getCenter(Pe()),s=e.getSize(Pe()).multiplyScalar(.5),r=n.attributes.position,o=r.count,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o).fill(t);s.x=Ft(s.x,.03),s.y=Ft(s.y,.03),s.z=Ft(s.z,.03);for(let h=0;h<o;h+=3){let u=0,f=0,d=0;for(let m=0;m<3;m++)u+=(r.getX(h+m)-i.x)/s.x,f+=(r.getY(h+m)-i.y)/s.y,d+=(r.getZ(h+m)-i.z)/s.z;let g=ft(u)>=ft(f)&&ft(u)>=ft(d)?0:ft(f)>=ft(d)?1:2,v=wn([u,f,d][g])||1;for(let m=0;m<3;m++){let p=h+m,M=[(r.getX(p)-i.x)/s.x,(r.getY(p)-i.y)/s.y,(r.getZ(p)-i.z)/s.z],A=Ft(ft(M[0]),ft(M[1]),ft(M[2]),.001),y=M.map(S=>S/A);y[g]=v,a[p*3]=i.x+y[0]*s.x,a[p*3+1]=i.y+y[1]*s.y,a[p*3+2]=i.z+y[2]*s.z,l[p*3+g]=v}}return n.setAttribute("aBox",new Qe(a,3)),n.setAttribute("aBoxN",new Qe(l,3)),n.setAttribute("aPart",new Qe(c,1)),n.setAttribute("aDoor",new Qe(new Float32Array(o).fill(n.userData.door!==void 0?n.userData.door+10:0),1)),n}var py=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aBox,aBoxN; attribute float aPart,aKit,aDoor; attribute vec2 aOpen; varying vec3 vLoc;
void door(inout vec3 p){ float o=aDoor>0.&&position.x>0.?aOpen.x:0.; if(o<=0.) return; vec3 h=vec3(.93,.45,aDoor-10.); vec3 d=p-h; float a=o*mix(1.12,.62,aOpen.y), c=cos(a), s=sin(a); d=vec3(d.x*c-d.z*s,d.y,d.z*c+d.x*s); float l=o*aOpen.y*.85; c=cos(l); s=sin(l); d=vec3(d.x,d.y*c-d.z*s,d.z*c+d.y*s); p=h+d; }
float kitK(){ return clamp((aKit-aPart*.62)/.38,0.,1.); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=mix(aBoxN,objectNormal,smoothstep(.55,.95,kitK()));`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc=position; { float k=kitK(); float f=1.-smoothstep(0.,.5,k); transformed=mix(aBox,position,smoothstep(.55,.95,k)); float a=aPart*47.; transformed+=vec3(sin(a)*5.,4.+3.*fract(a),cos(a)*5.)*f*f; if(aKit<.999&&k<=0.) transformed=vec3(0.,-60.,0.); door(transformed); }`)},mh=(n,t)=>(n.onBeforeCompile=e=>{py(e),t&&t(e)},n.customProgramCacheKey=()=>"kit"+(t?"P":""),n),my=mh(new ir({side:Ze})),gy={dark:0,rubber:.5,paint:.3,leather:.42,glass:.66,chrome:.6,head:.9,tail:.92};function xy(){let n={paint:[],dark:[],glass:[],chrome:[],leather:[],rubber:[],head:[],tail:[]},t=(s,r,o,a="dark",l=10)=>{let c=Pe(...s),h=Pe(...r).sub(c),u=h.length(),f=Pn(o,o,u,l);f.applyMatrix4(new he().compose(Pe(...s).add(Pe(...r)).multiplyScalar(.5),new Zn().setFromUnitVectors(Di,h.normalize()),Pe(1,1,1))),n[a].push(f)},e=s=>{s(1),s(-1)},i=(s,r)=>{let o=[];for(let d=0;d<s.length-1;d++)for(let g=0;g<16;g++){let v=(y,S)=>{let[w,C,_,T]=s[y],I=S/16*2*It,F=Bt(I),B=xt(I);return[_*wn(F)*ft(F)**.7,C+T*wn(B)*ft(B)**.7,w]},m=v(d,g),p=v(d,g+1),M=v(d+1,g+1),A=v(d+1,g);o.push(...m,...p,...M,...m,...M,...A)}let l=new Se;l.setAttribute("position",new oe(o,3)),l.setAttribute("uv",new oe(new Float32Array(o.length/3*2),2));let c=l.attributes.position,h=new Float32Array(o.length);l.computeVertexNormals();let u=new Map,f=l.attributes.normal;for(let d=0;d<c.count;d++){let g=[c.getX(d),c.getY(d),c.getZ(d)].map(m=>Xe(m*500)).join(),v=u.get(g)||Pe();v.add(me.fromBufferAttribute(f,d)),u.set(g,v)}for(let d=0;d<c.count;d++){let g=[c.getX(d),c.getY(d),c.getZ(d)].map(m=>Xe(m*500)).join(),v=u.get(g);me.copy(v).normalize(),h.set([me.x,me.y,me.z],d*3)}l.setAttribute("normal",new Qe(h,3)),n[r].push(l)};i([[-.06,.86,.02,.02],[-.02,.87,.1,.07],[.12,.9,.145,.105],[.28,.92,.15,.11],[.4,.915,.115,.085],[.45,.91,.02,.02]],"paint"),i([[-.98,.93,.01,.01],[-.95,.925,.07,.035],[-.7,.87,.1,.05],[-.45,.81,.09,.05],[-.3,.8,.02,.02]],"paint"),i([[-.8,.925,.02,.01],[-.74,.925,.1,.032],[-.45,.875,.125,.042],[-.18,.865,.11,.042],[-.02,.885,.03,.02]],"leather"),i([[-.14,.52,.02,.02],[-.1,.52,.13,.16],[.2,.54,.135,.17],[.26,.54,.02,.02]],"dark");for(let s=0;s<5;s++)n.chrome.push(Ct(.25,.012,.17,.005,0,.56+s*.035,.17,-.25));return n.dark.push(Ct(.2,.13,.2,.04,0,.74,.13,-.25)),e(s=>{t([s*.1,.32,-.71],[s*.11,.47,-.12],.026),t([s*.09,.84,.36],[s*.12,.46,-.08],.021),t([s*.08,.8,-.05],[s*.08,.87,-.8],.016),t([s*.095,.32,.71],[s*.095,.98,.47],.027,"chrome"),t([s*.095,.32,.71],[s*.095,.62,.6],.036),t([s*.12,.6,.2],[s*.15,.56,-.18],.021,"chrome"),t([s*.15,.56,-.18],[s*.16,.7,-.72],.042,"chrome",16),t([s*.16,.7,-.72],[s*.16,.708,-.75],.034),t([s*.06,1.02,.46],[s*.36,1.09,.34],.013,"chrome"),t([s*.26,1.067,.38],[s*.39,1.097,.33],.018,"rubber"),t([s*.3,1.08,.37],[s*.35,1.21,.36],.006),n.dark.push(Ct(.11,.055,.02,.009,s*.36,1.23,.355,0,s*.15)),t([s*.13,.4,-.13],[s*.24,.4,-.13],.012),n.dark.push(Ct(.02,.17,.24,.01,s*.115,.8,-.22,.1)),n.chrome.push(Pn(.13,.13,.008,24,s*.062,.32,.71,0,0,It/2))}),t([0,.45,-.28],[0,.74,-.36],.035,"chrome"),n.dark.push(Ct(.24,.05,.1,.02,0,1,.46,-.3)),i([[.5,.93,.02,.02],[.52,.93,.11,.1],[.6,.93,.105,.09],[.625,.93,.02,.02]],"paint"),n.head.push(Ct(.17,.022,.02,.008,0,.955,.622),Ct(.022,.1,.02,.008,0,.92,.624)),n.tail.push(Ct(.13,.018,.02,.006,0,.94,-.985)),n.paint.push(Ct(.1,.012,.34,.005,0,.665,.7,.06)),n.dark.push(Ct(.1,.012,.3,.005,0,.67,-.76,-.1),Ct(.12,.09,.01,.004,0,.74,-1,.3)),Object.fromEntries(Object.entries(n).map(([s,r])=>[s,r.length?ci(r.map((o,a)=>$f(o.index?o.toNonIndexed():o,Vt(1,gy[s]+a*.37%1*.2)))):null]))}function vy(n){if(n.bike)return xy();let t=[],e=[],i=[],s=[],r=[],o=[],a=[],l=[],c=n.L/2,h=new Set;for(let b=0;b<=44;b++)h.add(Xe((-c+n.L*b/44)*1e3)/1e3);let u=n.wr+.055;for(let b of[-n.wb,n.wb])for(let k=0;k<=14;k++)h.add(Xe((b-Bt(k/14*It)*u)*1e3)/1e3);for(let b of[-n.wb,n.wb])for(let k of[-1,1])h.add(b+k*(u+.004));n.open&&n.open.forEach(b=>{h.add(b)}),[.985,.955,.9].forEach(b=>{h.add(c*b),h.add(-c*b)});let f=n.open?.5:n.hyper?n.cab.zf-.5:Vt(.86,n.cab.zf-.16),d=n.open?-.62:n.cab.sm?n.cab.bz-.035:n.bed?-.42:-.32;h.add(f),h.add(d);let g=b=>(b.userData.door=f,b),v=[...h].sort((b,k)=>b-k),m=[],p=[],M=[],A=8,y=23,S=9,w=[[0,.945],[.16,.985],[.5,1.012],[.74,1],[.86,.985],[1,.95]],C=b=>{let k=b/c,W=Ft(0,(ft(k)-.84)/.16),q=0;for(let ht of[-n.wb,n.wb])q+=Xs(-((b-ht)**2)/.16);return{e:W,fl:q,hp:(n.hump||0)*Xs(-((b-n.wb)**2)/.3),yd:io(n.deck,k),w:n.W*(1-.05*k*k)*(1-.06*W*W-.13*W**5),sill:n.sill+.07*W*W}},_=b=>{let k=C(b);return k.yd-.07+n.flare*k.fl*.6+k.hp},T=(b,k)=>{let W=C(b),q=Wt((k-W.sill)/(_(b)-W.sill),0,1);return(W.w+n.flare*W.fl*.7)*io(w,q)},I=(b,k)=>{let W=C(b),q=n.flare*W.fl;return[[(W.w+q*.7)*.9,_(b)+.045],[W.w*.76,W.yd+.012+q*.4+W.hp*.72],[W.w*.4,W.yd+.035+W.hp*.12],[0,W.yd+.045]][k]};for(let b of v){let W=C(b).sill;for(let at of[-n.wb,n.wb]){let lt=ft(b-at);lt<u&&(W=Ft(W,n.wr+yo(Ft(0,u*u-lt*lt))))}let q=_(b);W=Vt(W,q-.05);let ht=[];for(let at=0;at<A;at++){let lt=te(W,q,at/(A-1)),rt=.012,mt=Pe(1,-(T(b,Vt(q,lt+rt))-T(b,lt-rt))/(2*rt),-(T(b+rt,lt)-T(b-rt,lt))/(2*rt));at===A-1&&(mt.y+=.55),ht.push([T(b,lt),lt,mt.normalize()])}for(let at=0;at<4;at++){let lt=I(b,at),rt=at?I(b,at-1):[T(b,q),q],mt=at<3?I(b,at+1):[-I(b,2)[0],I(b,2)[1]],ut=I(b+.02,at),pt=I(b-.02,at),_t=Pe(mt[0]-rt[0],mt[1]-rt[1],0).cross(Pe(ut[0]-pt[0],ut[1]-pt[1],.04)).normalize();_t.y<0&&_t.negate(),ht.push([lt[0],lt[1],_t])}for(let at=0;at<y;at++){let lt=at<12?at:22-at,rt=at<12?1:-1,mt=ht[lt];m.push(mt[0]*rt,mt[1],b),p.push(mt[2].x*rt,mt[2].y,mt[2].z)}}let F=Array.from({length:8},()=>[]);for(let b=0;b<v.length-1;b++)for(let k=0;k<y-1;k++){if(n.open&&v[b]>=n.open[0]-.001&&v[b+1]<=n.open[1]+.001&&k>=S&&k<=12)continue;let W=b*y+k,q=v[b]>=d-.001&&v[b+1]<=f+.001;F[q&&k>=1&&k<=7?6:q&&k>=14&&k<=20?7:Wt(ee((v[b]/c+1)*3),0,5)].push(W,W+1,W+y,W+1,W+y+1,W+y)}let B,L=(b,k)=>new oe(b,k);for(let b of F){if(!b.length)continue;let k=[],W=[];for(let q of b)k.push(m[q*3],m[q*3+1],m[q*3+2]),W.push(p[q*3],p[q*3+1],p[q*3+2]);B=new Se,B.setAttribute("position",L(k,3)),B.setAttribute("normal",L(W,3)),B.setAttribute("uv",L(new Float32Array(k.length/3*2),2)),(b===F[6]||b===F[7])&&g(B),t.push(B)}for(let[b,k]of[[0,-1],[v.length-1,1]]){let W=[],q=[],ht=v[b],at=rt=>m.slice((b*y+rt)*3,(b*y+rt)*3+3),lt=[0,.5,ht+k*.035];for(let rt=0;rt<y;rt++){let mt=at(rt),ut=at((rt+1)%y);k>0?W.push(...mt,...ut,...lt):W.push(...ut,...mt,...lt);for(let pt of k>0?[mt,ut,lt]:[ut,mt,lt]){let _t=Pe(pt[0]*.5,(pt[1]-.5)*.8,k).normalize();q.push(_t.x,_t.y,_t.z)}}B=new Se,B.setAttribute("position",L(W,3)),B.setAttribute("normal",L(q,3)),B.setAttribute("uv",L(new Float32Array(W.length/3*2),2)),t.push(B)}let P=(b,k)=>{for(let W of[-1,1]){let q=[];for(let at=0;at<b.length-1;at++){let[lt,rt]=b[at],[mt,ut]=b[at+1],pt=Xt(mt-lt,ut-rt),_t=-(ut-rt)/pt*k,kt=(mt-lt)/pt*k,yt=(R,x)=>[W*(T(R,x)+.004),x,R],Dt=yt(lt-_t,rt-kt),D=yt(lt+_t,rt+kt),se=yt(mt+_t,ut+kt),Qt=yt(mt-_t,ut-kt);W>0?q.push(...Dt,...D,...se,...Dt,...se,...Qt):q.push(...Dt,...se,...D,...Dt,...Qt,...se)}let ht=new Se;ht.setAttribute("position",L(q,3)),ht.computeVertexNormals(),ht.setAttribute("uv",L(new Float32Array(q.length/3*2),2)),e.push(ht)}},U=b=>P(Array.from({length:8},(k,W)=>[b,te(n.sill+.1,_(b),W/7)]),.005);U(f),U(d),!n.open&&!n.wing&&!n.bed&&U(-.98+.04),P([[-n.wb+u+.03,n.sill+.045],[n.wb-u-.03,n.sill+.045]].flatMap((b,k,W)=>k?[b]:Array.from({length:8},(q,ht)=>[te(b[0],W[1][0],ht/8),b[1]])),.045);for(let b of[-n.wb,n.wb])P(Array.from({length:15},(k,W)=>[b-Bt(W/14*It)*(u+.012),n.wr+xt(W/14*It)*(u+.012)]),n.bed?.03:.011);if(n.wing){t.push(Ct(1.5,.035,.26,.015,0,1.13,-c+.18,.1));for(let b of[-1,1])e.push(pn(.03,.22,.14,b*.52,1,-c+.2));e.push(Ct(1.46,.024,.2,.01,0,n.sill,c-.1))}if(n.hyper===1){for(let b of[-1,1])e.push(Ct(.4,.13,.16,.04,b*.6,.27,c-.05,0,b*.22)),a.push(Ct(.3,.014,.03,.006,b*.6,.345,c+.012,0,b*.22)),e.push(Ct(.028,.2,.46,.01,b*.34,.24,-c+.16),Ct(.028,.2,.46,.01,b*.68,.24,-c+.16)),l.push(Ct(.022,.15,.05,.01,b*.8,.72,-c-.012),Ct(.36,.02,.05,.008,b*.62,.648,-c-.03));e.push(Ct(.62,.11,.14,.04,0,.25,c-.01),Ct(1.5,.022,.2,.01,0,.15,c-.1),Ct(1.62,.13,.1,.04,0,.72,-c+0),Ct(1.66,.17,.2,.05,0,.28,-c+.04)),l.push(Ct(1.6,.02,.05,.008,0,.795,-c-.03)),t.push(Ct(1.64,.03,.2,.013,0,.935,-c+.06,-.16)),s.push(Pn(.085,.085,.14,22,0,.42,-c-.02,It/2)),e.push(Pn(.066,.066,.15,20,0,.42,-c-.022,It/2))}if(n.bed){e.push(pn(1.42,.02,1.72,0,1.135,-1.44));for(let b of[-1,1])e.push(Ct(.07,.07,1.8,.03,b*.82,1.17,-1.42));s.push(Pn(.035,.035,1.5,8,0,1.62,-.66,0,0,It/2));for(let b of[-1,1])s.push(Pn(.03,.03,.5,8,b*.74,1.38,-.66))}if(n.name==="Pelican Wagon")for(let b of[-1,1])s.push(Ct(.035,.035,2,.015,b*.6,1.86,-.8));let V=io(n.deck,1),X=io(n.deck,-1),tt=n.W;e.push(pn(tt*1.72,.1,n.L*.93,0,n.sill+.02,0));for(let b of[-n.wb,n.wb])for(let k of[-1,1])e.push(Pn(u-.004,u-.004,.3,20,k*(tt-.24),n.wr,b,0,0,It/2));if(n.hyper||e.push(Ct(tt*1.05,.15,.08,.03,0,.36+(n.sill>.3?.16:0),c-0),Ct(tt*1.3,.16,.08,.03,0,.38,-c+0),pn(tt*1.7,.05,.22,0,n.sill+.03,c-.13)),n.hyper||s.push(Ct(tt*.5,.03,.05,.01,0,.46,c+.03)),!n.hyper)for(let b of[-1,1])a.push(Ct(.36,.085,.1,.03,b*tt*.56,V-.06,c-.015,0,b*.22)),e.push(Ct(.42,.13,.1,.03,b*tt*.56,V-.06,c-.04,0,b*.22)),s.push(Pn(.045,.045,.14,10,b*.45,.29,-c,It/2));if(n.open){l.push(Ct(tt*1.46,.05,.06,.02,0,X-.05,-c-.005));for(let b of[-1,1])l.push(Ct(.3,.1,.07,.03,b*tt*.6,X-.07,-c-.005))}else if(!n.hyper)for(let b of[-1,1])l.push(Ct(.34,.13,.08,.03,b*tt*.62,X-.1,-c+.01),Ct(.08,.3,.06,.02,b*tt*.78,X-.05,-c+.02));n.hyper||e.push(pn(.42,.12,.02,0,X-.22,-c-.035));for(let b of[-1,1]){{let k=d+.16;s.push(g(Ct(.018,.022,.15,.008,b*(T(k,.7)+.008),.7,k)))}n.open||s.push(Ct(.02,.025,.16,.008,b*tt*1,.74,-1))}let j=(b,k)=>{if(k<=b[0][0])return b[0][1];for(let W=1;W<b.length;W++)if(k<=b[W][0]){let q=b[Ft(0,W-2)],ht=b[W-1],at=b[W],lt=b[Vt(b.length-1,W+1)],rt=(k-ht[0])/(at[0]-ht[0]),mt=at[0]-ht[0],ut=(at[1]-q[1])/(at[0]-q[0]||1)*mt,pt=(lt[1]-ht[1])/(lt[0]-ht[0]||1)*mt;return(2*rt**3-3*rt*rt+1)*ht[1]+(rt**3-2*rt*rt+rt)*ut+(-2*rt**3+3*rt*rt)*at[1]+(rt**3-rt*rt)*pt}return b[b.length-1][1]},K=(b,k,W,q)=>{let ht=new Se;return ht.setAttribute("position",new oe([...b,...k,...W,...b,...W,...q],3)),ht.computeVertexNormals(),ht.setAttribute("uv",new oe([0,0,1,0,1,1,0,0,1,1,0,1],2)),ht},et=(b,k,W)=>{let q=Pe(...b),ht=Pe(...k).sub(q),at=ht.length(),lt=Pn(W,W,at,6);return lt.applyMatrix4(new he().compose(Pe(...b).add(Pe(...k)).multiplyScalar(.5),new Zn().setFromUnitVectors(Di,ht.normalize()),Pe(1,1,1))),lt};for(let b of[-1,1]){let k=[],q=(at,lt)=>{let rt=te(d+.03,f-.03,at/8),mt=te(n.sill+.14,_(rt)-.03,lt);return[b*(T(rt,mt)-.055),mt,rt]};for(let at=0;at<8;at++){let lt=q(at,0),rt=q(at+1,0),mt=q(at+1,1),ut=q(at,1);k.push(...lt,...rt,...mt,...lt,...mt,...ut)}let ht=new Se;ht.setAttribute("position",L(k,3)),ht.computeVertexNormals(),ht.setAttribute("uv",L(k.reduce((at,lt,rt)=>(rt%3&&at.push(lt*2),at),[]),2)),r.push(g(ht))}let Lt=(b,k)=>{let W=[[T(b,_(b)),_(b)],...[0,1,2,3].map(q=>I(b,q))];for(let q=0;q<4;q++)if(k<=W[q][0]&&k>=W[q+1][0])return te(W[q][1],W[q+1][1],(W[q][0]-k)/(W[q][0]-W[q+1][0]||1));return W[0][1]},vt=(b,k,W,q=7)=>{for(let ht of[-1,1]){let at=[],lt=(mt,ut)=>{let pt=[0,1].map(_t=>te(te(b[0][_t],b[1][_t],mt),te(b[3][_t],b[2][_t],mt),ut));return k(pt[0],pt[1],ht)};for(let mt=0;mt<q;mt++)for(let ut=0;ut<q;ut++){let pt=lt(mt/q,ut/q),_t=lt((mt+1)/q,ut/q),kt=lt((mt+1)/q,(ut+1)/q),yt=lt(mt/q,(ut+1)/q),Dt=Pe(..._t).sub(Pe(...pt)).cross(Pe(...yt).sub(Pe(...pt)));Pe(pt[0],.25,0).dot(Dt)>0||ft(pt[0])<.5&&Dt.y>0?at.push(...pt,..._t,...kt,...pt,...kt,...yt):at.push(...pt,...kt,..._t,...pt,...yt,...kt)}let rt=new Se;rt.setAttribute("position",L(at,3)),rt.computeVertexNormals(),rt.setAttribute("uv",L(new Float32Array(at.length/3*2),2)),W.push(rt)}},ue=b=>(k,W,q)=>[q*k,Lt(W,k)+b,W],fe=b=>(k,W,q)=>[q*(T(k,W)+b),W,k];if(n.hyper===2){for(let[b,k]of[[.7,1.72],[.6,1.8],[.74,1.86],[.63,1.94]])vt([[b+.05,k-.055],[b-.05,k-.04],[b-.05,k+.055],[b+.05,k+.04]],ue(.007),e,4),vt([[b+.032,k-.034],[b-.032,k-.024],[b-.032,k+.034],[b+.032,k+.024]],ue(.014),a,4);vt([[.02,1.34],[.4,1.3],[.3,1.72],[.02,1.8]],ue(.006),e),vt([[-.93,.3],[-.4,.2],[-.4,.34],[-.9,.5]],fe(.007),e);for(let b of[-1,1]){t.push(Ct(.032,.34,.62,.014,b*.8,1.02,-c+.34,.16)),e.push(Ct(.34,.1,.1,.03,b*.62,.25,c-.06,0,b*.22)),l.push(Ct(.02,.26,.035,.008,b*.8,1.03,-c+.015,.16));for(let k=0;k<3;k++)e.push(Ct(.02,.17,.42,.008,b*(.26+k*.24),.22,-c+.15))}e.push(Ct(1.24,.085,.1,.03,0,.235,c-.02)),a.push(Ct(.9,.012,.02,.005,0,.3,c+.03));for(let b of[-1,1])e.push(Ct(.02,.1,.1,.006,b*.3,.235,c+0));e.push(Ct(1.62,.022,.16,.009,0,1.17,-c+.3,.1),Ct(.022,.2,.9,.009,0,1.2,-.85,-.1),Ct(1.6,.022,.24,.01,0,.13,c-.1),Ct(1.6,.15,.2,.05,0,.26,-c+.05),Ct(1.5,.2,.06,.03,0,.62,-c+0)),l.push(Ct(.5,.022,.04,.008,0,.62,-c-.035));for(let b of[-.09,.09])s.push(Pn(.055,.055,.14,18,b,.8,-c+.02,It/2)),e.push(Pn(.042,.042,.15,16,b,.8,-c+.018,It/2))}if(n.hyper===1){vt([[.79,1.62],[.46,1.9],[.42,2.03],[.76,1.86]],ue(.007),i),vt([[.775,1.665],[.465,1.925],[.455,1.955],[.768,1.71]],ue(.013),a),vt([[.752,1.8],[.44,1.985],[.437,2.005],[.75,1.83]],ue(.013),a),vt([[.16,1.16],[.44,1.12],[.36,1.42],[.2,1.5]],ue(.006),e);for(let b=0;b<3;b++)vt([[-.55-b*.13,.44],[-.47-b*.13,.44],[-.6-b*.13,.72-b*.03],[-.68-b*.13,.72-b*.03]],fe(.007),e);vt([[.8,.56],[.72,.56],[.6,.66],[.68,.66]],fe(.006),e);for(let b of[-n.wb,n.wb])for(let k of[-1,1])t.push(Ct(.045,.13,.075,.015,k*(tt-.028),n.wr+.1,b-.13*wn(b)))}if(n.cab&&n.cab.sm){let b=n.cab,k=54,W=25,q=12,ht=[],at=[],lt=[],rt=[],mt=[],ut=b.H;for(let _t=0;_t<=k;_t++){let kt=te(b.zr,b.zf,_t/k),yt=io(n.deck,kt/c)-.012,Dt=Ft(yt+.004,j(b.roof,kt)),D=Wt((Dt-yt)/(ut-.8),0,1),se=Wt((kt-.35)/(b.zf-.35),0,1),Qt=Wt((-.7-kt)/(-.7-b.zr),0,1),R=b.bw*(1-.16*se*se-(b.but?.2:.12)*Qt*Qt),x=te(R,b.rw,D*.95),G=.1*Vt(1,D*2.2);for(let Y=0;Y<W;Y++){let $=Y<=q?Y:W-1-Y,dt=Y<=q?1:-1,gt,it;if($<=7){let st=$/7;gt=te(R,x,st)+xt(st*It)*.022*D,it=te(yt,Dt-G,st)}else{let st=($-7)/5*It/2;gt=x*Bt(st)**.72,$===q&&(gt=0),it=Dt-G+G*xt(st)}ht.push(gt*dt,it,kt)}}for(let _t=0;_t<k;_t++)for(let kt=0;kt<W-1;kt++){let yt=te(b.zr,b.zf,(_t+.5)/k),Dt=kt<q?kt:W-2-kt,D=_t*W+kt,se=[D,D+1,D+W,D+1,D+W+1,D+W],Qt;yt>b.wf?Qt=Dt>=2&&yt<b.zf-.03?1:0:yt<b.wr?Qt=Dt>=(b.but?8:7)&&yt>b.zr+.22?1:0:Qt=Dt>=1&&Dt<6&&ft(yt-b.bz)>.035&&yt<b.wf-.05&&yt>b.wr+.02?1:0,yt>=b.wr-(b.but?.55:.3)&&yt<b.wr-.06&&Dt>=2&&Dt<6&&b.but&&(Qt=1),(yt>d&&yt<Vt(f,b.wf-.05)&&(Dt>=1&&Dt<6?Qt:Dt===0)?Qt?mt:rt:Qt?lt:at).push(...se)}let pt=new Se;pt.setAttribute("position",L(ht,3)),pt.setIndex([...at,...lt,...rt,...mt]),pt.computeVertexNormals();for(let[_t,kt,yt]of[[at,t],[lt,i],[rt,t,1],[mt,i,1]]){if(!_t.length)continue;let Dt=new Se;Dt.setAttribute("position",pt.attributes.position),Dt.setAttribute("normal",pt.attributes.normal),Dt.setAttribute("uv",L(new Float32Array(ht.length/3*2),2)),Dt.setIndex(_t);let D=Dt.toNonIndexed();yt&&g(D),kt.push(D)}{let _t=n.hyper?-.17:0;e.push(pn(tt*1.5,.04,2,0,n.sill+.1,-.1),Ct(tt*1.5,.2,.3,.06,0,.7+_t*.3,.52)),r.push(Ct(.2,.16,.9,.05,0,.42+_t,-.1)),o.push(qs(new Is(.165,.018,8,24),.36,.82+_t*.6,.24,-.4));for(let kt of[-.36,.36])r.push(Ct(.48,.15,.52,.06,kt,.4+_t,-.2),Ct(.48,.6,.15,.06,kt,.68+_t,-.52,-.3),Ct(.26,.16,.1,.045,kt,1+_t,-.63,-.3))}for(let _t of[-1,1]){let kt=b.zf-.42,yt=io(n.deck,kt/c)+.13;t.push(Ct(.17,.105,.13,.045,_t*(tt+.075),yt,kt)),e.push(et([_t*(tt-.13),yt-.08,kt+.02],[_t*(tt+.02),yt-.01,kt],.018))}n.patrol&&e.push(Ct(1.1,.06,.3,.02,0,b.H+.05,-.35))}else if(n.cab){let b=n.cab,k=b.yb||.9+(n.wr>.36?.14:0),W=b.bw,q=b.rw,ht=b.H,at=(Dt,D,se,Qt)=>[Dt*Qt,se,D],lt=at(1,b.zf,k,W),rt=at(-1,b.zf,k,W),mt=at(1,b.rf,ht,q),ut=at(-1,b.rf,ht,q),pt=at(1,b.rr,ht,q),_t=at(-1,b.rr,ht,q),kt=at(1,b.zr,k,W),yt=at(-1,b.zr,k,W);i.push(K(rt,lt,mt,ut),K(lt,kt,pt,mt),K(yt,rt,ut,_t),K(kt,yt,_t,pt)),t.push(Ct(q*2+.06,.07,b.rf-b.rr+.1,.03,0,ht+.01,(b.rf+b.rr)/2));for(let Dt of[-1,1]){let D=R=>[R[0]*Dt,R[1],R[2]];t.push(et(D(lt),D(mt),.035),et(D(kt),D(pt),.05),et(D(mt),D(pt),.03));let se=-.35,Qt=(se-b.zr)/(b.zf-b.zr);e.push(et([Dt*W,k,se],[Dt*(q+.005),ht,se+.05],.035)),s.push(et(D(lt),D(kt),.014))}for(let Dt of[-1,1])t.push(Ct(.2,.13,.12,.04,Dt*(tt+.08),k+.06,b.zf-.3));n.patrol&&e.push(Ct(1.1,.06,.3,.02,0,ht+.07,-.35))}else{let[b,k]=n.open,W=tt*.745,q=.8;r.push(K([W,q,d],[W,q,b],[W,.3,b],[W,.3,d]),K([-W,q,b],[-W,q,d],[-W,.3,d],[-W,.3,b]),K([-W,q+.04,b],[-W,.3,b],[W,.3,b],[W,q+.04,b])),e.push(K([-W,.32,b],[-W,.32,k],[W,.32,k],[W,.32,b])),e.push(Ct(W*2,.2,.34,.06,0,.76,k-.1)),r.push(Ct(.22,.2,1,.05,0,.42,-.12));for(let pt of[-1,1])r.push(Ct(.5,.16,.52,.07,pt*.36,.43,-.2),Ct(.5,.62,.17,.07,pt*.36,.72,-.52,-.22),Ct(.28,.18,.11,.05,pt*.36,1.07,-.6,-.22),Ct(.09,.2,.46,.04,pt*.6,.5,-.2),Ct(.09,.2,.46,.04,pt*.13,.5,-.2)),s.push(et([pt*.22,.82,-.76],[pt*.22,1.08,-.8],.022),et([pt*.5,.82,-.76],[pt*.5,1.08,-.8],.022),et([pt*.22,1.08,-.8],[pt*.5,1.08,-.8],.022));o.push(qs(new Is(.17,.02,8,24),.36,.86,.2,-.35)),e.push(et([.36,.86,.2],[.36,.76,.4],.03));let ht=.8,at=1.17,lt=.58,rt=.2,mt=.72,ut=.6;i.push(K([-mt,ht,lt],[mt,ht,lt],[ut,at,rt],[-ut,at,rt])),s.push(et([-mt,ht,lt],[-ut,at,rt],.022),et([mt,ht,lt],[ut,at,rt],.022),et([-ut,at,rt],[ut,at,rt],.02)),e.push(Ct(.2,.06,.03,.015,0,1.1,.24));for(let pt of[-1,1])t.push(Ct(.17,.1,.1,.035,pt*(tt+.06),.92,.42))}let le={dark:0,rubber:.5,paint:.16,leather:.42,glass:.66,chrome:.8,head:.9,tail:.92},nt=(b,k)=>b.length?ci(b.map((W,q)=>$f(W.index?Object.assign(W.toNonIndexed(),{userData:W.userData}):W,Vt(1,le[k]+(k==="paint"?q%7*.07:q*.37%1*.08))))):null;return Object.fromEntries(Object.entries({paint:t,dark:e,glass:i,chrome:s,leather:r,rubber:o,head:a,tail:l}).map(([b,k])=>[b,nt(k,b)]))}Je={paint:new Ls({roughness:.27,metalness:.5,clearcoat:1,clearcoatRoughness:.015,side:Ze}),dark:new tn({color:789517,roughness:.7,side:Ze}),glass:new Ls({color:659990,roughness:.05,metalness:.3,transparent:!0,opacity:.82,side:Ze}),chrome:new tn({color:15262940,roughness:.12,metalness:1}),rim:new tn({color:16777215,roughness:.24,metalness:1}),leather:new Ls({color:11097386,roughness:.52,normalMap:Sm,normalScale:new Yt(.7,.7),sheen:.4,sheenColor:new ae(16756848),side:Ze}),rubber:new tn({color:1315862,roughness:.86,normalMap:ry,normalScale:new Yt(.9,.9)}),head:new Jn({toneMapped:!1,side:Ze}),tail:new Jn({toneMapped:!1})};Sm.repeat.set(2,2);var Bm={uCoat:{value:1}};mh(Je.paint,n=>{n.uniforms.uCoat=Bm.uCoat,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc; uniform float uCoat; float pBody;
vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.); diffuseColor.rgb*=mix(1.,mix(.16,1.12,smoothstep(.05,.98,nv)),uCoat);
  float px=length(fwidth(vLoc)); float fk=uCoat*smoothstep(.012,.002,px); if(fk>.01){ vec3 q=floor(vLoc*300.); vec3 r=h3(q)-.5; normal=normalize(normal+r*.42*fk); diffuseColor.rgb*=1.+step(.93,r.x+.5)*1.6*fk; } }`)});for(let n of["rim","dark","glass","chrome","leather","rubber","head","tail"])mh(Je[n]);Je.paint.envMap=Je.chrome.envMap=Je.rim.envMap=Oe.environment;Je.paint.envMapIntensity=1.35;Je.chrome.envMapIntensity=1.3;var gs=66,yf=[],Mf=[],jf=(n,t)=>(n=$f(n.index?n.toNonIndexed():n,0),n.setAttribute("aKit",new Ci(new Float32Array(t).fill(1),1)),n.setAttribute("aOpen",new Ci(new Float32Array(t*2),2)),n),Om=Jt("#ffffff"),Kc=ze.map(n=>{let t=vy(n),e={},i=new Ci(new Float32Array(gs).fill(1),1);yf.push(i);let s=new Ci(new Float32Array(gs*2),2);Mf.push(s);for(let r in t)if(t[r]){t[r].setAttribute("aKit",i),t[r].setAttribute("aOpen",s);let o=Xn(t[r],r==="glass"&&n.open?mh(new Ls({color:10470600,roughness:.04,transparent:!0,opacity:.22,side:Ze,depthWrite:!1})):Je[r],gs,r==="paint"||r==="dark"||r==="glass"&&!n.open);o.customDepthMaterial=my,(r==="head"||r==="tail")&&(o.receiveShadow=!1),(r==="paint"||r==="head"||r==="tail")&&o.setColorAt(0,Om),e[r]=o}return e}),_y=(()=>{let n=[[.25,-.1],[.3,-.118],[.325,-.105],[.335,-.08],[.335,.08],[.325,.105],[.3,.118],[.25,.1]].map(i=>new Yt(i[0],i[1])),t=new nr(n,30),e=t.attributes.uv;for(let i=0;i<e.count;i++)e.setX(i,e.getX(i)*14);return t.rotateZ(It/2),t})(),zm=(()=>{let n=[qs(new Is(.249,.0105,8,40),.1,0,0,0,It/2),Pn(.042,.034,.03,16,.088,0,0,0,0,It/2),Pn(.175,.175,.012,30,.03,0,0,0,0,It/2)];for(let t=0;t<5;t++)for(let e of[-1,1]){let i=new ri(.024,.215,.02,1,4,1),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/.215+.5;s.setXYZ(r,s.getX(r)+.072+.028*o,.036+o*.208,s.getZ(r)*(1.25-.4*o)+e*(.012+.046*o))}i.computeVertexNormals(),i.applyMatrix4(new he().makeRotationX(t/5*2*It)),n.push(i)}for(let t of[0,1,2]){let e=new Is(.293,.0065,5,12,.62);e.rotateZ(t*2*It/3),e.rotateY(It/2),e.translate(.117,0,0),n.push(e)}return[Pn(.25,.25,.03,30,0,0,0,0,0,It/2),ci(n.map(t=>(t=t.index?t.toNonIndexed():t,t)))]})(),bf=Xn(jf(_y,gs*4),Je.rubber,gs*4),Sf=Xn(jf(zm[0],gs*4),Je.dark,gs*4,!1),Sa=Xn(jf(zm[1],gs*4),Je.rim,gs*4,!1),km=Jt("#a9adb2"),yy=Jt("#7d5236"),My=Jt("#5d6268");Sa.setColorAt(0,km);var oo=Xn(ci([Ct(.5,.12,.24,.04)]),new Jn({toneMapped:!1}),24,!1),by=(()=>{let n=[];for(let t of[0,.06,.4,.8,.95,1])n.push(new Yt(.5*(1-.22*t)*yo(Ft(.02,1-(2*t-1)**8)),t));return new nr(n,8)})(),Sy=(()=>{let n=[[.02,0],[.145,.02],[.155,.1],[.13,.22],[.15,.36],[.185,.47],[.17,.54],[.07,.585],[.05,.66],[.02,.67]].map(e=>new Yt(...e)),t=new nr(n,14);return t.scale(1,1,.66),t})(),Ey=(()=>{let n=new Vi(.105,16,12);n.scale(.86,1.16,1);let t=new Vi(.018,6,6);return t.translate(0,-.01,.105),ci([n,t])})(),wy=ci([(()=>{let n=new Vi(.118,16,10,0,2*It,0,It*.56);return n.scale(.92,1.14,1.04),n.rotateX(-.42),n})(),(()=>{let n=new Vi(.06,10,8);return n.translate(0,.09,-.13),n})()]),Hm=new ha(.095,.075,.25,2,.03);Hm.translate(0,0,.055);var ao=92,da=new tn({roughness:.62}),fr={limb:Xn(by,da,ao*8+64),torso:Xn(Sy,da,ao+8),head:Xn(Ey,da,ao+8),hair:Xn(wy,da,ao+8),shoe:Xn(Hm,da,ao*2+16)};for(let n in fr)fr[n].setColorAt(0,Om);var Vm=["#8d5a3a","#c98e66","#e3b08a","#5d3a26","#b87a50"].map(Jt),Gm=["#1a1210","#3a2216","#6d4422","#c79a55","#20242c"].map(Jt),Ty=["#ff5a4a","#1fa3a0","#ffd24a","#f4efe4","#ff8ab0","#3a5fae","#ff9a2a"].map(Jt),Ay=["#e9dfcc","#27465e","#3a3a40","#b8886a","#5d7d6a"].map(Jt),Ry=Jt("#f2f2ee"),Wm=()=>({skin:ln(Vm),hair:ln(Gm),top:ln(Ty),legs:ln(Ay),short:pe()<.5,s:Zt(.93,1.07)}),$c={limb:0,torso:0,head:0,hair:0,shoe:0},Xm=new he,cs=new he,xa=(n,t)=>{let e=fr[n],i=$c[n]++;e.setMatrixAt(i,cs.premultiply(Xm)),e.setColorAt(i,t)},Vc=(n,t,e,i)=>{ui.subVectors(t,n);let s=ui.length();Re.setFromUnitVectors(Di,ui.divideScalar(s)),cs.compose(n,Re,sn.set(e,s*1.06,e)),xa("limb",i)},so=Array.from({length:8},()=>Pe());function Gc(n){let t=n.look,e=n.amp,i=n.ph;Re.setFromEuler(Vs.set(n.pitch||0,n.h,n.roll||0,"YXZ")),Xm.compose(me.set(n.x,n.y,n.z),Re,sn.set(t.s,t.s,t.s));let s=n.pose==="ride",r=n.pose==="sit"||s,o=n.pose==="air",a=r?.5:.9-e*.03+ft(xt(i))*e*.045,l=s?.42:r?-.16:e*.13;cs.makeRotationX(l),cs.setPosition(0,a-.02,0),xa("torso",t.top);let c=xt(l),h=Bt(l);cs.makeRotationX(l*.3),cs.setPosition(0,a+.755*h,.755*c+.01),xa("head",t.skin),cs.makeRotationX(l*.3),cs.setPosition(0,a+.77*h,.755*c+0),xa("hair",t.hair);for(let u of[-1,1]){let f=i+(u>0?It:0),d=xt(f)*e*.62,g=Ft(0,Bt(f))*e*1.15+.06;r&&(d=1.4,g=n.low?.12:1.1),s&&(d=1.08,g=1.72),o&&(d=u>0?.7:-.25,g=u>0?1.1:.5);let v=so[0].set(u*.085,a,0),m=so[1].set(u*(s?.19:.09),a-.42*Bt(d),.42*xt(d)),p=so[2].set(u*(s?.17:.09),m.y-.42*Bt(d-g),m.z+.42*xt(d-g));Vc(v,m,.165,t.legs),Vc(m,p,.115,t.short?t.skin:t.legs),Re.setFromEuler(Vs.set(Wt(g-d,-.5,1)*.6,0,0)),cs.compose(me.set(p.x,p.y-.025,p.z),Re,sn.set(1,1,1)),xa("shoe",Ry);let M=-xt(f)*e*.7,A=.25+e*.8;r&&(M=s?.78:1.05,A=s?.3:.55),o&&(M=.9,A=.4),n.pose==="flail"&&(M=2.4,A=.5),n.pose==="cheer"&&(M=2.7+xt(Ee*11+i)*.25,A=.25),n.pose==="chat"&&u>0&&(M=.55+xt(Ee*2.3+n.gs)*.3,A=1.3+xt(Ee*3.1+n.gs)*.4),n.pose==="phone"&&u>0&&(M=.35,A=2.1);let y=so[3].set(u*.175,a+.47*h,.47*c),S=so[4].set(u*(.21+e*.02),y.y-.27*Bt(M),y.z+.27*xt(M)),w=so[5].set(u*(s?.31:r?.15:.2),S.y-.27*Bt(M+A),S.z+.27*xt(M+A));Vc(y,S,.092,t.top),Vc(S,w,.075,t.skin)}}var gh=4200,za=new Se,Qf=new Qe(new Float32Array(gh*3),3),xh=new Qe(new Float32Array(gh*4),4),vh=new Qe(new Float32Array(gh*2),2);Qf.array.fill(-999);for(let n of[Qf,xh,vh])n.setUsage(Su);za.setAttribute("position",Qf);za.setAttribute("aV",xh);za.setAttribute("aK",vh);var Ra={tN:{value:Mo},uAsp:{value:2},uLit:{value:new ae(1,.86,.76)},uDim:{value:1},uTime:cn.uTime,uPx:{value:600}},ka=new ko(za,new xn({uniforms:Ra,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aV; attribute vec2 aK; uniform float uTime,uPx,uAsp; varying float vA,vK,vS,vT; varying vec2 vDir;
  vec3 at(float t,float g,float dr){ vec3 p=position+aV.xyz*(1.-exp(-dr*t))/dr; p.y-=.5*g*t*t; return p; }
  void main(){ float t=uTime-aV.w, life=aK.x; vK=aK.y; vT=clamp(t/life,0.,1.); vS=fract(aV.w*7.31+position.x*3.7); float g=vK<.5?9.8:(vK<1.5?9.:(vK<2.5?-.45:.25)), dr=vK>4.5?1.6:vK>3.5?.9:vK>2.5?2.2:vK>1.5?1.5:.35; if(vK>3.5) g=vK>4.5?-1.5:-.3;
    vec3 p=at(t,g,dr); vec3 q=at(t+.022,g,dr); if(vK>.5&&vK<1.5){ if(p.y<0.) p.y=-p.y*.4; if(q.y<0.) q.y=-q.y*.4; } vA=(t<0.||t>life||(p.y<0.&&vK<.5))?0.:1.-vT; if(vK>1.5) p.y=max(p.y,.08);
    vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; vec4 c2=projectionMatrix*viewMatrix*vec4(q,1.); vec2 dd=(c2.xy/c2.w-gl_Position.xy/gl_Position.w)*vec2(uAsp,1.)*uPx*.55; float L=length(dd);
    float sz=vK<.5?.026:vK<1.5?.03:vK<2.5?.45+t*2.1:vK<3.5?.3+t*2.4:vK<4.5?3.2+t*4.2:1.+t*4.5; float px=sz*uPx/max(.1,-m.z); if(vK>.5&&vK<1.5) px=max(px,L*1.6+3.); vDir=L>.01?dd/L:vec2(1.,0.); vDir.y=-vDir.y;
    gl_PointSize=clamp(px,1.5,460.); if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying float vA,vK,vS,vT; varying vec2 vDir; uniform sampler2D tN; uniform vec3 uLit; uniform float uDim; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q);
    if(vK>.5&&vK<1.5){ float a=dot(q,vDir), b=dot(q,vec2(-vDir.y,vDir.x)); float s=smoothstep(.22,.0,abs(b))*smoothstep(1.,.2,abs(a)); if(s<.02) discard; gl_FragColor=vec4(mix(vec3(9.,1.6,.2),vec3(16.,9.,3.6),vA*vA),s*min(1.,vA*2.)); return; }
    if(r>1.) discard;
    if(vK<.5){ float s=smoothstep(.5,.0,length(q-vec2(-.25,-.35))); gl_FragColor=vec4((vec3(.62,.66,.70)*uDim+vec3(2.4,1.8,1.2)*s*max(uDim,.35)),(.45+.4*s)*min(1.,vA*2.)); return; }
    float an=vS*6.28+vT*.9; vec2 u=mat2(cos(an),-sin(an),sin(an),cos(an))*q*.09+vS*3.; float n=texture2D(tN,u).r*.6+texture2D(tN,u*2.7+.3).r*.4; float d=smoothstep(.42,.80,n+.30*(1.-r))*smoothstep(1.,.35,r); vec3 lit=uLit*(.65+.6*smoothstep(.6,-.8,q.y));
    if(vK>4.5){ vec3 f=mix(vec3(14.,5.5,1.1),vec3(3.,.5,.06),smoothstep(0.,.45,vT)); f=mix(f,lit*vec3(.22,.19,.17),smoothstep(.35,.8,vT)); gl_FragColor=vec4(f,d*vA*.9); return; }
    if(vK>3.5) lit*=vec3(.80,.68,.55);
    gl_FragColor=vec4(lit,d*vA*(vK<2.5?.40:vK<3.5?.24:.62)*smoothstep(0.,.08,vT)); }`}));ka.frustumCulled=!1;Oe.add(ka);var Ku=0,qm=za.attributes.position;function Hn(n,t,e,i,s,r,o,a){let l=Ku;Ku=(Ku+1)%gh,qm.array.set([n,t,e],l*3),xh.array.set([i,s,r,Ee],l*4),vh.array.set([o,a],l*2)}var Ef=()=>{qm.needsUpdate=xh.needsUpdate=vh.needsUpdate=!0},Cy=0,wf=(n,t)=>xr.uRip.value[Cy++%8].set(n,t,Ee);function Tf(n,t,e,i,s,r){for(let o=0;o<s;o++){let a=Math.random()*2*It,l=Math.random()*r;Hn(n+Bt(a)*.1,.03,t+xt(a)*.1,e+Bt(a)*l,(.5+Math.random())*r*.9,i+xt(a)*l,.5+Math.random()*.5,0)}}var Ee=0,dr=new we(new ss(2.6,2.6,26,28,1,!0),new xn({transparent:!0,depthWrite:!1,side:Ze,blending:Zr,uniforms:{uTime:cn.uTime,uC:{value:Jt("#ff7a1a")},uK:{value:1}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uTime; uniform vec3 uC; uniform float uK; void main(){ float a=pow(1.-vU.y,3.)*.5*uK; a*=.75+.25*sin(vU.y*60.-uTime*5.); gl_FragColor=vec4(uC*1.5*a,a);}"}));dr.position.y=13;dr.visible=!1;Oe.add(dr);var im=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=(s,r)=>{t.fillStyle=r,t.beginPath(),t.arc(128,128,s,0,7),t.fill()};e(127,"#ff6a00"),e(116,"#ffe9bd");for(let s=0;s<10;s++){let r=s/10*2*It;t.save(),t.translate(128,128),t.rotate(r),t.fillStyle="#ff9414",t.beginPath(),t.moveTo(14,0),t.arc(0,0,106,-.27,.27),t.closePath(),t.fill(),t.restore()}let i=new Ps(n);return i.colorSpace=An,i})(),Py=(()=>{let n=new ss(.55,.55,.14,28);return n.rotateX(It/2),n})(),fo=new xi(Py,[new tn({color:16738816,roughness:.5}),0,0].map((n,t)=>t?new tn({map:im,emissive:16777215,emissiveMap:im,emissiveIntensity:.9,roughness:.35}):n),24);fo.castShadow=!0;fo.frustumCulled=!1;Oe.add(fo);var po=[];for(let n=0;n<24;n++){let t=ee(Zt(-3,3)),e=ee(Zt(-3,3));n<9?po.push([t*80+40,e*80+40+(pe()<.5?-30.5:30.5)]):n<19?po.push(pe()<.5?[ee(Zt(-3,4))*80,e*80+40+Zt(-20,20)]:[t*80+40+Zt(-20,20),ee(Zt(-3,4))*80]):po.push([(n-21)*80+12,-272])}var oh=["#9c0f18","#e9e4da","#07605f","#d98a08","#10161c","#7f929c","#c23a18","#123a86","#5a1238"].map(Jt),Dn=[],Ke=[1,0,-1,0],en=[0,1,0,-1],Ca=(n,t)=>ft(n)<=qi&&ft(t)<=qi,Li=(n,t,e,i,s,r)=>{let o={kit:1,off:0,type:n,x:t,z:e,h:i,vx:0,vz:0,sp:0,spin:0,steer:0,brake:0,y:0,roll:0,pitch:0,ai:s,col:r||ln(oh),wheel:0,stuck:0,rev:0,ni:0,nj:0,d:0,st:"drive",nd:0};return Dn.push(o),o};function Iy(n,t,e,i,s){n.ni=t,n.nj=e,n.d=i,n.st="drive";let r=(t-Ke[i])*80,o=(e-en[i])*80;n.x=r+Ke[i]*(14+s*52)-en[i]*1.9,n.z=o+en[i]*(14+s*52)+Ke[i]*1.9,n.h=qn(Ke[i],en[i]),n.vx=n.vz=0,n.sp=0}function vr(n,t,e,i,s){for(let r=0;r<40;r++){let o=ee(Math.random()*7)-3,a=ee(Math.random()*7)-3,l=ee(Math.random()*4);if(!Ca(o-Ke[l],a-en[l]))continue;Iy(n,o,a,l,Math.random());let c=Xt(n.x-t,n.z-e);if(c>i&&c<s&&!Dn.some(h=>h!==n&&Xt(h.x-n.x,h.z-n.z)<9))return!0}return!1}var nn=Li(0,5.3,132,It,"idle",Jt("#a30a12"));nn.kit=0;var ah=[8,133.2];for(let n=0;n<15;n++){let t=ee(Zt(-3,4)),e=ee(Zt(-3,3)),i=pe()<.5?1:-1,s=ln([-20,-12,12,20]);t===0&&e===1||(pe()<.5?Li(ln([0,1,4,2,5,6]),t*80+i*5.4,e*80+40+s,i>0?It:0,"idle"):Li(ln([4,1,5]),e*80+40+s,t*80+i*5.4,i>0?It/2:-It/2,"idle"))}for(let n=0;n<22;n++)vr(Li(ln([1,1,2,5,4,0]),0,0,0,"traffic"),0,130,16,230);for(let n=0;n<3;n++)vr(Li(8,0,0,0,"traffic",oh[(n*3+5)%9]),0,130,20,220);Li(8,5.7,127,It-.25,"idle",Jt("#0b5f58"));Li(8,-5.6,40,.2,"idle",Jt("#d98a08"));Li(8,12,-262,1.2,"idle",Jt("#e9e4da"));var Gs=[0,1,2].map(()=>Li(3,0,-900,0,"off",Jt("#eef0ea"))),Af=(n,t,e,i)=>{let s=n*80,r=t*80,o=[s-Ke[e]*12.9-en[e]*1.9,r-en[e]*12.9+Ke[e]*1.9],a=[s+Ke[i]*12-en[i]*1.9,r+en[i]*12+Ke[i]*1.9],l=e===i?[(o[0]+a[0])/2,(o[1]+a[1])/2]:Ke[e]?[a[0],o[1]]:[o[0],a[1]];return{a:o,b:a,m:l,len:e===i?24.9:Xt(l[0]-o[0],l[1]-o[1])*.82+Xt(a[0]-l[0],a[1]-l[1])*.82}},Rf=(n,t)=>{let e=1-t;return[e*e*n.a[0]+2*e*t*n.m[0]+t*t*n.b[0],e*e*n.a[1]+2*e*t*n.m[1]+t*t*n.b[1]]},$u=(()=>{let n=[],t=[],e=(r,o,a)=>{let l=Xt(o[0]-r[0],o[1]-r[1]),c=-(o[1]-r[1])/l*.11,h=(o[0]-r[0])/l*.11,u=[[r[0]-c,r[1]-h,a],[r[0]+c,r[1]+h,a],[o[0]+c,o[1]+h,a+l],[r[0]-c,r[1]-h,a],[o[0]+c,o[1]+h,a+l],[o[0]-c,o[1]-h,a+l]];for(let f of u)n.push(f[0],.035,f[1]),t.push(f[2]);return a+l};for(let r=-qi;r<=qi;r++)for(let o=-qi;o<=qi;o++)for(let a=0;a<4;a++){if(!Ca(r-Ke[a],o-en[a]))continue;let l=Af(r,o,a,a).a,c=[(r-Ke[a])*80+Ke[a]*12-en[a]*1.9,(o-en[a])*80+en[a]*12+Ke[a]*1.9];e(c,l,0);for(let h=0;h<4;h++){if(h===(a+2)%4||!Ca(r+Ke[h],o+en[h]))continue;let u=Af(r,o,a,h),f=0;for(let d=0;d<10;d++)f=e(Rf(u,d/10),Rf(u,(d+1)/10),f)}}let i=new Se;i.setAttribute("position",new oe(n,3)),i.setAttribute("aL",new oe(t,1));let s=new we(i,new xn({transparent:!0,depthWrite:!1,side:Ze,uniforms:{uTime:cn.uTime},vertexShader:"attribute float aL; varying float vL; void main(){ vL=aL; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vL; uniform float uTime; void main(){ float f=fract((vL-uTime*6.)/3.); gl_FragColor=vec4(vec3(.1,1.9,1.7),.25+.7*smoothstep(.35,.45,f)*smoothstep(1.,.9,f)); }"}));return s.visible=!1,Oe.add(s),s})();function jc(n){n.off=0;let t=Wt(Xe(n.x/80),-qi,qi),e=Wt(Xe(n.z/80),-qi,qi),i=-9;for(let s=0;s<4;s++){if(!Ca(t+Ke[s],e+en[s]))continue;let r=Ke[s]*xt(n.h)+en[s]*Bt(n.h);r>i&&(i=r,n.d=s)}(n.x-t*80)*Ke[n.d]+(n.z-e*80)*en[n.d]>-6&&(t+=Ke[n.d],e+=en[n.d]),n.ni=t,n.nj=e,n.st="drive"}var N={x:ah[0],z:ah[1],y:.15,h:It,vy:0,sp:0,ph:0,amp:0,pose:"",car:null,look:{skin:Vm[1],hair:Gm[1],top:Jt("#ffd24a"),legs:Jt("#e9dfcc"),short:!0,s:1},x0:0,z0:0},ei=[];for(let n=0;n<ao-1;n++)ei.push({look:Wm(),ph:pe()*6,amp:.5,y:.15,pose:"",bi:0,bj:0,s:0,dir:1,v:Zt(1.1,1.8),t:0,st:"walk",x:0,z:0,h:0,vx:0,vz:0,vy:0,gs:pe()*9,o:Zt(.5,1.05),cd:Zt(0,9),lead:null,spot:null});var Cf=[];for(let n=0,t=0;n<9;n++){let e=ln([2,3,3,4]),i={x:0,z:0,m:[]};Cf.push(i);for(let s=0;s<e;s++){let r=ei[t++];r.spot=i,r.a=s/e*2*It+Zt(-.3,.3),r.st="stand",r.pose=ln(["chat","chat","","phone"]),r.idle=r.pose,i.m.push(r)}n===8&&(Cf.first=t)}for(let n=Cf.first;n<ei.length-3;n+=1)if(pe()<.3){let t=pe()<.6?1:2;for(let e=1;e<=t;e++)ei[n+e].lead=ei[n],ei[n+e].side=e===1?.8:-.8;n+=t}function Ly(n,t,e,i){for(let s=0;s<30;s++){let r=ee(Math.random()*6)-3,o=ee(Math.random()*6)-3,a=ee(Math.random()*4),l=ln([-13,0,13,4])+Math.random()*3,c=Kf.find(g=>g[0]===r*80+40&&g[1]===o*80+40),h=[[l,-29],[29,l],[l,29],[-29,l]][a];c&&(h=[Bt(a+l)*9,xt(a+l)*9]);let u=r*80+40+h[0],f=o*80+40+h[1],d=Xt(u-t,f-e);if(d<115&&d>i){n.x=u,n.z=f;break}}for(let s of n.m){let r=.55+n.m.length*.1;s.x=n.x+xt(s.a)*r,s.z=n.z+Bt(s.a)*r,s.h=s.a+It,s.y=.15,s.st="stand",s.pose=s.idle,s.pitch=0,s.amp=0}}var hs=28.7;function td(n){let t=hs*2,e=(n.s%(4*t)+4*t)%(4*t),i=ee(e/t),s=e-i*t-hs,r=n.bi*80+40,o=n.bj*80+40,a=[[s,-hs,It/2],[hs,s,0],[-s,hs,-It/2],[-hs,-s,It]][i],l=1+n.dir*n.o/hs;return[r+a[0]*l,o+a[1]*l,a[2]+(n.dir<0?It:0)]}function Ym(n,t,e,i){if(n.spot){n===n.spot.m[0]||Xt(n.spot.x-t,n.spot.z-e)>128?Ly(n.spot,t,e,i):(n.st="stand",n.x=n.spot.x+xt(n.a)*.8,n.z=n.spot.z+Bt(n.a)*.8);return}for(let s=0;s<30;s++){n.bi=ee(Math.random()*6)-3,n.bj=ee(Math.random()*6)-3,n.s=Math.random()*221,n.dir=Math.random()<.5?1:-1;let[r,o,a]=td(n),l=Xt(r-t,o-e);if(l<120&&l>i){n.x=r,n.z=o,n.h=a;break}}n.st="walk",n.y=.15,n.pose="",n.pitch=0,n.t=0,n.lead&&(n.x=n.lead.x+n.side,n.z=n.lead.z)}ei.forEach(n=>Ym(n,0,130,5));var Fn=(n,t)=>{if(an)return gM(n,t);if(t<-259)return te(.12,-1.6,Fe(-275,-340,t));let[e,i]=ym(n,t);return ft(n)>247||ft(t)>247||e>th&&i>th?.15:0};function xo(n,t,e){for(let l of rh(n.x,n.z))i(l);for(let[l,c]of[[t,0],[-t,0],[0,t],[0,-t]])for(let h of rh(n.x+l,n.z+c))i(h);function i(l){if((n.y||0)>l.h)return;let c=Wt(n.x,l.x0,l.x1),h=Wt(n.z,l.z0,l.z1),u=n.x-c,f=n.z-h,d=Xt(u,f);if(!(d>=t)){if(d<1e-4){let g=[n.x-l.x0,l.x1-n.x,n.z-l.z0,l.z1-n.z],v=Vt(...g),m=g.indexOf(v);u=[-1,1,0,0][m],f=[0,0,-1,1][m],d=1,n.x+=u*(v+t),n.z+=f*(v+t),e&&e(u,f);return}u/=d,f/=d,n.x+=u*(t-d),n.z+=f*(t-d),e&&e(u,f)}}let s=Pf.get(ee(n.x/10)*1e3+ee(n.z/10));if(s)for(let l of s){let c=n.x-l[0],h=n.z-l[1],u=Xt(c,h),f=t+l[2];u<f&&u>1e-4&&(n.x+=c/u*(f-u),n.z+=h/u*(f-u),e&&e(c/u,h/u))}let r=257.6-t,o=-312,a=257.6-t;if(ft(n.x)>r){let l=wn(n.x);n.x=l*r,e&&e(-l,0)}n.z>a&&(n.z=a,e&&e(0,-1)),n.z<o&&(n.z=o,e&&e(0,1))}var Pf=new Map;for(let n of ph)for(let t of[-1.5,1.5])for(let e of[-1.5,1.5]){let i=ee((n[0]+t)/10)*1e3+ee((n[1]+e)/10),s=Pf.get(i)||[];s.includes(n)||s.push(n),Pf.set(i,s)}function Dy(n,t,e,i){let s=Ft(1,ee(Xt(e-n,i-t)/4));for(let r=1;r<s;r++){let o=te(n,e,r/s),a=te(t,i,r/s);for(let l of rh(o,a))if(o>l.x0&&o<l.x1&&a>l.z0&&a<l.z1)return!1}return!0}var bn={},yi={x:0,y:0,gas:0,brake:0,hand:0},Cn=It,us=.2,Pa=-9,Nn=!1,vs=!1,_r=0,va=!1,Zm=(n,t)=>va?[t,-n]:[n,t];function Ny(){let n=Ht("stage"),t=innerWidth,e=innerHeight;va=Ys&&e>t;let i=0;if(va&&(navigator.standalone||matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches)){let s=Ft(screen.width,screen.height);s>e&&s-e<130&&(i=s-e,e=s)}return document.documentElement.style.height=document.body.style.height=e+"px",n.classList.toggle("rot",va),n.style.setProperty("--gap",i+"px"),va?(n.style.width=e+"px",n.style.height=t+"px",n.style.transform=`translateX(${t}px) rotate(90deg)`,[e,t]):(n.style.width=t+"px",n.style.height=e+"px",n.style.transform="",[t,e])}var Ys=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;addEventListener("keydown",n=>{if(!vs||n.metaKey||n.ctrlKey)return;let t=n.code;bn[t]||((t==="KeyE"||t==="KeyF")&&ed(),(t==="KeyP"||t==="Escape")&&Zi(Nn),t==="Space"&&!N.car&&Jm()),bn[t]=1,/Arrow|Space/.test(t)&&Nn&&n.preventDefault()});addEventListener("keyup",n=>{bn[n.code]=0});addEventListener("blur",()=>{for(let n in bn)bn[n]=0});{let n=Ht("stick"),t=n.firstElementChild,e=null,i=r=>{let o=n.getBoundingClientRect(),[a,l]=Zm((r.clientX-o.left)/o.width*2-1,(r.clientY-o.top)/o.height*2-1),c=Xt(a,l);c>1&&(a/=c,l/=c),yi.x=a,yi.y=l,t.style.transform=`translate(${a*36}px,${l*36}px)`};n.style.pointerEvents="auto",n.addEventListener("pointerdown",r=>{e=r.pointerId,n.setPointerCapture(e),i(r)}),n.addEventListener("pointermove",r=>r.pointerId===e&&i(r));let s=r=>{r.pointerId===e&&(e=null,yi.x=yi.y=0,t.style.transform="")};for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,s)}for(let n of["gas","brake","hand"]){let t=Ht(n),e=i=>{yi[n]=i,t.classList.toggle("dn",!!i)};t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),e(1),n==="hand"&&!N.car&&Jm()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>e(0))}Ht("use").addEventListener("pointerdown",()=>ed());{let n=null,t,e;ro.addEventListener("pointerdown",i=>{n=i.pointerId,t=i.clientX,e=i.clientY,ro.setPointerCapture(n)}),ro.addEventListener("pointermove",i=>{if(i.pointerId!==n)return;let[s,r]=Zm(i.clientX-t,i.clientY-e);Cn-=s*.0062,us=Wt(us+r*.004,-.12,1.1),t=i.clientX,e=i.clientY,Pa=Ee}),ro.addEventListener("pointerup",()=>n=null),ro.addEventListener("pointercancel",()=>n=null)}for(let n of["gesturestart","contextmenu","dblclick"])document.addEventListener(n,t=>t.preventDefault());function Uy(){let n=bn.KeyA||bn.ArrowLeft?1:0,t=bn.KeyD||bn.ArrowRight?1:0,e=bn.KeyW||bn.ArrowUp?1:0,i=bn.KeyS||bn.ArrowDown?1:0,s=r=>ft(r)<.12?0:(r-wn(r)*.12)/.88;return{x:Wt(s(yi.x)+t-n,-1,1),y:Wt(-s(yi.y)+e-i,-1,1),gas:Ft(yi.gas,e),brake:Ft(yi.brake,i),hand:Ft(yi.hand,bn.Space||0),run:bn.ShiftLeft||bn.ShiftRight||yi.gas}}var Fy=(n,t)=>{try{window.webkit?.messageHandlers?.palmera?.postMessage({n,d:t})}catch{}},fi=n=>{Fy("haptic",n)};function Jm(){Nn&&!N.car&&!N.act&&N.vy===0&&(N.vy=4.6,N.y+=.02)}var Km=()=>{let n=null,t=3.9;for(let e of Dn){if(e.ai==="off"||e.kit<1)continue;let i=Xt(e.x-N.x,e.z-N.z);i<t&&(t=i,n=e)}return n};function ed(){if(!(!Nn||an))if(N.car){let n=N.car;if(Xt(n.vx,n.vz)>9)return di("Slow down first");N.car=null,n.ai="idle",n.sp=0,n.brake=0,n.open=0;{let s=vo(n,ze[n.type].W+.55,lh(n)+.15),r={x:s[0],z:s[1],y:0};if(xo(r,.3),Xt(r.x-s[0],r.z-s[1])<.12){N.act={in:0,c:n,t:0},N.x=n.x,N.z=n.z,N.sp=0,N.vy=0,Be.door();return}}let t=-Bt(n.h),e=xt(n.h),i=!1;for(let s of[-1,1]){let r={x:n.x+t*s*1.75,z:n.z+e*s*1.75,y:0},o=r.x,a=r.z;if(xo(r,.35),Xt(r.x-o,r.z-a)<.5){N.x=r.x,N.z=r.z,i=!0;break}}i||(N.x=n.x-xt(n.h)*3,N.z=n.z-Bt(n.h)*3),N.h=n.h,N.sp=0,N.vy=0,N.y=Fn(N.x,N.z)}else{if(N.act)return;let n=Km();if(!n)return;let t=n.ai;(t==="traffic"||t==="patrol")&&(n.vx=n.vz=n.sp=0,n.brake=1),n.ai="idle";let e=By(n,N.x,N.z),i=ze[n.type].L/2+.5,s=ze[n.type].W+.55,r=[];if(e[0]<ze[n.type].W*.8){let o=e[1]>0?i:-i;ft(e[1])<i-.3&&e[0]<0&&r.push([-s,o]),r.push([s,o])}r.push([s,lh(n)+.15]),N.act={in:1,c:n,was:t,w:r,t:0},N.vy=0,N.pose=""}}var By=(n,t,e)=>{let i=t-n.x,s=e-n.z;return[i*Bt(n.h)-s*xt(n.h),i*xt(n.h)+s*Bt(n.h)]},vo=(n,t,e)=>[n.x+Bt(n.h)*t+xt(n.h)*e,n.z-xt(n.h)*t+Bt(n.h)*e],lh=n=>ze[n.type].bike?-.34:ze[n.type].cab&&!ze[n.type].cab.sm?.1:-.28,$m=n=>{let t=ze[n.type];return t.bike?.3:t.hyper?-.31:t.open?.02:t.cab.sm?-.2:.12};function Oy(n){let t=N.act,e=t.c,i=ze[e.type].W+.55,s=lh(e);N.amp=Me(N.amp,0,10,n);let r=o=>{let a=Fe(0,1,o),l=vo(e,te(i,ze[e.type].bike?0:.36,a),te(s+.15,s,a));N.x=l[0],N.z=l[1],N.y=te(Fn(l[0],l[1]),e.y+$m(e),a),N.pose=o>.35?ze[e.type].bike?"ride":"sit":"",N.low=1,N.h=Ae(e.h+(1-a)*-.9)};if(t.in){if(t.w.length){t.t+=n;let a=vo(e,...t.w[0]);ya(N,a[0],a[1],4.6,n)&&t.w.shift(),N.sp=2,t.t>4&&(t.w=[]),t.w.length||(t.t=0,Be.door());return}let o=t.t;t.t+=n,N.sp=0,e.open=Wt(t.t<1?t.t/.42:1-(t.t-1)/.34,0,1),t.t>.36?(o<=.36&&(e.rv=(e.rv||0)+.35,(t.was==="traffic"||t.was==="patrol")&&zy(e,t.was)),r(Wt((t.t-.36)/.55,0,1))):N.h=Ae(N.h+Wt(Ae(e.h-.9-N.h),-9*n,9*n)),t.t>1.34&&(e.open=0,N.act=null,N.pose="",Be.door(),ky(e))}else{let o=t.t;t.t+=n,e.open=Wt(t.t<1.05?t.t/.4:1-(t.t-1.05)/.34,0,1),t.t>.34?(o<=.34&&(e.rv=(e.rv||0)-.3),r(1-Wt((t.t-.34)/.55,0,1))):r(1),(t.t>1.4||N.want)&&t.t>.95&&(e.open=0,N.act=null,N.pose="",N.y=Fn(N.x,N.z),N.h=e.h-.9,Be.door())}}function zy(n,t){let e=ei.reduce((s,r)=>Xt(r.x-N.x,r.z-N.z)>Xt(s.x-N.x,s.z-N.z)?r:s),i=vo(n,-1.8,.2);e.x=i[0],e.z=i[1],e.st="flee",e.pose="",e.t=5,e.y=Fn(e.x,e.z),e.h=n.h+It/2,e.fx=n.x,e.fz=n.z,_h(t==="patrol"?2:1,"You took someone\u2019s car"),t==="patrol"&&Gs.splice(Gs.indexOf(n),1,Li(3,0,-900,0,"off",Jt("#eef0ea")))}function ky(n){n.vx=n.vx+xt(n.h)*n.sp,n.vz=n.vz+Bt(n.h)*n.sp,n.ai="player",N.car=n,n.sp=0,Cn=n.h,Pa=-9,fi("medium"),di(ze[n.type].name,"",1600)}var Ue=(()=>{try{return JSON.parse(localStorage.getItem("palmera-bay")||"{}")}catch{return{}}})();Ue.cash??=0;Ue.jobs??=0;Ue.got??=[];var Ha=()=>{try{localStorage.setItem("palmera-bay",JSON.stringify(Ue))}catch{}},Qn=0,lo=0,_a=0,Ge=null,sm=null;function di(n,t="",e=2600){let i=Ht("toast");if(i.textContent=n,t){let s=document.createElement("small");s.textContent=t,i.append(s)}i.classList.add("on"),clearTimeout(sm),sm=setTimeout(()=>i.classList.remove("on"),e)}function Zs(){Ht("money").textContent="$"+Ue.cash.toLocaleString("en-US"),Ht("slices").textContent=`${Ue.got.length} of 24 slices`,[...Ht("heat").children].forEach((n,t)=>n.classList.toggle("on",t<Qn))}var rm=-9;function _h(n,t){if(Ee-rm<1.5&&n<2)return;rm=Ee;let e=Vt(3,Qn+n);e>Qn&&(Qn=e,di("Bay Patrol is after you",t),Be.siren(),fi("heavy")),lo=0,Zs()}var jm=(n,t,e,i)=>{for(let s=0;s<80;s++){let r=Math.random()<.5,o=ee(Math.random()*7)-3,a=ee(Math.random()*6)-3,l=Math.random()<.5?1:-1,c=r?o*80+l*5:a*80+40,h=r?a*80+40:o*80+l*5,u=ft(c-n)+ft(h-t);if(u>e&&u<i)return[c,h]}return[0,-40]};function ju(){let n=!Ue.jobs&&!Ge,t=N.car||N,e=n?[-5,60]:jm(t.x,t.z,50,200);Ge={st:"pick",x:e[0],z:e[1]}}function Hy(n){let t=N.car||N;Ge||ju();let e=Xt(t.x-Ge.x,t.z-Ge.z),i=N.car?Xt(N.car.vx,N.car.vz):0,s=Ht("job");if(Ge.st==="pick"){if(e<4.6&&i<9){let l=jm(t.x,t.z,130+Vt(160,Ue.jobs*15),420),c=ft(l[0]-t.x)+ft(l[1]-t.z);Ge={st:"drop",x:l[0],z:l[1],t:c/(N.car?9.5:5)+14,pay:Xe((80+c*1.1)/10)*10},di("Oranges on board","Get the crate to the marker in time"),Be.chime(),fi("light")}}else if(Ge.t-=n,e<4.6&&i<9){let l=Xe(Ft(0,Ge.t)*4),c=Ge.pay+l;n0(t.x,t.z,24,2.6,"cheer"),Ue.cash+=c,Ue.jobs++,Ha(),Zs(),di(`Delivered, $${c}`,`$${l} tip for speed. Next crate is on the map.`),Be.cash(),fi("success"),Ge=null,ju()}else Ge.t<=0&&(di("Too late","Those oranges are juice now. Pick up another crate."),Ge=null,ju());let r=Ge.st==="pick"?"Pick up the crate":`${ee(Ge.t/60)}:${String(ee(Ge.t%60)).padStart(2,"0")}`,o=Ge.st==="pick"?`${Xe(e)} m away`:`Deliver for $${Ge.pay}, ${Xe(e)} m`,a=r+o;if(s.dataset.k!==a){s.dataset.k=a,s.innerHTML="";let l=document.createElement("b");l.textContent=r,s.append(l,o)}dr.position.x=Ge.x,dr.position.z=Ge.z,dr.visible=!0,dr.material.uniforms.uK.value=Wt((Xt(ge.position.x-Ge.x,ge.position.z-Ge.z)-4)/26,.12,1)}var Vy=(n,t)=>Fn(n,t)+(xt(n*2.1+xt(t*.7))*xt(t*1.7)+xt(n*.9-t*3.1)*.5)*(t<-259?.035:.007);function Qm(n,t){let e=ze[n.type],i=xt(n.h),s=Bt(n.h),r=e.W-.12,o=e.bed?.72:e.cab&&!e.wing?.85:1.25,a=120*o,l=11.5*yo(o);n.sw??=[0,0,0,0],(n.hy===void 0||ft(n.hy-Fn(n.x,n.z))>(an?4:1.2))&&(n.hy=Fn(n.x,n.z),n.hv=n.pv=n.rv=0,n.pitch=n.roll=0);let c=2,h=t/c;for(let u=0;u<c;u++){let f=0,d=0,g=0;for(let v=0;v<4;v++){let m=v<2?e.wb:-e.wb,p=v%2?r:-r,M=Vy(n.x+i*m+s*p,n.z+s*m-i*p),A=n.hy-m*n.pitch+p*n.roll,y=n.hv-m*n.pv+p*n.rv,S=M-A,w=S>-.11?S*a-y*l:-9.8;S>.1&&(w+=(S-.1)*a*5),f+=w,d-=w*m,g+=w*p,n.sw[v]=Me(n.sw[v],Wt(S,-.11,.1),40,h)}n.hv+=f/4*h,n.pv+=(d/(4*e.wb*e.wb)*1.15+(n.wp||0)*a)*h,n.rv+=(g/(4*r*r)*1.1+(n.wr2||0)*a)*h,n.hy+=n.hv*h,n.pitch=Wt(n.pitch+n.pv*h,-.16,.16),n.roll=Wt(n.roll+n.rv*h,-.16,.16)}n.y=n.hy,n.gp=0}var Ia=n=>n.ai==="player"||n.ai==="idle"?[n.vx,n.vz]:[n.vx+xt(n.h)*n.sp,n.vz+Bt(n.h)*n.sp],In=0,t0=(n,t,e)=>{if(e<2.2)return;let i=N.car,s=Xt(n-(i||N).x,t-(i||N).z);e>6&&s<60&&n0(n,t,20,3.5,""),s<60&&Be.crash(Vt(1,e/18)*(1-s/60)),s<6&&(In=Vt(1,In+e*.03),fi(e>9?"heavy":"medium"));for(let r=0;r<Vt(70,e*4.5);r++)Hn(n,.4+Math.random()*.4,t,(Math.random()-.5)*e*1.1,Math.random()*5.5,(Math.random()-.5)*e*1.1,.35+Math.random()*.7,1);for(let r=0;r<Vt(10,e*.7);r++)Hn(n,.5,t,(Math.random()-.5)*3,.8+Math.random(),(Math.random()-.5)*3,1+Math.random(),2)};function Gy(n,t,e){let i=ze[n.type],s=xt(n.h),r=Bt(n.h),o=-r,a=s,l=n.vx*s+n.vz*r,c=n.vx*o+n.vz*a,h=go(n.x,n.z),u=n.z<-260;n.steer=Me(n.steer,t.x,9,e);let f=0;n.brake=0;let d=u?i.top*.4:i.top;t.gas&&(f+=i.acc*Ft(0,1-Ft(0,l)/d)*(l<0?2:1)),t.brake&&(l>.6?(f-=24,n.brake=1):f-=8*Ft(0,1+l/11)),!t.gas&&!t.brake&&(f-=wn(l)*Vt(ft(l)/e,2.2+l*l*.0016)),t.hand&&(f-=wn(l)*Vt(ft(l)/e,7),n.brake=1),l+=f*e;let g=(t.hand?1.5:7.5-Vt(3.4,ft(l)*.07))*(1-.45*h),v=c;c*=Xs(-g*e);let m=ft(v-c);l+=wn(l)*m*.22;let p=te(.62,.075,Fe(2,46,ft(l))),M=-n.steer*l/(i.wb*2)*Math.tan(p)*(t.hand?1.6:1);n.yaw=Me(n.yaw||0,M,10,e),n.h=Ae(n.h+n.yaw*e),n.wst=-n.steer*p;let A=xt(n.h),y=Bt(n.h);n.vx=A*l-y*c,n.vz=y*l+A*c,n.x+=n.vx*e,n.z+=n.vz*e,n.wheel+=l*e/i.wr,n.wr2=Wt(n.yaw*l*.0062,-.1,.1),n.wp=Wt(-f*.0034,-.05,.075),n.vf=l,n.slip=ft(c);let S=t.gas&&ft(l)<7&&!t.brake&&!n.nb?1:0,w=t.brake&&l>11?.6:0,C=Ft(n.slip>2.8&&ft(l)>3?Vt(1.4,n.slip*.16):0,S*.7,w);if(n.smoke=C,C>.05&&h<.5)for(let _ of[-1,1])Math.random()<e*48*C&&Hn(n.x-A*1.35+o*_*.8,.16,n.z-y*1.35+a*_*.8,n.vx*.22+(Math.random()-.5)*1.4-A*S*3,.5+Math.random()*.7,n.vz*.22+(Math.random()-.5)*1.4-y*S*3,.9+Math.random()*.9,2)}function If(n,t,e,i){let s=Xt(t,e);if(s<9||n.z<-255)return;let r=xt(n.h),o=Bt(n.h);for(let a of[-1,1])Math.random()<i*Vt(26,s*.75)&&Hn(n.x-r*1.7-o*a*.75,.2,n.z-o*1.7+r*a*.75,t*.42+(Math.random()-.5)*2,.8+Math.random()*s*.05,e*.42+(Math.random()-.5)*2,.5+Math.random()*.5,3)}function Lf(n,t,e,i){let s=Xt(t,e);if(s<2.5)return 0;let r=0,o=xt(n.h),a=Bt(n.h),l=ze[n.type].bike,c=l?.08:.82;for(let h of l?[-.7,.7]:[-1.3,1.3])for(let u of[-1,1]){let f=n.x+o*h-a*u*c,d=n.z+a*h+o*u*c;if(go(f,d)>.5){r++;let g=Vt(14,s*i*13+Math.random());for(let v=0;v<ee(g);v++){let m=1+Math.random()*s*.16,p=Math.random();Hn(f,.06,d,t*(.15+.35*p)-a*u*m,1+Math.random()*s*.16,e*(.15+.35*p)+o*u*m,.45+Math.random()*.5,0)}Math.random()<i*s*.35&&Hn(f,.2,d,t*.3,1.1,e*.3,.8,3),Math.random()<i*9&&wf(f,d)}}return r}function Df(n,t){let e=ze[n.type].bike;for(let i of e?[.5,-.5]:[1.25,-1.25]){let s=xt(n.h),r=Bt(n.h),o={x:n.x+s*i,z:n.z+r*i,y:0},a=o.x,l=o.z;xo(o,e?.52:.98,(c,h)=>{let[u,f]=Ia(n),d=u*c+f*h,g=ft(u*h-f*c);if(t&&g>5)for(let v=0;v<Vt(5,g*.22);v++)Hn(o.x-c*.95,.35+Math.random()*.4,o.z-h*.95,u*(.3+Math.random()*.5)+c*Math.random()*3+(Math.random()-.5)*3,1+Math.random()*3.4,f*(.3+Math.random()*.5)+h*Math.random()*3+(Math.random()-.5)*3,.3+Math.random()*.45,1);if(d<0)if(t0(o.x-c,o.z-h,-d),t){n.vx-=c*d*1.25,n.vz-=h*d*1.25;let v=(s*h-r*c)*i*-d*.05;n.h-=Wt(v,-.12,.12)*.6}else n.sp*=.4,n.vx=n.vz=0}),n.x+=o.x-a,n.z+=o.z-l}}function Wy(){for(let n=0;n<Dn.length;n++){let t=Dn[n];if(t.ai!=="off")for(let e=n+1;e<Dn.length;e++){let i=Dn[e];if(!(i.ai==="off"||ft(t.x-i.x)>5.5||ft(t.z-i.z)>5.5))for(let s of[1.25,-1.25])for(let r of[1.25,-1.25]){let o=t.x+xt(t.h)*s,a=t.z+Bt(t.h)*s,l=i.x+xt(i.h)*r,c=i.z+Bt(i.h)*r,h=o-l,u=a-c,f=Xt(h,u);if(f>1.95||f<1e-4)continue;h/=f,u/=f;let d=(1.95-f)/2;t.x+=h*d,t.z+=u*d,i.x-=h*d,i.z-=u*d;let[g,v]=Ia(t),[m,p]=Ia(i),M=(g-m)*h+(v-p)*u;if(M<0){let A=-M*.62;t.vx+=h*A,t.vz+=u*A,i.vx-=h*A,i.vz-=u*A,t.h+=Wt((xt(t.h)*u-Bt(t.h)*h)*-s*A*.02,-.1,.1),i.h+=Wt((xt(i.h)*u-Bt(i.h)*h)*r*A*.02,-.1,.1),t0((o+l)/2,(a+c)/2,-M);let y=t.ai==="player"?i:i.ai==="player"?t:null;y&&-M>6&&(y.ai==="traffic"||y.ai==="patrol")&&_h(1,"You hit another car")}}}}}function Qu(n,t,e,i,s,r){let o=Ae(qn(t-n.x,e-n.z)-n.h),a=Ft(1.5,ft(n.sp))/r*s,l=Wt(o,-a,a);n.h=Ae(n.h+l*wn(n.sp||1)),n.steer=Me(n.steer,Wt(-o*1.5,-1,1),8,s),n.wst=Wt(o,-.5,.5),ft(o)>.5&&(i=Vt(i,7));let c=i-n.sp;n.brake=c<-.8||i<.1?1:0,n.sp+=Wt(c,-16*s,(n.type===3?10:4.2)*s)}function e0(n,t,e){let i=N.car||N,s=n.ai==="patrol"?21+Qn*2.5:11.5;n.vx*=Xs(-2.6*t),n.vz*=Xs(-2.6*t);let r=Xt(i.x-n.x,i.z-n.z),o=!1;if(n.ai==="patrol"){if(o=r<70&&Dy(n.x,n.z,i.x,i.z),n.sees=o,n.rev>0)n.rev-=t,n.sp=Me(n.sp,-7,4,t),n.h+=t*.7*(n.rs||1),n.rev<=0&&jc(n);else if(o){n.st="free";let c=N.car?.35:0;Qu(n,i.x+(N.car?N.car.vx:0)*c,i.z+(N.car?N.car.vz:0)*c,r<9&&!N.car?3:r<7?5+(N.car?Xt(N.car.vx,N.car.vz)*.8:0):s,t,5.5)}else n.st==="free"&&jc(n);n.rev<=0&&(ft(n.sp)<1.4||Xt(n.x-(n.lx??1e9),n.z-(n.lz??0))<.6*t?n.stuck+=t:n.stuck=Ft(0,n.stuck-t),n.stuck>1.6&&r>6&&(n.stuck=0,n.rev=1.3,n.rs=Math.random()<.5?1:-1)),n.lx=n.x,n.lz=n.z}if(n.ai==="traffic"&&Xy(n,t),!o&&!(n.rev>0)){let c=n.ni*80,h=n.nj*80,u=Ke[n.d],f=en[n.d];if(n.st==="drive"){let d=1.9-n.off,g=c-u*13.6-f*d,v=h-f*13.6+u*d,m=(g-n.x)*u+(v-n.z)*f,p=Ft(0,m-8);if(n.ai==="traffic"&&m<16){let y=Jc(n.d%2,e);(y===0||y===1&&m>5)&&(s=m<.7?0:Vt(s,m*.85))}if(m<14&&(s=Vt(s,n.ai==="patrol"?13:9)),m<.8&&s>0){let y=[];for(let S=0;S<4;S++)S!==(n.d+2)%4&&Ca(n.ni+Ke[S],n.nj+en[S])&&y.push(S);y.length||y.push((n.d+2)%4),n.nd=n.ai==="patrol"?y.reduce((S,w)=>Xt((n.ni+Ke[S])*80-i.x,(n.nj+en[S])*80-i.z)<=Xt((n.ni+Ke[w])*80-i.x,(n.nj+en[w])*80-i.z)?S:w):y[ee(Math.random()*y.length)],n.st="cross",n.ct=0,n.u=0,n.off=0,n.path=Af(n.ni,n.nj,n.d,n.nd)}let M=g-u*p,A=v-f*p;m>-3&&Qu(n,M+u*3,A+f*3,om(n,s),t,4.6)}else{let d=n.path,g=n.nd!==n.d;n.u+=Ft(.3,n.sp)*t/d.len;let[v,m]=n.u+3.4/d.len<1?Rf(d,n.u+3.4/d.len):[d.b[0]+Ke[n.nd]*3.4,d.b[1]+en[n.nd]*3.4];Qu(n,v,m,om(n,g?Vt(s,7.2):s),t,4.2),n.ct+=t,(n.u>=.97||n.ct>9)&&(n.d=n.nd,n.ni+=Ke[n.d],n.nj+=en[n.d],n.st="drive",n.ct>9&&jc(n))}}let a=xt(n.h),l=Bt(n.h);n.x+=(a*n.sp+n.vx)*t,n.z+=(l*n.sp+n.vz)*t,n.wheel+=n.sp*t/ze[n.type].wr,n.wr2=Wt(Ae(n.h-(n.h0??n.h))/t*n.sp*.006,-.08,.08),n.h0=n.h,n.wp=Wt((n.sp-(n.s0??n.sp))/t*-.0034,-.05,.075),n.s0=n.sp,(n.ai==="patrol"||Xt(n.vx,n.vz)>.3)&&Df(n,!1),n.ai==="traffic"&&r>175&&vr(n,i.x,i.z,85,165)}function Xy(n,t){if(n.st!=="drive")return;let e=Ke[n.d],i=en[n.d];if(n.off>0){n.pt-=t;let a=n.pt>0?3.5:0;n.off+=Wt(a-n.off,-2.4*t,2.4*t);return}let s=n.blk;if(!s||n.sp>.6){n.bw=0;return}if(!(!(s===N||s.ai==="idle"||s.ai==="player")||(n.bw=(n.bw||0)+t,n.bw<2)||(n.ni*80-n.x)*e+(n.nj*80-n.z)*i<30)){for(let a of Dn){if(a===n||a.ai==="off")continue;let l=a.x-n.x,c=a.z-n.z,h=l*e+c*i,u=-l*i+c*e;if(h>-4&&h<36&&u<-1.6&&u>-6)return}n.bw=0,n.off=.01,n.pt=3.4,n.x-=e*.3,n.z-=i*.3}}function om(n,t){n.blk=null;let e=xt(n.h),i=Bt(n.h);if(n.ai==="patrol")return t;let s=(r,o,a,l,c)=>{let h=r-n.x,u=o-n.z,f=h*e+u*i,d=ft(-h*i+u*e);if(f>0&&f<4+a+n.sp*1.1&&d<(n.off>.1?.95:1.5)){let g=Ft(0,(f-a-(n.off>.1?2.2:3.4))*1.1+Ft(0,l)*.5);g<t&&(t=g,n.blk=c)}};for(let r of Dn)if(r!==n&&r.ai!=="off"&&ft(r.x-n.x)<20&&ft(r.z-n.z)<20){let o=Ia(r);s(r.x,r.z,1.4,o[0]*e+o[1]*i,r)}for(let r of ei)r.st==="cross"&&ft(r.x-n.x)<16&&ft(r.z-n.z)<16&&s(r.x,r.z,.8,0,r);if(N.car||s(N.x,N.z,.4,0,N),t<.2){if(n.wait=(n.wait||0)+1/60,n.wait>14){n.wait=0;let r=N.car||N;Xt(n.x-r.x,n.z-r.z)>45&&vr(n,r.x,r.z,60,165)}}else n.wait=0;return t}function qy(n,t){let e=Vt(1,Xt(t.x,t.y)),i=0;if(e>.05){let c=Cn+qn(-t.x,t.y);N.h=Ae(N.h+Wt(Ae(c-N.h),-11*n,11*n)),i=e*(e>.92&&(Ys||t.run)||t.run?6.4:3.1)}N.sp=Me(N.sp,i,9,n);let s=xt(N.h)*N.sp,r=Bt(N.h)*N.sp;N.x+=s*n,N.z+=r*n,xo(N,.32);for(let c of Dn){if(c.ai==="off"||ft(c.x-N.x)>4||ft(c.z-N.z)>4)continue;let h=xt(c.h),u=Bt(c.h),f=N.x-c.x,d=N.z-c.z,g=f*h+d*u,v=-f*u+d*h,m=ze[c.type].L/2+.3,p=ze[c.type].W+.3;if(ft(g)<m&&ft(v)<p&&N.y<1.1)if(p-ft(v)<m-ft(g)){let M=(p-ft(v))*wn(v||1);N.x+=-u*M,N.z+=h*M}else{let M=(m-ft(g))*wn(g);N.x+=h*M,N.z+=u*M}}let o=Fn(N.x,N.z);N.vy!==0?(N.vy-=13*n,N.y+=N.vy*n,N.y<=o?(N.y=o,N.vy=0,N.pose="",go(N.x,N.z)>.4&&(Tf(N.x,N.z,0,0,60,2.8),wf(N.x,N.z),Be.splash(.8))):N.pose="air"):N.y=Me(N.y,o,16,n);let a=Wt(N.sp/6.4,0,1);N.amp=Me(N.amp,N.sp>.2?.32+a*.68:0,10,n);let l=ee(N.ph/It+.5);if(N.ph+=n*(N.sp>.2?4.5+N.sp*1.15:0),ee(N.ph/It+.5)!==l&&N.vy===0&&N.sp>.4){let c=l%2?1:-1,h=N.x+xt(N.h)*.25-Bt(N.h)*.09*c,u=N.z+Bt(N.h)*.25+xt(N.h)*.09*c;go(h,u)>.4?(Tf(h,u,s*.35,r*.35,12+ee(N.sp*5),.7+N.sp*.27),wf(h,u),Be.splash(.2+N.sp*.05)):Be.step()}}function Yy(n){let t=n.bi*80+40,e=n.bj*80+40,i=wn(n.x-t),s=wn(n.z-e),r=Math.random()<.5,o=n.bi+(r?i:0),a=n.bj+(r?0:s);if(o<-3||o>2||a<-3||a>2)return;let l=(Math.random()-.5)*2.4;n.w=r?[[t+i*32.4,e+s*(30.2+l*.5)],[t+i*48,e+s*(30.2+l)]]:[[t+s*0+i*(30.2+l*.5),e+s*32.4],[t+i*(30.2+l),e+s*48]],n.ax=r,n.nb=[o,a],n.st="kerb",n.t=22}var ya=(n,t,e,i,s)=>{let r=t-n.x,o=e-n.z,a=Xt(r,o);if(a<.12)return!0;let l=Vt(a,i*s);return n.x+=r/a*l,n.z+=o/a*l,n.h=Ae(n.h+Wt(Ae(qn(r,o)-n.h),-8*s,8*s)),n.amp=Me(n.amp,.3+i*.07,6,s),n.ph+=s*(4.2+i),n.y=Me(n.y,Fn(n.x,n.z),14,s),a<.3},n0=(n,t,e,i,s)=>{for(let r of ei)(r.st==="walk"||r.st==="stand")&&Xt(r.x-n,r.z-t)<e&&(r.st="watch",r.t=i*(.7+Math.random()*.6),r.fx=n,r.fz=t,r.pose=s)},tf=n=>{n.pose=n.spot?n.idle:"",n.spot?n.st="back":(n.st="walk",s0(n))};function i0(n,t){let e=N.car||N;if(Xt(n.x-e.x,n.z-e.z)>128&&Ym(n,e.x,e.z,70),n.st!=="air"&&n.st!=="down")for(let i of Dn){if(i.ai==="off")continue;let s=n.x-i.x,r=n.z-i.z;if(ft(s)>14||ft(r)>14)continue;let[o,a]=Ia(i),l=Xt(o,a),c=xt(i.h),h=Bt(i.h),u=s*c+r*h,f=-s*h+r*c;if(l>3&&ft(u)<2.5&&ft(f)<1.15){n.st="air",n.vx=o*.55-h*wn(f)*2.5,n.vz=a*.55+c*wn(f)*2.5,n.vy=3+l*.1,n.pose="flail",Be.crash(.25),i.ai==="player"&&_h(1,"Watch the pavement");break}let d=(o*s+a*r)/Ft(.1,Xt(s,r));(i.ai!=="traffic"||n.st==="cross")&&d>5&&Xt(s,r)<d*.75&&ft(f)<3.4&&(n.st="flee",n.t=1.6,n.fx=i.x+c*u,n.fz=i.z+h*u)}if(n.st==="stand"){n.amp=Me(n.amp,0,6,t),n.h=Ae(n.h+Wt(Ae(n.a+It+xt(Ee*.5+n.gs)*.35-n.h),-3*t,3*t));return}if(n.st==="back"){let i=.55+n.spot.m.length*.1;ya(n,n.spot.x+xt(n.a)*i,n.spot.z+Bt(n.a)*i,1.5,t)&&(n.st="stand",n.pose=n.idle);return}if(n.st==="watch"){n.t-=t,n.amp=Me(n.amp,0,6,t),n.h=Ae(n.h+Wt(Ae(qn(n.fx-n.x,n.fz-n.z)-n.h),-7*t,7*t)),n.t<=0&&tf(n);return}if(n.st==="kerb"){if(n.t-=t,ya(n,n.w[0][0],n.w[0][1],1.5,t)){n.amp=Me(n.amp,0,8,t),n.h=Ae(n.h+Wt(Ae(qn(n.w[1][0]-n.x,n.w[1][1]-n.z)-n.h),-4*t,4*t));let i=Ee%18;(n.ax?i>9&&i<11:i<2)&&(n.st="cross")}n.t<=0&&tf(n);return}if(n.st==="cross"){if(ya(n,n.w[1][0],n.w[1][1],2.5,t)){[n.bi,n.bj]=n.nb;let[i,s]=n.nb;s0(n),n.bi=i,n.bj=s,n.st="walk",n.cd=12+Math.random()*20}return}if(n.st==="walk"&&n.lead){let i=n.lead;if(i.st==="air"||i.st==="down")return;let s=i.x-Bt(i.h)*n.side,r=i.z+xt(i.h)*n.side,o=Xt(s-n.x,r-n.z);o>.25?ya(n,s,r,Wt(i.v+o*1.2,0,4),t):(n.amp=Me(n.amp,i.amp,6,t),n.ph+=t*(4.2+i.v),n.h=Ae(n.h+Ae(i.h-n.h)*Vt(1,6*t)));return}if(n.st==="walk"){if(n.cd-=t,n.cd<=0&&ft(ft(n.x-n.bi*80-40)-hs)<1.4&&ft(ft(n.z-n.bj*80-40)-hs)<1.4&&(n.cd=7,Math.random()<.75&&(Yy(n),n.st==="kerb")))return;n.s+=n.dir*n.v*t;let[i,s,r]=td(n),o=i-n.x,a=s-n.z,l=Xt(o,a);if(l>.6){let c=Vt(l,2.6*t);n.x+=o/l*c,n.z+=a/l*c,n.h=Ae(n.h+Wt(Ae(qn(o,a)-n.h),-6*t,6*t)),l>2&&(n.s-=n.dir*n.v*t)}else n.x=i,n.z=s,n.h=Ae(n.h+Wt(Ae(r-n.h),-5*t,5*t));n.amp=Me(n.amp,.34,5,t),n.ph+=t*(4.4+n.v),n.pose="",n.y=Me(n.y,Fn(n.x,n.z),12,t)}else if(n.st==="flee"){n.t-=t;let i=qn(n.x-n.fx,n.z-n.fz);n.h=Ae(n.h+Wt(Ae(i-n.h),-14*t,14*t)),n.x+=xt(i)*5.4*t,n.z+=Bt(i)*5.4*t,n.amp=1,n.ph+=t*12,n.y=Me(n.y,Fn(n.x,n.z),12,t),xo(n,.3),n.t<=0&&tf(n)}else if(n.st==="air"){n.vy-=10*t,n.x+=n.vx*t,n.z+=n.vz*t,n.y+=n.vy*t,n.pitch=(n.pitch||0)-t*5,xo(n,.3);let i=Fn(n.x,n.z);n.y<i+.15&&n.vy<0&&(n.y=i+.15,n.st="down",n.t=2.4,n.pitch=-It/2,n.pose="",n.amp=0,go(n.x,n.z)>.4&&Tf(n.x,n.z,0,0,50,2.4))}else n.t-=t,n.t<.7&&(n.pitch=-It/2*Ft(0,n.t/.7),n.y=Fn(n.x,n.z)+.15*Ft(0,n.t)),n.t<=0&&(n.pitch=0,n.st="flee",n.t=3,n.fx=(N.car||N).x,n.fz=(N.car||N).z)}function s0(n){n.bi=Wt(ee(n.x/80),-3,2),n.bj=Wt(ee(n.z/80),-3,2);let t=1e9,e=0;for(let i=0;i<221;i+=4){n.s=i;let[s,r]=td(n),o=Xt(s-n.x,r-n.z);o<t&&(t=o,e=i)}n.s=e}function Zy(n){let t=N.car||N,e=!1;if(Gs.forEach((i,s)=>{s<Qn&&i.ai==="off"&&(i.ai="patrol",i.stuck=i.rev=0,vr(i,t.x,t.z,70,150)||(i.ai="off")),i.ai==="patrol"&&(i.sees&&(e=!0),Xt(i.x-t.x,i.z-t.z)>230&&vr(i,t.x,t.z,80,150),Qn===0&&Xt(i.x-t.x,i.z-t.z)>90&&(i.ai="off",i.z=-900,i.x=s*10,i.sees=!1))}),Qn){lo=e?0:lo+n,Ht("heat").classList.toggle("cool",lo>1.5),lo>9&&(Qn--,lo=Qn?4:0,Zs(),Qn||(di("You lost them"),Be.chime(),Ht("heat").classList.remove("cool"),Gs.forEach(r=>{r.ai==="patrol"&&(r.ai="traffic",jc(r),setTimeout(()=>{r.ai==="traffic"&&(r.ai="off",r.z=-900)},9e3))})));let i=Gs.some(r=>r.ai==="patrol"&&Xt(r.x-t.x,r.z-t.z)<(N.car?5.6:4.2)),s=N.car?Xt(N.car.vx,N.car.vz)<4:!0;_a=i&&s?_a+n:Ft(0,_a-n*2),_a>(N.car?2.4:1.6)&&Jy()}}function Jy(){let n=Vt(Ue.cash,Xe(Ue.cash*.15/10)*10+50);Ue.cash-=n,Ha(),Qn=0,_a=0,Ge=null,Va(),di("Pulled over",n?`The fine was $${n}. Your roadster is out front.`:"They let you off with a warning.",3600),fi("error"),Zs(),Ht("heat").classList.remove("cool")}function Va(){N.act&&(N.act.c.open=0,N.act=null,N.pose=""),N.car&&(N.car.ai="idle",N.car.vx=N.car.vz=0,N.car=null),Gs.forEach((n,t)=>{n.ai==="patrol"&&(n.ai="off",n.x=t*10,n.z=-900)});for(let n of Dn)n!==nn&&!ze[n.type].bike&&Xt(n.x-6,n.z-132)<9&&(n.x=200+Dn.indexOf(n)*6%40,n.z=85.4,n.h=It/2,n.ai==="traffic"&&vr(n,0,130,60,200));Object.assign(nn,{x:5.3,z:132,h:It,vx:0,vz:0,ai:"idle",sp:0}),Object.assign(N,{x:ah[0],z:ah[1],h:It,y:.15,vy:0,sp:0,pose:""}),Cn=It,Qn=0,Zs()}function Nf(n){let t=Uy();if(an)return _M(n,t);if(nn.kit<1&&yr-_r>2.2){let i=nn.kit;nn.kit=Vt(1,i+n/5),ee(i*14)!==ee(nn.kit*14)&&Be.door(),nn.kit===1&&(nd=0,Be.chime(),fi("success"),di(ze[nn.type].name,Ys?"Built. Walk up to it and tap Drive":"Built. Walk up to it and press E",3200))}for(let i of Dn){if(i.ai==="player")Gy(i,t,n),Df(i,!0),If(i,i.vx,i.vz,n),Lf(i,i.vx,i.vz,n)&&Math.random()<n*7&&Be.splash(Vt(.7,Xt(i.vx,i.vz)*.03));else if(i.ai==="idle"){let s=Xt(i.vx,i.vz);if(s>.02){let r=Ft(0,1-7*n/s)*Xs(-.8*n);i.vx*=r,i.vz*=r,i.x+=i.vx*n,i.z+=i.vz*n,Df(i,!0)}i.brake=0,i.wr2=i.wp=0}else i.ai!=="off"&&(e0(i,n,Ee),Xt(i.x-(N.car||N).x,i.z-(N.car||N).z)<45&&(Lf(i,xt(i.h)*i.sp,Bt(i.h)*i.sp,n*.6),If(i,xt(i.h)*i.sp,Bt(i.h)*i.sp,n*.6)));if(i.ai!=="off")if(Xt(i.x-(N.car||N).x,i.z-(N.car||N).z)<48)Qm(i,n);else{i.hy=void 0,i.sw=null,i.roll=Me(i.roll,0,5,n),i.pitch=Me(i.pitch,0,5,n);let s=Fn(i.x+xt(i.h)*1.3,i.z+Bt(i.h)*1.3),r=Fn(i.x-xt(i.h)*1.3,i.z-Bt(i.h)*1.3);i.y=Me(i.y,(s+r)/2,14,n),i.gp=Me(i.gp||0,qn(r-s,2.6),14,n)}}Wy(),N.car?(N.x=N.car.x,N.z=N.car.z):N.act?Oy(n):qy(n,t),ei.forEach(i=>i0(i,n)),Zy(n),Hy(n);let e=N.car||N;po.forEach((i,s)=>{!Ue.got.includes(s)&&Xt(i[0]-e.x,i[1]-e.z)<(N.car?2.6:1.5)&&(Ue.got.push(s),Ue.cash+=50,Ha(),Zs(),Be.chime(),fi("light"),di("Orange slice, $50",Ue.got.length===24?"That was the last one. You found all 24.":`${24-Ue.got.length} left on the island`))})}var hr={x:0,y:6,z:170,tx:0,ty:8,tz:0},mo=60;function Uf(n){if(an)return MM(n);let t=N.car,e=ge.aspect,i=e<1,s,r,o,a=t?Xt(t.vx,t.vz):0;if(t){let U=a>3&&t.vf>0?qn(t.vx,t.vz):t.h,V=t.vf<-2?t.h:t.h+Wt(Ae(U-t.h),-.5,.5)*.5;Ee-Pa>1.4&&(Cn=Ae(Cn+Ae(V-Cn)*(1-Xs(-(3.2+a*.05)*n))),us=Me(us,.17,2,n)),s=(i?7.6:6.1)+a*.022,r=1.15,o=58+Vt(22,a*.5)}else s=i?4.3:3.7,r=1.45,o=58+N.sp*.8,Ee-Pa>2.5&&N.sp>1&&(Cn=Ae(Cn+Wt(Ae(N.h-Cn),-1,1)*n*.9),us=Me(us,.16,1.2,n));let l=(t||N).x,c=(t||N).z,h=(t||N).y+r,u=Bt(us),f=-xt(Cn)*u,d=xt(us),g=-Bt(Cn)*u,v=s;for(let U=.8;U<s;U+=.35){let V=l+f*U,X=c+g*U,tt=h+d*U,j=!1;for(let K of rh(V,X))tt<K.h&&V>K.x0-.3&&V<K.x1+.3&&X>K.z0-.3&&X<K.z1+.3&&(j=!0);if(j){v=Ft(.9,U-.4);break}}hr.d=v<(hr.d??s)?v:Me(hr.d??s,v,4,n);let m=t?0:-Bt(Cn)*.42,p=t?0:xt(Cn)*.42,M=l+f*hr.d+m,A=Ft(Fn(l,c)+.35,h+d*hr.d),y=c+g*hr.d+p,S=t?3:2,w=l-f/u*S+m,C=h+.15-0-d*1.2,_=c-g/u*S+p,T=vs?Fe(0,3.2,yr-_r):0,I=0,F=4.6,B=176,L=Fe(0,1,T);In=Ft(0,In-n*2.2);let P=In*In*.25;if(ge.position.set(te(I,M,L)+(Math.random()-.5)*P,te(F,A,L)+(Math.random()-.5)*P,te(B,y,L)),me.set(te(I+pr.x*100,w,L),te(F+pr.y*100-2,C,L),te(B+pr.z*100,_,L)),nd&&nn.kit<1){let U=-.75+nn.kit*2.5;ge.position.set(nn.x+xt(nn.h+U)*6.6,1.9-nn.kit*.5,nn.z+Bt(nn.h+U)*6.6),me.set(nn.x,.75,nn.z)}ge.lookAt(me),mo=Me(mo,o,4,n),ge.fov=te(62,mo,L)*(i?1.18:1),ge.updateProjectionMatrix(),cn.uMorph.value=vs?Fe(.1,2.6,yr-_r):0}var yr=0,nd=0,on=0,ti="auto",ch=0,am=-1,Ky=Jt("#ffb878"),$y=Jt("#ff6a24"),jy=Jt("#7f9cff"),Qy=Jt(15316108),tM=Jt(14251850),eM=Jt(1380130),nM=Pe(.35,.8,.45).normalize(),Ea=Pe(0,1,0);function La(n){let t=on;if(ti==="auto"){Nn&&(ch+=n);let h=ch%420;t=h<40?0:h<130?(h-40)/90:h<160?1+(h-130)/30*.3:h<210?1.3+(h-160)/50*.7:h<370?2:2-(h-370)/25,t<0&&(t=0),on=ft(t-on)>.3?Me(on,t,1.4,n):t}else t={morning:0,golden:1.12,night:2,run:.8}[ti],on=Me(on,t,1.3,n),ft(on-t)<.004&&(on=t);let e=on<1?te(.185,.075,on):on<1.3?te(.075,.012,(on-1)/.3):te(.012,-.16,(on-1.3)/.7);pr.set(0,e,-1).normalize();let i=Fe(.25,1,on),s=Fe(1.42,1.95,on);cn.uGold.value=i,cn.uNight.value=s;let r=Fe(-.012,.022,e);r>.001?(Ea.set(0,Ft(e,.05),-1).normalize(),En.color.copy(Ky).lerp($y,i),En.intensity=5.2*r):(Ea.copy(nM),En.color.copy(jy),En.intensity=.42*s),Ra.uLit.value.setRGB(te(te(1,1.35,i),.2,s),te(te(.86,.62,i),.15,s),te(te(.76,.42,i),.26,s)),Ra.uDim.value=1-.75*s,Oe.fog.color.copy(Qy).lerp(tM,i).lerp(eM,s);let o=We.emissive;xr.uLamp.value=o*Fe(1.3,1.6,on),xf.emissiveIntensity=o*te(1.5,3.4,s);let a=o*te(te(.12,1.1,i),4.2,s);mf.color.setScalar(a),gf.color.setRGB(9,6,3.2).multiplyScalar(xr.uLamp.value),Bf.uniforms.uExp.value=te(.78,1.12,s),dh.color.setRGB(.003,.102,.133).multiplyScalar(1-.8*s),mr.emissiveIntensity=.8*(1-s);let l=N.car;Hs.intensity=l?95*Fe(1.2,1.7,on)*o:0,l&&(Hs.position.set(l.x+xt(l.h)*1.9,.8,l.z+Bt(l.h)*1.9),Hs.target.position.set(l.x+xt(l.h)*16,.1,l.z+Bt(l.h)*16),Hs.target.updateMatrixWorld());let c=Xe(on*14);c!==am&&(am=c,Am())}var iM=Jt("#ffe2b0").multiplyScalar(3.2),sM=Jt("#3a0204"),rM=Jt("#ff1408").multiplyScalar(.9),oM=Jt("#ff1a0a").multiplyScalar(9),Wc=new he,Ii=new he,Xc=new he,KE=new Cs;function wa(){let n=ze.map(()=>0),t=0,e=0;an&&bM();for(let s of Dn){if(s.ai==="off"||an&&s!==bi)continue;let r=Kc[s.type],o=n[s.type]++,a=ze[s.type];yf[s.type].array[o]=s.kit,Mf[s.type].array.set([Fe(0,1,s.open||0),a.hyper?1:0],o*2);let l=Fe(.3,.62,s.kit),c=s.kit<1?(1-l)*7:0;a.bike&&(s.lean=Me(s.lean||0,s.ai==="idle"?-.13:Wt((s.ai==="player"?-(s.yaw||0)*(s.vf||0):-(s.wr2||0)*130)*.075,-.8,.8),7,Na)),Re.setFromEuler(Vs.set((s.gp||0)+s.pitch,s.h,s.roll*(a.bike?.3:1)+(a.bike?s.lean:0),"YXZ")),Wc.compose(me.set(s.x,s.y,s.z),Re,sn.set(1,1,1));for(let u in r)r[u].setMatrixAt(o,Wc);r.paint.setColorAt(o,s.col);let h=s.ai!=="idle";r.head.setColorAt(o,h?iM:Fm),r.tail.setColorAt(o,!We.emissive||!h?sM:s.brake?oM:rM);for(let u of[a.wb,-a.wb])for(let f of[-1,1]){let d=s.sw?s.sw[(u>0?0:2)+(f>0?1:0)]:0,g=d*.5*f;Re.setFromEuler(Vs.set(s.wheel%(2*It),u>0&&s.wst||0,0,"YXZ"));let v=a.wr/.335;if(Ii.compose(me.set(a.bike?0:f*(a.W-.115),a.wr+d,u),Re,sn.set(a.bike?.58:f,v,v)),f<0&&(Re.setFromEuler(Vs.set(-s.wheel%(2*It),It+(u>0&&s.wst||0),0,"YXZ")),Ii.compose(me.set(a.bike?0:f*(a.W-.115),a.wr+d,u),Re,sn.set(a.bike?.58:1,v,v))),c&&(Ii.elements[13]+=c,Ii.elements[12]+=f*c*.5,l<=0&&(Ii.elements[13]=-60)),d&&!a.bike){Xc.makeRotationZ(-g);let m=Ii.elements,p=m[12],M=m[13],A=m[14];m[12]=m[13]=m[14]=0,Ii.premultiply(Xc),m[12]=p,m[13]=M,m[14]=A}Ii.premultiply(Wc),bf.setMatrixAt(t,Ii),Sf.setMatrixAt(t,Ii),Sa.setColorAt(t,s.type===6?yy:s.type>=7?My:km),Sa.setMatrixAt(t++,Ii)}if(s.type===3)for(let u of[-1,1]){Xc.makeTranslation(u*.27,a.cab.H+.16,-.35).premultiply(Wc),oo.setMatrixAt(e,Xc);let f=s.ai==="patrol"&&xt(Ee*16)*u>0;oo.setColorAt(e++,f?u>0?aM:lM:cM)}}ze.forEach((s,r)=>{for(let o in Kc[r]){let a=Kc[r][o];a.count=n[r],a.instanceMatrix.needsUpdate=!0,yf[r].needsUpdate=Mf[r].needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}});for(let s of[bf,Sf,Sa])s.count=t,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);oo.count=e,e&&(oo.instanceMatrix.needsUpdate=!0,oo.instanceColor.needsUpdate=!0);for(let s in $c)$c[s]=0;if(!an)if(!N.car)Gc(N);else{let s=N.car,r=ze[s.type].bike,o=$m(s),a=vo(s,r?-xt(s.lean||0)*o:.36,lh(s));Gc({x:a[0],z:a[1],y:s.y+o*(r?Bt(s.lean||0):1),low:1,h:s.h,pitch:0,roll:r?s.lean:0,ph:0,amp:0,pose:r?"ride":"sit",look:N.look})}if(ge.getWorldDirection(ui),!an){for(let s of Dn)if(ze[s.type].bike&&s.ai==="traffic"){let r=vo(s,-xt(s.lean||0)*.3,-.34);Gc({x:r[0],z:r[1],y:s.y+.3,h:s.h,pitch:0,roll:s.lean||0,ph:0,amp:0,low:1,pose:"ride",look:s.look??=Wm()})}}if(!an){let s=ui.x,r=ui.z;for(let o of ei){let a=o.x-ge.position.x,l=o.z-ge.position.z;a*a+l*l<9500&&a*s+l*r>-7&&Gc(o)}}for(let s in fr)fr[s].count=$c[s],fr[s].instanceMatrix.needsUpdate=fr[s].instanceColor.needsUpdate=!0;let i=0;po.forEach((s,r)=>{Ue.got.includes(r)||(Re.setFromEuler(Vs.set(0,Ee*1.6+r,0)),fo.setMatrixAt(i++,Si.compose(me.set(s[0],Fn(s[0],s[1])+1.15+xt(Ee*2+r)*.12,s[1]),Re,sn.set(1,1,1))))}),fo.count=i,fo.instanceMatrix.needsUpdate=!0}var aM=Jt("#ff7a10").multiplyScalar(9),lM=Jt("#16e0d0").multiplyScalar(7),cM=Jt("#2a3a3a"),r0=new Se;r0.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));var hM=new sr,o0=new er,id=new we(r0);id.frustumCulled=!1;o0.add(id);var Ga=(n,t,e={})=>new xn({uniforms:Object.fromEntries(Object.entries(n).map(([i,s])=>[i,{value:s}])),vertexShader:"varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vU;
`+t,depthTest:!1,depthWrite:!1,...e}),pa=(n,t)=>{id.material=n,Sn.setRenderTarget(t),Sn.render(o0,hM)},lm={type:Wn,depthBuffer:!1},Ff=6,fs,ho,hi=[],ef=Ga({t:null,px:new Yt},"uniform sampler2D t; uniform vec2 px; vec3 k(vec2 o){ vec3 c=min(texture2D(t,vU+o*px).rgb,vec3(30.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(1.05,2.6,l)/(1.+l*.06);} void main(){ gl_FragColor=vec4((k(vec2(-1,-1))+k(vec2(1,-1))+k(vec2(-1,1))+k(vec2(1,1)))*.25,1.); }"),nf=Ga({t:null,px:new Yt},"uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vU).rgb*4.; c+=texture2D(t,vU+px*vec2(-1.,-1.)*1.5).rgb+texture2D(t,vU+px*vec2(1.,-1.)*1.5).rgb+texture2D(t,vU+px*vec2(-1.,1.)*1.5).rgb+texture2D(t,vU+px*vec2(1.,1.)*1.5).rgb; gl_FragColor=vec4(c/8.,1.); }"),sf=Ga({t:null,px:new Yt,k:1},"uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+px*vec2(-2.,0.)).rgb+texture2D(t,vU+px*vec2(2.,0.)).rgb+texture2D(t,vU+px*vec2(0.,2.)).rgb+texture2D(t,vU+px*vec2(0.,-2.)).rgb+2.*(texture2D(t,vU+px*vec2(-1.,1.)).rgb+texture2D(t,vU+px*vec2(1.,1.)).rgb+texture2D(t,vU+px*vec2(1.,-1.)).rgb+texture2D(t,vU+px*vec2(-1.,-1.)).rgb); gl_FragColor=vec4(c/12.*k,1.); }",{blending:Zr,transparent:!0}),cm=Ga({t:null,td:null,s:new Yt,asp:1,k:0,sd:0},"uniform sampler2D t,td; uniform vec2 s; uniform float asp,k,sd; void main(){ vec3 a=vec3(0.); if(k>.001){ vec2 d=(s-vU)/30.*.96; vec2 p=vU+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float w=1.; for(int i=0;i<30;i++){ if(p.x>=0.&&p.x<=1.&&p.y>=0.&&p.y<=1.){ float sk=step(.99999,texture2D(td,p).r); vec2 q=(p-s)*vec2(asp,1.); a+=min(texture2D(t,p).rgb,vec3(7.))*sk*w*exp(-dot(q,q)*11.); } w*=.965; p+=d; } a*=k/30.; } gl_FragColor=vec4(a,1.); }"),Bf=Ga({t:null,td:null,tb:null,tr:null,uBloom:.05,uRays:1,uBlur:1,uInv:new he,uPrev:new he,uC:new He,uE:new H,uExp:.78,uT:0,uPx:new Yt},`uniform sampler2D t,td,tb,tr; uniform vec2 uPx; uniform float uBloom,uRays,uBlur,uExp,uT; uniform mat4 uInv,uPrev; uniform vec4 uC; uniform vec3 uE;
  bool mine(vec3 w){ vec3 d=w-uC.xyz; float s=sin(uC.w),c=cos(uC.w); vec2 q=vec2(d.x*c-d.z*s,d.x*s+d.z*c); return abs(q.x)<uE.x&&abs(q.y)<uE.z&&d.y>.04&&d.y<uE.y; }
  vec3 wp(vec2 u){ vec4 p=uInv*vec4(vec3(u,texture2D(td,u).r)*2.-1.,1.); return p.xyz/p.w; }
  vec3 film(vec3 x){ x*=mat3(.97,.015,.015,.02,.96,.02,.015,.02,.965); return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){ vec3 c=texture2D(t,vU).rgb;
    if(uBlur>.001){ vec3 w=wp(vU); if(!mine(w)){ vec4 q=uPrev*vec4(w,1.); vec2 v=(vU-(q.xy/q.w*.5+.5))*uBlur; float l=length(v); v*=min(1.,.045/max(l,1e-5)); if(l>.0008){ float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5, a=1.; for(int i=0;i<9;i++){ vec2 u=vU+v*((float(i)+n)/8.-.5); if(!mine(wp(u))){ c+=min(texture2D(t,u).rgb,vec3(20.)); a+=1.; } } c/=a; } } }
    c+=texture2D(tb,vU).rgb*uBloom+(texture2D(tr,vU+vec2(uPx.x,uPx.y)).rgb+texture2D(tr,vU+vec2(-uPx.x,uPx.y)).rgb+texture2D(tr,vU+vec2(uPx.x,-uPx.y)).rgb+texture2D(tr,vU-uPx).rgb+texture2D(tr,vU+vec2(uPx.x*2.5,0.)).rgb+texture2D(tr,vU-vec2(uPx.x*2.5,0.)).rgb+texture2D(tr,vU+vec2(0.,uPx.y*2.5)).rgb+texture2D(tr,vU-vec2(0.,uPx.y*2.5)).rgb)*.125*uRays; vec2 e=vU-.5; c*=1.-dot(e,e)*.55; c=film(c*uExp); c=pow(c,vec3(1./2.2)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12); c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.98,78.2)))*43758.5)-.5)/170.; gl_FragColor=vec4(c,1.); }`),ks=0,ls=0,ds=1,gr="auto",uM=()=>gr==="high"?Vt(devicePixelRatio,2):gr==="low"?.8:Vt(devicePixelRatio,1.6)*ds;function Da(){let[n,t]=Ny(),e=uM();Sn.setPixelRatio(1),ks=Ft(2,Xe(n*e)),ls=Ft(2,Xe(t*e)),Sn.setSize(ks,ls,!1),ge.aspect=n/t,[fs,ho,...hi].forEach(i=>{i?.depthTexture?.dispose(),i?.dispose()}),fs=new mn(ks,ls,{type:Wn,samples:gr==="low"?0:4}),fs.depthTexture=new Hi(ks,ls,li),ho=new mn(Ft(1,ks>>2),Ft(1,ls>>2),lm),hi=[];for(let i=0,s=ks>>1,r=ls>>1;i<Ff;i++,s>>=1,r>>=1)hi.push(new mn(Ft(2,s),Ft(2,r),lm));qf.setSize(Ft(2,ks>>1),Ft(2,ls>>1)),Ra.uPx.value=ls*.9,Ra.uAsp.value=n/t}var hm=0,a0=()=>{clearTimeout(hm),hm=setTimeout(()=>{Da(),Mi=!0,vs&&!Nn&&Yi()},120)};addEventListener("resize",a0);addEventListener("orientationchange",()=>setTimeout(a0,350));var yn=new Rn,ma=new si,as=new He,um=new He,fm=new he,rf=new he,of=Pe();function fM(){yn.fov=ge.fov,yn.aspect=ge.aspect,yn.near=ge.near,yn.far=700;let n=ge.position;yn.position.set(n.x,-n.y,n.z),yn.up.set(0,-1,0),ge.getWorldDirection(me),me.y*=-1,yn.up.set(0,1,0),yn.lookAt(sn.copy(yn.position).add(me)),yn.updateMatrixWorld(),yn.projectionMatrix.copy(ge.projectionMatrix),yn.projectionMatrixInverse.copy(ge.projectionMatrixInverse),xr.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(yn.projectionMatrix).multiply(yn.matrixWorldInverse),ma.set(Di,.02).applyMatrix4(yn.matrixWorldInverse),as.set(ma.normal.x,ma.normal.y,ma.normal.z,ma.constant);let t=yn.projectionMatrix.elements;um.set((wn(as.x)+t[8])/t[0],(wn(as.y)+t[9])/t[5],-1,(1+t[10])/t[14]),as.multiplyScalar(2/as.dot(um)),t[2]=as.x,t[6]=as.y,t[10]=as.z+1,t[14]=as.w,yn.projectionMatrixInverse.copy(yn.projectionMatrix).invert();let e=[Yf,Ba,fh,...an?[an.road]:[]],i=e.map(s=>s.visible);e.forEach(s=>s.visible=!1),ka.visible=!1,Sn.setRenderTarget(qf),Sn.render(Oe,yn),e.forEach((s,r)=>s.visible=i[r])}function Yi(){Sn.info.reset(),ge.updateMatrixWorld();let n=N.car||N,t=124/2048;me.set(n.x,0,n.z),ge.getWorldDirection(sn),me.addScaledVector(sn.setY(0).normalize(),34);let e=ui.crossVectors(Di,Ea).normalize(),i=sn.crossVectors(Ea,e),s=me.dot(e),r=me.dot(i);me.addScaledVector(e,Xe(s/t)*t-s).addScaledVector(i,Xe(r/t)*t-r),En.target.position.copy(me),En.position.copy(me).addScaledVector(Ea,420),En.target.updateMatrixWorld(),En.updateMatrixWorld(),Sn.shadowMap.needsUpdate=!!We.shadow,dm++,We.planar&&(ds>.9||dm%2||Mi)&&fM(),ka.visible=!!We.particles,Sn.setRenderTarget(fs),Sn.render(Oe,ge),rf.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse);let o=Bf.uniforms;if(We.bloom){ef.uniforms.t.value=fs.texture,ef.uniforms.px.value.set(1/ks,1/ls),pa(ef,hi[0]);for(let h=1;h<Ff;h++)nf.uniforms.t.value=hi[h-1].texture,nf.uniforms.px.value.set(1/hi[h-1].width,1/hi[h-1].height),pa(nf,hi[h]);Sn.autoClear=!1;for(let h=Ff-1;h>0;h--)sf.uniforms.t.value=hi[h].texture,sf.uniforms.px.value.set(1/hi[h].width,1/hi[h].height),pa(sf,hi[h-1]);Sn.autoClear=!0}of.copy(ge.position).addScaledVector(pr,1e3).project(ge),ge.getWorldDirection(me);let a=me.dot(pr),l=We.volumetric?Fe(.35,.85,a)*(1-cn.uNight.value):0;if(l>0){let h=cm.uniforms;h.t.value=fs.texture,h.td.value=fs.depthTexture,h.s.value.set(of.x*.5+.5,of.y*.5+.5),h.asp.value=ge.aspect,h.k.value=l*.42*te(.08,1,cn.uMorph.value),pa(cm,ho)}o.uPx.value.set(1/ho.width,1/ho.height),o.t.value=fs.texture,o.td.value=fs.depthTexture,o.tb.value=hi[0].texture,o.tr.value=ho.texture,o.uBloom.value=We.bloom?.06:0,o.uRays.value=l>0?1:0,o.uInv.value.copy(rf).invert(),o.uPrev.value.copy(fm),o.uBlur.value=We.blur&&Nn&&!Mi?Wt(.0165/Ft(.004,Na),.5,1.8):0;let c=N.car;if(c){let h=ze[c.type];o.uC.value.set(c.x,c.y,c.z,c.h),o.uE.value.set(h.W+.3,1.95,h.L/2+.25)}else o.uC.value.set(N.x,N.y,N.z,N.h),o.uE.value.set(.6,2.1,.7);o.uT.value=Ee%7,pa(Bf,null),fm.copy(rf),Mi=!1}var dm=0,Mi=!0,Na=1/60,dM=(()=>{let n=document.createElement("canvas");n.width=n.height=640;let t=n.getContext("2d");t.translate(320,320),t.fillStyle="#0d4f57",t.fillRect(-320,-320,640,640),t.fillStyle="#e3bd8d",t.fillRect(-320,-318,640,70),t.fillStyle="#d9cdb8",t.fillRect(-258,-258,516,516),t.fillStyle="#4b4f55",t.fillRect(-247,-247,494,494);for(let e=-3;e<3;e++)for(let i=-3;i<3;i++)t.fillStyle="#e9dfcc",t.fillRect(e*80+7,i*80+7,66,66);return t.fillStyle="#6c9a48",Kf.forEach(e=>t.fillRect(e[0]-26,e[1]-26,52,52)),sh.forEach(e=>{e.h<3||(t.fillStyle=e.h>32?"#9fb9bd":"#d5b9a2",t.fillRect(e.x0,e.z0,e.x1-e.x0,e.z1-e.z0))}),n})(),Ce=Ht("map").getContext("2d");function pM(){let n=N.car||N,t=N.car?1.05:1.5;Ce.setTransform(1,0,0,1,0,0),Ce.fillStyle="#0d4f57",Ce.fillRect(0,0,236,236),Ce.save(),Ce.beginPath(),Ce.arc(118,118,118,0,7),Ce.clip(),Ce.translate(118,118),Ce.rotate(Cn+It),Ce.scale(t,t),Ce.translate(-n.x,-n.z),Ce.drawImage(dM,-320,-320);let e=(i,s,r,o)=>{Ce.fillStyle=o,Ce.beginPath(),Ce.arc(i,s,r/t,0,7),Ce.fill()};if(po.forEach((i,s)=>{Ue.got.includes(s)||e(i[0],i[1],5,"#ff9414")}),N.car||e(nn.x,nn.z,6,"#d4141c"),Gs.forEach(i=>i.ai==="patrol"&&e(i.x,i.z,8,xt(Ee*14)>0?"#ff4f64":"#16e0d0")),Ge){let i=Ge.x-n.x,s=Ge.z-n.z,r=Xt(i,s),o=100/t;r>o&&(i*=o/r,s*=o/r),e(n.x+i,n.z+s,12,"#fff"),e(n.x+i,n.z+s,9,"#ff4f00")}Ce.restore(),Ce.save(),Ce.translate(118,118),Ce.rotate(-Ae((N.car||N).h-Cn)),Ce.fillStyle="#08343c",Ce.strokeStyle="#fff",Ce.lineWidth=3,Ce.beginPath(),Ce.moveTo(0,-14),Ce.lineTo(10,11),Ce.lineTo(0,5),Ce.lineTo(-10,11),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.restore()}var Be=(()=>{let n,t,e,i,s,r,o,a,l,c=!0,h=0,u=0,f=()=>n&&n.state==="running",d=()=>{try{n=new(window.AudioContext||window.webkitAudioContext),t=n.createDynamicsCompressor(),t.connect(n.destination),a=n.createBuffer(1,n.sampleRate,n.sampleRate);let M=a.getChannelData(0);for(let S=0;S<M.length;S++)M[S]=Math.random()*2-1;s=n.createBiquadFilter(),s.type="lowpass",i=n.createGain(),i.gain.value=0,e=n.createOscillator(),e.type="sawtooth",r=n.createOscillator(),r.type="square",e.connect(s),r.connect(s),s.connect(i),i.connect(t),e.start(),r.start();let A=n.createBufferSource();A.buffer=a,A.loop=!0;let y=n.createBiquadFilter();y.type="bandpass",y.frequency.value=1500,y.Q.value=3,o=n.createGain(),o.gain.value=0,A.connect(y),y.connect(o),o.connect(t),A.start(),l=n.createGain(),l.gain.value=.16,l.connect(t),n.resume()}catch{n=null}},g=(M,A,y,S,w="bandpass")=>{if(!f()||M<.01)return;let C=n.createBufferSource();C.buffer=a;let _=n.createBiquadFilter();_.type=w,_.frequency.value=A,_.Q.value=y;let T=n.createGain(),I=n.currentTime;T.gain.setValueAtTime(M,I),T.gain.exponentialRampToValueAtTime(.001,I+S),C.connect(_),_.connect(T),T.connect(t),C.start(I,Math.random()*.5),C.stop(I+S)},v=(M,A,y,S,w="triangle",C=t)=>{let _=n.createOscillator(),T=n.createGain();_.type=w,_.frequency.value=M,T.gain.setValueAtTime(0,A),T.gain.linearRampToValueAtTime(S,A+.01),T.gain.exponentialRampToValueAtTime(.001,A+y),_.connect(T),T.connect(C),_.start(A),_.stop(A+y+.05)},m=M=>440*2**((M-69)/12),p=[[45,60,64,67,71],[41,57,60,64,67],[48,59,64,67,74],[43,59,62,65,69]];return{init:d,resume:()=>n?.resume(),suspend:()=>n?.suspend(),door:()=>g(.5,240,1,.16,"lowpass"),step:()=>g(.05,900,1,.05),splash:M=>g(M*.5,1700+Math.random()*900,.7,.3),crash:M=>{g(M,320,.6,.4,"lowpass"),g(M*.4,2600,2,.22)},chime:()=>f()&&[76,81,85].forEach((M,A)=>v(m(M),n.currentTime+A*.08,.5,.16)),cash:()=>f()&&[72,76,79,84,88].forEach((M,A)=>v(m(M),n.currentTime+A*.06,.5,.15)),rumble:M=>{g(M*.9,90,.5,1.5,"lowpass"),g(M*.35,420,.6,.9)},whoosh:()=>g(.5,700,.5,1.1),siren:()=>f()&&[0,1,2,3].forEach(M=>v(M%2?620:830,n.currentTime+M*.22,.24,.07,"square")),toggle:()=>c=!c,tick(){if(!f())return;let M=n.currentTime,A=N.car;if(A){let y=ft(A.vf||0),S=y%13/13,w=42+S*62+Vt(5,ee(y/13))*9;e.frequency.setTargetAtTime(w,M,.05),r.frequency.setTargetAtTime(w*.502,M,.05);let C=yi.gas||bn.KeyW||bn.ArrowUp;s.frequency.setTargetAtTime(C?900+y*26:330+y*9,M,.08),i.gain.setTargetAtTime(C?.1:.055,M,.1),o.gain.setTargetAtTime(A.slip>3&&y>3?Vt(.16,A.slip*.015):0,M,.05)}else i.gain.setTargetAtTime(0,M,.1),o.gain.setTargetAtTime(0,M,.05);for(h<M&&(h=M+.05);h<M+.25;){if(c){let y=p[ee(u/16)%4],S=u%16;if(S%4===0){let w=n.createOscillator(),C=n.createGain();w.frequency.setValueAtTime(130,h),w.frequency.exponentialRampToValueAtTime(42,h+.13),C.gain.setValueAtTime(.75,h),C.gain.exponentialRampToValueAtTime(.001,h+.22),w.connect(C),C.connect(l),w.start(h),w.stop(h+.25)}if(S%4===2){let w=n.createBufferSource(),C=n.createBiquadFilter(),_=n.createGain();w.buffer=a,C.type="highpass",C.frequency.value=7500,_.gain.setValueAtTime(.18,h),_.gain.exponentialRampToValueAtTime(.001,h+.07),w.connect(C),C.connect(_),_.connect(l),w.start(h),w.stop(h+.08)}if([0,3,6,10,13].includes(S)&&v(m(y[0])*(S===10?1.5:1),h,.22,.5,"triangle",l),[2,5,9,12].includes(S))for(let w of y.slice(1))v(m(w),h,.2,.085,"sawtooth",l);u%64>31&&[0,3,7,11,14].includes(S)&&v(m(y[1+(S*7+ee(u/16))%4]+12),h,.35,.16,"triangle",l)}u++,h+=.134}}}})(),l0=[["pbr","PBR materials","Paint, leather and rubber"],["normal","Normal mapping","Rough asphalt"],["alpha","Alpha mapping","Palm leaves, cut out"],["shadow","Shadow mapping","The car has weight"],["ibl","Image-based lighting","Lit by the morning sky"],["emissive","Emissive materials","Brake lights that work"],["planar","Planar reflections","It rained an hour ago"],["particles","GPU particles","Splashes underfoot"],["clearcoat","Clearcoat","Showroom shine"],["volumetric","Volumetric light","Sun between the towers"],["bloom","HDR bloom","The slice becomes the sun"],["blur","Motion blur","Look at her go"]],Qc={};for(let n of["paint","chrome","leather","rubber"])Qc[n]=[Je[n].roughness,Je[n].metalness];function mM(n,t){We[n]=t;let e=(r,o)=>{r.normalScale.setScalar(o)},i=We.normal,s=We.pbr;for(let r in Qc)Je[r].roughness=s?Qc[r][0]:1,Je[r].metalness=s?Qc[r][1]:0;e(Ta,i?.7:0),e(Je.leather,i?.7:0),e(Je.rubber,i?.9:0),e(dh,i?.55:0),mr.alphaMap=We.alpha?Pm:null,mr.alphaTest=We.alpha?.38:0,mr.needsUpdate=!0,En.castShadow=!!We.shadow,Oe.environmentIntensity=We.ibl?.95:0,Xf.intensity=We.ibl?0:1.1,La(0),Cm.uEmi.value=We.emissive,xr.uPlanar.value=We.planar,Je.paint.clearcoat=We.clearcoat&&s?1:0,Bm.uCoat.value=We.clearcoat&&s?1:0,Je.paint.envMapIntensity=We.ibl?1.35:0,Je.chrome.envMapIntensity=Je.rim.envMapIntensity=We.ibl?1.3:0,Mi=!0}Ht("fx").innerHTML=l0.map(([n,t,e])=>`<button id="fx-${n}" aria-pressed="true"><span><b>${t}</b><span>${e}</span></span><em></em></button>`).join("");l0.forEach(([n])=>Ht("fx-"+n).onclick=t=>{let e=We[n]?0:1;t.currentTarget.setAttribute("aria-pressed",!!e),mM(n,e),Nn||Yi()});function Zi(n){vs&&(Nn=!n,Ht("panel").hidden=!n,n?(Be.suspend(),Mi=!0):(Be.resume(),Hf=performance.now()))}Ht("gear").onclick=()=>Zi(!0);Ht("resume").onclick=()=>Zi(!1);Ht("music").onclick=n=>n.target.textContent="Music: "+(Be.toggle()?"on":"off");Ht("qual").onclick=n=>{gr={auto:"high",high:"low",low:"auto"}[gr],ds=1,n.target.textContent="Quality: "+gr,Da(),Yi()};Ht("time").onclick=n=>{ti={auto:"morning",morning:"golden",golden:"night",night:"auto"}[ti],ti==="auto"&&(ch=0),n.target.textContent="Time: "+{auto:"auto",morning:"morning",golden:"golden hour",night:"neon night"}[ti],ti!=="auto"&&(on={morning:0,golden:1.12,night:2}[ti]),La(0),Yi()};Ht("paths").onclick=n=>{$u.visible=!$u.visible,n.target.textContent="Traffic paths: "+($u.visible?"shown":"hidden"),Yi()};var ga=0;Ht("build").onclick=()=>{Wa(),Va(),nn.type=[6,7,8,4,5,2,1,0][ga%8],nn.col=ga%8===0?Jt("#04505c"):ga%8===1?Jt("#cfc4ae"):oh[(ga*4+2)%oh.length],ga++,nn.kit=0,nd=1,_r=Vt(_r,yr-9),Zi(!1)};Ht("reset").onclick=()=>{Wa(),Va(),Zi(!1)};document.addEventListener("visibilitychange",()=>{document.hidden&&Nn&&Zi(!0)});var c0=()=>{if(vs=Nn=!0,_r=yr,Ht("title").classList.add("off"),Ht("hud").classList.add("on"),Be.init(),Zs(),!Ys)for(let n of["stick","gas","brake","hand","use"])Ht(n).hidden=!0};Ht("play").onclick=()=>{vs||c0()};var Ws=2080,jn=1080,ps=1155,Of=8,Ua=n=>Fe(40,200,n)*(1-Fe(1560,1760,n))*(1-.75*Fe(960,1040,n)*(1-Fe(1200,1300,n)))*(46*xt(n/250)+20*xt(n/118)),xs=n=>{let t=(Ua(n+1)-Ua(n-1))/2,e=Xt(t,1);return[t/e,-1/e]},Mn=(n,t)=>{let e=xs(n);return[Ua(n)-e[1]*t,-n+e[0]*t]},h0=(n,t)=>{let e=-t;for(let s=0;s<2;s++){let r=xs(e);e+=(n-Ua(e))*r[0]+(t+e)*r[1]}let i=xs(e);return[e,(n-Ua(e))*-i[1]+(t+e)*i[0]]},hh=n=>n>jn-42&&n<=jn?3.3*Fe(jn-46,jn+14,n)/Fe(jn-46,jn+14,jn):0;function gM(n,t){let[e,i]=h0(n,t);return e>jn&&e<ps?-40:hh(e)+(ft(i)>Of?.15:0)}var u0=[[190,400,.8],[520,760,1],[840,1030,.8],[1230,1470,1],[1620,1800,.7],[1900,2e3,.5]],f0=n=>{let t=0;for(let[e,i,s]of u0)t=Ft(t,s*Fe(e-15,e+15,n)*(1-Fe(i-15,i+15,n)));return t},yh=512,Mh=new Float32Array(yh*3),_o=new Rs(Mh,yh,3,$r,$n);_o.magFilter=_o.minFilter=fn;var d0={tTm:{value:_o},uTime:cn.uTime},af=`
attribute vec3 aC; attribute vec4 aQ; attribute vec2 aLane; varying vec2 vLane; uniform highp sampler2D tTm;
#ifndef HAS_T
uniform float uTime;
#endif
mat3 rot3(vec3 a){ vec3 s=sin(a),c=cos(a); return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x); }
void slab(inout vec3 p,inout vec3 n){ float a=uTime-texelFetch(tTm,ivec2(int(aQ.x),0),0).r, f=uTime-texelFetch(tTm,ivec2(int(aQ.x),1),0).r; float k=clamp(a/.55,0.,1.); k=1.-pow(1.-k,3.);
  float j=a>0.?sin(a*17.+aQ.y*9.)*exp(-a*3.2):0.; vec3 an=vec3(fract(aQ.y*7.3)-.5,0.,fract(aQ.y*3.9)-.5)*2.*aQ.z*(k+j*.8); vec3 up=vec3(0.,aQ.w*(k+j*.6)+max(0.,j)*aQ.z*1.4,0.);
  if(f>0.){ float t=max(0.,f-fract(aQ.y*5.7)*.5); an+=(vec3(fract(aQ.y*2.7),0.,fract(aQ.y*9.1))-.5)*t*2.4; up.y-=5.5*t*t; }
  mat3 r=rot3(an); p=aC+r*(p-aC)+up; n=r*n; }`,pm=`
attribute vec3 aPiv,aChk; attribute vec4 aB; uniform highp sampler2D tTm; uniform float uTime;
mat3 rotA(vec3 x,float a){ float s=sin(a),c=cos(a),o=1.-c; return mat3(o*x.x*x.x+c,o*x.x*x.y+x.z*s,o*x.z*x.x-x.y*s,o*x.x*x.y-x.z*s,o*x.y*x.y+c,o*x.y*x.z+x.x*s,o*x.z*x.x+x.y*s,o*x.y*x.z-x.x*s,o*x.z*x.z+c); }
void topple(inout vec3 p,inout vec3 n){ float a=uTime-texelFetch(tTm,ivec2(int(aB.x),2),0).r; if(a<=0.) return; vec3 dir=vec3(aB.z,0.,aB.w); vec3 ax=vec3(dir.z,0.,-dir.x);
  float lean=min(.75,.05*sin(min(a,.6)*20.)*exp(-a*2.)+.085*a*a); mat3 r=rotA(ax,lean); p=aPiv+r*(p-aPiv); vec3 c=aPiv+r*(aChk-aPiv); n=r*n;
  float hgt=aChk.y, t=max(0.,a-.55-aB.y*.7-(1.-clamp(hgt/50.,0.,1.))*.5); if(t>0.){ vec3 rx=normalize(vec3(aB.y-.5,.2,fract(aB.y*7.)-.5)); mat3 q=rotA(rx,min(2.2,t*(.5+aB.y))); vec3 d=dir*t*(2.+4.*aB.y)*min(1.,hgt/20.); d.y=-min(4.9*t*t,max(0.,c.y-1.2-aB.y*1.5)); float st=min(t,1.8); d.xz=dir.xz*st*(1.5+3.*aB.y)*min(1.,hgt/20.); p=c+q*(p-c)+d; n=q*n; } }`,lf=(n,t,e,i)=>{let s=t.clone();return s.onBeforeCompile=r=>{n&&n(r),Object.assign(r.uniforms,d0);let o=r.vertexShader.includes("uniform float uTime");r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+(o?`#define HAS_T
`:"")+e).replace("#include <beginnormal_vertex>",`vec3 mvP=position,mvN=normal; ${i}(mvP,mvN);
#include <beginnormal_vertex>
objectNormal=mvN;`),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${r.vertexShader.includes("mvP")&&!i.startsWith("D"),""}{ vec3 a=position,b=normal; ${i}(a,b); transformed=a; }`),r.vertexShader.includes("vWp=(modelMatrix")&&(r.vertexShader=r.vertexShader.replace("vWp=(modelMatrix*vec4(position,1.)).xyz;","vWp=transformed; vLane=aLane;")),r.fragmentShader=r.fragmentShader.replace("varying vec3 vWp; uniform sampler2D tRefl","varying vec2 vLane; varying vec3 vWp; uniform sampler2D tRefl").replace("vec2 g=abs(mod(p+40.,80.)-40.);","vec2 g=vec2(abs(vLane.x),40.); p.y=vLane.y;")},s.customProgramCacheKey=()=>"run"+i+t.type,s},mm=(n,t)=>{let e=new ir({side:Ze});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,d0),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+n).replace("#include <begin_vertex>",`vec3 transformed=position; { vec3 b=vec3(0.,1.,0.); ${t}(transformed,b); }`)},e.customProgramCacheKey=()=>"dep"+t,e};function xM(){let n=new ts,t=(L,P)=>new oe(L,P),e=[],i=[],s=(L,P,U,V)=>{let X=[],tt=[],j=[],K=[],et=[],Lt=[],vt=[],ue=[],fe=[];for(let nt=0;nt<470;nt++){let b=nt*5-50,k=b+5;if(k>jn+.1&&b<ps-.1)continue;let W=f0(b+2.5);for(let[q,ht,at]of L){let lt=pe(),rt=W>.05?.05:0,mt=ft((q+ht)/2)<5?.33:1,ut=(x,G,Y)=>{let $=Mn(x,G);return[$[0],hh(x)+at+Y,$[1]]},pt=ut(b+rt,q+rt,0),_t=ut(b+rt,ht-rt,0),kt=ut(k-rt,q+rt,0),yt=ut(k-rt,ht-rt,0),Dt=x=>[x[0],x[1]-P,x[2]],D=[(pt[0]+yt[0])/2,(pt[1]+yt[1])/2,(pt[2]+yt[2])/2],se=(x,G,Y)=>{let $=X.length/3;x.forEach((dt,gt)=>{X.push(...dt),tt.push(...G),j.push(dt[0]/1.7,dt[2]/1.7),Lt.push(...D),vt.push(nt,lt,U*W*mt*(.35+pe()*0+lt*.8),W*mt*(lt*.22-.06)),ue.push(...Y[gt]),K.push(V.r,V.g,V.b),et.push(5)}),fe.push($,$+1,$+2,$,$+2,$+3)},Qt=xs(b+2.5);se([pt,_t,yt,kt],[0,1,0],[[q,b],[ht,b],[ht,k],[q,k]]);let R=[[99,0],[99,0],[99,0],[99,0]];(W>.05||at>0)&&(se([Dt(pt),Dt(_t),_t,pt],[-Qt[0],0,-Qt[1]],R),se([Dt(kt),pt,kt,Dt(pt)].length&&[Dt(kt),Dt(pt),pt,kt],[Qt[1],0,-Qt[0]],R),se([Dt(_t),Dt(yt),yt,_t],[-Qt[1],0,Qt[0]],R))}}let le=new Se;return le.setAttribute("position",t(X,3)),le.setAttribute("normal",t(tt,3)),le.setAttribute("uv",t(j,2)),le.setAttribute("color",t(K,3)),le.setAttribute("aS",t(et,1)),le.setAttribute("aC",t(Lt,3)),le.setAttribute("aQ",t(vt,4)),le.setAttribute("aLane",t(ue,2)),le.setIndex(fe),le},r=lf(Ta.onBeforeCompile,Ta,af,"slab");r.side=Ze;let o=lf(ur.onBeforeCompile,ur,af,"slab");o.side=Ze;let a=new we(s([[-8,-4,0],[-4,0,0],[0,4,0],[4,8,0]],.5,.17,Ie),r);a.receiveShadow=!0;let l=new we(s([[-14,-11,.15],[-11,-8,.15],[8,11,.15],[11,14,.15]],.7,.3,ba),o);l.receiveShadow=l.castShadow=!0,l.customDepthMaterial=mm(af,"slab");let c=new ms,h={piv:[],chk:[],b:[]},u=0,f=(L,P,U,V,X,tt)=>{let j=P*(14.6+V/2),K=xs(L),et=Mn(L,j),Lt=ln(eh),vt=u++,ue=Ft(2,Xe(X/9)),fe=[-P*-K[1]*-1*-1,0,0],le=-P*-K[1],nt=-P*K[0],b=Zt(-.9,.9),k=Xt(1,b),W=(le+K[0]*b)/k,q=(nt+K[1]*b)/k,ht=qn(K[0],-K[1]),at=Bt(-ht),lt=xt(-ht);for(let rt=0;rt<ue;rt++)for(let mt of tt==="tower"?[0]:[-1,1]){let ut=new ms,pt=rt?4.2+(X-4.2)*(rt-1)/(ue-1):0,_t=rt?4.2+(X-4.2)*rt/(ue-1):4.2,kt=pe(),yt=tt==="tower"&&rt?.86:1,Dt=rt?{tower:1,deco:2,apt:3}[tt]:4,D=mt?U/2:U,se=mt*U/4,Qt=tt==="tower"&&rt?ln(nh):rt?Lt:Ie;ut.box(se,pt,0,D*yt,_t-pt,V*yt,Qt,Dt),ut.quad([se-D/2*yt,pt,V/2*yt],[se-D/2*yt,pt,-V/2*yt],[se+D/2*yt,pt,-V/2*yt],[se+D/2*yt,pt,V/2*yt],[0,-1,0],[0,0,0,0,0,0,0,0],ih,0),rt===ue-1?(ut.box(se,_t,0,D+.5,.8,V+.5,Ie),ut.box(se,_t+.8,0,2,1.4,2,ih)):ut.box(se,_t-.22,0,D*yt+.5,.3,V*yt+.5,rt%2&&tt!=="tower"?Lt:Ie);let R=c.p.length/3;for(let x=0;x<ut.p.length;x+=3){let G=ut.p[x],Y=ut.p[x+2];c.p.push(et[0]+G*at+Y*lt,ut.p[x+1],et[1]-G*lt+Y*at);let $=ut.n[x],dt=ut.n[x+2];c.n.push($*at+dt*lt,ut.n[x+1],-$*lt+dt*at),h.piv.push(et[0]+W*V*.35,0,et[1]+q*V*.35),h.chk.push(et[0]+se*at,(pt+_t)/2,et[1]-se*lt),h.b.push(vt,kt,W,q)}c.u.push(...ut.u),c.c.push(...ut.c),c.s.push(...ut.s),c.i.push(...ut.i.map(x=>x+R))}i.push({id:vt,u:L,x:et[0],z:et[1],h:X,w:U,ix:-P*-K[1],iz:-P*K[0],side:P,on:0,lead:Zt(70,135)})};for(let L of[-1,1]){let P=-40;for(;P<jn-34;){let U=Zt(19,29);P+=U/2;let V=pe()<.34;f(P,L,U,Zt(18,24),V?Zt(38,74):Zt(13,30),V?"tower":pe()<.5?"deco":"apt"),P+=U/2+(pe()<.16?12:1.2)}}{let L=ps+24;for(;L<1540;){let P=Zt(20,30);L+=P/2,f(L,-1,P,Zt(16,22),Zt(10,24),pe()<.6?"deco":"apt"),L+=P/2+Zt(1,9)}}let d=c.build();d.setAttribute("aPiv",t(h.piv,3)),d.setAttribute("aChk",t(h.chk,3)),d.setAttribute("aB",t(h.b,4));let g=new we(d,lf(ur.onBeforeCompile,ur,pm,"topple"));g.castShadow=g.receiveShadow=!0,g.customDepthMaterial=mm(pm,"topple"),g.frustumCulled=a.frustumCulled=l.frustumCulled=!1,n.add(a,l,g);let v=new ms,m=Jt("#6b4a35"),p=Jt("#8a6248"),M=Jt("#c9a277"),A=(L,P,U,V,X,tt,j)=>{for(let K=L;K<P;K+=20){let et=Vt(P,K+20),Lt=[Mn(K,U),Mn(K,V),Mn(et,V),Mn(et,U)];v.quad(...Lt.map(vt=>[vt[0],X,vt[1]]),[0,1,0],[0,0,0,0,0,0,0,0],tt,j)}};A(-60,jn,-120,120,-.55,m,0),A(ps,1600,-120,30,-.55,m,0),A(ps,1600,14,30,-.02,M,0),A(ps,1600,-260,-14,-.4,Yc,6);for(let[L,P]of[[jn,1],[ps,-1]])for(let U=-120;U<120;U+=6)if(!(P<0&&U>30))for(let V=0;V<5;V++){let X=Mn(L+P*-(1.2+pe()*2.4+V*.5),U+3);v.box(X[0],-.7-V*4.4-4.2,X[1],6.4,4.4,4+pe()*3,V%2?p:m,0)}for(let L=1600;L<2060;L+=40)for(let P of[-1,1]){let U=Mn(L,P*13);v.box(U[0],-6,U[1],2.2,5.6,2.2,Ie),v.box(U[0],.1,U[1],.6,14,.6,Ie)}for(let L=1580;L<2060;L+=10)for(let P of[-1,1]){let U=Mn(L+5,P*13.6);v.box(U[0],.15,U[1],.35,.95,10,Ie)}{let L=Mn(2190,0);v.cyl(L[0],-3,L[1],105,2.45,M,0,40),v.cyl(L[0]+48,-2,L[1]-34,52,7,Yc,6,30),v.cyl(L[0]+54,4,L[1]-40,34,7,Yc,6,30);let P=L[0]+56,U=L[1]-44;for(let V=0;V<7;V++)v.cyl(P,11+V*5,U,4.6-V*.34,5,V%2?Jt("#0f7f80"):Ie,0,24);v.cyl(P,46,U,4,.5,Ie,0,24),v.cyl(P,46.5,U,1.9,3.6,nh[0],1,16),v.cyl(P,50.1,U,2.5,1.1,Jt("#0f7f80"),0,20),v.box(P-10,11,U+2,8,4,6,Ie,3);var y=[P,48.3,U]}for(let L=0;L<34;L++){let P=1130+L*34,U=-1,V=40+70*pe(),X=Mn(P,U*(330+pe()*160));v.cyl(X[0],-4,X[1],90+pe()*60,V*.5,Jt("#6d7f4a"),0,9),v.cyl(X[0]+12,V*.4,X[1],44+pe()*30,V*.5,Jt("#7b8a58"),0,8)}let S=new we(v.build(),ur);S.receiveShadow=!0,S.frustumCulled=!1,n.add(S);let w=new we(new Vi(1.5,12,8),new Jn({color:new ae(30,20,9)}));w.position.set(...y),n.add(w);let C=[];for(let L=1175;L<1560;L+=15)C.push([L,11.5]);for(let L=60;L<1040;L+=42)C.push([L,11.8]),C.push([L+20,-11.8]);for(let L=0;L<24;L++)C.push([2095+pe()*130,(pe()<.5?-1:1)*Zt(16,60)]);let _=new xi(Lm,Dm,C.length),T=new xi(Im,mr,C.length);C.forEach(([L,P],U)=>{let V=Mn(L,P),X=Zt(.9,1.25);Re.setFromAxisAngle(Di,pe()*6.28),sn.set(X,X,X),_.setMatrixAt(U,Si.compose(me.set(V[0],.1,V[1]),Re,sn)),ui.set(.9*X,7.55*X,0).applyQuaternion(Re),T.setMatrixAt(U,Si.compose(me.add(ui),Re,sn))}),_.castShadow=T.castShadow=!0,_.frustumCulled=T.frustumCulled=!1,n.add(_,T);let I=(L,P,U)=>{let V=document.createElement("canvas");V.width=1024,V.height=256;let X=V.getContext("2d");X.fillStyle="#0a5a5e",X.fillRect(0,0,1024,256),X.strokeStyle="#fff3dc",X.lineWidth=10,X.strokeRect(14,14,996,228),X.fillStyle="#fff3dc",X.textAlign="center",X.font='700 104px "Barlow Semi Condensed",sans-serif',X.fillText(P,512,122),X.font='600 70px "Barlow Semi Condensed",sans-serif',X.fillText(U,512,208);let tt=new Ps(V);tt.colorSpace=An,tt.anisotropy=8;let j=Mn(L,0),K=xs(L),et=qn(-K[0],-K[1]),Lt=new we(new rs(9,2.25),new tn({map:tt,emissive:16777215,emissiveMap:tt,emissiveIntensity:.55}));Lt.position.set(j[0],7.4,j[1]),Lt.rotation.y=et;let vt=new we(ci([pn(.35,8.6,.35,-9.4,4.3,-.2),pn(.35,8.6,.35,9.4,4.3,-.2),pn(19,.3,.3,0,8.5,-.2),pn(19,.3,.3,0,6.3,-.2)]),Um);vt.position.set(j[0],0,j[1]),vt.rotation.y=et,vt.castShadow=!0,n.add(Lt,vt)};I(150,"LIGHTHOUSE","Straight on, 1.9 km"),I(820,"BROKEN BRIDGE","Keep your speed up"),I(1580,"SEA CAUSEWAY","Lighthouse 500 m"),I(Ws,"SAFE GROUND","You made it");for(let[L,P]of u0)for(let U=L+26;U<P;U+=Zt(34,54)){let V=Zt(-6.2,6.2);e.push({u:U,lat:V,r:Zt(.9,1.35),hit:0,sd:pe()})}let F=new xi(new Xo(1,0),new tn({color:9274233,roughness:.95,flatShading:!0}),e.length*3),B=new xi(new ri(1,.7,.8),new tn({color:10984076,roughness:.95}),110);return F.castShadow=B.castShadow=!0,F.receiveShadow=!0,F.frustumCulled=B.frustumCulled=!1,n.add(F,B),n.visible=!1,Oe.add(n),{G:n,road:a,bld:i,rock:e,rk:F,db:B,bits:Array.from({length:110},()=>({y:-99,x:0,z:0,vx:0,vy:0,vz:0,s:0,r:0})),bi:0,on:!1}}var bi=Li(6,0,-900,It,"off",Jt("#04505c"));bi.kit=1;var zf=[[6,"#04505c"],[7,"#cfc4ae"],[6,"#5a1030"],[7,"#2a1c4a"],[4,"#c23a18"]],p0=n=>{Ue.rc=n;let t=zf[n%zf.length];bi.type=t[0],bi.col=Jt(t[1]),Ht("rcar").textContent=Ht("rcar2").textContent="Car: "+ze[t[0]].name},Ln=null,kf=[],m0="auto",vM=()=>new Set([Fa,Xf,En,En.target,Hs,Hs.target,Ba,ka,bf,Sf,Sa,oo,...Kc.flatMap(n=>Object.values(n))]);function bh(){if(Ln??=xM(),!an){let n=vM();kf=Oe.children.filter(t=>!n.has(t)&&t!==Ln.G).map(t=>[t,t.visible]),kf.forEach(t=>t[0].visible=!1),m0=ti==="run"?"auto":ti,N.act&&(N.act.c.open=0,N.act=null,N.pose=""),N.car&&(N.car.ai="idle",N.car.vx=N.car.vz=0)}an=Ln,Ln.G.visible=!0,Ba.position.z=-900,Oe.fog.density=.0036,ti="run",on=.8,document.body.classList.add("runmode"),Mh.fill(1e6),_o.needsUpdate=!0,Object.assign(Ln,{u:0,lat:1.9,v:16,lv:0,yo:0,y:0,vy:0,air:0,front:-95,t:0,boost:1,over:0,crackR:0,fallR:0,jump:0,best:0,end:0,slow:1,cut:0,top:0,wait:2.2}),Ln.bld.forEach(n=>n.on=0),Ln.rock.forEach(n=>{n.hit=0,n.up=0}),Ln.bits.forEach(n=>n.y=-99),bi.ai="player",bi.hy=void 0,N.car=bi,Ht("runend").hidden=!0,g0(0),hr.d=void 0,Mi=!0,di("Get to the lighthouse",Ys?"The car accelerates by itself. Steer, and hold Boost.":"Steer with A and D, hold Space to boost, S to brake",3600),Be.siren()}function Wa(){an&&(an=null,Ln.G.visible=!1,kf.forEach(([n,t])=>n.visible=t),Ba.position.z=0,Oe.fog.density=.0021,ti=m0,ti==="auto"&&(ch=0),bi.ai="off",bi.z=-900,N.car=null,document.body.classList.remove("runmode"),Ht("runend").hidden=!0,Va(),Mi=!0)}function g0(n){let t=Ln,e=bi,i=Mn(t.u,t.lat),s=xs(t.u),r=qn(s[0],s[1]);e.x=i[0],e.z=i[1],e.h=Ae(r-t.yo),e.vx=s[0]*t.v-s[1]*t.lv,e.vz=s[1]*t.v+s[0]*t.lv,e.vf=t.v}var qc=(n,t,e,i,s,r,o)=>{for(let a=0;a<i;a++){let l=Ln.bits[Ln.bi++%110];l.x=n+(Math.random()-.5)*8,l.y=t*(.4+Math.random()*.6),l.z=e+(Math.random()-.5)*8,l.vx=s*(.5+Math.random())+(Math.random()-.5)*7,l.vz=r*(.5+Math.random())+(Math.random()-.5)*7,l.vy=Math.random()*7,l.s=o*(.3+Math.random()*.9),l.r=Math.random()*6}},gm=(n,t,e)=>{t>=0&&t<470&&(Mh[yh*n+t]=e,_o.needsUpdate=!0)};function _M(n,t){let e=Ln,i=bi;e.slow=Me(e.slow,e.air&&e.jump===1?.34:1,9,n);let s=n*e.slow;e.end=e.over?e.end+n:0,e.wait>0&&(e.wait-=n,e.wait<=0&&(e.t=0,di("Go","",900)));let r=!e.over&&e.wait<=0;e.t+=r?s:0;let o=r&&t.hand&&e.boost>.02?1:0;e.boosting=o,e.boost=Wt(e.boost+(o?-.3:.085)*s,0,1);let a=e.over?0:e.wait>0?20:o?82:67;i.brake=0,e.air||(t.brake&&r?(e.v=Ft(8,e.v-34*s),i.brake=1):e.over?(e.v=Ft(0,e.v-(e.over===1?26:34)*s),i.brake=1):e.v+=(a-e.v)*(e.v<a?o?.62:.36:.8)*s),e.top=Ft(e.top,e.v);let l=r?t.x:0;if(e.lv=Me(e.lv,l*Vt(15,3+e.v*.19)*(e.air?.25:1),e.air?1.2:5.5,s),e.lat+=e.lv*s,e.yo=Me(e.yo,e.lv/Ft(14,e.v)*1.5,8,s),i.wst=-l*.16,e.u+=e.v*s,i.wheel+=e.v*s/.35,i.slip=ft(e.lv),ft(e.lat)>Of-1.05&&!e.air){let u=wn(e.lat);if(e.lat=u*(Of-1.05),ft(e.lv)>1.5||e.v>30){e.v-=13*s,In=Ft(In,.35);let f=xs(e.u);for(let d=0;d<2;d++)Hn(i.x-f[1]*u*1.05,.3+Math.random()*.4,i.z+f[0]*u*1.05,i.vx*.6+(Math.random()-.5)*4,1+Math.random()*4,i.vz*.6+(Math.random()-.5)*4,.3+Math.random()*.4,1)}e.lv=Vt(0,e.lv*u)*u}if(!e.air&&e.u>jn&&e.u<ps&&(e.air=1,e.jump=1,e.y=3.3,e.vy=e.v*.085+2.4,e.from=e.u,Mi=!0,yM(),Be.whoosh(),fi("heavy"),qc(i.x,1,i.z,14,i.vx*.5,i.vz*.5,.8)),e.air)if(e.y+=e.vy*s,e.vy-=9.8*s,e.jd=e.u-e.from,!(e.u>jn&&e.u<ps)&&e.y<=0&&e.vy<0&&e.y>-2.5){e.air=0,e.jump=2,Mi=!0,i.hy=.02,i.hv=Ft(-5,e.vy*.55),i.pv=0,In=1,Be.crash(.8),fi("heavy"),e.best=e.jd,di(`${Xe(e.jd)} m jump`,"",1500),e.boost=Vt(1,e.boost+.4);for(let f=0;f<40;f++)Hn(i.x+(Math.random()-.5)*2,.15,i.z+(Math.random()-.5)*3,i.vx*.5+(Math.random()-.5)*12,Math.random()*6,i.vz*.5+(Math.random()-.5)*12,.4+Math.random()*.5,f%3?1:2)}else e.y<-9&&!e.over&&cf(2);if(g0(s),e.air)i.y=e.y,i.gp=0,i.pitch=Me(i.pitch,Wt(-e.vy*.02,-.14,.16),3,s),i.roll=Me(i.roll,e.lv*.01,3,s),i.sw=[-.1,-.1,-.1,-.1];else if(i.wr2=Wt(e.lv*.008,-.09,.09),i.wp=o?-.035:i.brake?.05:-.008,Qm(i,s),If(i,i.vx,i.vz,s),Lf(i,i.vx,i.vz,s*.6),ft(e.lv)>7||o&&e.v<60)for(let u of[-1,1])Math.random()<s*30&&Hn(i.x-xt(i.h)*1.5-Bt(i.h)*u*.85,.15,i.z-Bt(i.h)*1.5+xt(i.h)*u*.85,i.vx*.3,.7,i.vz*.3,.9,2);let c=ee((e.u+118+50)/5);for(;e.crackR<c;){let u=e.crackR++;if(f0(u*5-47)>.05&&(gm(0,u,Ee+Math.random()*.25),u%4===0)){let f=Mn(u*5-48,(Math.random()-.5)*22);for(let d=0;d<2;d++)Hn(f[0],.3,f[1],(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,1.6+Math.random(),4);qc(f[0],.6,f[1],2,0,0,.5)}}if(r){let u=e.u-e.front;e.front+=(e.air?e.v*.9:Vt(26+e.t*2.6,62)+Ft(0,u-95)*.55)*s,e.front>Ws-60&&(e.front=Ws-60),e.front>e.u-1.5&&!e.air&&cf(3)}let h=ee((e.front+50)/5);for(;e.fallR<h;){let u=e.fallR++;if(gm(1,u,Ee),u%2===0){let f=Mn(u*5-48,(Math.random()-.5)*20);Hn(f[0],.5,f[1],(Math.random()-.5)*5,3+Math.random()*4,(Math.random()-.5)*5,2,4)}}for(let u of e.bld)if(!u.on&&u.u-e.u<u.lead&&(u.on=Ee+Math.random()*.2,u.puff=0,Mh[yh*2+u.id]=u.on,_o.needsUpdate=!0,u.u>e.u-20&&(Be.rumble(Vt(1,40/(ft(u.u-e.u)+25))),qc(u.x+u.ix*9,u.h*.7,u.z+u.iz*9,5,u.ix*4,u.iz*4,.95),In=Ft(In,.3))),u.on){let f=Ee-u.on;if(f>.3&&u.puff<9&&f>.3+u.puff*.28&&u.u>e.u-30){u.puff++;let d=10+Math.random()*3;if(Hn(u.x+u.ix*d+(Math.random()-.5)*u.w,1+Math.random()*u.h*.35*Ft(0,1-f*.3),u.z+u.iz*d+(Math.random()-.5)*u.w,u.ix*(2+Math.random()*5),1+Math.random()*2.5,u.iz*(2+Math.random()*5),2.2+Math.random()*1.4,4),u.puff===2&&u.id%4===1)for(let g=0;g<7;g++)Hn(u.x+u.ix*11,2+Math.random()*6,u.z+u.iz*11,u.ix*5+(Math.random()-.5)*8,4+Math.random()*7,u.iz*5+(Math.random()-.5)*8,.7+Math.random()*.7,5)}}for(let u of e.rock)if(u.u-e.u<108&&u.up<1&&(u.up=Vt(1,u.up+s*3.2)),!u.hit&&!e.air&&r&&ft(u.u-e.u)<2.6&&ft(u.lat-e.lat)<u.r+.75){u.hit=1,e.v*=.62,e.lv+=(e.lat>u.lat?1:-1)*7,i.hv=2.6,i.rv=(e.lat>u.lat?1:-1)*1.4,In=1,Be.crash(.9),fi("heavy"),qc(i.x,.8,i.z,10,i.vx*.7,i.vz*.7,.5);for(let f=0;f<40;f++)Hn(i.x,.4+Math.random()*.5,i.z,i.vx*.5+(Math.random()-.5)*14,Math.random()*7,i.vz*.5+(Math.random()-.5)*14,.4+Math.random()*.6,1)}for(let u of e.bits)u.y>-20&&(u.vy-=12*s,u.x+=u.vx*s,u.y+=u.vy*s,u.z+=u.vz*s,u.r+=s*4*Vt(1,ft(u.vy)),u.y<u.s*.3&&u.vy<0&&(u.y=u.s*.3,u.vy=ft(u.vy)>2?-u.vy*.35:0,u.vx*=.6,u.vz*=.6));In=Ft(In,r?.16+.25*(1-Fe(10,60,e.u-e.front)):0),e.u>Ws&&!e.over&&cf(1)}var yM=()=>{};function cf(n){let t=Ln;t.over=n;let e=Ht("runend"),i=e.querySelector("h2"),s=e.querySelector("p");if(n===1){let r=Ue.run?Vt(Ue.run,t.t):t.t,o=!Ue.run||t.t<Ue.run;Ue.run=r;let a=500+Xe(Ft(0,60-t.t))*20;Ue.cash+=a,Ha(),i.textContent="Safe ground",s.textContent=`${t.t.toFixed(1)} s${o?", your best":`, best ${r.toFixed(1)} s`}. Top speed ${Xe(t.top*3.6)} km/h, ${Xe(t.best)} m jump. You earned $${a}.`,Be.cash(),fi("success")}else i.textContent=n===2?"Into the gap":"The ground caught you",s.textContent=n===2?"Save some boost for the ramp and hit it faster.":`You got ${Xe(t.u)} of ${Ws} m. Use boost on the clear stretches and steer round the rubble.`,Be.crash(1),fi("error");setTimeout(()=>{an&&t.over&&(e.hidden=!1)},n===1?1500:700)}function MM(n){let t=Ln,e=bi,i=xs(t.u),s=1;cn.uMorph.value=1,In=Ft(0,In-n*1.6);let r=In*In*.16,o=()=>(Math.random()-.5)*r,a;if(t.air&&t.jump===1&&!t.over){let l=Wt((t.u-t.from)/90,0,1),c=te(6.4,4.2,l),h=te(4.6,5.6,l);ge.position.set(e.x+i[0]*c-i[1]*h,e.y+te(.5,1.5,l),e.z+i[1]*c+i[0]*h),me.set(e.x+i[0]*.4,e.y+.55,e.z+i[1]*.4),a=50,t.cut=1}else{let l=6.3+(t.boosting?.9:0)+t.v*.006;t.cl=Me(t.cl??t.lat,t.lat*.86,6,n),t.cd=Me(t.cd??l,l,3,n),t.cut&&(t.cl=t.lat*.86,t.cut=0);let c=t.u-t.cd,h=Mn(c,t.cl),u=Mn(t.u+14,t.lat*.72),f=t.air?Ft(1.2,t.y*.6+1.6):hh(t.u)*.8+1.62;ge.position.set(h[0]+o(),f+o(),h[1]+o()),me.set(u[0],1.05+hh(t.u)*.7,u[1]),a=57+t.v*.2+(t.boosting?7:0)}ge.up.set(0,1,0),ge.lookAt(me),mo=Me(mo,a,t.air?30:4,n),ge.fov=mo,ge.updateProjectionMatrix(),Cn=qn(me.x-ge.position.x,me.z-ge.position.z)}function bM(){let n=Ln;n.rock.forEach((t,e)=>{let i=Mn(t.u,t.lat);for(let s=0;s<3;s++){let r=t.r*[1,.55,.4][s]*(t.hit?.5:1),o=s*2.1+t.sd*6,a=s?t.r*1.05:0;Re.setFromEuler(Vs.set(o,t.sd*9+s,o*.7)),n.rk.setMatrixAt(e*3+s,Si.compose(me.set(i[0]+Bt(o)*a,te(-2,r*.38,Fe(0,1,t.up||0)),i[1]+xt(o)*a),Re,sn.set(r,r*.8,r)))}}),n.rk.instanceMatrix.needsUpdate=!0,n.bits.forEach((t,e)=>{Re.setFromEuler(Vs.set(t.r,t.r*.7,t.r*1.3)),n.db.setMatrixAt(e,Si.compose(me.set(t.x,t.y,t.z),Re,sn.set(t.s,t.s,t.s)))}),n.db.instanceMatrix.needsUpdate=!0}function SM(){let n=Ln,t=Xe(n.v*3.6),e=Wt(1+ee(t/42),1,7);Ht("kmh").textContent=t,Ht("speed").hidden=!1,Ht("gearN").textContent=e,Ht("rdist").textContent=n.over===1?"Safe":`${Ft(0,Ws-Xe(n.u))} m`;let i=Ft(0,n.u-n.front);Ht("rgap").textContent=`${Xe(i)} m behind you`,Ht("rgapb").style.width=Wt(i/110,.02,1)*100+"%",Ht("rhud").classList.toggle("hot",i<45),Ht("rprog").style.left=Wt(n.u/Ws,0,1)*100+"%",Ht("rfront").style.width=Wt(n.front/Ws,0,1)*100+"%",Ht("bst").style.width=n.boost*100+"%",x0.textContent="Boost",Ys&&(v0.hidden=!1)}p0(Ue.rc||0);Ht("rcar").onclick=Ht("rcar2").onclick=()=>{p0(((Ue.rc||0)+1)%zf.length),Ha(),wa(),Mi=!0,Yi()};Ht("run").onclick=()=>{vs||c0(),Be.init(),bh()};Ht("ragain").onclick=()=>{bh(),Zi(!1)};Ht("rback").onclick=()=>{Wa(),Zi(!1)};Ht("goRun").onclick=()=>{bh(),Zi(!1)};Ht("goCity").onclick=()=>{Wa(),Zi(!1)};var Hf=performance.now(),hf=0,uf=0,xm=0,ff=Ht("use"),x0=Ht("hand"),v0=Ht("brake"),EM=Ht("gas");function Vf(){if(an)return SM();let n=N.car,t=n?null:Km();Ht("kmh").textContent=n?Xe(Xt(n.vx,n.vz)*3.6):"",Ht("speed").hidden=!n,ff.textContent=n?"Exit":"Drive",ff.classList.toggle("hot",!!t),Ys&&(ff.hidden=!n&&!t),x0.textContent=n?"Drift":"Jump",Ys&&(v0.hidden=!n),EM.textContent=n?"Gas":"Run",pM()}function Ma(n){requestAnimationFrame(Ma);let t=(n-Hf)/1e3;if(Hf=n,t>.25&&(t=1/60),!(vs&&!Nn)){if(Na=t,yr+=t,Ee+=t,cn.uTime.value=Ee,t=Vt(t,.1),Nn){let e=t;for(;e>1e-4;){let i=Vt(e,.016666666666666666);Nf(i),e-=i}}else{for(let e of Dn)e.ai==="traffic"&&e0(e,Vt(t,1/30),Ee);ei.forEach(e=>i0(e,Vt(t,1/30)))}if(_f(Ee),La(t),dh.normalMap.offset.set(Ee*.012,Ee*.02),Uf(t),wa(),Ef(),Yi(),Be.tick(),(xm+=t)>.05&&Nn&&(xm=0,Vf()),gr==="auto"&&(hf+=Na,++uf===50)){let e=hf/uf;hf=uf=0,e>.0225&&ds>.6?(ds=Ft(.6,ds*.85),Da()):e<.0172&&ds<1&&!Ma.up&&(ds=Vt(1,ds*1.08),Ma.up=1,setTimeout(()=>Ma.up=0,15e3),Da())}}}Da();Zs();Oe.updateMatrixWorld();Ht("play").disabled=Ht("run").disabled=!1;Ht("play").textContent="Play";Ht("run").textContent="Breakaway";requestAnimationFrame(Ma);window.palmera={shotCam(n,t,e,i,s,r,o){ge.position.set(n,t,e),ge.lookAt(i,s,r),ge.fov=o,ge.updateProjectionMatrix(),wa(),Mi=!0,Yi()},get RN(){return Ln},runEnter:bh,runLeave:Wa,get run(){return an},real(n){Na=n,Nn=!0,Ee+=n,cn.uTime.value=Ee,Nf(n),_f(Ee),Uf(n),wa(),Ef(),Yi(),Vf(),Nn=!1},cars:Dn,skip(){_r=yr-9},use:ed,keys:bn,peds:ei,patrols:Gs,dayTo(n,t){ti=n,on=t,La(0)},frameOnce(n){Ee+=n,La(0),cn.uTime.value=Ee,Uf(n),wa(),Ef(),_f(Ee),Yi(),Vf()},tickT(n){Ee+=n},stop(){Nn=!1},go(){Nn=!0},me:N,FX:We,hero:nn,camera:ge,renderer:Sn,home:Va,addHeat:_h,save:Ue,setCam:(n,t)=>{Cn=n,us=t,Pa=1e9},get job(){return Ge},get heat(){return Qn},step:Nf,scene:Oe,puddleAt:go};})();
