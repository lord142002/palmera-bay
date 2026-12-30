(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ed=0,Sh=1,nd=2;var zs=1,id=2,Tr=3,ps=0,Sn=1,Ze=2,Ti=0,Ar=1,Rr=2,bh=3,Eh=4,sd=5;var ks=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,ud=202,fd=203,wh=204,Th=205,dd=206,pd=207,md=208,gd=209,xd=210,_d=211,vd=212,yd=213,Md=214,Go=0,Wo=1,Xo=2,gr=3,qo=4,Yo=5,Zo=6,Jo=7,Ah=0,Sd=1,bd=2,Jn=0,Rh=1,Ch=2,Ph=3,Ih=4,Lh=5,Dh=6,Nh=7;var Uh=300,ms=301,Vs=302,_l=303,vl=304,Da=306,xr=1e3,Mi=1001,Ko=1002,_n=1003,Ed=1004;var Na=1005;var en=1006,yl=1007;var fi=1008;var kn=1009,Fh=1010,Bh=1011,Cr=1012,Ml=1013,Kn=1014,ei=1015,Un=1016,Sl=1017,bl=1018,Pr=1020,Oh=35902,zh=35899,kh=1021,Vh=1022,ni=1023,Si=1026,gs=1027,El=1028,wl=1029,xs=1030,Tl=1031;var Al=1033,Ua=33776,Fa=33777,Ba=33778,Oa=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,za=37490,Bl=37491,Ol=37808,zl=37809,kl=37810,Vl=37811,Hl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,Kl=37820,$l=37821,jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,ka=36285,ic=36286;var fa=2300,$o=2301,Vo=2302,dh=2303,ph=2400,mh=2401,gh=2402;var wd=3200;var sc=0,Td=1,Hi="",Mn="srgb",da="srgb-linear",pa="linear",xe="srgb";var Ho=7680;var Ad=519,Rd=512,Cd=513,Pd=514,rc=515,Id=516,Ld=517,ac=518,Dd=519,Nd=35044,Hh=35048;var Gh="300 es",hi=2e3,_r=2001;function Im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ud(){let n=ma("canvas");return n.style.display="block",n}var Pf={},vr=null;function Wh(...n){let t="THREE."+n.shift();vr?vr("log",t,...n):console.log(t,...n)}function Fd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Fd(n);let t="THREE."+n.shift();if(vr)vr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=Fd(n);let t="THREE."+n.shift();if(vr)vr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ds(...n){let t=n.join(" ");t in Pf||(Pf[t]=!0,Ht(...n))}function Bd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Od={[Go]:Wo,[Xo]:Zo,[qo]:Jo,[gr]:Yo,[Wo]:Go,[Zo]:Xo,[Jo]:qo,[Yo]:gr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,ga=180/Math.PI;function Va(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Dm(n,t){return(n%t+t)%t}function Xc(n,t,e){return(1-e)*n+e*t}function ra(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var Bt=Jh,qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*v;m<0&&(u=-u,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var z=Kh,qc=new z,If=new qn,$h=class $h{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],T=s[4],y=s[7],b=s[2],E=s[5],R=s[8];return r[0]=a*v+o*M+l*b,r[3]=a*m+o*T+l*E,r[6]=a*p+o*y+l*R,r[1]=c*v+h*M+f*b,r[4]=c*m+h*T+f*E,r[7]=c*p+h*y+f*R,r[2]=u*v+d*M+g*b,r[5]=u*m+d*T+g*E,r[8]=u*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$h.prototype.isMatrix3=!0;var Yt=$h,Yc=new Yt,Lf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let n={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[da]:{primaries:t,whitePoint:i,transfer:pa,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var ce=Nm();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=ma("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Fm=0,Jc=new z,Nn=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=en,a=fi,o=ni,l=kn,c=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Va(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Uh;Nn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(d+1)/2,b=(p+1)/2,E=(h+u)/4,R=(f+v)/4,_=(g+m)/4;return T>y&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=R/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=_/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=_/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Ee=jh,Qo=class extends bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Nn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xa=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xl=class xl{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bm,t,Om)}lookAt(t,e,i){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),es.crossVectors(i,Gn),es.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),es.crossVectors(i,Gn)),es.normalize(),vo.crossVectors(Gn,es),s[0]=es.x,s[4]=vo.x,s[8]=Gn.x,s[1]=es.y,s[5]=vo.y,s[9]=Gn.y,s[2]=es.z,s[6]=vo.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],T=i[7],y=i[11],b=i[15],E=s[0],R=s[4],_=s[8],w=s[12],C=s[1],U=s[5],O=s[9],H=s[13],I=s[2],V=s[6],K=s[10],Y=s[14],it=s[3],J=s[7],et=s[11],rt=s[15];return r[0]=a*E+o*C+l*I+c*it,r[4]=a*R+o*U+l*V+c*J,r[8]=a*_+o*O+l*K+c*et,r[12]=a*w+o*H+l*Y+c*rt,r[1]=h*E+f*C+u*I+d*it,r[5]=h*R+f*U+u*V+d*J,r[9]=h*_+f*O+u*K+d*et,r[13]=h*w+f*H+u*Y+d*rt,r[2]=g*E+v*C+m*I+p*it,r[6]=g*R+v*U+m*V+p*J,r[10]=g*_+v*O+m*K+p*et,r[14]=g*w+v*H+m*Y+p*rt,r[3]=M*E+T*C+y*I+b*it,r[7]=M*R+T*U+y*V+b*J,r[11]=M*_+T*O+y*K+b*et,r[15]=M*w+T*H+y*Y+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15],M=l*d-c*u,T=o*d-c*f,y=o*u-l*f,b=a*d-c*h,E=a*u-l*h,R=a*f-o*h;return e*(v*M-m*T+p*y)-i*(g*M-m*b+p*E)+s*(g*T-v*b+p*R)-r*(g*y-v*E+m*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=e*o-i*a,T=e*l-s*a,y=e*c-r*a,b=i*l-s*o,E=i*c-r*o,R=s*c-r*l,_=h*v-f*g,w=h*m-u*g,C=h*p-d*g,U=f*m-u*v,O=f*p-d*v,H=u*p-d*m,I=M*H-T*O+y*U+b*C-E*w+R*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(o*H-l*O+c*U)*V,t[1]=(s*O-i*H-r*U)*V,t[2]=(v*R-m*E+p*b)*V,t[3]=(u*E-f*R-d*b)*V,t[4]=(l*C-a*H-c*w)*V,t[5]=(e*H-s*C+r*w)*V,t[6]=(m*y-g*R-p*T)*V,t[7]=(h*R-u*y+d*T)*V,t[8]=(a*O-o*C+c*_)*V,t[9]=(i*C-e*O-r*_)*V,t[10]=(g*E-v*y+p*M)*V,t[11]=(f*y-h*E-d*M)*V,t[12]=(o*w-a*U-l*_)*V,t[13]=(e*U-i*w+s*_)*V,t[14]=(v*T-g*b-m*M)*V,t[15]=(h*b-f*T+u*M)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,M=l*c,T=l*h,y=l*f,b=i.x,E=i.y,R=i.z;return s[0]=(1-(v+p))*b,s[1]=(d+y)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+T)*R,s[9]=(m-M)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,f=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_r)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===hi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===_r)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};xl.prototype.isMatrix4=!0;var jt=xl,nr=new z,oi=new jt,Bm=new z(0,0,0),Om=new z(1,1,1),es=new z,vo=new z,Gn=new z,Nf=new jt,Uf=new qn,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,Ff=new z,ir=new qn,Ii=new jt,yo=new z,aa=new z,km=new z,Vm=new qn,Bf=new z(1,0,0),Of=new z(0,1,0),zf=new z(0,0,1),kf={type:"added"},Hm={type:"removed"},sr={type:"childadded",child:null},Kc={type:"childremoved",child:null},rn=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new ti,i=new qn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Yt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(aa,yo,this.up):Ii.lookAt(yo,aa,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ii),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),sr.child=t,this.dispatchEvent(sr),sr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),Kc.child=t,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ls=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ls;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function $c(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Dm(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$c(a,r,t+1/3),this.g=$c(a,r,t),this.b=$c(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ce.workingToColorSpace(Cn.copy(this),t),Math.round(ae(Cn.r*255,0,255))*65536+Math.round(ae(Cn.g*255,0,255))*256+Math.round(ae(Cn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Mn){ce.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Mo);let i=Xc(ns.h,Mo.h,e),s=Xc(ns.s,Mo.s,e),r=Xc(ns.l,Mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new qt;qt.NAMES=zd;var va=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new z,Li=new z,jc=new z,Di=new z,rr=new z,ar=new z,Vf=new z,Qc=new z,th=new z,eh=new z,nh=new Ee,ih=new Ee,sh=new Ee,as=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Li.subVectors(i,e),jc.subVectors(t,e);let a=li.dot(li),o=li.dot(Li),l=li.dot(jc),c=Li.dot(Li),h=Li.dot(jc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,i),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Li.subVectors(t,e),li.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),li.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,i),ar.subVectors(r,i),Qc.subVectors(t,i);let l=rr.dot(Qc),c=ar.dot(Qc);if(l<=0&&c<=0)return e.copy(i);th.subVectors(t,s);let h=rr.dot(th),f=ar.dot(th);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);eh.subVectors(t,r);let d=rr.dot(eh),g=ar.dot(eh);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ar,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Vf.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Vf,o);let p=1/(m+v+u);return a=v*p,o=u*p,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),bo.subVectors(this.max,oa),or.subVectors(t.a,oa),lr.subVectors(t.b,oa),cr.subVectors(t.c,oa),is.subVectors(lr,or),ss.subVectors(cr,lr),Rs.subVectors(or,cr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Rs.z,Rs.y,is.z,0,-is.x,ss.z,0,-ss.x,Rs.z,0,-Rs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Rs.y,Rs.x,0];return!rh(e,or,lr,cr,bo)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,or,lr,cr,bo))?!1:(Eo.crossVectors(is,ss),e=[Eo.x,Eo.y,Eo.z],rh(e,or,lr,cr,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new z,new z,new z,new z,new z,new z,new z,new z],ci=new z,So=new Ei,or=new z,lr=new z,cr=new z,is=new z,ss=new z,Rs=new z,oa=new z,bo=new z,Eo=new z,Cs=new z;function rh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new z,wo=new Bt,Wm=0,Ge=class extends bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ra(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=zn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ra(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ra(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ra(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ra(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ya=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ma=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xm=new Ei,la=new z,ah=new z,Bi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(ah)),this.expandByPoint(la.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qm=0,Qn=new jt,oh=new rn,hr=new z,Wn=new Ei,ca=new Ei,gn=new z,ve=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Im(t)?Ma:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Wn.min,ca.min),Wn.expandByPoint(gn),gn.addVectors(Wn.max,ca.max),Wn.expandByPoint(gn)):(Wn.expandByPoint(ca.min),Wn.expandByPoint(ca.max))}Wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),gn.add(hr)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new z,l[_]=new z;let c=new z,h=new z,f=new z,u=new Bt,d=new Bt,g=new Bt,v=new z,m=new z;function p(_,w,C){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,C),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,C),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(U),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),o[_].add(v),o[w].add(v),o[C].add(v),l[_].add(m),l[w].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,w=M.length;_<w;++_){let C=M[_],U=C.start,O=C.count;for(let H=U,I=U+O;H<I;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new z,y=new z,b=new z,E=new z;function R(_){b.fromBufferAttribute(s,_),E.copy(b);let w=o[_];T.copy(w),T.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(E,w);let U=y.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,U)}for(let _=0,w=M.length;_<w;++_){let C=M[_],U=C.start,O=C.count;for(let H=U,I=U+O;H<I;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Ge(u,h,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lh=new z,Ym=new z,Zm=new Yt,Xn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lh.subVectors(i,e).cross(Ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jm=0,Oi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Va(),this.name="",this.type="Material",this.blending=Ar,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new z,ch=new z,To=new z,Ao=new z,Sa=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(To,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=i.x-a.x,M=i.y-a.y,T=i.z-a.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),R,_,w,C,U,O,H,I,V,K,Y,it;if(y>=b&&y>=E?(w=l,O=f,V=g,it=p,l>=0?(R=c,_=h,C=u,U=d,H=v,I=m,K=M,Y=T):(R=h,_=c,C=d,U=u,H=m,I=v,K=T,Y=M)):b>=E?(w=c,O=u,V=v,it=M,c>=0?(R=h,_=l,C=d,U=f,H=m,I=g,K=T,Y=p):(R=l,_=h,C=f,U=d,H=g,I=m,K=p,Y=T)):(w=h,O=d,V=m,it=T,h>=0?(R=l,_=c,C=f,U=u,H=g,I=v,K=p,Y=M):(R=c,_=l,C=u,U=f,H=v,I=g,K=M,Y=p)),w===0)return null;let J=R/w,et=_/w,rt=1/w,L=C-J*O,j=U-et*O,st=H-J*V,ct=I-et*V,Et=K-J*it,B=Y-et*it,q=Et*ct-B*st,ot=L*B-j*Et,xt=st*j-ct*L;if(s){if(q<0||ot<0||xt<0)return null}else if((q<0||ot<0||xt<0)&&(q>0||ot>0||xt>0))return null;let lt=q+ot+xt;if(lt===0)return null;let Tt=rt*(q*O+ot*V+xt*it);return(lt>0?Tt<0:Tt>0)?null:this.at(Tt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hf=new jt,Ps=new Sa,Ro=new Bi,Gf=new z,Co=new z,Po=new z,Io=new z,hh=new z,Lo=new z,Wf=new z,Do=new z,Ae=class extends rn{constructor(t=new ve,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(hh.fromBufferAttribute(f,t),a?Lo.addScaledVector(hh,h):Lo.addScaledVector(hh.sub(e),h))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Ro.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ro,Gf)===null||Ps.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Hf),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,b=T;y<b;y+=3){let E=o.getX(y),R=o.getX(y+1),_=o.getX(y+2);s=No(this,p,t,i,c,h,f,E,R,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);s=No(this,a,t,i,c,h,f,M,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,b=T;y<b;y+=3){let E=y,R=y+1,_=y+2;s=No(this,p,t,i,c,h,f,E,R,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=m,T=m+1,y=m+2;s=No(this,a,t,i,c,h,f,M,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Km(n,t,e,i,s,r,a,o){let l;if(t.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ps,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Co),n.getVertexPosition(l,Po),n.getVertexPosition(c,Io);let h=Km(n,t,e,i,Co,Po,Io,Wf);if(h){let f=new z;as.getBarycoord(Wf,Co,Po,Io,f),s&&(h.uv=as.getInterpolatedAttribute(s,o,l,c,f,new Bt)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,l,c,f,new Bt)),a&&(h.normal=as.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};as.getNormal(Co,Po,Io,u.normal),h.face=u,h.barycoord=f}return h}var Us=class extends Nn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=_n,h=_n,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new jt,Xf=new jt,Uo=[],qf=new Ei,$m=new jt,ha=new Ae,ua=new Bi,os=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),qf.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),ua.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),t.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Xf.multiplyMatrices(i,ur),ha.matrixWorld=Xf,ha.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,El,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new Bi,jm=new Bt(.5,.5),Fo=new z,ls=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],T=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,p-g,b-M).normalize(),s[1].setComponents(c+a,d+h,p+g,b+M).normalize(),s[2].setComponents(c+o,d+f,p+v,b+T).normalize(),s[3].setComponents(c-o,d-f,p-v,b-T).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,b-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,b-y).normalize(),e===hi)s[5].setComponents(c+l,d+u,p+m,b+y).normalize();else if(e===_r)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=jm.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var el=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new jt,xh=new Sa,Bo=new Bi,Oo=new z,ba=class extends rn{constructor(t=new ve,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Yf.copy(s).invert(),xh.copy(t.ray).applyMatrix4(Yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=c.getX(g);Oo.fromBufferAttribute(f,m),Zf(Oo,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Oo.fromBufferAttribute(f,g),Zf(Oo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zf(n,t,e,i,s,r,a){let o=xh.distanceSqToPoint(n);if(o<e){let l=new z;xh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends Nn{constructor(t=[],e=ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Nn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Nn{constructor(t,e,i=Kn,s,r,a,o=_n,l=_n,c,h=Si,f=1){if(h!==Si&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nl=class extends wi{constructor(t,e=Kn,i=ms,s,r,a=_n,o=_n,l,c=Si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(v,m,p,M,T,y,b,E,R,_,w){let C=y/R,U=b/_,O=y/2,H=b/2,I=E/2,V=R+1,K=_+1,Y=0,it=0,J=new z;for(let et=0;et<K;et++){let rt=et*U-H;for(let L=0;L<V;L++){let j=L*C-O;J[v]=j*M,J[m]=rt*T,J[p]=I,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=E>0?1:-1,h.push(J.x,J.y,J.z),f.push(L/R),f.push(1-et/_),Y+=1}}for(let et=0;et<_;et++)for(let rt=0;rt<R;rt++){let L=u+rt+V*et,j=u+rt+V*(et+1),st=u+(rt+1)+V*(et+1),ct=u+(rt+1)+V*et;l.push(L,j,ct),l.push(j,st,ct),it+=6}o.addGroup(d,it,w),d+=it,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ta=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],m=i/2,p=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function M(){let y=new z,b=new z,E=0,R=(e-t)/i;for(let _=0;_<=r;_++){let w=[],C=_/r,U=C*(e-t)+t;for(let O=0;O<=s;O++){let H=O/s,I=H*l+o,V=Math.sin(I),K=Math.cos(I);b.x=U*V,b.y=-C*i+m,b.z=U*K,f.push(b.x,b.y,b.z),y.set(V,R,K).normalize(),u.push(y.x,y.y,y.z),d.push(H,1-C),w.push(g++)}v.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let C=v[w][_],U=v[w+1][_],O=v[w+1][_+1],H=v[w][_+1];(t>0||w!==0)&&(h.push(C,U,H),E+=3),(e>0||w!==r-1)&&(h.push(U,O,H),E+=3)}c.addGroup(p,E,0),p+=E}function T(y){let b=g,E=new Bt,R=new z,_=0,w=y===!0?t:e,C=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let I=O/s*l+o,V=Math.cos(I),K=Math.sin(I);R.x=w*K,R.y=m*C,R.z=w*V,f.push(R.x,R.y,R.z),u.push(0,C,0),E.x=V*.5+.5,E.y=K*.5*C+.5,d.push(E.x,E.y),g++}for(let O=0;O<s;O++){let H=b+O,I=U+O;y===!0?h.push(I,I+1,H):h.push(I+1,I,H),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class n extends ki{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bs=class n extends ve{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new z,u=new Bt,d=new z,g=new z,v=new z,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){let T=i+M*h*s,y=Math.sin(T),b=Math.cos(T);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*b,a.push(f.x,f.y,f.z),u.x=M/e,u.y=E/(t.length-1),o.push(u.x,u.y);let R=l[3*E+0]*y,_=l[3*E+1],w=l[3*E+0]*b;c.push(R,_,w)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){let y=T+M*t.length,b=y,E=y+t.length,R=y+t.length+1,_=y+1;r.push(b,E,_),r.push(R,_,E)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var cs=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let T=0;T<c;T++){let y=T*f-r;g.push(y,-M,0),v.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let T=M+c*p,y=M+c*(p+1),b=M+1+c*(p+1),E=M+1+c*p;d.push(T,y,E),d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vi=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],T=p/i,y=a+T*o,b=t*Math.cos(y),E=Math.sqrt(t*t-b*b),R=0;p===0&&a===0?R=.5/e:p===i&&l===Math.PI&&(R=-.5/e);for(let _=0;_<=e;_++){let w=_/e,C=s+w*r;f.x=-E*Math.cos(C),f.y=b,f.z=E*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(w+R,1-T),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let T=h[p][M+1],y=h[p][M],b=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(T,y,E),(p!==i-1||l<Math.PI)&&d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sr=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,g=new z;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(p,M,y),l.push(M,T,y)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jf(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Pn(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function Jf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var kd={clone:Hs,merge:Pn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hs=class extends Ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var br=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function uh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-i;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,l=2*i-e;break;case gh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,M=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,T=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+M*a[c+b]+T*a[l+b]+y*a[f+b];return r}},al=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ol=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends us{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=d*u+g*2,M=f[p],T=f[p+1],y=t*u+g*2,b=h[y],E=h[y+1],R=i0(i,e,M,b,s);r[g]=Vd(R,v,T,E,m)}return r}};function Vd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function n0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function i0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Vd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=n0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),uh(t.settings)&&(i.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;uh(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,uh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$o;var fs=class extends Zn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=fa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="color";var hl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="number";var ul=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Zn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=fa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new dl,pl=class{constructor(t){this.manager=t!==void 0?t:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends Er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new jt,$f=new z,jf=new z,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),jf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new z,ko=new qn,yi=new z,Os=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(zo,ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,Qf=new Bt,td=new Bt,xn=class extends Os{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,td),e.subVectors(td,Qf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_h=class extends Pa{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ga*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ia=class extends Er{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _h}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var wr=class extends Os{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends Pa{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=-90,pr=1,ml=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new xn(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new xn(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new xn(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new xn(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new xn(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},gl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qh="\\[\\]\\.:\\/",s0=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",r0="[^"+qh.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),o0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),h0=new RegExp("^"+a0+o0+l0+c0+"$"),u0=["material","materials","bones","map"],yh=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=yh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);var Qh=class Qh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var Mh=Qh;function Zh(n,t,e,i){let s=f0(i);switch(e){case kh:return n*t;case El:return n*t/s.components*s.byteLength;case wl:return n*t/s.components*s.byteLength;case xs:return n*t*2/s.components*s.byteLength;case Tl:return n*t*2/s.components*s.byteLength;case Vh:return n*t*3/s.components*s.byteLength;case ni:return n*t*4/s.components*s.byteLength;case Al:return n*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(n,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(n,8)*Math.max(t,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:case za:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jl:case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ka:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f0(n){switch(n){case kn:case Fh:return{byteLength:1,components:1};case Cr:case Bh:case Un:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case Kn:case Ml:case ei:return{byteLength:4,components:1};case Oh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function v0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:E0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:O0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:V0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:K0,colorspace_pars_fragment:$0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:ag,gradientmap_pars_fragment:og,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:_g,lights_fragment_begin:vg,lights_fragment_maps:yg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Ug,morphtarget_pars_vertex:Fg,morphtarget_vertex:Bg,normal_fragment_begin:Og,normal_fragment_maps:zg,normal_pars_fragment:kg,normal_pars_vertex:Vg,normal_vertex:Hg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:Jg,premultiplied_alpha_fragment:Kg,project_vertex:$g,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:vx,background_vert:yx,background_frag:Mx,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:Ex,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:Bx,meshmatcap_vert:Ox,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Vx,meshphong_vert:Hx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:Kx,shadow_frag:$x,sprite_vert:jx,sprite_frag:Qx},vt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ri={basic:{uniforms:Pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Pn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Pn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Pn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Pn([vt.points,vt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Pn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Pn([vt.common,vt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Pn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Pn([vt.sprite,vt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Pn([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Pn([vt.lights,vt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ri.physical={uniforms:Pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var oc={r:0,b:0,g:0},t_=new jt,up=new Yt;up.set(-1,0,0,0,1,0,0,0,1);function e_(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let y=M.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(M){let T=!1,y=d(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),T=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,T){let y=d(T);y&&(y.isCubeTexture||y.mapping===Da)?(c===void 0&&(c=new Ae(new ui(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Hs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,(h!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ae(new cs(2,2),new an({name:"BackgroundMaterial",uniforms:Hs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(oc,Xh(n)),e.buffers.color.setClear(oc.r,oc.g,oc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:v,dispose:p}}function n_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,O,H,I,V){let K=!1,Y=f(U,I,H,O);r!==Y&&(r=Y,c(r.object)),K=d(U,I,H,V),K&&g(U,I,H,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(U,O,H,I),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function f(U,O,H,I){let V=I.wireframe===!0,K=i[O.id];K===void 0&&(K={},i[O.id]=K);let Y=U.isInstancedMesh===!0?U.id:0,it=K[Y];it===void 0&&(it={},K[Y]=it);let J=it[H.id];J===void 0&&(J={},it[H.id]=J);let et=J[V];return et===void 0&&(et=u(l()),J[V]=et),et}function u(U){let O=[],H=[],I=[];for(let V=0;V<e;V++)O[V]=0,H[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,O,H,I){let V=r.attributes,K=O.attributes,Y=0,it=H.getAttributes();for(let J in it)if(it[J].location>=0){let rt=V[J],L=K[J];if(L===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(L=U.instanceColor)),rt===void 0||rt.attribute!==L||L&&rt.data!==L.data)return!0;Y++}return r.attributesNum!==Y||r.index!==I}function g(U,O,H,I){let V={},K=O.attributes,Y=0,it=H.getAttributes();for(let J in it)if(it[J].location>=0){let rt=K[J];rt===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor));let L={};L.attribute=rt,rt&&rt.data&&(L.data=rt.data),V[J]=L,Y++}r.attributes=V,r.attributesNum=Y,r.index=I}function v(){let U=r.newAttributes;for(let O=0,H=U.length;O<H;O++)U[O]=0}function m(U){p(U,0)}function p(U,O){let H=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;H[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),V[U]!==O&&(n.vertexAttribDivisor(U,O),V[U]=O)}function M(){let U=r.newAttributes,O=r.enabledAttributes;for(let H=0,I=O.length;H<I;H++)O[H]!==U[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function T(U,O,H,I,V,K,Y){Y===!0?n.vertexAttribIPointer(U,O,H,V,K):n.vertexAttribPointer(U,O,H,I,V,K)}function y(U,O,H,I){v();let V=I.attributes,K=H.getAttributes(),Y=O.defaultAttributeValues;for(let it in K){let J=K[it];if(J.location>=0){let et=V[it];if(et===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let rt=et.normalized,L=et.itemSize,j=t.get(et);if(j===void 0)continue;let st=j.buffer,ct=j.type,Et=j.bytesPerElement,B=ct===n.INT||ct===n.UNSIGNED_INT||et.gpuType===Ml;if(et.isInterleavedBufferAttribute){let q=et.data,ot=q.stride,xt=et.offset;if(q.isInstancedInterleavedBuffer){for(let lt=0;lt<J.locationSize;lt++)p(J.location+lt,q.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<J.locationSize;lt++)m(J.location+lt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let lt=0;lt<J.locationSize;lt++)T(J.location+lt,L/J.locationSize,ct,rt,ot*Et,(xt+L/J.locationSize*lt)*Et,B)}else{if(et.isInstancedBufferAttribute){for(let q=0;q<J.locationSize;q++)p(J.location+q,et.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let q=0;q<J.locationSize;q++)m(J.location+q);n.bindBuffer(n.ARRAY_BUFFER,st);for(let q=0;q<J.locationSize;q++)T(J.location+q,L/J.locationSize,ct,rt,L*Et,L/J.locationSize*q*Et,B)}}else if(Y!==void 0){let rt=Y[it];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(J.location,rt);break;case 3:n.vertexAttrib3fv(J.location,rt);break;case 4:n.vertexAttrib4fv(J.location,rt);break;default:n.vertexAttrib1fv(J.location,rt)}}}}M()}function b(){w();for(let U in i){let O=i[U];for(let H in O){let I=O[H];for(let V in I){let K=I[V];for(let Y in K)h(K[Y].object),delete K[Y];delete I[V]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let H in O){let I=O[H];for(let V in I){let K=I[V];for(let Y in K)h(K[Y].object),delete K[Y];delete I[V]}}delete i[U.id]}function R(U){for(let O in i){let H=i[O];for(let I in H){let V=H[I];if(V[U.id]===void 0)continue;let K=V[U.id];for(let Y in K)h(K[Y].object),delete K[Y];delete V[U.id]}}}function _(U){for(let O in i){let H=i[O],I=U.isInstancedMesh===!0?U.id:0,V=H[I];if(V!==void 0){for(let K in V){let Y=V[K];for(let it in Y)h(Y[it].object),delete Y[it];delete V[K]}delete H[I],Object.keys(H).length===0&&delete i[O]}}}function w(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function i_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ni&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let _=R===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==kn&&R!==ei&&!_&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,maxSamples:b,samples:E}}function r_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Xn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,T=M*4,y=p.clippingState||null;l.value=y,y=h(g,u,T,d);for(let b=0;b!==T;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=d;T!==v;++T,y+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Lr=4,a_=6,o_=20,l_=256,Ha=new wr,Gd=new qt,tu=null,eu=0,nu=0,iu=!1,c_=new z,Gs=new z,Nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=c_}=r;tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(tu,eu,nu),this._renderer.xr.enabled=iu,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Un,format:ni,colorSpace:da,depthBuffer:!1},s=Wd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=h_(r)),this._blurMaterial=f_(r,t,e),this._ggxMaterial=u_(r,t,e)}return s}_compileMaterial(t){let e=new Ae(new ve,t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,i,s,r){let l=new xn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Gd),f.toneMapping=Jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new ui,new Yn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Gd),p=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let b=this._cubeSize;Ir(s,y*b,T>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ms||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-Lr?i-g+Lr:0),p=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,Ir(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(o,Ha),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Ir(t,m,p,3*v,2*v),s.setRenderTarget(t),s.render(o,Ha)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Lr?s-this._lodMax+Lr:0),u=4*(this._cubeSize-h);Ir(e,f,u,3*h,2*h),a.setRenderTarget(e),a.render(l,Ha)}};function h_(n){let t=[],e=[],i=n,s=n-Lr+1+a_;for(let r=0;r<s;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,g=new Float32Array(d*u*f),v=new Float32Array(d*u*f);for(let p=0;p<f;p++){let M=p%3*2/3-1,T=p>2?0:-1,y=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];g.set(y,d*u*p);for(let b=0;b<u;b++){let E=h[b*2]*2-1,R=h[b*2+1]*2-1;p===0?Gs.set(1,R,E):p===1?Gs.set(-E,1,-R):p===2?Gs.set(-E,R,1):p===3?Gs.set(-1,R,-E):p===4?Gs.set(-E,-1,R):Gs.set(E,R,-1),Gs.toArray(v,(p*u+b)*d)}}let m=new ve;m.setAttribute("position",new Ge(g,d)),m.setAttribute("outputDirection",new Ge(v,d)),e.push(new Ae(m,null)),i>Lr&&i--}return{lodMeshes:e,sizeLods:t}}function Wd(n,t,e){let i=new sn(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function u_(n,t,e){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:l_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function f_(n,t,e){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:o_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Xd(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qd(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function uc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var cc=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=en),new ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}};function d_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===_l||d===vl)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new cc(g.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,g=d===_l||d===vl,v=d===ms||d===Vs;if(g||v){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Nr(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Nr(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===_l?u.mapping=ms:d===vl&&(u.mapping=Vs),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function p_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ds("WebGLRenderer: "+i+" extension not supported."),s}}}function m_(n,t,e,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(g===void 0)return;if(d!==null){let M=d.array;v=d.version;for(let T=0,y=M.length;T<y;T+=3){let b=M[T+0],E=M[T+1],R=M[T+2];u.push(b,E,E,R,R,b)}}else{let M=g.array;v=g.version;for(let T=0,y=M.length/3-1;T<y;T+=3){let b=T+0,E=T+1,R=T+2;u.push(b,E,E,R,R,b)}}let m=new(g.count>=65535?Ma:ya)(u,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function g_(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function __(n,t,e){let i=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let y=o.attributes.position.count*T,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*f),R=new xa(E,y,b,f);R.type=ei,R.needsUpdate=!0;let _=T*4;for(let C=0;C<f;C++){let U=m[C],O=p[C],H=M[C],I=y*b*4*C;for(let V=0;V<U.count;V++){let K=V*_;d===!0&&(s.fromBufferAttribute(U,V),E[I+K+0]=s.x,E[I+K+1]=s.y,E[I+K+2]=s.z,E[I+K+3]=0),g===!0&&(s.fromBufferAttribute(O,V),E[I+K+4]=s.x,E[I+K+5]=s.y,E[I+K+6]=s.z,E[I+K+7]=0),v===!0&&(s.fromBufferAttribute(H,V),E[I+K+8]=s.x,E[I+K+9]=s.y,E[I+K+10]=s.z,E[I+K+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Bt(y,b)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function v_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var y_={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function M_(n,t,e,i,s,r){let a=new sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ve;c.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(c,h),u=new wr(-1,1,1,-1,0,1),d=null,g=null,v=!1,m,p=null,M=[],T=!1;this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),l!==null&&l.setSize(y,b);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(y,b)}},this.setEffects=function(y){M=y,T=M.length>0&&M[0].isRenderPass===!0;let b=a.width,E=a.height;M.length>0&&o===null&&(o=new sn(b,E,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new sn(b,E,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<M.length;R++){let _=M[R];_.setSize&&_.setSize(b,E)}},this.begin=function(y,b){if(v||y.toneMapping===Jn&&M.length===0)return!1;if(p=b,b!==null){let E=b.width,R=b.height;(a.width!==E||a.height!==R)&&this.setSize(E,R)}return T===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Jn,!0},this.hasRenderPass=function(){return T},this.end=function(y,b){y.toneMapping=m,v=!0;let E=a,R=o;for(let _=0;_<M.length;_++){let w=M[_];w.enabled!==!1&&(w.render(y,R,E,b),w.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(d!==y.outputColorSpace||g!==y.toneMapping){d=y.outputColorSpace,g=y.toneMapping,h.defines={},ce.getTransfer(d)===xe&&(h.defines.SRGB_TRANSFER="");let _=y_[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(p),y.render(f,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var fp=new Nn,au=new wi(1,1),dp=new xa,pp=new tl,mp=new Ea,Yd=[],Zd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),$d=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function T_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;$d.set(i),n.uniformMatrix2fv(this.addr,!1,$d),ln(e,i)}}function A_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),ln(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),ln(e,i)}}function C_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(au.compareFunction=e.isReversedDepthBuffer()?ac:rc,r=au):r=fp,e.setTexture2D(t||r,s)}function O_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pp,s)}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mp,s)}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dp,s)}function V_(n){switch(n){case 5126:return S_;case 35664:return b_;case 35665:return E_;case 35666:return w_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}function H_(n,t){n.uniform1fv(this.addr,t)}function G_(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function W_(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function X_(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function q_(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Y_(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z_(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J_(n,t){n.uniform1iv(this.addr,t)}function K_(n,t){n.uniform2iv(this.addr,t)}function $_(n,t){n.uniform3iv(this.addr,t)}function j_(n,t){n.uniform4iv(this.addr,t)}function Q_(n,t){n.uniform1uiv(this.addr,t)}function tv(n,t){n.uniform2uiv(this.addr,t)}function ev(n,t){n.uniform3uiv(this.addr,t)}function nv(n,t){n.uniform4uiv(this.addr,t)}function iv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=au:a=fp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pp,r[a])}function rv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mp,r[a])}function av(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dp,r[a])}function ov(n){switch(n){case 5126:return H_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return $_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V_(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function jd(n,t){n.seq.push(t),n.map[t.id]=t}function lv(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jd(e,c===void 0?new ou(o,n,t):new lu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new cu(o),jd(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cv=37297,hv=0;function uv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var tp=new Yt;function fv(n){ce._getMatrix(tp,ce.workingColorSpace,n);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uv(n.getShaderSource(t),o)}else return r}function dv(n,t){let e=fv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var pv={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Lh]:"Custom"};function mv(n,t){let e=pv[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new z;function gv(){ce.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function _v(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wa(n){return n!==""}function np(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ip(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(yv,Sv)}var Mv=new Map;function Sv(n,t){let e=ie[t];if(e===void 0){let i=Mv.get(t);if(i!==void 0)e=ie[i],Ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hu(e)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(bv,Ev)}function Ev(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var wv={[zs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Tv(n){return wv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[ms]:"ENVMAP_TYPE_CUBE",[Vs]:"ENVMAP_TYPE_CUBE",[Da]:"ENVMAP_TYPE_CUBE_UV"};function Rv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Av[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Cv={[Vs]:"ENVMAP_MODE_REFRACTION"};function Pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iv={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[n.combine]||"ENVMAP_BLENDING_NONE"}function Dv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tv(e),c=Rv(e),h=Pv(e),f=Lv(e),u=Dv(e),d=xv(e),g=_v(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(m=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Jn?mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=hu(a),a=np(a,e),a=ip(a,e),o=hu(o),o=np(o,e),o=ip(o,e),a=sp(a),o=sp(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+a,y=M+p+o,b=Qd(s,s.VERTEX_SHADER,T),E=Qd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(U){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(E)||"",V=O.trim(),K=H.trim(),Y=I.trim(),it=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(it=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,E);else{let et=ep(s,b,"vertex"),rt=ep(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+et+`
`+rt)}else V!==""?Ht("WebGLProgram: Program Info Log:",V):(K===""||Y==="")&&(J=!1);J&&(U.diagnostics={runnable:it,programLog:V,vertexShader:{log:K,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(b),s.deleteShader(E),_=new Dr(s,v),w=vv(s,v)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,cv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var Uv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fu(t),e.set(t,i)),i}},fu=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Fv(n){return n===xs||n===za||n===ka}function Bv(n,t,e,i,s,r){let a=new _a,o=new uu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,w,C,U,O,H){let I=U.fog,V=O.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||K,Y),J=it&&it.mapping===Da?it.image.height:null,et=d[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,L=rt!==void 0?rt.length:0,j=0;V.morphAttributes.position!==void 0&&(j=1),V.morphAttributes.normal!==void 0&&(j=2),V.morphAttributes.color!==void 0&&(j=3);let st,ct,Et,B;if(et){let Le=Ri[et];st=Le.vertexShader,ct=Le.fragmentShader}else{st=_.vertexShader,ct=_.fragmentShader;let Le=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,Le,me),Et=Le.id,B=me.id}let q=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),xt=O.isInstancedMesh===!0,lt=O.isBatchedMesh===!0,Tt=!!_.map,he=!!_.matcap,Xt=!!it,ee=!!_.aoMap,se=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,Ve=!!_.displacementMap,Xe=!!_.emissiveMap,Ie=!!_.metalnessMap,je=!!_.roughnessMap,N=_.anisotropy>0,Tn=_.clearcoat>0,_e=_.dispersion>0,A=_.retroreflectivity>0,x=_.iridescence>0,k=_.sheen>0,X=_.transmission>0,$=N&&!!_.anisotropyMap,ht=Tn&&!!_.clearcoatMap,ut=Tn&&!!_.clearcoatNormalMap,Q=Tn&&!!_.clearcoatRoughnessMap,nt=x&&!!_.iridescenceMap,dt=x&&!!_.iridescenceThicknessMap,Dt=k&&!!_.sheenColorMap,_t=k&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Nt=!!_.specularColorMap,kt=!!_.specularIntensityMap,$t=X&&!!_.transmissionMap,D=X&&!!_.thicknessMap,mt=!!_.gradientMap,tt=!!_.alphaMap,gt=_.alphaTest>0,St=!!_.alphaHash,at=!!_.extensions,Ft=Jn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Pt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:ct,defines:_.defines,customVertexShaderID:Et,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:lt,batchingColor:lt&&O._colorsTexture!==null,instancing:xt,instancingColor:xt&&O.instanceColor!==null,instancingMorph:xt&&O.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:he,envMap:Xt,envMapMode:Xt&&it.mapping,envMapCubeUVHeight:J,aoMap:ee,lightMap:se,bumpMap:Vt,normalMap:ue,displacementMap:Ve,emissiveMap:Xe,normalMapObjectSpace:ue&&_.normalMapType===Td,normalMapTangentSpace:ue&&_.normalMapType===sc,packedNormalMap:ue&&_.normalMapType===sc&&Fv(_.normalMap.format),metalnessMap:Ie,roughnessMap:je,anisotropy:N,anisotropyMap:$,clearcoat:Tn,clearcoatMap:ht,clearcoatNormalMap:ut,clearcoatRoughnessMap:Q,dispersion:_e,retroreflection:A,iridescence:x,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:k,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:pt,specularColorMap:Nt,specularIntensityMap:kt,transmission:X,transmissionMap:$t,thicknessMap:D,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:St,combine:_.combine,mapUv:Tt&&g(_.map.channel),aoMapUv:ee&&g(_.aoMap.channel),lightMapUv:se&&g(_.lightMap.channel),bumpMapUv:Vt&&g(_.bumpMap.channel),normalMapUv:ue&&g(_.normalMap.channel),displacementMapUv:Ve&&g(_.displacementMap.channel),emissiveMapUv:Xe&&g(_.emissiveMap.channel),metalnessMapUv:Ie&&g(_.metalnessMap.channel),roughnessMapUv:je&&g(_.roughnessMap.channel),anisotropyMapUv:$&&g(_.anisotropyMap.channel),clearcoatMapUv:ht&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&g(_.sheenRoughnessMap.channel),specularMapUv:pt&&g(_.specularMap.channel),specularColorMapUv:Nt&&g(_.specularColorMap.channel),specularIntensityMapUv:kt&&g(_.specularIntensityMap.channel),transmissionMapUv:$t&&g(_.transmissionMap.channel),thicknessMapUv:D&&g(_.thicknessMap.channel),alphaMapUv:tt&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||N),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Tt||tt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Xe&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function m(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(w,_),M(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function M(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let w=d[_.type],C;if(w){let U=Ri[w];C=kd.clone(U.uniforms)}else C=_.uniforms;return C}function y(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Nv(n,w,_,s),c.push(C),h.set(w,C)),C}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:T,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:R}}function Ov(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ap(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function op(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,v,m,p){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,d,g,v,m,p,M){M.reversedDepth===!0&&(m=-m);let T=o(u,d,g,v,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,d,g,v,m,p){let M=o(u,d,g,v,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||zv),i.length>1&&i.sort(d||ap),s.length>1&&s.sort(d||ap)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function kv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new op,n.set(i,[a])):s>=r.length?(a=new op,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gv=0;function Wv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xv(n){let t=new Vv,e=Hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new jt,a=new jt;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,T=0,y=0,b=0,E=0,R=0,_=0,w=0,C=0;c.sort(Wv);for(let O=0,H=c.length;O<H;O++){let I=c[O],V=I.color,K=I.intensity,Y=I.distance,it=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xs?it=I.shadow.map.texture:it=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*K,f+=V.g*K,u+=V.b*K;else if(I.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(I.sh.coefficients[J],K);C++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,rt=e.get(I);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[g]=rt,i.sunShadowMap[g]=it;let L=et.getViewportCount();for(let j=0;j<L;j++)i.sunShadowMatrix[v+j]=et.getMatrix(j),i.sunShadowCascade[v+j]=et._cascadeData[j];v+=L,g++}i.sun[d]=J,d++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,rt=e.get(I);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,i.directionalShadow[m]=rt,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=I.shadow.matrix,b++}i.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(V).multiplyScalar(K),J.distance=Y,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[M]=J;let et=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,et.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[M]=et.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,i.spotShadow[M]=rt,i.spotShadowMap[M]=it,R++}M++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(V).multiplyScalar(K),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=J,T++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let et=I.shadow,rt=e.get(I);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,i.pointShadow[p]=rt,i.pointShadowMap[p]=it,i.pointShadowMatrix[p]=I.shadow.matrix,E++}i.point[p]=J,p++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(K),J.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[y]=J,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let U=i.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==M||U.rectAreaLength!==T||U.hemiLength!==y||U.numSunShadows!==g||U.numDirectionalShadows!==b||U.numPointShadows!==E||U.numSpotShadows!==R||U.numSpotMaps!==_||U.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=T,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,U.sunLength=d,U.directionalLength=m,U.pointLength=p,U.spotLength=M,U.rectAreaLength=T,U.hemiLength=y,U.numSunShadows=g,U.numDirectionalShadows=b,U.numPointShadows=E,U.numSpotShadows=R,U.numSpotMaps=_,U.numLightProbes=C,i.version=Gv++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let y=c[M];if(y.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(y.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function lp(n){let t=new Xv(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function qv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lp(n),t.set(s,[o])):r>=a.length?(o=new lp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,Jv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Kv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],cp=new jt,Ga=new z,ru=new z;function $v(n,t,e){let i=new ls,s=new Bt,r=new Bt,a=new Ee,o=new br,l=new sl,c={},h=e.maxTextureSize,f={[ps]:Sn,[Sn]:ps,[Ze]:Ze},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Yv,fragmentShader:Zv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let p=this.type;this.render=function(E,R,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===id&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let w=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ti),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==this.type;H&&R.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=E.length;I<V;I++){let K=E[I],Y=K.shadow;if(Y===void 0){Ht("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let it=Y.getFrameExtents();s.multiply(it),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,Y.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||H===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Tr){if(K.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new sn(s.x,s.y,{format:xs,type:Un,minFilter:en,magFilter:en,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new wi(s.x,s.y,ei),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=Si,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=_n,Y.map.depthTexture.magFilter=_n}else K.isPointLight?(Y.map=new cc(s.x),Y.map.depthTexture=new nl(s.x,Kn)):(Y.map=new sn(s.x,s.y),Y.map.depthTexture=new wi(s.x,s.y,Kn)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=Si,this.type===zs?(Y.map.depthTexture.compareFunction=J?ac:rc,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=_n,Y.map.depthTexture.magFilter=_n);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let et=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,_);for(let rt=0;rt<et;rt++){let L=Y.getCamera(rt);if(K.isPointLight){let j=Y.camera,st=Y.matrix,ct=K.distance||j.far;ct!==j.far&&(j.far=ct,j.updateProjectionMatrix()),Ga.setFromMatrixPosition(K.matrixWorld),j.position.copy(Ga),ru.copy(j.position),ru.add(Jv[rt]),j.up.copy(Kv[rt]),j.lookAt(ru),j.updateMatrixWorld(),st.makeTranslation(-Ga.x,-Ga.y,-Ga.z),cp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(cp,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(Y.map),n.clear());let j=Y.getViewport(rt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}i=Y.getFrustum(rt),y(R,_,L,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Tr&&M(Y,_),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,C,U)};function M(E,R){let _=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new sn(s.x,s.y,{format:xs,type:Un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,_,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,_,d,v,null)}function T(E,R,_,w){let C=null,U=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=_.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=C.uuid,H=R.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let V=I[H];V===void 0&&(V=C.clone(),I[H]=V,R.addEventListener("dispose",b)),C=V}if(C.visible=R.visible,C.wireframe=R.wireframe,w===Tr?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:f[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=_}return C}function y(E,R,_,w,C){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Tr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let H=t.update(E),I=E.material;if(Array.isArray(I)){let V=H.groups;for(let K=0,Y=V.length;K<Y;K++){let it=V[K],J=I[it.materialIndex];if(J&&J.visible){let et=T(E,J,w,C);E.onBeforeShadow(n,E,R,_,H,et,it),n.renderBufferDirect(_,null,H,et,E,it),E.onAfterShadow(n,E,R,_,H,et,it)}}}else if(I.visible){let V=T(E,I,w,C);E.onBeforeShadow(n,E,R,_,H,V,null),n.renderBufferDirect(_,null,H,V,E,null),E.onAfterShadow(n,E,R,_,H,V,null)}}let O=E.children;for(let H=0,I=O.length;H<I;H++)y(O[H],R,_,w,C)}function b(E){E.target.removeEventListener("dispose",b);for(let _ in c){let w=c[_],C=E.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}function jv(n,t){function e(){let D=!1,mt=new Ee,tt=null,gt=new Ee(0,0,0,0);return{setMask:function(St){tt!==St&&!D&&(n.colorMask(St,St,St,St),tt=St)},setLocked:function(St){D=St},setClear:function(St,at,Ft,Pt,Le){Le===!0&&(St*=Pt,at*=Pt,Ft*=Pt),mt.set(St,at,Ft,Pt),gt.equals(mt)===!1&&(n.clearColor(St,at,Ft,Pt),gt.copy(mt))},reset:function(){D=!1,tt=null,gt.set(-1,0,0,0)}}}function i(){let D=!1,mt=!1,tt=null,gt=null,St=null;return{setReversed:function(at){if(mt!==at){let Ft=t.get("EXT_clip_control");at?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),mt=at;let Pt=St;St=null,this.setClear(Pt)}},getReversed:function(){return mt},setTest:function(at){at?q(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(at){tt!==at&&!D&&(n.depthMask(at),tt=at)},setFunc:function(at){if(mt&&(at=Od[at]),gt!==at){switch(at){case Go:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case Xo:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=at}},setLocked:function(at){D=at},setClear:function(at){St!==at&&(St=at,mt&&(at=1-at),n.clearDepth(at))},reset:function(){D=!1,tt=null,gt=null,St=null,mt=!1}}}function s(){let D=!1,mt=null,tt=null,gt=null,St=null,at=null,Ft=null,Pt=null,Le=null;return{setTest:function(me){D||(me?q(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(me){mt!==me&&!D&&(n.stencilMask(me),mt=me)},setFunc:function(me,ai,_i){(tt!==me||gt!==ai||St!==_i)&&(n.stencilFunc(me,ai,_i),tt=me,gt=ai,St=_i)},setOp:function(me,ai,_i){(at!==me||Ft!==ai||Pt!==_i)&&(n.stencilOp(me,ai,_i),at=me,Ft=ai,Pt=_i)},setLocked:function(me){D=me},setClear:function(me){Le!==me&&(n.clearStencil(me),Le=me)},reset:function(){D=!1,mt=null,tt=null,gt=null,St=null,at=null,Ft=null,Pt=null,Le=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,T=null,y=null,b=null,E=null,R=null,_=new qt(0,0,0),w=0,C=!1,U=null,O=null,H=null,I=null,V=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,it=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=it>=2);let et=null,rt={},L=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),st=new Ee().fromArray(L),ct=new Ee().fromArray(j);function Et(D,mt,tt,gt){let St=new Uint8Array(4),at=n.createTexture();n.bindTexture(D,at),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<tt;Ft++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(mt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return at}let B={};B[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(n.DEPTH_TEST),a.setFunc(gr),Vt(!1),ue(Sh),q(n.CULL_FACE),ee(Ti);function q(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function ot(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function xt(D,mt){return u[D]!==mt?(n.bindFramebuffer(D,mt),u[D]=mt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function lt(D,mt){let tt=g,gt=!1;if(D){tt=d.get(mt),tt===void 0&&(tt=[],d.set(mt,tt));let St=D.textures;if(tt.length!==St.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ft=St.length;at<Ft;at++)tt[at]=n.COLOR_ATTACHMENT0+at;tt.length=St.length,gt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,gt=!0);gt&&n.drawBuffers(tt)}function Tt(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let he={[ks]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};he[od]=n.MIN,he[ld]=n.MAX;let Xt={[cd]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[wh]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[yd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(D,mt,tt,gt,St,at,Ft,Pt,Le,me){if(D===Ti){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(q(n.BLEND),m=!0),D!==sd){if(D!==p||me!==C){if((M!==ks||b!==ks)&&(n.blendEquation(n.FUNC_ADD),M=ks,b=ks),me)switch(D){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}T=null,y=null,E=null,R=null,_.set(0,0,0),w=0,p=D,C=me}return}St=St||mt,at=at||tt,Ft=Ft||gt,(mt!==M||St!==b)&&(n.blendEquationSeparate(he[mt],he[St]),M=mt,b=St),(tt!==T||gt!==y||at!==E||Ft!==R)&&(n.blendFuncSeparate(Xt[tt],Xt[gt],Xt[at],Xt[Ft]),T=tt,y=gt,E=at,R=Ft),(Pt.equals(_)===!1||Le!==w)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Le),_.copy(Pt),w=Le),p=D,C=!1}function se(D,mt){D.side===Ze?ot(n.CULL_FACE):q(n.CULL_FACE);let tt=D.side===Sn;mt&&(tt=!tt),Vt(tt),D.blending===Ar&&D.transparent===!1?ee(Ti):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let gt=D.stencilWrite;o.setTest(gt),gt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){U!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),U=D)}function ue(D){D!==ed?(q(n.CULL_FACE),D!==O&&(D===Sh?n.cullFace(n.BACK):D===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),O=D}function Ve(D){D!==H&&(Y&&n.lineWidth(D),H=D)}function Xe(D,mt,tt){D?(q(n.POLYGON_OFFSET_FILL),(I!==mt||V!==tt)&&(I=mt,V=tt,a.getReversed()&&(mt=-mt),n.polygonOffset(mt,tt))):ot(n.POLYGON_OFFSET_FILL)}function Ie(D){D?q(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function je(D){D===void 0&&(D=n.TEXTURE0+K-1),et!==D&&(n.activeTexture(D),et=D)}function N(D,mt,tt){tt===void 0&&(et===null?tt=n.TEXTURE0+K-1:tt=et);let gt=rt[tt];gt===void 0&&(gt={type:void 0,texture:void 0},rt[tt]=gt),(gt.type!==D||gt.texture!==mt)&&(et!==tt&&(n.activeTexture(tt),et=tt),n.bindTexture(D,mt||B[D]),gt.type=D,gt.texture=mt)}function Tn(){let D=rt[et];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function A(){try{n.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function x(){try{n.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function k(){try{n.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function ht(){try{n.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function ut(){try{n.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Q(){try{n.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function nt(){try{n.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function dt(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function Dt(D,mt){f[D]!==mt&&(n.pixelStorei(D,mt),f[D]=mt)}function _t(D){st.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),st.copy(D))}function pt(D){ct.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function Nt(D,mt){let tt=c.get(mt);tt===void 0&&(tt=new WeakMap,c.set(mt,tt));let gt=tt.get(D);gt===void 0&&(gt=n.getUniformBlockIndex(mt,D.name),tt.set(D,gt))}function kt(D,mt){let gt=c.get(mt).get(D);l.get(mt)!==gt&&(n.uniformBlockBinding(mt,gt,D.__bindingPointIndex),l.set(mt,gt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,rt={},u={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,T=null,y=null,b=null,E=null,R=null,_=new qt(0,0,0),w=0,C=!1,U=null,O=null,H=null,I=null,V=null,st.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:ot,bindFramebuffer:xt,drawBuffers:lt,useProgram:Tt,setBlending:ee,setMaterial:se,setFlipSided:Vt,setCullFace:ue,setLineWidth:Ve,setPolygonOffset:Xe,setScissorTest:Ie,activeTexture:je,bindTexture:N,unbindTexture:Tn,compressedTexImage2D:_e,compressedTexImage3D:A,texImage2D:Q,texImage3D:nt,pixelStorei:Dt,getParameter:dt,updateUBOMapping:Nt,uniformBlockBinding:kt,texStorage2D:ht,texStorage3D:ut,texSubImage2D:x,texSubImage3D:k,compressedTexSubImage2D:X,compressedTexSubImage3D:$,scissor:_t,viewport:pt,reset:$t}}function Qv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,x){return g?new OffscreenCanvas(A,x):ma("canvas")}function m(A,x,k){let X=1,$=_e(A);if(($.width>k||$.height>k)&&(X=k/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(X*$.width),ut=Math.floor(X*$.height);u===void 0&&(u=v(ht,ut));let Q=x?v(ht,ut):u;return Q.width=ht,Q.height=ut,Q.getContext("2d").drawImage(A,0,0,ht,ut),Ht("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ht+"x"+ut+")."),Q}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function p(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,x,k,X,$,ht=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;X&&(ut=t.get("EXT_texture_norm16"),ut||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8),k===n.UNSIGNED_SHORT&&ut&&(Q=ut.R16_EXT),k===n.SHORT&&ut&&(Q=ut.R16_SNORM_EXT)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),x===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8),k===n.UNSIGNED_SHORT&&ut&&(Q=ut.RG16_EXT),k===n.SHORT&&ut&&(Q=ut.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_SHORT&&ut&&(Q=ut.RGB16_EXT),k===n.SHORT&&ut&&(Q=ut.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),x===n.RGBA){let nt=ht?pa:ce.getTransfer($);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=nt===xe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ut&&(Q=ut.RGBA16_EXT),k===n.SHORT&&ut&&(Q=ut.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(A,x){let k;return A?x===null||x===Kn||x===Pr?k=n.DEPTH24_STENCIL8:x===ei?k=n.DEPTH32F_STENCIL8:x===Cr&&(k=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===Pr?k=n.DEPTH_COMPONENT24:x===ei?k=n.DEPTH_COMPONENT32F:x===Cr&&(k=n.DEPTH_COMPONENT16),k}function E(A,x){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function R(A){let x=A.target;x.removeEventListener("dispose",R),w(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&f.delete(x)}function _(A){let x=A.target;x.removeEventListener("dispose",_),U(x)}function w(A){let x=i.get(A);if(x.__webglInit===void 0)return;let k=A.source,X=d.get(k);if(X){let $=X[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(A),Object.keys(X).length===0&&d.delete(k)}i.remove(A)}function C(A){let x=i.get(A);n.deleteTexture(x.__webglTexture);let k=A.source,X=d.get(k);delete X[x.__cacheKey],a.memory.textures--}function U(A){let x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let $=0;$<x.__webglFramebuffer[X].length;$++)n.deleteFramebuffer(x.__webglFramebuffer[X][$]);else n.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)n.deleteFramebuffer(x.__webglFramebuffer[X]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=A.textures;for(let X=0,$=k.length;X<$;X++){let ht=i.get(k[X]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(k[X])}i.remove(A)}let O=0;function H(){O=0}function I(){return O}function V(A){O=A}function K(){let A=O;return A>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function Y(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function it(A,x){let k=i.get(A);if(A.isVideoTexture&&N(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let X=A.image;if(X===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function J(A,x){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ot(k,A,x);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function et(A,x){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ot(k,A,x);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function rt(A,x){let k=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&k.__version!==A.version){xt(k,A,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}let L={[xr]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},j={[_n]:n.NEAREST,[Ed]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},st={[Rd]:n.NEVER,[Dd]:n.ALWAYS,[Cd]:n.LESS,[rc]:n.LEQUAL,[Pd]:n.EQUAL,[ac]:n.GEQUAL,[Id]:n.GREATER,[Ld]:n.NOTEQUAL};function ct(A,x){if(x.type===ei&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===en||x.magFilter===yl||x.magFilter===Na||x.magFilter===fi||x.minFilter===en||x.minFilter===yl||x.minFilter===Na||x.minFilter===fi)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,L[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,L[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,L[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,j[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,j[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,st[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_n||x.minFilter!==Na&&x.minFilter!==fi||x.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Et(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",R));let X=x.source,$=d.get(X);$===void 0&&($={},d.set(X,$));let ht=Y(x);if(ht!==A.__cacheKey){$[ht]===void 0&&($[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),$[ht].usedTimes++;let ut=$[A.__cacheKey];ut!==void 0&&($[A.__cacheKey].usedTimes--,ut.usedTimes===0&&C(x)),A.__cacheKey=ht,A.__webglTexture=$[ht].texture}return k}function B(A,x,k){return Math.floor(Math.floor(A/k)/x)}function q(A,x,k,X){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,X,x.data);else{ht.sort((Dt,_t)=>Dt.start-_t.start);let ut=0;for(let Dt=1;Dt<ht.length;Dt++){let _t=ht[ut],pt=ht[Dt],Nt=_t.start+_t.count,kt=B(pt.start,x.width,4),$t=B(_t.start,x.width,4);pt.start<=Nt+1&&kt===$t&&B(pt.start+pt.count-1,x.width,4)===kt?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++ut,ht[ut]=pt)}ht.length=ut+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Dt=0,_t=ht.length;Dt<_t;Dt++){let pt=ht[Dt],Nt=Math.floor(pt.start/4),kt=Math.ceil(pt.count/4),$t=Nt%x.width,D=Math.floor(Nt/x.width),mt=kt,tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,$t,D,mt,tt,k,X,x.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ot(A,x,k){let X=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=n.TEXTURE_3D);let $=Et(A,x),ht=x.source;e.bindTexture(X,A.__webglTexture,n.TEXTURE0+k);let ut=i.get(ht);if(ht.version!==ut.__version||$===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let tt=ce.getPrimaries(ce.workingColorSpace),gt=x.colorSpace===Hi?null:ce.getPrimaries(x.colorSpace),St=x.colorSpace===Hi||tt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let nt=m(x.image,!1,s.maxTextureSize);nt=Tn(x,nt);let dt=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type),_t=y(x.internalFormat,dt,Dt,x.normalized,x.colorSpace,x.isVideoTexture);ct(X,x);let pt,Nt=x.mipmaps,kt=x.isVideoTexture!==!0,$t=ut.__version===void 0||$===!0,D=ht.dataReady,mt=E(x,nt);if(x.isDepthTexture)_t=b(x.format===gs,x.type),$t&&(kt?e.texStorage2D(n.TEXTURE_2D,1,_t,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,_t,nt.width,nt.height,0,dt,Dt,null));else if(x.isDataTexture)if(Nt.length>0){kt&&$t&&e.texStorage2D(n.TEXTURE_2D,mt,_t,Nt[0].width,Nt[0].height);for(let tt=0,gt=Nt.length;tt<gt;tt++)pt=Nt[tt],kt?D&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,pt.width,pt.height,dt,Dt,pt.data):e.texImage2D(n.TEXTURE_2D,tt,_t,pt.width,pt.height,0,dt,Dt,pt.data);x.generateMipmaps=!1}else kt?($t&&e.texStorage2D(n.TEXTURE_2D,mt,_t,nt.width,nt.height),D&&q(x,nt,dt,Dt)):e.texImage2D(n.TEXTURE_2D,0,_t,nt.width,nt.height,0,dt,Dt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){kt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,_t,Nt[0].width,Nt[0].height,nt.depth);for(let tt=0,gt=Nt.length;tt<gt;tt++)if(pt=Nt[tt],x.format!==ni)if(dt!==null)if(kt){if(D)if(x.layerUpdates.size>0){let St=Zh(pt.width,pt.height,x.format,x.type);for(let at of x.layerUpdates){let Ft=pt.data.subarray(at*St/pt.data.BYTES_PER_ELEMENT,(at+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,at,pt.width,pt.height,1,dt,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,pt.width,pt.height,nt.depth,dt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,_t,pt.width,pt.height,nt.depth,0,pt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,pt.width,pt.height,nt.depth,dt,Dt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,_t,pt.width,pt.height,nt.depth,0,dt,Dt,pt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{kt&&$t&&e.texStorage2D(n.TEXTURE_2D,mt,_t,Nt[0].width,Nt[0].height);for(let tt=0,gt=Nt.length;tt<gt;tt++)pt=Nt[tt],x.format!==ni?dt!==null?kt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,_t,pt.width,pt.height,0,pt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?D&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,pt.width,pt.height,dt,Dt,pt.data):e.texImage2D(n.TEXTURE_2D,tt,_t,pt.width,pt.height,0,dt,Dt,pt.data)}else if(x.isDataArrayTexture)if(kt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,_t,nt.width,nt.height,nt.depth),D)if(x.layerUpdates.size>0){let tt=Zh(nt.width,nt.height,x.format,x.type);for(let gt of x.layerUpdates){let St=nt.data.subarray(gt*tt/nt.data.BYTES_PER_ELEMENT,(gt+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,nt.width,nt.height,1,dt,Dt,St)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Dt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,_t,nt.width,nt.height,nt.depth,0,dt,Dt,nt.data);else if(x.isData3DTexture)kt?($t&&e.texStorage3D(n.TEXTURE_3D,mt,_t,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Dt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,_t,nt.width,nt.height,nt.depth,0,dt,Dt,nt.data);else if(x.isFramebufferTexture){if($t)if(kt)e.texStorage2D(n.TEXTURE_2D,mt,_t,nt.width,nt.height);else{let tt=nt.width,gt=nt.height;for(let St=0;St<mt;St++)e.texImage2D(n.TEXTURE_2D,St,_t,tt,gt,0,dt,Dt,null),tt>>=1,gt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let tt=n.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),nt.parentNode!==tt){tt.appendChild(nt),f.add(x),tt.onpaint=gt=>{let St=gt.changedElements;for(let at of f)St.includes(at.image)&&(at.needsUpdate=!0)},tt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let St=n.RGBA,at=n.RGBA,Ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,St,at,Ft,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(kt&&$t){let tt=_e(Nt[0]);e.texStorage2D(n.TEXTURE_2D,mt,_t,tt.width,tt.height)}for(let tt=0,gt=Nt.length;tt<gt;tt++)pt=Nt[tt],kt?D&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,dt,Dt,pt):e.texImage2D(n.TEXTURE_2D,tt,_t,dt,Dt,pt);x.generateMipmaps=!1}else if(kt){if($t){let tt=_e(nt);e.texStorage2D(n.TEXTURE_2D,mt,_t,tt.width,tt.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Dt,nt)}else e.texImage2D(n.TEXTURE_2D,0,_t,dt,Dt,nt);p(x)&&M(X),ut.__version=ht.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function xt(A,x,k){if(x.image.length!==6)return;let X=Et(A,x),$=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let ht=i.get($);if($.version!==ht.__version||X===!0){e.activeTexture(n.TEXTURE0+k);let ut=ce.getPrimaries(ce.workingColorSpace),Q=x.colorSpace===Hi?null:ce.getPrimaries(x.colorSpace),nt=x.colorSpace===Hi||ut===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,Dt=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let at=0;at<6;at++)!dt&&!Dt?_t[at]=m(x.image[at],!0,s.maxCubemapSize):_t[at]=Dt?x.image[at].image:x.image[at],_t[at]=Tn(x,_t[at]);let pt=_t[0],Nt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type),$t=y(x.internalFormat,Nt,kt,x.normalized,x.colorSpace),D=x.isVideoTexture!==!0,mt=ht.__version===void 0||X===!0,tt=$.dataReady,gt=E(x,pt);ct(n.TEXTURE_CUBE_MAP,x);let St;if(dt){D&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,$t,pt.width,pt.height);for(let at=0;at<6;at++){St=_t[at].mipmaps;for(let Ft=0;Ft<St.length;Ft++){let Pt=St[Ft];x.format!==ni?Nt!==null?D?tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,0,0,Pt.width,Pt.height,Nt,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,$t,Pt.width,Pt.height,0,Pt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,0,0,Pt.width,Pt.height,Nt,kt,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,$t,Pt.width,Pt.height,0,Nt,kt,Pt.data)}}}else{if(St=x.mipmaps,D&&mt){St.length>0&&gt++;let at=_e(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,$t,at.width,at.height)}for(let at=0;at<6;at++)if(Dt){D?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,_t[at].width,_t[at].height,Nt,kt,_t[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,_t[at].width,_t[at].height,0,Nt,kt,_t[at].data);for(let Ft=0;Ft<St.length;Ft++){let Le=St[Ft].image[at].image;D?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,0,0,Le.width,Le.height,Nt,kt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,$t,Le.width,Le.height,0,Nt,kt,Le.data)}}else{D?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Nt,kt,_t[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,Nt,kt,_t[at]);for(let Ft=0;Ft<St.length;Ft++){let Pt=St[Ft];D?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,0,0,Nt,kt,Pt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,$t,Nt,kt,Pt.image[at])}}}p(x)&&M(n.TEXTURE_CUBE_MAP),ht.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function lt(A,x,k,X,$,ht){let ut=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),nt=y(k.internalFormat,ut,Q,k.normalized,k.colorSpace),dt=i.get(x),Dt=i.get(k);if(Dt.__renderTarget=x,!dt.__hasExternalTextures){let _t=Math.max(1,x.width>>ht),pt=Math.max(1,x.height>>ht);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,ht,nt,_t,pt,x.depth,0,ut,Q,null):e.texImage2D($,ht,nt,_t,pt,0,ut,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,$,Dt.__webglTexture,0,Ie(x)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,$,Dt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(A,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){let X=x.depthTexture,$=X&&X.isDepthTexture?X.type:null,ht=b(x.stencilBuffer,$),ut=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;je(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(x),ht,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(x),ht,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ht,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,A)}else{let X=x.textures;for(let $=0;$<X.length;$++){let ht=X[$],ut=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),nt=y(ht.internalFormat,ut,Q,ht.normalized,ht.colorSpace);je(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(x),nt,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(x),nt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,nt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(A,x,k){let X=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(x.depthTexture);if($.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X){if($.__webglInit===void 0&&($.__webglInit=!0,x.depthTexture.addEventListener("dispose",R)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ct(n.TEXTURE_CUBE_MAP,x.depthTexture);let dt=r.convert(x.depthTexture.format),Dt=r.convert(x.depthTexture.type),_t;x.depthTexture.format===Si?_t=n.DEPTH_COMPONENT24:x.depthTexture.format===gs&&(_t=n.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,x.width,x.height,0,dt,Dt,null)}}else it(x.depthTexture,0);let ht=$.__webglTexture,ut=Ie(x),Q=X?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,nt=x.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Si)je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,ht,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,ht,0);else if(x.depthTexture.format===gs)je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,ht,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(A){let x=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=X}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let X=0;X<6;X++)he(x.__webglFramebuffer[X],A,X);else{let X=A.texture.mipmaps;X&&X.length>0?he(x.__webglFramebuffer[0],A,0):he(x.__webglFramebuffer,A,0)}else if(k){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=n.createRenderbuffer(),Tt(x.__webglDepthbuffer[X],A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ht)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Tt(x.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ht)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,x,k){let X=i.get(A);x!==void 0&&lt(X.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xt(A)}function se(A){let x=A.texture,k=i.get(A),X=i.get(x);A.addEventListener("dispose",_);let $=A.textures,ht=A.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=x.version,a.memory.textures++),ht){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let nt=0;nt<x.mipmaps.length;nt++)k.__webglFramebuffer[Q][nt]=n.createFramebuffer()}else k.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)k.__webglFramebuffer[Q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ut)for(let Q=0,nt=$.length;Q<nt;Q++){let dt=i.get($[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&je(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let nt=$[Q];k.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let dt=r.convert(nt.format,nt.colorSpace),Dt=r.convert(nt.type),_t=y(nt.internalFormat,dt,Dt,nt.normalized,nt.colorSpace,A.isXRRenderTarget===!0),pt=Ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),ct(n.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)lt(k.__webglFramebuffer[Q][nt],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else lt(k.__webglFramebuffer[Q],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(x)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let Q=0,nt=$.length;Q<nt;Q++){let dt=$[Q],Dt=i.get(dt),_t=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Dt.__webglTexture),ct(_t,dt),lt(k.__webglFramebuffer,A,dt,n.COLOR_ATTACHMENT0+Q,_t,0),p(dt)&&M(_t)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,X.__webglTexture),ct(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)lt(k.__webglFramebuffer[nt],A,x,n.COLOR_ATTACHMENT0,Q,nt);else lt(k.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,Q,0);p(x)&&M(Q),e.unbindTexture()}A.depthBuffer&&Xt(A)}function Vt(A){let x=A.textures;for(let k=0,X=x.length;k<X;k++){let $=x[k];if(p($)){let ht=T(A),ut=i.get($).__webglTexture;e.bindTexture(ht,ut),M(ht),e.unbindTexture()}}}let ue=[],Ve=[];function Xe(A){if(A.samples>0){if(je(A)===!1){let x=A.textures,k=A.width,X=A.height,$=n.COLOR_BUFFER_BIT,ht=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(A),Q=x.length>1;if(Q)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let nt=A.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[dt]);let Dt=i.get(x[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,k,X,0,0,k,X,$,n.NEAREST),l===!0&&(ue.length=0,Ve.length=0,ue.push(n.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(ue.push(ht),Ve.push(ht),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[dt]);let Dt=i.get(x[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function je(A){let x=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function N(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Tn(A,x){let k=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==da&&k!==Hi&&(ce.getTransfer(k)===xe?(X!==ni||$!==kn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),x}function _e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.getTextureUnits=I,this.setTextureUnits=V,this.setTexture2D=it,this.setTexture2DArray=J,this.setTexture3D=et,this.setTextureCube=rt,this.rebindTextures=ee,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ty(n,t){function e(i,s=Hi){let r,a=ce.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===ni)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===Ua||i===Fa||i===Ba||i===Oa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===za||i===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ul)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===za)return r.COMPRESSED_RG11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===zl||i===kl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jl||i===Ql||i===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===nc||i===ka||i===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new du,p={},M=e.getContextAttributes(),T=null,y=null,b=[],E=[],R=new Bt,_=null,w=null,C=new xn;C.viewport=new Ee;let U=new xn;U.viewport=new Ee;let O=[C,U],H=new gl,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=b[B];return q===void 0&&(q=new Mr,b[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=b[B];return q===void 0&&(q=new Mr,b[B]=q),q.getGripSpace()},this.getHand=function(B){let q=b[B];return q===void 0&&(q=new Mr,b[B]=q),q.getHandSpace()};function K(B){let q=E.indexOf(B.inputSource);if(q===-1)return;let ot=b[q];ot!==void 0&&(ot.update(B.inputSource,B.frame,c||a),ot.dispatchEvent({type:B.type,data:B.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",it);for(let B=0;B<b.length;B++){let q=E[B];q!==null&&(E[B]=null,b[B].disconnect(q))}I=null,V=null,m.reset();for(let B in p)delete p[B];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,y=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(R.width,R.height,!1),w!==null){let B=w.camera;B.fov=w.fov,B.zoom=w.zoom,B.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,xt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?gs:Si,xt=M.stencil?Pr:Kn);let Tt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new sn(u.textureWidth,u.textureHeight,{format:ni,type:kn,depthTexture:new wi(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new sn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(B){for(let q=0;q<B.removed.length;q++){let ot=B.removed[q],xt=E.indexOf(ot);xt>=0&&(E[xt]=null,b[xt].disconnect(ot))}for(let q=0;q<B.added.length;q++){let ot=B.added[q],xt=E.indexOf(ot);if(xt===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=E.length){E.push(ot),xt=Tt;break}else if(E[Tt]===null){E[Tt]=ot,xt=Tt;break}if(xt===-1)break}let lt=b[xt];lt&&lt.connect(ot)}}let J=new z,et=new z;function rt(B,q,ot){J.setFromMatrixPosition(q.matrixWorld),et.setFromMatrixPosition(ot.matrixWorld);let xt=J.distanceTo(et),lt=q.projectionMatrix.elements,Tt=ot.projectionMatrix.elements,he=lt[14]/(lt[10]-1),Xt=lt[14]/(lt[10]+1),ee=(lt[9]+1)/lt[5],se=(lt[9]-1)/lt[5],Vt=(lt[8]-1)/lt[0],ue=(Tt[8]+1)/Tt[0],Ve=he*Vt,Xe=he*ue,Ie=xt/(-Vt+ue),je=Ie*-Vt;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(je),B.translateZ(Ie),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let N=he+Ie,Tn=Xt+Ie,_e=Ve-je,A=Xe+(xt-je),x=ee*Xt/Tn*N,k=se*Xt/Tn*N;B.projectionMatrix.makePerspective(_e,A,x,k,N,Tn),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function L(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,ot=B.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),H.near=U.near=C.near=q,H.far=U.far=C.far=ot,(I!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,V=H.far),H.layers.mask=B.layers.mask|6,C.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let xt=B.parent,lt=H.cameras;L(H,xt);for(let Tt=0;Tt<lt.length;Tt++)L(lt[Tt],xt);lt.length===2?rt(H,C,U):H.projectionMatrix.copy(C.projectionMatrix),w===null&&B.isPerspectiveCamera&&(w={camera:B,fov:B.fov,zoom:B.zoom}),j(B,H,xt)};function j(B,q,ot){ot===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(ot.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ga*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(B){return p[B]};let st=null;function ct(B,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let xt=!1;ot.length!==H.cameras.length&&(H.cameras.length=0,xt=!0);for(let Xt=0;Xt<ot.length;Xt++){let ee=ot[Xt],se=null;if(d!==null)se=d.getViewport(ee);else{let ue=f.getViewSubImage(u,ee);se=ue.viewport,Xt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(y))}let Vt=O[Xt];Vt===void 0&&(Vt=new xn,Vt.layers.enable(Xt),Vt.viewport=new Ee,O[Xt]=Vt),Vt.matrix.fromArray(ee.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(ee.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(se.x,se.y,se.width,se.height),Xt===0&&(H.matrix.copy(Vt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),xt===!0&&H.cameras.push(Vt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Xt=f.getDepthInformation(ot[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Xt=0;Xt<ot.length;Xt++){let ee=ot[Xt].camera;if(ee){let se=p[ee];se||(se=new wa,p[ee]=se);let Vt=f.getCameraImage(ee);se.sourceTexture=Vt}}}}for(let ot=0;ot<b.length;ot++){let xt=E[ot],lt=b[ot];xt!==null&&lt!==void 0&&lt.update(xt,q,c||a)}st&&st(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let Et=new hp;Et.setAnimationLoop(ct),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}},iy=new jt,gp=new Yt;gp.set(-1,0,0,0,1,0,0,0,1);function sy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,y=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let E=b.program;i.uniformBlockBinding(y,E)}function c(y,b){let E=s[y.id];E===void 0&&(m(y),E=h(y),s[y.id]=E,y.addEventListener("dispose",M));let R=b.program;i.updateUBOMapping(y,R);let _=t.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let b=f();y.__bindingPointIndex=b;let E=n.createBuffer(),R=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,R,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,E),E}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=s[y.id],E=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let _=0,w=E.length;_<w;_++){let C=E[_];if(Array.isArray(C))for(let U=0,O=C.length;U<O;U++)d(C[U],_,U,R);else d(C,_,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,b,E,R){if(v(y,b,E,R)===!0){let _=y.__offset,w=y.value;if(Array.isArray(w)){let C=0;for(let U=0;U<w.length;U++){let O=w[U],H=p(O);g(O,y.__data,C),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function g(y,b,E){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,E)}function v(y,b,E,R){let _=y.value,w=b+"_"+E;if(R[w]===void 0)return typeof _=="number"||typeof _=="boolean"?R[w]=_:ArrayBuffer.isView(_)?R[w]=_.slice():R[w]=_.clone(),!0;{let C=R[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return R[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function m(y){let b=y.uniforms,E=0,R=16;for(let w=0,C=b.length;w<C;w++){let U=Array.isArray(b[w])?b[w]:[b[w]];for(let O=0,H=U.length;O<H;O++){let I=U[O],V=Array.isArray(I.value)?I.value:[I.value];for(let K=0,Y=V.length;K<Y;K++){let it=V[K],J=p(it),et=E%R,rt=et%J.boundary,L=et+rt;E+=rt,L!==0&&R-L<J.storage&&(E+=R-L),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=E,E+=J.storage}}}let _=E%R;return _>0&&(E+=R-_),y.__size=E,y.__cache={},this}function p(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",y),b}function M(y){let b=y.target;b.removeEventListener("dispose",M);let E=a.indexOf(b.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function T(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:T}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function oy(){return Ai===null&&(Ai=new Us(ay,16,16,xs,Un),Ai.name="DFG_LUT",Ai.minFilter=en,Ai.magFilter=en,Ai.wrapS=Mi,Ai.wrapT=Mi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var hc=class{constructor(t={}){let{canvas:e=Ud(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=d,m=new Set([Al,Tl,wl]),p=new Set([kn,Kn,Cr,Pr,Sl,bl]),M=new Uint32Array(4),T=new Int32Array(4),y=new z,b=null,E=null,R=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,O=null,H=null,I=null,V=null;this._outputColorSpace=Mn;let K=0,Y=0,it=null,J=-1,et=null,rt=new Ee,L=new Ee,j=null,st=new qt(0),ct=0,Et=e.width,B=e.height,q=1,ot=null,xt=null,lt=new Ee(0,0,Et,B),Tt=new Ee(0,0,Et,B),he=!1,Xt=new ls,ee=!1,se=!1,Vt=new jt,ue=new z,Ve=new Ee,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function je(){return it===null?q:1}let N=i;function Tn(S,P){return e.getContext(S,P)}let _e,A,x,k,X,$,ht,ut,Q,nt,dt,Dt,_t,pt,Nt,kt,$t,D,mt,tt,gt,St,at;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Le,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",ai,!1),N===null){let P="webgl2";if(N=Tn(P,S),N===null)throw Tn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(S){throw e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ai,!1),Gt("WebGLRenderer: "+S.message),S}function Ft(){_e=new p_(N),_e.init(),gt=new ty(N,_e),A=new s_(N,_e,t,gt),x=new jv(N,_e),A.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),H=N.createFramebuffer(),I=N.createFramebuffer(),V=N.createFramebuffer(),k=new x_(N),X=new Ov,$=new Qv(N,_e,x,X,A,gt,k),ht=new d_(C),ut=new v0(N),St=new n_(N,ut),Q=new m_(N,ut,k,St),nt=new v_(N,Q,ut,St,k),D=new __(N,A,$),Nt=new r_(X),dt=new Bv(C,ht,_e,A,St,Nt),Dt=new sy(C,X),_t=new kv,pt=new qv(_e),$t=new e_(C,ht,x,nt,g,l),kt=new $v(C,nt,A),at=new ry(N,k,A,x),mt=new i_(N,_e,k),tt=new g_(N,_e,k),k.programs=dt.programs,C.capabilities=A,C.extensions=_e,C.properties=X,C.renderLists=_t,C.shadowMap=kt,C.state=x,C.info=k}v!==kn&&(w=new M_(v,e.width,e.height,o,s,r));let Pt=new pu(C,N);this.xr=Pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=_e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=_e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(Et,B,!1))},this.getSize=function(S){return S.set(Et,B)},this.setSize=function(S,P,Z=!0){if(Pt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,B=P,e.width=Math.floor(S*q),e.height=Math.floor(P*q),Z===!0&&(e.style.width=S+"px",e.style.height=P+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(Et*q,B*q).floor()},this.setDrawingBufferSize=function(S,P,Z){Et=S,B=P,q=Z,e.width=Math.floor(S*Z),e.height=Math.floor(P*Z),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(v===kn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(lt)},this.setViewport=function(S,P,Z,G){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,P,Z,G),x.viewport(rt.copy(lt).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Tt)},this.setScissor=function(S,P,Z,G){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,P,Z,G),x.scissor(L.copy(Tt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){x.setScissorTest(he=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,Z=!0){let G=0;if(S){let W=!1;if(it!==null){let Mt=it.texture.format;W=m.has(Mt)}if(W){let Mt=it.texture.type,At=p.has(Mt),yt=$t.getClearColor(),Rt=$t.getClearAlpha(),It=yt.r,ne=yt.g,re=yt.b;At?(M[0]=It,M[1]=ne,M[2]=re,M[3]=Rt,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=It,T[1]=ne,T[2]=re,T[3]=Rt,N.clearBufferiv(N.COLOR,0,T))}else G|=N.COLOR_BUFFER_BIT}P&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ai,!1),$t.dispose(),_t.dispose(),pt.dispose(),X.dispose(),ht.dispose(),nt.dispose(),St.dispose(),at.dispose(),dt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Mf),Pt.removeEventListener("sessionend",Sf),As.stop()};function Le(S){S.preventDefault(),Wh("WebGLRenderer: Context Lost."),U=!0}function me(){Wh("WebGLRenderer: Context Restored."),U=!1;let S=k.autoReset,P=kt.enabled,Z=kt.autoUpdate,G=kt.needsUpdate,W=kt.type;Ft(),k.autoReset=S,kt.enabled=P,kt.autoUpdate=Z,kt.needsUpdate=G,kt.type=W}function ai(S){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _i(S){let P=S.target;P.removeEventListener("dispose",_i),Em(P)}function Em(S){wm(S),X.remove(S)}function wm(S){let P=X.get(S).programs;P!==void 0&&(P.forEach(function(Z){dt.releaseProgram(Z)}),S.isShaderMaterial&&dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,Z,G,W,Mt){P===null&&(P=Xe);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=Rm(S,P,Z,G,W);x.setMaterial(G,At);let Rt=Z.index,It=1;if(G.wireframe===!0){if(Rt=Q.getWireframeAttribute(Z),Rt===void 0)return;It=2}let ne=Z.drawRange,re=Z.attributes.position,Ct=ne.start*It,ge=(ne.start+ne.count)*It;Mt!==null&&(Ct=Math.max(Ct,Mt.start*It),ge=Math.min(ge,(Mt.start+Mt.count)*It)),Rt!==null?(Ct=Math.max(Ct,0),ge=Math.min(ge,Rt.count)):re!=null&&(Ct=Math.max(Ct,0),ge=Math.min(ge,re.count));let Qe=ge-Ct;if(Qe<0||Qe===1/0)return;St.setup(W,G,yt,Z,Rt);let Fe,Te=mt;if(Rt!==null&&(Fe=ut.get(Rt),Te=tt,Te.setIndex(Fe)),W.isMesh)G.wireframe===!0?(x.setLineWidth(G.wireframeLinewidth*je()),Te.setMode(N.LINES)):Te.setMode(N.TRIANGLES);else if(W.isLine){let An=G.linewidth;An===void 0&&(An=1),x.setLineWidth(An*je()),W.isLineSegments?Te.setMode(N.LINES):W.isLineLoop?Te.setMode(N.LINE_LOOP):Te.setMode(N.LINE_STRIP)}else W.isPoints?Te.setMode(N.POINTS):W.isSprite&&Te.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let An=W._multiDrawStarts,wt=W._multiDrawCounts,Dn=W._multiDrawCount,fe=Rt?ut.get(Rt).bytesPerElement:1,jn=X.get(G).currentProgram.getUniforms();for(let vi=0;vi<Dn;vi++)jn.setValue(N,"_gl_DrawID",vi),Te.render(An[vi]/fe,wt[vi])}else if(W.isInstancedMesh)Te.renderInstances(Ct,Qe,W.count);else if(Z.isInstancedBufferGeometry){let An=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,An);Te.renderInstances(Ct,Qe,wt)}else Te.render(Ct,Qe)};function yf(S,P,Z,G){O!==null&&S.isNodeMaterial&&O.setObject(G,S),ee===!0&&Nt.setState(S,Z,!1),S.transparent===!0&&S.side===Ze&&S.forceSinglePass===!1?(S.side=Sn,S.needsUpdate=!0,_o(S,P,G),S.side=ps,S.needsUpdate=!0,_o(S,P,G),S.side=Ze):_o(S,P,G)}this.compile=function(S,P,Z=null){Z===null&&(Z=S),O!==null&&O.renderStart(S,P,Z),E=pt.get(Z),E.init(P),_.push(E),Z.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),S!==Z&&S.traverseVisible(function(W){W.isLight&&W.layers.test(P.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),se=this.localClippingEnabled,ee=Nt.init(this.clippingPlanes,se),ee===!0&&Nt.setGlobalState(this.clippingPlanes,P),O!==null&&kt.render(E.state.shadowsArray,Z,P);let G=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){let yt=Mt[At];yf(yt,Z,P,W),G.add(yt)}else yf(Mt,Z,P,W),G.add(Mt)}),E=_.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(S,P,Z=null){let G=this.compile(S,P,Z);return new Promise(W=>{function Mt(){if(G.forEach(function(At){let Rt=X.get(At).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(At)}),G.size===0){W(S);return}setTimeout(Mt,10)}_e.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Hc=null;function Tm(S){Hc&&Hc(S)}function Mf(){As.stop()}function Sf(){As.start()}let As=new hp;As.setAnimationLoop(Tm),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(S){Hc=S,Pt.setAnimationLoop(S),S===null?As.stop():As.start()},Pt.addEventListener("sessionstart",Mf),Pt.addEventListener("sessionend",Sf),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(S,P);let Z=Pt.enabled===!0&&Pt.isPresenting===!0,G=w!==null&&(it===null||Z)&&w.begin(C,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(P),P=Pt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,P,it),E=pt.get(S,_.length),E.init(P),E.state.textureUnits=$.getTextureUnits(),_.push(E),Vt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Xt.setFromProjectionMatrix(Vt,hi,P.reversedDepth),se=this.localClippingEnabled,ee=Nt.init(this.clippingPlanes,se),b=_t.get(S,R.length),b.init(),R.push(b),Pt.enabled===!0&&Pt.isPresenting===!0){let At=C.xr.getDepthSensingMesh();At!==null&&Gc(At,P,-1/0,C.sortObjects)}Gc(S,P,0,C.sortObjects),b.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(ot,xt),Ie=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Ie&&$t.addToRenderList(b,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&Nt.beginShadows();let W=E.state.shadowsArray;if(kt.render(W,S,P),ee===!0&&Nt.endShadows(),(G&&w.hasRenderPass())===!1){let At=b.opaque,yt=b.transmissive;if(E.setupLights(),P.isArrayCamera){let Rt=P.cameras;if(yt.length>0)for(let It=0,ne=Rt.length;It<ne;It++){let re=Rt[It];Ef(At,yt,S,re)}Ie&&$t.render(S);for(let It=0,ne=Rt.length;It<ne;It++){let re=Rt[It];bf(b,S,re,re.viewport)}}else yt.length>0&&Ef(At,yt,S,P),Ie&&$t.render(S),bf(b,S,P)}it!==null&&Y===0&&($.updateMultisampleRenderTarget(it),$.updateRenderTargetMipmap(it)),G&&w.end(C),S.isScene===!0&&S.onAfterRender(C,S,P),St.resetDefaultState(),J=-1,et=null,_.pop(),_.length>0?(E=_[_.length-1],$.setTextureUnits(E.state.textureUnits),ee===!0&&Nt.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?b=R[R.length-1]:b=null,O!==null&&O.renderEnd()};function Gc(S,P,Z,G){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLightProbeGrid)E.pushLightProbeGrid(S);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Xt)){G&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Vt);let At=nt.update(S),yt=S.material;yt.visible&&b.push(S,At,yt,Z,Ve.z,null,P)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Xt))){let At=nt.update(S),yt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ve.copy(At.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Vt)),Array.isArray(yt)){let Rt=At.groups;for(let It=0,ne=Rt.length;It<ne;It++){let re=Rt[It],Ct=yt[re.materialIndex];Ct&&Ct.visible&&b.push(S,At,Ct,Z,Ve.z,re,P)}}else yt.visible&&b.push(S,At,yt,Z,Ve.z,null,P)}}let Mt=S.children;for(let At=0,yt=Mt.length;At<yt;At++)Gc(Mt[At],P,Z,G)}function bf(S,P,Z,G){let{opaque:W,transmissive:Mt,transparent:At}=S;E.setupLightsView(Z),ee===!0&&Nt.setGlobalState(C.clippingPlanes,Z),G&&x.viewport(rt.copy(G)),W.length>0&&xo(W,P,Z),Mt.length>0&&xo(Mt,P,Z),At.length>0&&xo(At,P,Z),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Ef(S,P,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ct=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new sn(1,1,{generateMipmaps:!0,type:Ct?Un:kn,minFilter:fi,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[G.id],At=G.viewport||rt;Mt.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(st),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&$t.render(Z);let ne=C.toneMapping;C.toneMapping=Jn;let re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ee===!0&&Nt.setGlobalState(C.clippingPlanes,G),xo(S,Z,G),$.updateMultisampleRenderTarget(Mt),$.updateRenderTargetMipmap(Mt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ge=0,Qe=P.length;ge<Qe;ge++){let Fe=P[ge],{object:Te,geometry:An,material:wt,group:Dn}=Fe;if(wt.side===Ze&&Te.layers.test(G.layers)){let fe=wt.side;wt.side=Sn,wt.needsUpdate=!0,wf(Te,Z,G,An,wt,Dn),wt.side=fe,wt.needsUpdate=!0,Ct=!0}}Ct===!0&&($.updateMultisampleRenderTarget(Mt),$.updateRenderTargetMipmap(Mt))}C.setRenderTarget(yt,Rt,It),C.setClearColor(st,ct),re!==void 0&&(G.viewport=re),C.toneMapping=ne}function xo(S,P,Z){let G=P.isScene===!0?P.overrideMaterial:null;for(let W=0,Mt=S.length;W<Mt;W++){let At=S[W],{object:yt,geometry:Rt,group:It}=At,ne=At.material;ne.allowOverride===!0&&G!==null&&(ne=G),yt.layers.test(Z.layers)&&wf(yt,P,Z,Rt,ne,It)}}function wf(S,P,Z,G,W,Mt){O!==null&&W.isNodeMaterial&&O.setObject(S,W),S.onBeforeRender(C,P,Z,G,W,Mt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,P,Z,G,S,Mt),W.transparent===!0&&W.side===Ze&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,C.renderBufferDirect(Z,P,G,W,S,Mt),W.side=ps,W.needsUpdate=!0,C.renderBufferDirect(Z,P,G,W,S,Mt),W.side=Ze):C.renderBufferDirect(Z,P,G,W,S,Mt),S.onAfterRender(C,P,Z,G,W,Mt)}function _o(S,P,Z){P.isScene!==!0&&(P=Xe);let G=X.get(S),W=E.state.lights,Mt=E.state.shadowsArray,At=W.state.version,yt=dt.getParameters(S,W.state,Mt,P,Z,E.state.lightProbeGridArray),Rt=dt.getProgramCacheKey(yt),It=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let ne=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=ht.get(S.envMap||G.environment,ne),G.envMapRotation=G.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",_i),It=new Map,G.programs=It);let re=It.get(Rt);if(re!==void 0){if(G.currentProgram===re&&G.lightsStateVersion===At)return Af(S,yt),re}else yt.uniforms=dt.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,Z,yt),S.onBeforeCompile(yt,C),re=dt.acquireProgram(yt,Rt),It.set(Rt,re),G.uniforms=yt.uniforms;let Ct=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=Nt.uniform),Af(S,yt),G.needsLights=Pm(S),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.lightProbe.value=W.state.probe,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=E.state.lightProbeGridArray.length>0,G.currentProgram=re,G.uniformsList=null,re}function Tf(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function Af(S,P){let Z=X.get(S);Z.outputColorSpace=P.outputColorSpace,Z.batching=P.batching,Z.batchingColor=P.batchingColor,Z.instancing=P.instancing,Z.instancingColor=P.instancingColor,Z.instancingMorph=P.instancingMorph,Z.skinning=P.skinning,Z.morphTargets=P.morphTargets,Z.morphNormals=P.morphNormals,Z.morphColors=P.morphColors,Z.morphTargetsCount=P.morphTargetsCount,Z.numClippingPlanes=P.numClippingPlanes,Z.numIntersection=P.numClipIntersection,Z.vertexAlphas=P.vertexAlphas,Z.vertexTangents=P.vertexTangents,Z.toneMapping=P.toneMapping}function Am(S,P){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(P.matrixWorld);for(let Z=0,G=S.length;Z<G;Z++){let W=S[Z];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function Rm(S,P,Z,G,W){P.isScene!==!0&&(P=Xe),$.resetTextureUnits();let Mt=P.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,yt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ce.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=ht.get(G.envMap||At,Rt),ne=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,re=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!Z.morphAttributes.position,ge=!!Z.morphAttributes.normal,Qe=!!Z.morphAttributes.color,Fe=Jn;G.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Fe=C.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,An=Te!==void 0?Te.length:0,wt=X.get(G),Dn=E.state.lights;if(ee===!0&&(se===!0||S!==et)){let De=S===et&&G.id===J;Nt.setState(G,S,De)}let fe=!1;G.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Dn.state.version||wt.outputColorSpace!==yt||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==It||G.fog===!0&&wt.fog!==Mt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Nt.numPlanes||wt.numIntersection!==Nt.numIntersection)||wt.vertexAlphas!==ne||wt.vertexTangents!==re||wt.morphTargets!==Ct||wt.morphNormals!==ge||wt.morphColors!==Qe||wt.toneMapping!==Fe||wt.morphTargetsCount!==An||!!wt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,wt.__version=G.version);let jn=wt.currentProgram;fe===!0&&(jn=_o(G,P,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,jn,wt));let vi=!1,ji=!1,Qs=!1,be=jn.getUniforms(),qe=wt.uniforms;if(x.useProgram(jn.program)&&(vi=!0,ji=!0,Qs=!0),G.id!==J&&(J=G.id,ji=!0),wt.needsLights){let De=Am(E.state.lightProbeGridArray,W);wt.lightProbeGrid!==De&&(wt.lightProbeGrid=De,ji=!0)}if(vi||et!==S){x.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),be.setValue(N,"projectionMatrix",S.projectionMatrix),be.setValue(N,"viewMatrix",S.matrixWorldInverse);let ts=be.map.cameraPosition;ts!==void 0&&ts.setValue(N,ue.setFromMatrixPosition(S.matrixWorld)),A.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),et!==S&&(et=S,ji=!0,Qs=!0)}if(wt.needsLights&&(Dn.state.sunShadowMap.length>0&&be.setValue(N,"sunShadowMap",Dn.state.sunShadowMap,$),Dn.state.directionalShadowMap.length>0&&be.setValue(N,"directionalShadowMap",Dn.state.directionalShadowMap,$),Dn.state.spotShadowMap.length>0&&be.setValue(N,"spotShadowMap",Dn.state.spotShadowMap,$),Dn.state.pointShadowMap.length>0&&be.setValue(N,"pointShadowMap",Dn.state.pointShadowMap,$)),W.isSkinnedMesh){be.setOptional(N,W,"bindMatrix"),be.setOptional(N,W,"bindMatrixInverse");let De=W.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),be.setValue(N,"boneTexture",De.boneTexture,$))}W.isBatchedMesh&&(be.setOptional(N,W,"batchingTexture"),be.setValue(N,"batchingTexture",W._matricesTexture,$),be.setOptional(N,W,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",W._indirectTexture,$),be.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",W._colorsTexture,$));let Qi=Z.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&D.update(W,Z,jn),(ji||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,be.setValue(N,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(qe.envMapIntensity.value=P.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=oy()),ji){if(be.setValue(N,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Cm(qe,Qs),Mt&&G.fog===!0&&Dt.refreshFogUniforms(qe,Mt),Dt.refreshMaterialUniforms(qe,G,q,B,E.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.lightProbeGrid){let De=wt.lightProbeGrid;qe.probesSH.value=De.texture,qe.probesMin.value.copy(De.boundingBox.min),qe.probesMax.value.copy(De.boundingBox.max),qe.probesResolution.value.copy(De.resolution)}Dr.upload(N,Tf(wt),qe,$)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Dr.upload(N,Tf(wt),qe,$),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(N,"center",W.center),be.setValue(N,"modelViewMatrix",W.modelViewMatrix),be.setValue(N,"normalMatrix",W.normalMatrix),be.setValue(N,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let De=G.uniformsGroups;for(let ts=0,tr=De.length;ts<tr;ts++){let Cf=De[ts];at.update(Cf,jn),at.bind(Cf,jn)}}return jn}function Cm(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function Pm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,P,Z){let G=X.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(S.texture).__webglTexture=P,X.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let Z=X.get(S);Z.__webglFramebuffer=P,Z.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,Z=0){it=S,K=P,Y=Z;let G=null,W=!1,Mt=!1;if(S){let yt=X.get(S);if(yt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(S.viewport),L.copy(S.scissor),j=S.scissorTest,x.viewport(rt),x.scissor(L),x.setScissorTest(j),J=-1;return}else if(yt.__webglFramebuffer===void 0)$.setupRenderTarget(S);else if(yt.__hasExternalTextures)$.rebindTextures(S,X.get(S.texture).__webglTexture,X.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ne=S.depthTexture;if(yt.__boundDepthTexture!==ne){if(ne!==null&&X.has(ne)&&(S.width!==ne.image.width||S.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let It=X.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[P])?G=It[P][Z]:G=It[P],W=!0):S.samples>0&&$.useMultisampledRTT(S)===!1?G=X.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[Z]:G=It,rt.copy(S.viewport),L.copy(S.scissor),j=S.scissorTest}else rt.copy(lt).multiplyScalar(q).floor(),L.copy(Tt).multiplyScalar(q).floor(),j=he;if(Z!==0&&(G=H),x.bindFramebuffer(N.FRAMEBUFFER,G)&&x.drawBuffers(S,G),x.viewport(rt),x.scissor(L),x.setScissorTest(j),W){let yt=X.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,yt.__webglTexture,Z)}else if(Mt){let yt=P;for(let Rt=0;Rt<S.textures.length;Rt++){let It=X.get(S.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,It.__webglTexture,Z,yt)}}else if(S!==null&&Z!==0){let yt=X.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,Z)}J=-1};function Rf(S){let P=X.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=A.textureFormatReadable(S.format),P.__typeReadable=A.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,Z,G,W,Mt,At,yt=0){if(!(S&&S.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt){x.bindFramebuffer(N.FRAMEBUFFER,Rt);try{let It=S.textures[yt],ne=It.format,re=It.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Ct=Rf(It);if(Ct.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-G&&Z>=0&&Z<=S.height-W&&N.readPixels(P,Z,G,W,gt.convert(ne),gt.convert(re),Mt)}finally{let It=it!==null?X.get(it).__webglFramebuffer:null;x.bindFramebuffer(N.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,P,Z,G,W,Mt,At,yt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Rt=Rt[At]),Rt)if(P>=0&&P<=S.width-G&&Z>=0&&Z<=S.height-W){x.bindFramebuffer(N.FRAMEBUFFER,Rt);let It=S.textures[yt],ne=It.format,re=It.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let Ct=Rf(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(P,Z,G,W,gt.convert(ne),gt.convert(re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Qe=it!==null?X.get(it).__webglFramebuffer:null;x.bindFramebuffer(N.FRAMEBUFFER,Qe);let Fe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bd(N,Fe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ge),N.deleteSync(Fe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(S.image.width*G),Mt=Math.floor(S.image.height*G),At=P!==null?P.x:0,yt=P!==null?P.y:0;$.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,At,yt,W,Mt),x.unbindTexture()},this.copyTextureToTexture=function(S,P,Z=null,G=null,W=0,Mt=0){let At,yt,Rt,It,ne,re,Ct,ge,Qe,Fe=S.isCompressedTexture?S.mipmaps[Mt]:S.image;if(Z!==null)At=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,ne=Z.min.y,re=Z.isBox3?Z.min.z:0;else{let qe=Math.pow(2,-W);At=Math.floor(Fe.width*qe),yt=Math.floor(Fe.height*qe),S.isDataArrayTexture?Rt=Fe.depth:S.isData3DTexture?Rt=Math.floor(Fe.depth*qe):Rt=1,It=0,ne=0,re=0}G!==null?(Ct=G.x,ge=G.y,Qe=G.z):(Ct=0,ge=0,Qe=0);let Te=gt.convert(P.format),An=gt.convert(P.type),wt;P.isData3DTexture?($.setTexture3D(P,0),wt=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?($.setTexture2DArray(P,0),wt=N.TEXTURE_2D_ARRAY):($.setTexture2D(P,0),wt=N.TEXTURE_2D),x.activeTexture(N.TEXTURE0),x.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),x.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),x.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Dn=x.getParameter(N.UNPACK_ROW_LENGTH),fe=x.getParameter(N.UNPACK_IMAGE_HEIGHT),jn=x.getParameter(N.UNPACK_SKIP_PIXELS),vi=x.getParameter(N.UNPACK_SKIP_ROWS),ji=x.getParameter(N.UNPACK_SKIP_IMAGES);x.pixelStorei(N.UNPACK_ROW_LENGTH,Fe.width),x.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fe.height),x.pixelStorei(N.UNPACK_SKIP_PIXELS,It),x.pixelStorei(N.UNPACK_SKIP_ROWS,ne),x.pixelStorei(N.UNPACK_SKIP_IMAGES,re);let Qs=S.isDataArrayTexture||S.isData3DTexture,be=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let qe=X.get(S),Qi=X.get(P),De=X.get(qe.__renderTarget),ts=X.get(Qi.__renderTarget);x.bindFramebuffer(N.READ_FRAMEBUFFER,De.__webglFramebuffer),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let tr=0;tr<Rt;tr++)Qs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(S).__webglTexture,W,re+tr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(P).__webglTexture,Mt,Qe+tr)),N.blitFramebuffer(It,ne,At,yt,Ct,ge,At,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);x.bindFramebuffer(N.READ_FRAMEBUFFER,null),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||X.has(S)){let qe=X.get(S),Qi=X.get(P);x.bindFramebuffer(N.READ_FRAMEBUFFER,I),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let De=0;De<Rt;De++)Qs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,W,re+De):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,W),be?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qi.__webglTexture,Mt,Qe+De):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qi.__webglTexture,Mt),W!==0?N.blitFramebuffer(It,ne,At,yt,Ct,ge,At,yt,N.COLOR_BUFFER_BIT,N.NEAREST):be?N.copyTexSubImage3D(wt,Mt,Ct,ge,Qe+De,It,ne,At,yt):N.copyTexSubImage2D(wt,Mt,Ct,ge,It,ne,At,yt);x.bindFramebuffer(N.READ_FRAMEBUFFER,null),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else be?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(wt,Mt,Ct,ge,Qe,At,yt,Rt,Te,An,Fe.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,Mt,Ct,ge,Qe,At,yt,Rt,Te,Fe.data):N.texSubImage3D(wt,Mt,Ct,ge,Qe,At,yt,Rt,Te,An,Fe):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Mt,Ct,ge,At,yt,Te,An,Fe.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Mt,Ct,ge,Fe.width,Fe.height,Te,Fe.data):N.texSubImage2D(N.TEXTURE_2D,Mt,Ct,ge,At,yt,Te,An,Fe);x.pixelStorei(N.UNPACK_ROW_LENGTH,Dn),x.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),x.pixelStorei(N.UNPACK_SKIP_PIXELS,jn),x.pixelStorei(N.UNPACK_SKIP_ROWS,vi),x.pixelStorei(N.UNPACK_SKIP_IMAGES,ji),Mt===0&&P.generateMipmaps&&N.generateMipmap(wt),x.unbindTexture()},this.initRenderTarget=function(S){X.get(S).__webglFramebuffer===void 0&&$.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$.setTextureCube(S,0):S.isData3DTexture?$.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$.setTexture2DArray(S,0):$.setTexture2D(S,0),x.unbindTexture()},this.resetState=function(){K=0,Y=0,it=null,x.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function di(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=xp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let g=xp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function xp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ge(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Xa=new z;function ii(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xa.copy(t),Xa[i]=0,Xa.normalize();let c=.5*a/(a+o),h=1-Xa.angleTo(n)/l;return Math.sign(Xa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var qa=class n extends ui{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new z,m=.5/a;for(let p=0,M=0;p<f.length;p+=3,M+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[M+0]=ii(v,c,"z","y",r,i),d[M+1]=1-ii(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[M+0]=1-ii(v,c,"z","y",r,i),d[M+1]=1-ii(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[M+0]=1-ii(v,c,"x","z",r,t),d[M+1]=ii(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[M+0]=1-ii(v,c,"x","z",r,t),d[M+1]=1-ii(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[M+0]=1-ii(v,c,"x","y",r,t),d[M+1]=1-ii(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[M+0]=ii(v,c,"x","y",r,t),d[M+1]=1-ii(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var le=n=>document.getElementById(n),{sin:bt,cos:Ot,abs:ft,min:Wt,max:Zt,PI:Lt,sqrt:na,floor:zt,hypot:Ut,exp:Zs,atan2:gi,sign:On,round:Ln}=Math,Kt=(n,t,e)=>n<t?t:n>e?e:n,oe=(n,t,e)=>n+(t-n)*e,vn=(n,t,e)=>(e=Kt((e-n)/(t-n),0,1),e*e*(3-2*e)),Me=n=>(n=(n+Lt)%(2*Lt),(n<0?n+2*Lt:n)-Lt),Pe=(n,t,e,i)=>oe(n,t,1-Zs(-e*i)),Ya=20,ke=()=>{Ya=Ya+1831565813|0;let n=Math.imul(Ya^Ya>>>15,1|Ya);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},Jt=(n,t)=>n+(t-n)*ke(),fn=n=>n[zt(ke()*n.length)],te=n=>new qt(n),Ke=(n,t,e)=>new z(n,t,e);var Ci=3;var wc=7,qs=Ke(0,.185,-1).normalize(),Ce={pbr:1,normal:1,alpha:1,shadow:1,ibl:1,emissive:1,planar:1,particles:1,clearcoat:1,volumetric:1,bloom:1,blur:1},Or=le("view"),un=new hc({canvas:Or,antialias:!1,powerPreference:"high-performance"});un.shadowMap.enabled=!0;un.shadowMap.type=zs;un.shadowMap.autoUpdate=!1;un.toneMapping=Jn;un.info.autoReset=!1;var Ue=new Ns;Ue.fog=new va(15316108,.0021);var Se=new xn(60,1,.25,2600);function af(n,t,e){let i=new Float32Array(n*n),s=1,r=0;for(let a=0;a<e;a++,t*=2,s*=.5){let o=new Float32Array(t*t).map(()=>ke());for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=c/n*t,f=l/n*t,u=zt(h),d=zt(f),g=vn(0,1,h-u),v=vn(0,1,f-d),m=d%t*t,p=(d+1)%t*t,M=(u+1)%t;i[l*n+c]+=s*oe(oe(o[m+u],o[m+M],g),oe(o[p+u],o[p+M],g),v)}r+=s}return i.map(a=>a/r)}function of(n,t,e){let i=new Uint8Array(n*n*4);for(let r=0;r<n*n;r++){let a=t(r%n,zt(r/n),r);i[r*4]=a[0],i[r*4+1]=a[1],i[r*4+2]=a[2],i[r*4+3]=a[3]??255}let s=new Us(i,n,n);return s.wrapS=s.wrapT=xr,s.magFilter=en,s.minFilter=fi,s.generateMipmaps=!0,s.anisotropy=8,e&&(s.colorSpace=Mn),s.needsUpdate=!0,s}function Ic(n,t,e){return of(n,(i,s)=>{let r=(c,h)=>t[(h+n)%n*n+(c+n)%n],a=(r(i-1,s)-r(i+1,s))*e,o=(r(i,s-1)-r(i,s+1))*e,l=127.5/na(a*a+o*o+1);return[127.5+a*l,127.5+o*l,127.5+l]})}var Vr=256,Op=61,zp=af(Vr,5,4),ia=of(Vr,(n,t,e)=>{let i=zp[e]*255;return[i,i,i]});ia.generateMipmaps=!1;ia.minFilter=en;var kp=(n,t)=>{let e=i=>ft(((i+40)%80+80)%80-40);return[e(n),e(t)]};function jr(n,t){let[e,i]=kp(n,t);if(e>wc&&i>wc||ft(n)>248||ft(t)>248)return 0;let s=o=>(o/Op%1+1)%1*Vr,r=zp[zt(s(t))%Vr*Vr+zt(s(n))%Vr],a=Wt(e,i);return vn(.54,.585,r+.07*vn(4,7,a))}var Vp=(()=>{let t=af(256,8,3),e=new Float32Array(256*256);for(let i=0;i<e.length;i++)e[i]=t[i]*.5;for(let i=0;i<2600;i++){let s=ke()*256,r=ke()*256,a=Jt(1.5,4.2),o=Jt(.2,.6);for(let l=-5;l<=5;l++)for(let c=-5;c<=5;c++){let h=Ut(c,l)/a;if(h<1){let f=(zt(r)+l+256)%256*256+(zt(s)+c+256)%256;e[f]=Zt(e[f],.2+o*na(1-h*h))}}}return e})(),Hp=Ic(256,Vp,2.4),cy=of(256,(n,t,e)=>{let i=58+Vp[e]*62;return[i,i*.98,i*.97]},!0),Gp=(()=>{let t=new Float32Array(16384).fill(9),e=[];for(let i=0;i<260;i++)e.push([ke()*128,ke()*128]);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=99,a=99;for(let o of e){let l=ft(o[0]-s),c=ft(o[1]-i);l=Wt(l,128-l),c=Wt(c,128-c);let h=Ut(l,c);h<r?(a=r,r=h):h<a&&(a=h)}t[i*128+s]=Wt(1,(a-r)*.55)}return Ic(128,t,1.6)})(),hy=Ic(64,(()=>{let n=new Float32Array(4096);for(let t=0;t<64;t++)for(let e=0;e<64;e++)n[t*64+e]=(e+(t<32?t:64-t))%16<4||ft(t-32)<3?0:1;return n})(),2),Wp=Ic(256,af(256,6,5),9),mn={uGold:{value:0},uNight:{value:0},uSun:{value:qs},uMorph:{value:0},uEnv:{value:0},uTime:{value:0},uN:{value:ia}},Xp=new an({uniforms:mn,side:Sn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 uSun; uniform float uMorph,uEnv,uTime,uGold,uNight; uniform sampler2D uN;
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
    gl_FragColor=vec4(c,1.); }`}),Lc=new Ae(new Vi(1,48,32),Xp);Lc.frustumCulled=!1;Lc.renderOrder=-10;Ue.add(Lc);var dc=null,qp=[],Lu=new Ns,uy=new Nr(un);{let n=Xp.clone();n.uniforms={...mn,uEnv:{value:1}},Lu.add(new Ae(Lc.geometry,n));for(let t=0;t<26;t++){let e=t/26*2*Lt,i=ft(Me(e-Lt));if(i<.22)continue;let s=.5+t*7%5*.34,r=new Ae(new ui(.95,s,.3),new Yn);r.position.set(bt(e)*5,s/2-.1,Ot(e)*5),r.lookAt(0,s/2-.1,0),r.userData={lit:i<1.4?.22:.8,neon:te(["#ff2f86","#16d8d0","#ff8a1a","#7a3cff"][t%4])},Lu.add(r),qp.push(r)}}function Yp(){let n=mn.uNight.value,t=mn.uGold.value;for(let i of qp){let s=i.userData.lit*(1-n);i.material.color.setRGB(.62*s,.47*s*(1-.3*t),.42*s*(1-.4*t)).lerp(i.userData.neon,n*.16)}let e=dc;dc=uy.fromScene(Lu,.004,.1,10),Ue.environment=dc.texture,We&&(We.paint.envMap=We.chrome.envMap=dc.texture),e?.dispose()}var We;Yp();Ue.environmentIntensity=.95;var Zp=new Ca(9413816,4864560,0);Ue.add(Zp);var Hr=new Ia(16769720,0,46,.52,.65,1.1);Ue.add(Hr,Hr.target);var En=new La(16758904,5.2);En.castShadow=!0;En.shadow.mapSize.set(2048,2048);En.shadow.bias=-6e-4;En.shadow.normalBias=.06;En.shadow.radius=2;{let n=En.shadow.camera;n.left=n.bottom=-62,n.right=n.top=62,n.near=10,n.far=620}Ue.add(En,En.target);var lf=new sn(512,256,{type:Un,generateMipmaps:!0,minFilter:fi}),Js={uNight:mn.uNight,uLamp:{value:0},tRefl:{value:lf.texture},uReflM:{value:new jt},tPud:{value:ia},tWat:{value:Wp},uTime:mn.uTime,uPlanar:{value:1},uRip:{value:Array.from({length:8},()=>Ke(0,0,-99))}},cf=new Ye({map:cy,normalMap:Hp,normalScale:new Bt(.7,.7),roughness:.93,metalness:0});cf.onBeforeCompile=n=>{Object.assign(n.uniforms,Js),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
  varying vec3 vWp; uniform sampler2D tRefl,tPud,tWat; uniform mat4 uReflM; uniform float uTime,uPlanar,uNight,uLamp; uniform vec3 uRip[8];
  float gPud,gWet; vec2 gTilt;
  float bx(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`).replace("#include <map_fragment>",`#include <map_fragment>
  { vec2 p=vWp.xz; vec2 g=abs(mod(p+40.,80.)-40.); float n=texture2D(tPud,p/${Op}.).r; float big=texture2D(tPud,p/211.).r;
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
  #include <opaque_fragment>`)};var Jp=(n,t,e,i,s,r)=>{let a=new ve;return a.setAttribute("position",new Qt([n,s,t,n,s,i,e,s,i,e,s,t],3)),a.setAttribute("normal",new Qt([0,1,0,0,1,0,0,1,0,0,1,0],3)),a.setAttribute("uv",new Qt([n,t,n,i,e,i,e,t].map(o=>o/r),2)),a.setIndex([0,1,2,0,2,3]),a},Tc=new Ae(Jp(-248,-248,248,248,0,1.7),cf);Tc.receiveShadow=!0;Ue.add(Tc);var so=new Ae((()=>{let n=new cs(760,90,40,12);n.rotateX(-Lt/2),n.translate(0,0,-302);let t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getZ(e);t.setY(e,oe(.12,-1.6,vn(-275,-340,i))+.12*bt(t.getX(e)*.13)*bt(i*.21))}return n.computeVertexNormals(),n})(),new Ye({color:14267530,roughness:.95,normalMap:Hp,normalScale:new Bt(.5,.5)}));so.geometry.attributes.uv.array.forEach((n,t,e)=>e[t]=n*(t%2?22:190));so.receiveShadow=!0;Ue.add(so);var Dc=new Ye({color:744038,roughness:.16,metalness:.1,normalMap:Wp.clone(),normalScale:new Bt(.55,.55)}),Du=new Ae(Jp(-1800,-2300,1800,1300,-.75,17),Dc);Ue.add(Du);var Gr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.s=[],this.i=[]}quad(t,e,i,s,r,a,o,l){let c=this.p.length/3;this.p.push(...t,...e,...i,...s);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(o.r,o.g,o.b),this.s.push(l);this.u.push(...a),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,i,s,r,a,o,l=0,c=0){let h=t-s/2,f=t+s/2,u=i-a/2,d=i+a/2,g=e+r;this.quad([h,e,d],[f,e,d],[f,g,d],[h,g,d],[0,0,1],[0,e,s,e,s,g,0,g],o,l),this.quad([f,e,u],[h,e,u],[h,g,u],[f,g,u],[0,0,-1],[0,e,s,e,s,g,0,g],o,l),this.quad([f,e,d],[f,e,u],[f,g,u],[f,g,d],[1,0,0],[0,e,a,e,a,g,0,g],o,l),this.quad([h,e,u],[h,e,d],[h,g,d],[h,g,u],[-1,0,0],[0,e,a,e,a,g,0,g],o,l),this.quad([h,g,d],[f,g,d],[f,g,u],[h,g,u],[0,1,0],[h,d,f,d,f,u,h,u],o,c)}cyl(t,e,i,s,r,a,o=0,l=20,c=0,h=2*Lt){let f=0;for(let u=0;u<l;u++){let d=oe(c,h,u/l),g=oe(c,h,(u+1)/l),v=(d+g)/2,m=s*(g-d),p=(M,T)=>[t+bt(M)*s,T,i+Ot(M)*s];this.quad(p(d,e),p(g,e),p(g,e+r),p(d,e+r),[bt(v),0,Ot(v)],[f,e,f+m,e,f+m,e+r,f,e+r],a,o),this.quad([t,e+r,i],p(d,e+r),p(g,e+r),[t,e+r,i],[0,1,0],[0,0,0,0,0,0,0,0],a,0),f+=m}}build(){let t=new ve,e=(i,s)=>new Qt(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aS",e(this.s,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},Kp={uNight:mn.uNight,uLamp:Js.uLamp,tPud:{value:ia},uEmi:{value:1}},$p=new Ye({vertexColors:!0,roughness:.85,metalness:0});$p.onBeforeCompile=n=>{Object.assign(n.uniforms,Kp),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
    diffuseColor.rgb=col; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRo;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMe;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gEm*uEmi;")};var Nu=["#f2c9b8","#f6e0b5","#bfe0d3","#f3b7b0","#cfe3ea","#f5ead8","#e8c3d2","#ffd9a0","#a9d5cf"].map(te),_p=["#9fc4cc","#a8bfc9","#c9b7a2","#8fb9b4","#b8c8d8"].map(te),Je=te("#f2ece0"),vc=te("#b9ada0"),fy=te("#5f8a3a"),vp=te("#8d8a86"),dy=te("#2a2c30"),Ac=[],yc=new Map;function hf(n,t,e,i,s=20){let r={x0:n-e/2,x1:n+e/2,z0:t-i/2,z1:t+i/2,h:s};Ac.push(r);for(let a=zt(r.x0/20);a<=zt(r.x1/20);a++)for(let o=zt(r.z0/20);o<=zt(r.z1/20);o++){let l=a*1e3+o;yc.has(l)?yc.get(l).push(r):yc.set(l,[r])}}var py=[],Rc=(n,t)=>yc.get(zt(n/20)*1e3+zt(t/20))||py,Nc=[],Yr=[],ro=[],Uu=[];function Za(n,t,e,i,s,r,a){let o=fn(Nu),l=fn(Nu);hf(t,e,i,s,r);let c=.15;if(a==="tower"){let h=fn(_p),f=9;n.box(t,c,e,i,f,s,Je,4),n.box(t,c+f,e,i+.8,.7,s+.8,Je);let u=i*.8,d=s*.8;if(ke()<.4){n.cyl(t,c+f,e,Wt(u,d)*.52,r-f,h,1,28);for(let v=f+12;v<r;v+=14)n.cyl(t,v,e,Wt(u,d)*.54,.5,Je,0,28);n.cyl(t,r,e,Wt(u,d)*.36,4,Je,0,20)}else{n.box(t,c+f,e,u,r-f,d,h,1);for(let v of[-1,1])for(let m of[-1,1])n.box(t+v*u/2,c+f,e+m*d/2,1.3,r-f+2.5,1.3,Je);if(ke()<.6)for(let v=f+6;v<r-2;v+=3.6)n.box(t,v,e+d/2+.7,u*.62,.22,1.5,Je);n.box(t,r,e,u*.5,5,d*.5,vp),n.box(t,r+5,e,.3,9,.3,dy)}}else if(a==="deco"){n.box(t,c,e,i,4.2,s,o,4),n.box(t,c+4.2,e,i,r-4.2,s,o,2);let f=t+(i/2-3)*(t<0?1:-1);n.box(f,c,e+s/2+.3,4.2,r+4.5,1.4,Je);for(let u=-1;u<=1;u++)n.box(f+u*1.2,c+4.2,e+s/2+1.1,.28,r+1.6,.5,l);for(let u=4.2+3.3+c;u<r;u+=3.3)n.box(t,u-1.05,e+s/2+.35,i*.98,.16,.8,Je),n.box(t,u-1.05,e-s/2-.35,i*.98,.16,.8,Je),n.box(t+i/2+.35,u-1.05,e,.8,.16,s*.98,Je),n.box(t-i/2-.35,u-1.05,e,.8,.16,s*.98,Je);n.box(t,r,e,i+.5,.9,s+.5,Je),n.box(t,r+.9,e,i*.4,2.6,s*.4,o)}else{let f=ke()<.75;if(n.box(t,c,e,i,4.2,s,f?Je:o,f?4:3),n.box(t,c+4.2,e,i,r-4.2,s,o,3),n.box(t,r,e,i+.4,.7,s+.4,Je),f&&(n.box(t,3.3,e+s/2+.8,i*.9,.16,1.8,l,7,7),n.box(t,3.3,e-s/2-.8,i*.9,.16,1.8,l,7,7),n.box(t+i/2+.8,3.3,e,1.8,.16,s*.9,l,7,7),n.box(t-i/2-.8,3.3,e,1.8,.16,s*.9,l,7,7)),r>9)for(let u=4.2+3.2;u<r-1;u+=3.2)for(let d=-1;d<=1;d++)n.box(t+d*i*.3,u,e+s/2+.7,2.6,.16,1.4,Je),n.box(t+d*i*.3,u+.16,e+s/2+1.35,2.6,.9,.06,_p[0])}for(let h=0;h<3;h++)a!=="tower"&&n.box(t+Jt(-.3,.3)*i,r+.6,e+Jt(-.3,.3)*s,Jt(1,2.4),Jt(.8,1.6),Jt(1,2.4),vp)}var uf=[new Gr,new Gr,new Gr,new Gr],ff=[];for(let n=-3;n<3;n++)for(let t=-3;t<3;t++){let e=n*80+40,i=t*80+40,s=uf[(n>=0?1:0)+(t>=0?2:0)];s.box(e,0,i,66,.15,66,vc,5,5);let r=n===-1||n===0;if(n===-2&&t===0||n===1&&t===-2||n===2&&t===2){ff.push([e,i]),s.box(e,.15,i,52,.06,52,fy,6,6),s.box(e,.21,i,52,.03,4,vc,5,5),s.box(e,.21,i,4,.035,52,vc,5,5),s.cyl(e,.2,i,6,.7,Je,0,28),s.cyl(e,.9,i,5.4,.02,te("#2f8f93"),0,28),s.cyl(e,.9,i,.8,2.6,Je,0,12),hf(e,i,10,10,1);for(let o=0;o<14;o++){let l=o/14*2*Lt,c=Jt(12,23);Yr.push([e+Ot(l)*c,i+bt(l)*c,Jt(.8,1.15)])}}else if(r&&t<1){let o=n?-1:1;Za(s,e+o*-14,i-14,25,25,Jt(52,88),"tower"),Za(s,e+o*-14,i+14,25,25,Jt(34,62),"tower"),Za(s,e+o*14,i-14,24,25,Jt(12,24),"deco"),Za(s,e+o*14,i+14,24,25,Jt(10,22),"apt")}else for(let o of[-1,1])for(let l of[-1,1]){let c=ke();Za(s,e+o*14,i+l*14,Jt(21,25.5),Jt(21,25.5),t===-3?Jt(14,27):c<.12?Jt(30,46):Jt(8.5,20),c<.12?"tower":c<.6?"deco":"apt")}let a=r?[-24,-8,8,24]:[-18,18];for(let o of a)for(let l of[-1,1])Yr.push([e+l*31.4,i+o,Jt(.85,1.2)]),ft(o)>12&&Yr.push([e+o,i+l*31.4,Jt(.8,1.05)]);for(let o of[-1,1])ro.push([e+o*32,i,o>0?0:Lt])}{let n=uf[0];for(let[t,e,i,s]of[[0,253,516,12],[253,0,12,494],[-253,0,12,494],[0,-253,516,12]])n.box(t,-2,e,i,2.15,s,vc,5,5);for(let[t,e,i,s]of[[0,258.6,518,.7],[258.6,0,.7,518],[-258.6,0,.7,518]])n.box(t,-2,e,i,3,s,Je);for(let t=-240;t<=240;t+=20)ft(t)>10&&Yr.push([t+Jt(-2,2),-256+Jt(-3,0),Jt(1,1.35)]),ft(t)>14&&Yr.push([t+9,-266-Jt(0,6),Jt(.8,1.2)]);for(let t of[-120,44,170]){let e=fn(Nu);for(let i of[-1.4,1.4])for(let s of[-1.4,1.4])n.box(t+i,-.5,-284+s,.25,2.7,.25,Je);n.box(t,2.1,-284,4.2,.2,4.2,Je),n.box(t,2.3,-284.3,2.8,2.3,2.8,e,7),n.box(t,4.6,-284,4.2,.25,4.2,Je),hf(t,-284,3.2,3.2,5)}for(let t=0;t<46;t++)Uu.push([Jt(-230,230),Jt(-298,-270),Jt(0,6),fn(["#ff5a4a","#ff9a2a","#1fa3a0","#ffd24a","#ff7f9a"])])}var Jb=uf.map(n=>{let t=new Ae(n.build(),$p);return t.castShadow=t.receiveShadow=!0,Ue.add(t),t}),js=(n,t=0,e=0,i=0,s=0,r=0,a=0)=>(n=n.index?n.toNonIndexed():n,(s||r||a)&&n.applyMatrix4(new jt().makeRotationFromEuler(new ti(s,r,a))),n.translate(t,e,i),n),In=(n,t,e,...i)=>js(new ui(n,t,e),...i),ye=(n,t,e,i,...s)=>js(new qa(n,t,e,2,i),...s),mi=(n,t,e,i,...s)=>js(new ki(n,t,e,i),...s),Fu,Bu;{let n=["HOTEL CORALINE","THE TANGERINE","PELICAN CLUB","SOL Y SAL","GUAVA ROOM","CAF\xC9 MAREA","BAY RECORDS","CITRUS & CO"],t=["#ff4f64","#ff9a2a","#2fd6cf","#ffd45a","#ff6fae","#6fe0a8","#5ab8ff","#ff7a1a"],e=document.createElement("canvas");e.width=512,e.height=1024;let i=e.getContext("2d");i.fillStyle="#120f14",i.fillRect(0,0,512,1024),i.textAlign="center",i.textBaseline="middle",n.forEach((h,f)=>{i.strokeStyle=t[f],i.lineWidth=6,i.strokeRect(12,f*128+12,488,104),i.fillStyle=t[f];let u=58;do i.font=`italic 700 ${u--}px Georgia,serif`;while(i.measureText(h).width>440);i.fillText(h,256,f*128+67)});let s=new Fs(e);s.colorSpace=Mn,s.anisotropy=8;let r=[],a=0;for(let h of Ac){if(h.h<8||h.h>60||ke()<.2)continue;let f=new cs(9,2.25),u=f.attributes.uv,d=a++%8;for(let m=0;m<4;m++)u.setY(m,1-(d+1-u.getY(m))/8);let g=(h.x0+h.x1)/2;if(zt(ke()*2))f.translate(g,5.9,h.z1+2.3);else{let m=((g+40)%80+80)%80>40?1:-1,p=m>0?h.x0-1.4:h.x1+1.4;f.rotateY(m>0?-Lt/2:Lt/2),f.translate(p,5.9,(h.z0+h.z1)/2)}r.push(f)}Ou=new Ye({map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:1.7,roughness:.4,side:Ze});let o=new Ae(di(r),Ou);Ue.add(o);let l=[],c=["#ff1f6e","#12d6cc","#ff7a12","#8a3dff","#2f8bff","#ff3bd0"].map(te);for(let h of Ac){if(h.h<8)continue;let f=fn(c),u=fn(c),d=h.x1-h.x0,g=h.z1-h.z0,v=(h.x0+h.x1)/2,m=(h.z0+h.z1)/2,p=(T,y)=>{let b=T.attributes.position.count,E=new Float32Array(b*3);for(let R=0;R<b;R++)E.set([y.r,y.g,y.b],R*3);T.setAttribute("color",new Ge(E,3)),l.push(T)};for(let T of[4.42])p(In(d*.96,.09,.09,v,T,h.z1+.5),f),p(In(d*.96,.09,.09,v,T,h.z0-.5),f),p(In(.09,.09,g*.96,h.x1+.5,T,m),f),p(In(.09,.09,g*.96,h.x0-.5,T,m),f);let M=Wt(h.h,24)-5;for(let T of[h.x0-.12,h.x1+.12])for(let y of[h.z0-.12,h.z1+.12])ke()<.6&&p(In(.1,M,.1,T,5+M/2,y),u)}Fu=new Yn({vertexColors:!0}),Ue.add(new Ae(di(l),Fu))}var Ou,my={uTime:mn.uTime},jp=(()=>{let n=document.createElement("canvas");n.width=128,n.height=512;let t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,512),t.strokeStyle="#fff",t.lineCap="round",t.lineWidth=6,t.beginPath(),t.moveTo(64,512),t.lineTo(64,6),t.stroke();for(let i=500;i>8;i-=11){let s=62*na(bt(Kt((512-i)/512,.03,.985)*Lt));for(let r of[-1,1])t.lineWidth=6.2,t.beginPath(),t.moveTo(64,i),t.quadraticCurveTo(64+r*s*.6,i-14,64+r*s,i-40+ke()*8),t.stroke()}let e=new Fs(n);return e.anisotropy=8,e})(),Zr=new Ye({color:8364101,vertexColors:!0,roughness:.55,side:Ze,alphaMap:jp,alphaTest:.38,emissive:2898438,emissiveIntensity:.8}),gy=n=>{n.onBeforeCompile=t=>{t.uniforms.uTime=my.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float ph=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4; float r=length(position.xz); transformed.y+=sin(uTime*1.6+ph+position.x*1.3)*.07*r; transformed.x+=sin(uTime*.9+ph)*.05*r; }`)}};gy(Zr);var xy=(()=>{let n=[],t=[],e=[],i=[];for(let o=0;o<13;o++){let l=o/13*2*Lt+Jt(-.15,.15),c=Jt(2.7,3.5),h=o%2?.95:.35,f=Jt(1.7,2.3),u=n.length/3,d=Ot(l),g=bt(l);for(let v=0;v<=6;v++){let m=v/6,p=c*(m-.12*m*m),M=h*m*1.7-f*m*m*1.25,T=.62*(1-.25*m),y=.55+.5*m;for(let b of[-1,0,1])n.push(d*p-g*b*T,M-ft(b)*T*.5,g*p+d*b*T),t.push((b+1)/2,m),e.push(y,y,y*.8);if(v<6){let b=u+v*3;for(let E of[0,1])i.push(b+E,b+E+1,b+E+4,b+E,b+E+4,b+E+3)}}}let a=new ve;return a.setAttribute("position",new Qt(n,3)),a.setAttribute("uv",new Qt(t,2)),a.setAttribute("color",new Qt(e,3)),a.setIndex(i),a.computeVertexNormals(),a})(),_y=(()=>{let n=new ki(.13,.23,7.6,8,10,!0);n.translate(0,3.8,0);let t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e),s=1+(Ln(i/.76)%2?.1:-.04),r=.9*(i/7.6)**2;t.setXYZ(e,t.getX(e)*s+r,i,t.getZ(e)*s)}return n.computeVertexNormals(),n})(),vy=new Ye({color:10125415,roughness:.9}),ys=new jt,Oe=new qn,$i=Ke(0,1,0),we=Ke(),dn=Ke(),xi=Ke(),Wr=new ti,Qp={};Yr.forEach(n=>(Qp[(n[0]>0?1:0)+(n[1]>0?2:n[1]<-245?4:0)]??=[]).push(n));var yy=[];for(let n of Object.values(Qp)){let t=new os(_y,vy,n.length),e=new os(xy,Zr,n.length);n.forEach(([i,s,r],a)=>{Oe.setFromAxisAngle($i,ke()*2*Lt),dn.set(r,r,r),t.setMatrixAt(a,ys.compose(we.set(i,0,s),Oe,dn)),xi.set(.9*r,7.55*r,0).applyQuaternion(Oe),e.setMatrixAt(a,ys.compose(we.add(xi),Oe,dn)),ft(s)<262&&Nc.push([i,s,.24])}),t.castShadow=e.castShadow=!0,t.receiveShadow=e.receiveShadow=!0,t.computeBoundingSphere(),e.computeBoundingSphere(),Ue.add(t,e),yy.push(e)}var Fn=(n,t,e,i=!0)=>{let s=new os(n,t,e);return s.castShadow=i,s.receiveShadow=!0,s.frustumCulled=!1,Ue.add(s),s},My=new Ye({color:4157296,roughness:.45,metalness:.7});{let n=di([mi(.06,.1,6.5,8,0,3.25,0),In(1.8,.08,.1,.9,6.4,0),In(.7,.1,.25,1.7,6.33,0),mi(.16,.2,.5,8,0,.3,0)]),t=Fn(n,My,ro.length);ro.forEach(([e,i,s],r)=>{t.setMatrixAt(r,ys.compose(we.set(e,0,i),Oe.setFromAxisAngle($i,s),dn.set(1,1,1))),Nc.push([e,i,.15])}),t.frustumCulled=!0,t.computeBoundingSphere()}{let n=di([js(new Aa(1.5,.6,10),0,2.2,0),mi(.04,.04,2.4,6,0,1,0),ye(.7,.08,1.9,.03,1.3,.25,0)]),t=Fn(n,new Ye({roughness:.8,side:Ze}),Uu.length);t.frustumCulled=!0,Uu.forEach(([e,i,s,r],a)=>{t.setMatrixAt(a,ys.compose(we.set(e,oe(.12,-1.6,vn(-275,-340,i)),i),Oe.setFromAxisAngle($i,s),dn.set(1,1,1))),t.setColorAt(a,te(r))}),t.computeBoundingSphere()}{Bu=new Yn({color:0});let n=Fn(In(.62,.05,.2,1.7,6.26,0),Bu,ro.length,!1);ro.forEach(([t,e,i],s)=>n.setMatrixAt(s,ys.compose(we.set(t,0,e),Oe.setFromAxisAngle($i,i),dn.set(1,1,1)))),n.frustumCulled=!0,n.computeBoundingSphere()}var po=[];for(let n=-3;n<=3;n++)for(let t=-3;t<=3;t++)for(let e=0;e<4;e++){let i=[1,0,-1,0][e],s=[0,1,0,-1][e];ft(n-i)>3||ft(t-s)>3||ft(n)===3&&ft(t)===3||po.push({x:n*80-s*7.9+i*7.6,z:t*80+i*7.9+s*7.6,axis:e%2,h:gi(-i,-s)})}var Sy=Fn(di([mi(.07,.09,5.4,8,0,2.7,0),In(4.6,.1,.1,2.2,5.3,0),In(.42,1.25,.3,4.2,5.1,0)]),new Ye({color:2371631,roughness:.6,metalness:.3}),po.length),zu=Fn(js(new Ta(.14,14),0,0,.16),new Yn({toneMapped:!1}),po.length*3,!1);po.forEach((n,t)=>{Oe.setFromAxisAngle($i,n.h),Sy.setMatrixAt(t,ys.compose(we.set(n.x,0,n.z),Oe,dn.set(1,1,1))),Nc.push([n.x,n.z,.15]);for(let e=0;e<3;e++)xi.set(4.2,5.5-e*.4,0).applyQuaternion(Oe),zu.setMatrixAt(t*3+e,ys.compose(we.set(n.x,0,n.z).add(xi),Oe,dn))});var yp=-1,Mc=(n,t)=>{t%=18;let e=t<7?2:t<9?1:0,i=t>=9&&t<16?2:t>=16?1:0;return n?e:i},by=[[te("#ff2208").multiplyScalar(5),0],[te("#ff9a08").multiplyScalar(4),1],[te("#12ff8a").multiplyScalar(2.6),2]],tm=te("#101010");function ku(n){let t=Mc(0,n)*3+Mc(1,n)+Ce.emissive*10;t!==yp&&(yp=t,po.forEach((e,i)=>{let s=Mc(e.axis,n);for(let r=0;r<3;r++)zu.setColorAt(i*3+r,Ce.emissive&&s===r?by[r][0]:tm)}),zu.instanceColor.needsUpdate=!0)}var pc=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[i,s]=n[e-1],[r,a]=n[e],o=(t-i)/(r-i);return oe(s,a,o*o*(3-2*o))}return n[n.length-1][1]},ri=[{name:"Solana Roadster",L:4.35,W:.93,sill:.2,wb:1.3,wr:.335,deck:[[-1,.66],[-.9,.8],[-.55,.86],[-.2,.8],[.18,.82],[.5,.81],[.74,.755],[.9,.64],[1,.5]],flare:.055,open:[-.95,.52],top:58,acc:15},{name:"Marlin Sedan",L:4.7,W:.92,sill:.24,wb:1.42,wr:.34,deck:[[-1,.74],[-.93,.92],[-.5,.95],[.3,.92],[.55,.88],[.92,.74],[1,.62]],flare:.02,cab:{zf:1.05,rf:.25,rr:-1,zr:-1.75,H:1.42,bw:.82,rw:.62},top:45,acc:9.5},{name:"Pelican Wagon",L:4.75,W:.97,sill:.3,wb:1.42,wr:.385,deck:[[-1,.82],[-.95,1.06],[.2,1.06],[.5,1.04],[.92,.92],[1,.76]],flare:.035,cab:{zf:1.02,rf:.38,rr:-1.95,zr:-2.2,H:1.78,bw:.88,rw:.74},top:42,acc:8.5},{name:"Patrol Cruiser",L:4.7,W:.92,sill:.24,wb:1.42,wr:.34,deck:[[-1,.74],[-.93,.92],[-.5,.95],[.3,.92],[.55,.88],[.92,.74],[1,.62]],flare:.02,cab:{zf:1.05,rf:.25,rr:-1,zr:-1.75,H:1.42,bw:.82,rw:.62},top:50,acc:11,patrol:1},{name:"Tamarind GT",L:4.5,W:.97,sill:.19,wb:1.36,wr:.35,deck:[[-1,.72],[-.92,.9],[-.5,.93],[.1,.86],[.45,.82],[.74,.74],[.9,.62],[1,.48]],flare:.06,cab:{zf:.82,rf:.02,rr:-.62,zr:-1.72,H:1.25,bw:.8,rw:.58,yb:.86},top:62,acc:16.5,wing:1},{name:"Mangrove Pickup",L:5,W:.99,sill:.36,wb:1.55,wr:.41,deck:[[-1,1.02],[-.96,1.08],[.2,1.08],[.5,1.08],[.9,1],[1,.84]],flare:.045,cab:{zf:1.12,rf:.62,rr:-.32,zr:-.5,H:1.82,bw:.88,rw:.74},top:43,acc:10,bed:1}];function em(n,t){n.computeBoundingBox();let e=n.boundingBox,i=e.getCenter(Ke()),s=e.getSize(Ke()).multiplyScalar(.5),r=n.attributes.position,a=r.count,o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a).fill(t);s.x=Zt(s.x,.03),s.y=Zt(s.y,.03),s.z=Zt(s.z,.03);for(let h=0;h<a;h+=3){let f=0,u=0,d=0;for(let m=0;m<3;m++)f+=(r.getX(h+m)-i.x)/s.x,u+=(r.getY(h+m)-i.y)/s.y,d+=(r.getZ(h+m)-i.z)/s.z;let g=ft(f)>=ft(u)&&ft(f)>=ft(d)?0:ft(u)>=ft(d)?1:2,v=On([f,u,d][g])||1;for(let m=0;m<3;m++){let p=h+m,M=[(r.getX(p)-i.x)/s.x,(r.getY(p)-i.y)/s.y,(r.getZ(p)-i.z)/s.z],T=Zt(ft(M[0]),ft(M[1]),ft(M[2]),.001),y=M.map(b=>b/T);y[g]=v,o[p*3]=i.x+y[0]*s.x,o[p*3+1]=i.y+y[1]*s.y,o[p*3+2]=i.z+y[2]*s.z,l[p*3+g]=v}}return n.setAttribute("aBox",new Ge(o,3)),n.setAttribute("aBoxN",new Ge(l,3)),n.setAttribute("aPart",new Ge(c,1)),n}var Ey=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aBox,aBoxN; attribute float aPart,aKit; varying vec3 vLoc;
float kitK(){ return clamp((aKit-aPart*.62)/.38,0.,1.); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=mix(aBoxN,objectNormal,smoothstep(.55,.95,kitK()));`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc=position; { float k=kitK(); float f=1.-smoothstep(0.,.5,k); transformed=mix(aBox,position,smoothstep(.55,.95,k)); float a=aPart*47.; transformed+=vec3(sin(a)*5.,4.+3.*fract(a),cos(a)*5.)*f*f; if(aKit<.999&&k<=0.) transformed=vec3(0.,-60.,0.); }`)},Uc=(n,t)=>(n.onBeforeCompile=e=>{Ey(e),t&&t(e)},n.customProgramCacheKey=()=>"kit"+(t?"P":""),n),wy=Uc(new br({side:Ze}));function Ty(n){let t=[],e=[],i=[],s=[],r=[],a=[],o=[],l=[],c=n.L/2,h=new Set;for(let L=0;L<=44;L++)h.add(Ln((-c+n.L*L/44)*1e3)/1e3);let f=n.wr+.055;for(let L of[-n.wb,n.wb])for(let j=0;j<=14;j++)h.add(Ln((L-Ot(j/14*Lt)*f)*1e3)/1e3);for(let L of[-n.wb,n.wb])for(let j of[-1,1])h.add(L+j*(f+.004));n.open&&n.open.forEach(L=>{h.add(L)}),[.985,.955,.9].forEach(L=>{h.add(c*L),h.add(-c*L)});let u=[...h].sort((L,j)=>L-j),d=[],g=[],v=[],m=8,p=23,M=9,T=[[0,.945],[.16,.985],[.5,1.012],[.74,1],[.86,.985],[1,.95]],y=L=>{let j=L/c,st=Zt(0,(ft(j)-.84)/.16),ct=0;for(let Et of[-n.wb,n.wb])ct+=Zs(-((L-Et)**2)/.16);return{e:st,fl:ct,yd:pc(n.deck,j),w:n.W*(1-.05*j*j)*(1-.06*st*st-.13*st**5),sill:n.sill+.07*st*st}},b=L=>{let j=y(L);return j.yd-.07+n.flare*j.fl*.6},E=(L,j)=>{let st=y(L),ct=Kt((j-st.sill)/(b(L)-st.sill),0,1);return(st.w+n.flare*st.fl*.7)*pc(T,ct)},R=(L,j)=>{let st=y(L),ct=n.flare*st.fl;return[[(st.w+ct*.7)*.9,b(L)+.045],[st.w*.76,st.yd+.012+ct*.4],[st.w*.4,st.yd+.035],[0,st.yd+.045]][j]};for(let L of u){let st=y(L).sill;for(let B of[-n.wb,n.wb]){let q=ft(L-B);q<f&&(st=Zt(st,n.wr+na(Zt(0,f*f-q*q))))}let ct=b(L);st=Wt(st,ct-.05);let Et=[];for(let B=0;B<m;B++){let q=oe(st,ct,B/(m-1)),ot=.012,xt=Ke(1,-(E(L,Wt(ct,q+ot))-E(L,q-ot))/(2*ot),-(E(L+ot,q)-E(L-ot,q))/(2*ot));B===m-1&&(xt.y+=.55),Et.push([E(L,q),q,xt.normalize()])}for(let B=0;B<4;B++){let q=R(L,B),ot=B?R(L,B-1):[E(L,ct),ct],xt=B<3?R(L,B+1):[-R(L,2)[0],R(L,2)[1]],lt=R(L+.02,B),Tt=R(L-.02,B),he=Ke(xt[0]-ot[0],xt[1]-ot[1],0).cross(Ke(lt[0]-Tt[0],lt[1]-Tt[1],.04)).normalize();he.y<0&&he.negate(),Et.push([q[0],q[1],he])}for(let B=0;B<p;B++){let q=B<12?B:22-B,ot=B<12?1:-1,xt=Et[q];d.push(xt[0]*ot,xt[1],L),g.push(xt[2].x*ot,xt[2].y,xt[2].z)}}let _=Array.from({length:6},()=>[]);for(let L=0;L<u.length-1;L++)for(let j=0;j<p-1;j++){if(n.open&&u[L]>=n.open[0]-.001&&u[L+1]<=n.open[1]+.001&&j>=M&&j<=12)continue;let st=L*p+j;_[Kt(zt((u[L]/c+1)*3),0,5)].push(st,st+1,st+p,st+1,st+p+1,st+p)}let w,C=(L,j)=>new Qt(L,j);for(let L of _){let j=[],st=[];for(let ct of L)j.push(d[ct*3],d[ct*3+1],d[ct*3+2]),st.push(g[ct*3],g[ct*3+1],g[ct*3+2]);w=new ve,w.setAttribute("position",C(j,3)),w.setAttribute("normal",C(st,3)),w.setAttribute("uv",C(new Float32Array(j.length/3*2),2)),t.push(w)}for(let[L,j]of[[0,-1],[u.length-1,1]]){let st=[],ct=[],Et=u[L],B=ot=>d.slice((L*p+ot)*3,(L*p+ot)*3+3),q=[0,.5,Et+j*.035];for(let ot=0;ot<p;ot++){let xt=B(ot),lt=B((ot+1)%p);j>0?st.push(...xt,...lt,...q):st.push(...lt,...xt,...q);for(let Tt of j>0?[xt,lt,q]:[lt,xt,q]){let he=Ke(Tt[0]*.5,(Tt[1]-.5)*.8,j).normalize();ct.push(he.x,he.y,he.z)}}w=new ve,w.setAttribute("position",C(st,3)),w.setAttribute("normal",C(ct,3)),w.setAttribute("uv",C(new Float32Array(st.length/3*2),2)),t.push(w)}let U=(L,j)=>{for(let st of[-1,1]){let ct=[];for(let B=0;B<L.length-1;B++){let[q,ot]=L[B],[xt,lt]=L[B+1],Tt=Ut(xt-q,lt-ot),he=-(lt-ot)/Tt*j,Xt=(xt-q)/Tt*j,ee=(Xe,Ie)=>[st*(E(Xe,Ie)+.004),Ie,Xe],se=ee(q-he,ot-Xt),Vt=ee(q+he,ot+Xt),ue=ee(xt+he,lt+Xt),Ve=ee(xt-he,lt-Xt);st>0?ct.push(...se,...Vt,...ue,...se,...ue,...Ve):ct.push(...se,...ue,...Vt,...se,...Ve,...ue)}let Et=new ve;Et.setAttribute("position",C(ct,3)),Et.computeVertexNormals(),Et.setAttribute("uv",C(new Float32Array(ct.length/3*2),2)),e.push(Et)}},O=L=>U(Array.from({length:8},(j,st)=>[L,oe(n.sill+.1,b(L),st/7)]),.005),H=n.open?.5:Wt(.86,n.cab.zf-.16),I=n.open||n.wing||n.bed?n.open?-.62:n.bed?-.42:-.55:-.32;O(H),O(I),!n.open&&!n.wing&&!n.bed&&O(-.98+.04),U([[-n.wb+f+.03,n.sill+.045],[n.wb-f-.03,n.sill+.045]].flatMap((L,j,st)=>j?[L]:Array.from({length:8},(ct,Et)=>[oe(L[0],st[1][0],Et/8),L[1]])),.045);for(let L of[-n.wb,n.wb])U(Array.from({length:15},(j,st)=>[L-Ot(st/14*Lt)*(f+.012),n.wr+bt(st/14*Lt)*(f+.012)]),n.bed?.03:.011);if(n.wing){t.push(ye(1.5,.035,.26,.015,0,1.13,-c+.18,.1));for(let L of[-1,1])e.push(In(.03,.22,.14,L*.52,1,-c+.2));e.push(ye(n.W*1.72,.03,.3,.012,0,n.sill,c-.05))}if(n.bed){e.push(In(1.42,.02,1.72,0,1.135,-1.44));for(let L of[-1,1])e.push(ye(.07,.07,1.8,.03,L*.82,1.17,-1.42));s.push(mi(.035,.035,1.5,8,0,1.62,-.66,0,0,Lt/2));for(let L of[-1,1])s.push(mi(.03,.03,.5,8,L*.74,1.38,-.66))}if(n.name==="Pelican Wagon")for(let L of[-1,1])s.push(ye(.035,.035,2,.015,L*.6,1.86,-.8));let V=pc(n.deck,1),K=pc(n.deck,-1),Y=n.W;e.push(In(Y*1.72,.1,n.L*.93,0,n.sill+.02,0));for(let L of[-n.wb,n.wb])for(let j of[-1,1])e.push(mi(f-.004,f-.004,.3,20,j*(Y-.24),n.wr,L,0,0,Lt/2));e.push(ye(Y*1.05,.15,.08,.03,0,.36+(n.sill>.3?.16:0),c-0),ye(Y*1.3,.16,.08,.03,0,.38,-c+0),In(Y*1.7,.05,.22,0,n.sill+.03,c-.13)),s.push(ye(Y*.5,.03,.05,.01,0,.46,c+.03));for(let L of[-1,1])o.push(ye(.36,.085,.1,.03,L*Y*.56,V-.06,c-.015,0,L*.22)),e.push(ye(.42,.13,.1,.03,L*Y*.56,V-.06,c-.04,0,L*.22)),s.push(mi(.045,.045,.14,10,L*.45,.29,-c,Lt/2));if(n.open){l.push(ye(Y*1.46,.05,.06,.02,0,K-.05,-c-.005));for(let L of[-1,1])l.push(ye(.3,.1,.07,.03,L*Y*.6,K-.07,-c-.005))}else for(let L of[-1,1])l.push(ye(.34,.13,.08,.03,L*Y*.62,K-.1,-c+.01),ye(.08,.3,.06,.02,L*Y*.78,K-.05,-c+.02));e.push(In(.42,.12,.02,0,K-.22,-c-.035));for(let L of[-1,1])s.push(ye(.02,.025,.16,.008,L*Y*1,.74,n.open?-.35:-.25)),n.open||s.push(ye(.02,.025,.16,.008,L*Y*1,.74,-1));let it=(L,j,st,ct)=>{let Et=new ve;return Et.setAttribute("position",new Qt([...L,...j,...st,...L,...st,...ct],3)),Et.computeVertexNormals(),Et.setAttribute("uv",new Qt([0,0,1,0,1,1,0,0,1,1,0,1],2)),Et},J=(L,j,st)=>{let ct=Ke(...L),Et=Ke(...j).sub(ct),B=Et.length(),q=mi(st,st,B,6);return q.applyMatrix4(new jt().compose(Ke(...L).add(Ke(...j)).multiplyScalar(.5),new qn().setFromUnitVectors($i,Et.normalize()),Ke(1,1,1))),q};if(n.cab){let L=n.cab,j=L.yb||.9+(n.wr>.36?.14:0),st=L.bw,ct=L.rw,Et=L.H,B=(se,Vt,ue,Ve)=>[se*Ve,ue,Vt],q=B(1,L.zf,j,st),ot=B(-1,L.zf,j,st),xt=B(1,L.rf,Et,ct),lt=B(-1,L.rf,Et,ct),Tt=B(1,L.rr,Et,ct),he=B(-1,L.rr,Et,ct),Xt=B(1,L.zr,j,st),ee=B(-1,L.zr,j,st);i.push(it(ot,q,xt,lt),it(q,Xt,Tt,xt),it(ee,ot,lt,he),it(Xt,ee,he,Tt)),t.push(ye(ct*2+.06,.07,L.rf-L.rr+.1,.03,0,Et+.01,(L.rf+L.rr)/2));for(let se of[-1,1]){let Vt=Xe=>[Xe[0]*se,Xe[1],Xe[2]];t.push(J(Vt(q),Vt(xt),.035),J(Vt(Xt),Vt(Tt),.05),J(Vt(xt),Vt(Tt),.03));let ue=-.35,Ve=(ue-L.zr)/(L.zf-L.zr);e.push(J([se*st,j,ue],[se*(ct+.005),Et,ue+.05],.035)),s.push(J(Vt(q),Vt(Xt),.014))}for(let se of[-1,1])t.push(ye(.2,.13,.12,.04,se*(Y+.08),j+.06,L.zf-.3));n.patrol&&e.push(ye(1.1,.06,.3,.02,0,Et+.07,-.35))}else{let[L,j]=n.open,st=Y*.745,ct=.8;r.push(it([st,ct,j],[st,ct,L],[st,.3,L],[st,.3,j]),it([-st,ct,L],[-st,ct,j],[-st,.3,j],[-st,.3,L]),it([-st,ct+.04,L],[-st,.3,L],[st,.3,L],[st,ct+.04,L])),e.push(it([-st,.32,L],[-st,.32,j],[st,.32,j],[st,.32,L])),e.push(ye(st*2,.2,.34,.06,0,.76,j-.1)),r.push(ye(.22,.2,1,.05,0,.42,-.12));for(let Tt of[-1,1])r.push(ye(.5,.16,.52,.07,Tt*.36,.43,-.2),ye(.5,.62,.17,.07,Tt*.36,.72,-.52,-.22),ye(.28,.18,.11,.05,Tt*.36,1.07,-.6,-.22),ye(.09,.2,.46,.04,Tt*.6,.5,-.2),ye(.09,.2,.46,.04,Tt*.13,.5,-.2)),s.push(J([Tt*.22,.82,-.76],[Tt*.22,1.08,-.8],.022),J([Tt*.5,.82,-.76],[Tt*.5,1.08,-.8],.022),J([Tt*.22,1.08,-.8],[Tt*.5,1.08,-.8],.022));a.push(js(new Sr(.17,.02,8,24),.36,.86,.2,-.35)),e.push(J([.36,.86,.2],[.36,.76,.4],.03));let Et=.8,B=1.17,q=.58,ot=.2,xt=.72,lt=.6;i.push(it([-xt,Et,q],[xt,Et,q],[lt,B,ot],[-lt,B,ot])),s.push(J([-xt,Et,q],[-lt,B,ot],.022),J([xt,Et,q],[lt,B,ot],.022),J([-lt,B,ot],[lt,B,ot],.02)),e.push(ye(.2,.06,.03,.015,0,1.1,.24));for(let Tt of[-1,1])t.push(ye(.17,.1,.1,.035,Tt*(Y+.06),.92,.42))}let et={dark:0,rubber:.5,paint:.16,leather:.42,glass:.66,chrome:.8,head:.9,tail:.92},rt=(L,j)=>L.length?di(L.map((st,ct)=>em(st.index?st.toNonIndexed():st,Wt(1,et[j]+(j==="paint"?ct%7*.07:ct*.37%1*.08))))):null;return Object.fromEntries(Object.entries({paint:t,dark:e,glass:i,chrome:s,leather:r,rubber:a,head:o,tail:l}).map(([L,j])=>[L,rt(j,L)]))}We={paint:new hs({roughness:.3,metalness:.62,clearcoat:1,clearcoatRoughness:.015,side:Ze}),dark:new Ye({color:789517,roughness:.7}),glass:new hs({color:659990,roughness:.05,metalness:.3,transparent:!0,opacity:.82,side:Ze}),chrome:new Ye({color:15262940,roughness:.12,metalness:1}),leather:new hs({color:11097386,roughness:.52,normalMap:Gp,normalScale:new Bt(.7,.7),sheen:.4,sheenColor:new qt(16756848),side:Ze}),rubber:new Ye({color:1315862,roughness:.86,normalMap:hy,normalScale:new Bt(.9,.9)}),head:new Yn({toneMapped:!1}),tail:new Yn({toneMapped:!1})};Gp.repeat.set(2,2);var nm={uCoat:{value:1}};Uc(We.paint,n=>{n.uniforms.uCoat=nm.uCoat,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc; uniform float uCoat; float pBody;
vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.); diffuseColor.rgb*=mix(1.,mix(.30,1.18,smoothstep(.1,.95,nv)),uCoat);
  float px=length(fwidth(vLoc)); float fk=uCoat*smoothstep(.012,.002,px); if(fk>.01){ vec3 q=floor(vLoc*300.); vec3 r=h3(q)-.5; normal=normalize(normal+r*.42*fk); diffuseColor.rgb*=1.+step(.93,r.x+.5)*1.6*fk; } }`)});for(let n of["dark","glass","chrome","leather","rubber","head","tail"])Uc(We[n]);We.paint.envMap=We.chrome.envMap=Ue.environment;We.paint.envMapIntensity=1.35;We.chrome.envMapIntensity=1.3;var Ms=56,Vu=[],df=(n,t)=>(n=em(n.index?n.toNonIndexed():n,0),n.setAttribute("aKit",new zi(new Float32Array(t).fill(1),1)),n),im=te("#ffffff"),mu=ri.map(n=>{let t=Ty(n),e={},i=new zi(new Float32Array(Ms).fill(1),1);Vu.push(i);for(let s in t)if(t[s]){t[s].setAttribute("aKit",i);let r=Fn(t[s],s==="glass"&&n.open?Uc(new hs({color:10470600,roughness:.04,transparent:!0,opacity:.22,side:Ze,depthWrite:!1})):We[s],Ms,s==="paint"||s==="dark"||s==="glass"&&!n.open);r.customDepthMaterial=wy,(s==="head"||s==="tail")&&(r.receiveShadow=!1),(s==="paint"||s==="head"||s==="tail")&&r.setColorAt(0,im),e[s]=r}return e}),Ay=(()=>{let n=[[.21,-.1],[.3,-.118],[.325,-.105],[.335,-.08],[.335,.08],[.325,.105],[.3,.118],[.21,.1]].map(i=>new Bt(i[0],i[1])),t=new Bs(n,30),e=t.attributes.uv;for(let i=0;i<e.count;i++)e.setX(i,e.getX(i)*14);return t.rotateZ(Lt/2),t})(),sm=(()=>{let n=[mi(.215,.215,.16,24,0,0,0,0,0,Lt/2)],t=[js(new Sr(.21,.014,6,28),.095,0,0,0,Lt/2),mi(.05,.05,.215,12,0,0,0,0,0,Lt/2)];for(let e=0;e<10;e++){let i=In(.03,.2,.026,.09,.11,0);i.applyMatrix4(new jt().makeRotationX(e/10*2*Lt+(e%2?.12:-.12))),t.push(i)}return[n[0],di(t.map(e=>e.index?e.toNonIndexed():e))]})(),Mp=Fn(df(Ay,Ms*4),We.rubber,Ms*4),Sp=Fn(df(sm[0],Ms*4),We.dark,Ms*4,!1),bp=Fn(df(sm[1],Ms*4),We.chrome,Ms*4,!1),Ja=Fn(di([ye(.5,.12,.24,.04)]),new Yn({toneMapped:!1}),24,!1),Ry=(()=>{let n=[];for(let t of[0,.06,.4,.8,.95,1])n.push(new Bt(.5*(1-.22*t)*na(Zt(.02,1-(2*t-1)**8)),t));return new Bs(n,8)})(),Cy=(()=>{let n=[[.02,0],[.145,.02],[.155,.1],[.13,.22],[.15,.36],[.185,.47],[.17,.54],[.07,.585],[.05,.66],[.02,.67]].map(e=>new Bt(...e)),t=new Bs(n,14);return t.scale(1,1,.66),t})(),Py=(()=>{let n=new Vi(.105,16,12);n.scale(.86,1.16,1);let t=new Vi(.018,6,6);return t.translate(0,-.01,.105),di([n,t])})(),Iy=di([(()=>{let n=new Vi(.118,16,10,0,2*Lt,0,Lt*.56);return n.scale(.92,1.14,1.04),n.rotateX(-.42),n})(),(()=>{let n=new Vi(.06,10,8);return n.translate(0,.09,-.13),n})()]),rm=new qa(.095,.075,.25,2,.03);rm.translate(0,0,.055);var zr=92,Ka=new Ye({roughness:.62}),Ws={limb:Fn(Ry,Ka,zr*8),torso:Fn(Cy,Ka,zr),head:Fn(Py,Ka,zr),hair:Fn(Iy,Ka,zr),shoe:Fn(rm,Ka,zr*2)};for(let n in Ws)Ws[n].setColorAt(0,im);var am=["#8d5a3a","#c98e66","#e3b08a","#5d3a26","#b87a50"].map(te),om=["#1a1210","#3a2216","#6d4422","#c79a55","#20242c"].map(te),Ly=["#ff5a4a","#1fa3a0","#ffd24a","#f4efe4","#ff8ab0","#3a5fae","#ff9a2a"].map(te),Dy=["#e9dfcc","#27465e","#3a3a40","#b8886a","#5d7d6a"].map(te),Ny=te("#f2f2ee"),Uy=()=>({skin:fn(am),hair:fn(om),top:fn(Ly),legs:fn(Dy),short:ke()<.5,s:Jt(.93,1.07)}),Sc={limb:0,torso:0,head:0,hair:0,shoe:0},lm=new jt,Xi=new jt,Qa=(n,t)=>{let e=Ws[n],i=Sc[n]++;e.setMatrixAt(i,Xi.premultiply(lm)),e.setColorAt(i,t)},mc=(n,t,e,i)=>{xi.subVectors(t,n);let s=xi.length();Oe.setFromUnitVectors($i,xi.divideScalar(s)),Xi.compose(n,Oe,dn.set(e,s*1.06,e)),Qa("limb",i)},Fr=Array.from({length:8},()=>Ke());function gu(n){let t=n.look,e=n.amp,i=n.ph;Oe.setFromEuler(Wr.set(n.pitch||0,n.h,n.roll||0,"YXZ")),lm.compose(we.set(n.x,n.y,n.z),Oe,dn.set(t.s,t.s,t.s));let s=n.pose==="sit",r=n.pose==="air",a=s?.5:.9-e*.03+ft(bt(i))*e*.045,o=s?-.16:e*.13;Xi.makeRotationX(o),Xi.setPosition(0,a-.02,0),Qa("torso",t.top);let l=bt(o),c=Ot(o);Xi.makeRotationX(o*.3),Xi.setPosition(0,a+.755*c,.755*l+.01),Qa("head",t.skin),Xi.makeRotationX(o*.3),Xi.setPosition(0,a+.77*c,.755*l+0),Qa("hair",t.hair);for(let h of[-1,1]){let f=i+(h>0?Lt:0),u=bt(f)*e*.62,d=Zt(0,Ot(f))*e*1.15+.06;s&&(u=1.4,d=1.1),r&&(u=h>0?.7:-.25,d=h>0?1.1:.5);let g=Fr[0].set(h*.085,a,0),v=Fr[1].set(h*.09,a-.42*Ot(u),.42*bt(u)),m=Fr[2].set(h*.09,v.y-.42*Ot(u-d),v.z+.42*bt(u-d));mc(g,v,.165,t.legs),mc(v,m,.115,t.short?t.skin:t.legs),Oe.setFromEuler(Wr.set(Kt(d-u,-.5,1)*.6,0,0)),Xi.compose(we.set(m.x,m.y-.025,m.z),Oe,dn.set(1,1,1)),Qa("shoe",Ny);let p=-bt(f)*e*.7,M=.25+e*.8;s&&(p=1.05,M=.55),r&&(p=.9,M=.4),n.pose==="flail"&&(p=2.4,M=.5),n.pose==="cheer"&&(p=2.7+bt(pe*11+i)*.25,M=.25),n.pose==="chat"&&h>0&&(p=.55+bt(pe*2.3+n.gs)*.3,M=1.3+bt(pe*3.1+n.gs)*.4),n.pose==="phone"&&h>0&&(p=.35,M=2.1);let T=Fr[3].set(h*.175,a+.47*c,.47*l),y=Fr[4].set(h*(.21+e*.02),T.y-.27*Ot(p),T.z+.27*bt(p)),b=Fr[5].set(h*(s?.15:.2),y.y-.27*Ot(p+M),y.z+.27*bt(p+M));mc(T,y,.092,t.top),mc(y,b,.075,t.skin)}}var Fc=4200,mo=new ve,pf=new Ge(new Float32Array(Fc*3),3),Bc=new Ge(new Float32Array(Fc*4),4),Oc=new Ge(new Float32Array(Fc*2),2);pf.array.fill(-999);for(let n of[pf,Bc,Oc])n.setUsage(Hh);mo.setAttribute("position",pf);mo.setAttribute("aV",Bc);mo.setAttribute("aK",Oc);var ao={tN:{value:ia},uAsp:{value:2},uLit:{value:new qt(1,.86,.76)},uDim:{value:1},uTime:mn.uTime,uPx:{value:600}},zc=new ba(mo,new an({uniforms:ao,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aV; attribute vec2 aK; uniform float uTime,uPx,uAsp; varying float vA,vK,vS,vT; varying vec2 vDir;
  vec3 at(float t,float g,float dr){ vec3 p=position+aV.xyz*(1.-exp(-dr*t))/dr; p.y-=.5*g*t*t; return p; }
  void main(){ float t=uTime-aV.w, life=aK.x; vK=aK.y; vT=clamp(t/life,0.,1.); vS=fract(aV.w*7.31+position.x*3.7); float g=vK<.5?9.8:(vK<1.5?9.:(vK<2.5?-.45:.25)), dr=vK>2.5?2.2:vK>1.5?1.5:.35;
    vec3 p=at(t,g,dr); vec3 q=at(t+.022,g,dr); if(vK>.5&&vK<1.5){ if(p.y<0.) p.y=-p.y*.4; if(q.y<0.) q.y=-q.y*.4; } vA=(t<0.||t>life||(p.y<0.&&vK<.5))?0.:1.-vT; if(vK>1.5) p.y=max(p.y,.08);
    vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; vec4 c2=projectionMatrix*viewMatrix*vec4(q,1.); vec2 dd=(c2.xy/c2.w-gl_Position.xy/gl_Position.w)*vec2(uAsp,1.)*uPx*.55; float L=length(dd);
    float sz=vK<.5?.026:vK<1.5?.03:vK<2.5?.45+t*2.1:.3+t*2.4; float px=sz*uPx/max(.1,-m.z); if(vK>.5&&vK<1.5) px=max(px,L*1.6+3.); vDir=L>.01?dd/L:vec2(1.,0.); vDir.y=-vDir.y;
    gl_PointSize=clamp(px,1.5,300.); if(vA<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying float vA,vK,vS,vT; varying vec2 vDir; uniform sampler2D tN; uniform vec3 uLit; uniform float uDim; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q);
    if(vK>.5&&vK<1.5){ float a=dot(q,vDir), b=dot(q,vec2(-vDir.y,vDir.x)); float s=smoothstep(.22,.0,abs(b))*smoothstep(1.,.2,abs(a)); if(s<.02) discard; gl_FragColor=vec4(mix(vec3(9.,1.6,.2),vec3(16.,9.,3.6),vA*vA),s*min(1.,vA*2.)); return; }
    if(r>1.) discard;
    if(vK<.5){ float s=smoothstep(.5,.0,length(q-vec2(-.25,-.35))); gl_FragColor=vec4((vec3(.62,.66,.70)*uDim+vec3(2.4,1.8,1.2)*s*max(uDim,.35)),(.45+.4*s)*min(1.,vA*2.)); return; }
    float an=vS*6.28+vT*.9; vec2 u=mat2(cos(an),-sin(an),sin(an),cos(an))*q*.09+vS*3.; float n=texture2D(tN,u).r*.6+texture2D(tN,u*2.7+.3).r*.4; float d=smoothstep(.42,.80,n+.30*(1.-r))*smoothstep(1.,.35,r); vec3 lit=uLit*(.65+.6*smoothstep(.6,-.8,q.y));
    gl_FragColor=vec4(lit,d*vA*(vK<2.5?.40:.24)*smoothstep(0.,.08,vT)); }`}));zc.frustumCulled=!1;Ue.add(zc);var xu=0,cm=mo.attributes.position;function Ss(n,t,e,i,s,r,a,o){let l=xu;xu=(xu+1)%Fc,cm.array.set([n,t,e],l*3),Bc.array.set([i,s,r,pe],l*4),Oc.array.set([a,o],l*2)}var Hu=()=>{cm.needsUpdate=Bc.needsUpdate=Oc.needsUpdate=!0},Fy=0,Gu=(n,t)=>Js.uRip.value[Fy++%8].set(n,t,pe);function Wu(n,t,e,i,s,r){for(let a=0;a<s;a++){let o=Math.random()*2*Lt,l=Math.random()*r;Ss(n+Ot(o)*.1,.03,t+bt(o)*.1,e+Ot(o)*l,(.5+Math.random())*r*.9,i+bt(o)*l,.5+Math.random()*.5,0)}}var pe=0,Xs=new Ae(new ki(2.6,2.6,26,28,1,!0),new an({transparent:!0,depthWrite:!1,side:Ze,blending:Rr,uniforms:{uTime:mn.uTime,uC:{value:te("#ff7a1a")},uK:{value:1}},vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uTime; uniform vec3 uC; uniform float uK; void main(){ float a=pow(1.-vU.y,3.)*.5*uK; a*=.75+.25*sin(vU.y*60.-uTime*5.); gl_FragColor=vec4(uC*1.5*a,a);}"}));Xs.position.y=13;Xs.visible=!1;Ue.add(Xs);var Ep=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=(s,r)=>{t.fillStyle=r,t.beginPath(),t.arc(128,128,s,0,7),t.fill()};e(127,"#ff6a00"),e(116,"#ffe9bd");for(let s=0;s<10;s++){let r=s/10*2*Lt;t.save(),t.translate(128,128),t.rotate(r),t.fillStyle="#ff9414",t.beginPath(),t.moveTo(14,0),t.arc(0,0,106,-.27,.27),t.closePath(),t.fill(),t.restore()}let i=new Fs(n);return i.colorSpace=Mn,i})(),By=(()=>{let n=new ki(.55,.55,.14,28);return n.rotateX(Lt/2),n})(),Jr=new os(By,[new Ye({color:16738816,roughness:.5}),0,0].map((n,t)=>t?new Ye({map:Ep,emissive:16777215,emissiveMap:Ep,emissiveIntensity:.9,roughness:.35}):n),24);Jr.castShadow=!0;Jr.frustumCulled=!1;Ue.add(Jr);var Kr=[];for(let n=0;n<24;n++){let t=zt(Jt(-3,3)),e=zt(Jt(-3,3));n<9?Kr.push([t*80+40,e*80+40+(ke()<.5?-30.5:30.5)]):n<19?Kr.push(ke()<.5?[zt(Jt(-3,4))*80,e*80+40+Jt(-20,20)]:[t*80+40+Jt(-20,20),zt(Jt(-3,4))*80]):Kr.push([(n-21)*80+12,-272])}var Xu=["#9c0f18","#e9e4da","#07605f","#d98a08","#10161c","#7f929c","#c23a18","#123a86","#5a1238"].map(te),wn=[],Ne=[1,0,-1,0],ze=[0,1,0,-1],oo=(n,t)=>ft(n)<=Ci&&ft(t)<=Ci,Qr=(n,t,e,i,s,r)=>{let a={kit:1,off:0,type:n,x:t,z:e,h:i,vx:0,vz:0,sp:0,spin:0,steer:0,brake:0,y:0,roll:0,pitch:0,ai:s,col:r||fn(Xu),wheel:0,stuck:0,rev:0,ni:0,nj:0,d:0,st:"drive",nd:0};return wn.push(a),a};function Oy(n,t,e,i,s){n.ni=t,n.nj=e,n.d=i,n.st="drive";let r=(t-Ne[i])*80,a=(e-ze[i])*80;n.x=r+Ne[i]*(14+s*52)-ze[i]*1.9,n.z=a+ze[i]*(14+s*52)+Ne[i]*1.9,n.h=gi(Ne[i],ze[i]),n.vx=n.vz=0,n.sp=0}function ta(n,t,e,i,s){for(let r=0;r<40;r++){let a=zt(Math.random()*7)-3,o=zt(Math.random()*7)-3,l=zt(Math.random()*4);if(!oo(a-Ne[l],o-ze[l]))continue;Oy(n,a,o,l,Math.random());let c=Ut(n.x-t,n.z-e);if(c>i&&c<s&&!wn.some(h=>h!==n&&Ut(h.x-n.x,h.z-n.z)<9))return!0}return!1}var He=Qr(0,5.3,132,Lt,"idle",te("#a30a12"));He.kit=0;var Cc=[8,133.2];for(let n=0;n<15;n++){let t=zt(Jt(-3,4)),e=zt(Jt(-3,3)),i=ke()<.5?1:-1,s=fn([-20,-12,12,20]);t===0&&e===1||(ke()<.5?Qr(fn([0,1,4,2,5]),t*80+i*5.4,e*80+40+s,i>0?Lt:0,"idle"):Qr(fn([4,1,5]),e*80+40+s,t*80+i*5.4,i>0?Lt/2:-Lt/2,"idle"))}for(let n=0;n<22;n++)ta(Qr(fn([1,1,2,5,4,0]),0,0,0,"traffic"),0,130,16,230);var vs=[0,1,2].map(()=>Qr(3,0,-900,0,"off",te("#eef0ea"))),qu=(n,t,e,i)=>{let s=n*80,r=t*80,a=[s-Ne[e]*12.9-ze[e]*1.9,r-ze[e]*12.9+Ne[e]*1.9],o=[s+Ne[i]*12-ze[i]*1.9,r+ze[i]*12+Ne[i]*1.9],l=e===i?[(a[0]+o[0])/2,(a[1]+o[1])/2]:Ne[e]?[o[0],a[1]]:[a[0],o[1]];return{a,b:o,m:l,len:e===i?24.9:Ut(l[0]-a[0],l[1]-a[1])*.82+Ut(o[0]-l[0],o[1]-l[1])*.82}},Yu=(n,t)=>{let e=1-t;return[e*e*n.a[0]+2*e*t*n.m[0]+t*t*n.b[0],e*e*n.a[1]+2*e*t*n.m[1]+t*t*n.b[1]]},_u=(()=>{let n=[],t=[],e=(r,a,o)=>{let l=Ut(a[0]-r[0],a[1]-r[1]),c=-(a[1]-r[1])/l*.11,h=(a[0]-r[0])/l*.11,f=[[r[0]-c,r[1]-h,o],[r[0]+c,r[1]+h,o],[a[0]+c,a[1]+h,o+l],[r[0]-c,r[1]-h,o],[a[0]+c,a[1]+h,o+l],[a[0]-c,a[1]-h,o+l]];for(let u of f)n.push(u[0],.035,u[1]),t.push(u[2]);return o+l};for(let r=-Ci;r<=Ci;r++)for(let a=-Ci;a<=Ci;a++)for(let o=0;o<4;o++){if(!oo(r-Ne[o],a-ze[o]))continue;let l=qu(r,a,o,o).a,c=[(r-Ne[o])*80+Ne[o]*12-ze[o]*1.9,(a-ze[o])*80+ze[o]*12+Ne[o]*1.9];e(c,l,0);for(let h=0;h<4;h++){if(h===(o+2)%4||!oo(r+Ne[h],a+ze[h]))continue;let f=qu(r,a,o,h),u=0;for(let d=0;d<10;d++)u=e(Yu(f,d/10),Yu(f,(d+1)/10),u)}}let i=new ve;i.setAttribute("position",new Qt(n,3)),i.setAttribute("aL",new Qt(t,1));let s=new Ae(i,new an({transparent:!0,depthWrite:!1,side:Ze,uniforms:{uTime:mn.uTime},vertexShader:"attribute float aL; varying float vL; void main(){ vL=aL; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float vL; uniform float uTime; void main(){ float f=fract((vL-uTime*6.)/3.); gl_FragColor=vec4(vec3(.1,1.9,1.7),.25+.7*smoothstep(.35,.45,f)*smoothstep(1.,.9,f)); }"}));return s.visible=!1,Ue.add(s),s})();function bc(n){n.off=0;let t=Kt(Ln(n.x/80),-Ci,Ci),e=Kt(Ln(n.z/80),-Ci,Ci),i=-9;for(let s=0;s<4;s++){if(!oo(t+Ne[s],e+ze[s]))continue;let r=Ne[s]*bt(n.h)+ze[s]*Ot(n.h);r>i&&(i=r,n.d=s)}(n.x-t*80)*Ne[n.d]+(n.z-e*80)*ze[n.d]>-6&&(t+=Ne[n.d],e+=ze[n.d]),n.ni=t,n.nj=e,n.st="drive"}var F={x:Cc[0],z:Cc[1],y:.15,h:Lt,vy:0,sp:0,ph:0,amp:0,pose:"",car:null,look:{skin:am[1],hair:om[1],top:te("#ffd24a"),legs:te("#e9dfcc"),short:!0,s:1},x0:0,z0:0},Hn=[];for(let n=0;n<zr-1;n++)Hn.push({look:Uy(),ph:ke()*6,amp:.5,y:.15,pose:"",bi:0,bj:0,s:0,dir:1,v:Jt(1.1,1.8),t:0,st:"walk",x:0,z:0,h:0,vx:0,vz:0,vy:0,gs:ke()*9,o:Jt(.5,1.05),cd:Jt(0,9),lead:null,spot:null});var Zu=[];for(let n=0,t=0;n<9;n++){let e=fn([2,3,3,4]),i={x:0,z:0,m:[]};Zu.push(i);for(let s=0;s<e;s++){let r=Hn[t++];r.spot=i,r.a=s/e*2*Lt+Jt(-.3,.3),r.st="stand",r.pose=fn(["chat","chat","","phone"]),r.idle=r.pose,i.m.push(r)}n===8&&(Zu.first=t)}for(let n=Zu.first;n<Hn.length-3;n+=1)if(ke()<.3){let t=ke()<.6?1:2;for(let e=1;e<=t;e++)Hn[n+e].lead=Hn[n],Hn[n+e].side=e===1?.8:-.8;n+=t}function zy(n,t,e,i){for(let s=0;s<30;s++){let r=zt(Math.random()*6)-3,a=zt(Math.random()*6)-3,o=zt(Math.random()*4),l=fn([-13,0,13,4])+Math.random()*3,c=ff.find(g=>g[0]===r*80+40&&g[1]===a*80+40),h=[[l,-29],[29,l],[l,29],[-29,l]][o];c&&(h=[Ot(o+l)*9,bt(o+l)*9]);let f=r*80+40+h[0],u=a*80+40+h[1],d=Ut(f-t,u-e);if(d<115&&d>i){n.x=f,n.z=u;break}}for(let s of n.m){let r=.55+n.m.length*.1;s.x=n.x+bt(s.a)*r,s.z=n.z+Ot(s.a)*r,s.h=s.a+Lt,s.y=.15,s.st="stand",s.pose=s.idle,s.pitch=0,s.amp=0}}var qi=28.7;function mf(n){let t=qi*2,e=(n.s%(4*t)+4*t)%(4*t),i=zt(e/t),s=e-i*t-qi,r=n.bi*80+40,a=n.bj*80+40,o=[[s,-qi,Lt/2],[qi,s,0],[-s,qi,-Lt/2],[-qi,-s,Lt]][i],l=1+n.dir*n.o/qi;return[r+o[0]*l,a+o[1]*l,o[2]+(n.dir<0?Lt:0)]}function hm(n,t,e,i){if(n.spot){n===n.spot.m[0]||Ut(n.spot.x-t,n.spot.z-e)>128?zy(n.spot,t,e,i):(n.st="stand",n.x=n.spot.x+bt(n.a)*.8,n.z=n.spot.z+Ot(n.a)*.8);return}for(let s=0;s<30;s++){n.bi=zt(Math.random()*6)-3,n.bj=zt(Math.random()*6)-3,n.s=Math.random()*221,n.dir=Math.random()<.5?1:-1;let[r,a,o]=mf(n),l=Ut(r-t,a-e);if(l<120&&l>i){n.x=r,n.z=a,n.h=o;break}}n.st="walk",n.y=.15,n.pose="",n.pitch=0,n.t=0,n.lead&&(n.x=n.lead.x+n.side,n.z=n.lead.z)}Hn.forEach(n=>hm(n,0,130,5));var Bn=(n,t)=>{if(t<-259)return oe(.12,-1.6,vn(-275,-340,t));let[e,i]=kp(n,t);return ft(n)>247||ft(t)>247||e>wc&&i>wc?.15:0};function lo(n,t,e){for(let l of Rc(n.x,n.z))i(l);for(let[l,c]of[[t,0],[-t,0],[0,t],[0,-t]])for(let h of Rc(n.x+l,n.z+c))i(h);function i(l){if((n.y||0)>l.h)return;let c=Kt(n.x,l.x0,l.x1),h=Kt(n.z,l.z0,l.z1),f=n.x-c,u=n.z-h,d=Ut(f,u);if(!(d>=t)){if(d<1e-4){let g=[n.x-l.x0,l.x1-n.x,n.z-l.z0,l.z1-n.z],v=Wt(...g),m=g.indexOf(v);f=[-1,1,0,0][m],u=[0,0,-1,1][m],d=1,n.x+=f*(v+t),n.z+=u*(v+t),e&&e(f,u);return}f/=d,u/=d,n.x+=f*(t-d),n.z+=u*(t-d),e&&e(f,u)}}let s=Ju.get(zt(n.x/10)*1e3+zt(n.z/10));if(s)for(let l of s){let c=n.x-l[0],h=n.z-l[1],f=Ut(c,h),u=t+l[2];f<u&&f>1e-4&&(n.x+=c/f*(u-f),n.z+=h/f*(u-f),e&&e(c/f,h/f))}let r=257.6-t,a=-312,o=257.6-t;if(ft(n.x)>r){let l=On(n.x);n.x=l*r,e&&e(-l,0)}n.z>o&&(n.z=o,e&&e(0,-1)),n.z<a&&(n.z=a,e&&e(0,1))}var Ju=new Map;for(let n of Nc)for(let t of[-1.5,1.5])for(let e of[-1.5,1.5]){let i=zt((n[0]+t)/10)*1e3+zt((n[1]+e)/10),s=Ju.get(i)||[];s.includes(n)||s.push(n),Ju.set(i,s)}function ky(n,t,e,i){let s=Zt(1,zt(Ut(e-n,i-t)/4));for(let r=1;r<s;r++){let a=oe(n,e,r/s),o=oe(t,i,r/s);for(let l of Rc(a,o))if(a>l.x0&&a<l.x1&&o>l.z0&&o<l.z1)return!1}return!0}var hn={},si={x:0,y:0,gas:0,brake:0,hand:0},bn=Lt,Yi=.2,co=-9,yn=!1,bs=!1,Ks=0,to=!1,um=(n,t)=>to?[t,-n]:[n,t];function Vy(){let n=le("stage"),t=innerWidth,e=innerHeight;to=ea&&e>t;let i=0;if(to&&(navigator.standalone||matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches)){let s=Zt(screen.width,screen.height);s>e&&s-e<130&&(i=s-e,e=s)}return document.documentElement.style.height=document.body.style.height=e+"px",n.classList.toggle("rot",to),n.style.setProperty("--gap",i+"px"),to?(n.style.width=e+"px",n.style.height=t+"px",n.style.transform=`translateX(${t}px) rotate(90deg)`,[e,t]):(n.style.width=t+"px",n.style.height=e+"px",n.style.transform="",[t,e])}var ea=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;addEventListener("keydown",n=>{if(!bs||n.metaKey||n.ctrlKey)return;let t=n.code;hn[t]||((t==="KeyE"||t==="KeyF")&&gf(),(t==="KeyP"||t==="Escape")&&sa(yn),t==="Space"&&!F.car&&fm()),hn[t]=1,/Arrow|Space/.test(t)&&yn&&n.preventDefault()});addEventListener("keyup",n=>{hn[n.code]=0});addEventListener("blur",()=>{for(let n in hn)hn[n]=0});{let n=le("stick"),t=n.firstElementChild,e=null,i=r=>{let a=n.getBoundingClientRect(),[o,l]=um((r.clientX-a.left)/a.width*2-1,(r.clientY-a.top)/a.height*2-1),c=Ut(o,l);c>1&&(o/=c,l/=c),si.x=o,si.y=l,t.style.transform=`translate(${o*36}px,${l*36}px)`};n.style.pointerEvents="auto",n.addEventListener("pointerdown",r=>{e=r.pointerId,n.setPointerCapture(e),i(r)}),n.addEventListener("pointermove",r=>r.pointerId===e&&i(r));let s=r=>{r.pointerId===e&&(e=null,si.x=si.y=0,t.style.transform="")};for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,s)}for(let n of["gas","brake","hand"]){let t=le(n),e=i=>{si[n]=i,t.classList.toggle("dn",!!i)};t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),e(1),n==="hand"&&!F.car&&fm()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>e(0))}le("use").addEventListener("pointerdown",()=>gf());{let n=null,t,e;Or.addEventListener("pointerdown",i=>{n=i.pointerId,t=i.clientX,e=i.clientY,Or.setPointerCapture(n)}),Or.addEventListener("pointermove",i=>{if(i.pointerId!==n)return;let[s,r]=um(i.clientX-t,i.clientY-e);bn-=s*.0062,Yi=Kt(Yi+r*.004,-.12,1.1),t=i.clientX,e=i.clientY,co=pe}),Or.addEventListener("pointerup",()=>n=null),Or.addEventListener("pointercancel",()=>n=null)}for(let n of["gesturestart","contextmenu","dblclick"])document.addEventListener(n,t=>t.preventDefault());function Hy(){let n=hn.KeyA||hn.ArrowLeft?1:0,t=hn.KeyD||hn.ArrowRight?1:0,e=hn.KeyW||hn.ArrowUp?1:0,i=hn.KeyS||hn.ArrowDown?1:0,s=r=>ft(r)<.12?0:(r-On(r)*.12)/.88;return{x:Kt(s(si.x)+t-n,-1,1),y:Kt(-s(si.y)+e-i,-1,1),gas:Zt(si.gas,e),brake:Zt(si.brake,i),hand:Zt(si.hand,hn.Space||0),run:hn.ShiftLeft||hn.ShiftRight||si.gas}}var Gy=(n,t)=>{try{window.webkit?.messageHandlers?.palmera?.postMessage({n,d:t})}catch{}},Es=n=>{Gy("haptic",n)};function fm(){yn&&!F.car&&F.vy===0&&(F.vy=4.6,F.y+=.02)}var dm=()=>{let n=null,t=3.9;for(let e of wn){if(e.ai==="off"||e.kit<1)continue;let i=Ut(e.x-F.x,e.z-F.z);i<t&&(t=i,n=e)}return n};function gf(){if(yn)if(F.car){let n=F.car;if(Ut(n.vx,n.vz)>9)return Pi("Slow down first");F.car=null,n.ai="idle",n.sp=0,n.brake=0;let t=-Ot(n.h),e=bt(n.h),i=!1;for(let s of[-1,1]){let r={x:n.x+t*s*1.75,z:n.z+e*s*1.75,y:0},a=r.x,o=r.z;if(lo(r,.35),Ut(r.x-a,r.z-o)<.5){F.x=r.x,F.z=r.z,i=!0;break}}i||(F.x=n.x-bt(n.h)*3,F.z=n.z-Ot(n.h)*3),F.h=n.h,F.sp=0,F.vy=0,F.y=Bn(F.x,F.z)}else{let n=dm();if(!n)return;let t=n.ai;if(n.vx=n.vx+bt(n.h)*n.sp,n.vz=n.vz+Ot(n.h)*n.sp,n.ai="player",F.car=n,n.sp=0,bn=n.h,co=-9,pn.door(),Es("medium"),t==="traffic"||t==="patrol"){let e=Hn.reduce((i,s)=>Ut(s.x-F.x,s.z-F.z)>Ut(i.x-F.x,i.z-F.z)?s:i);e.x=F.x,e.z=F.z,e.st="flee",e.t=5,e.y=Bn(e.x,e.z),e.h=n.h+Lt/2,e.fx=n.x,e.fz=n.z,kc(t==="patrol"?2:1,"You took someone\u2019s car"),t==="patrol"&&vs.splice(vs.indexOf(n),1,Qr(3,0,-900,0,"off",te("#eef0ea")))}Pi(ri[n.type].name,"",1600)}}var $e=(()=>{try{return JSON.parse(localStorage.getItem("palmera-bay")||"{}")}catch{return{}}})();$e.cash??=0;$e.jobs??=0;$e.got??=[];var xf=()=>{try{localStorage.setItem("palmera-bay",JSON.stringify($e))}catch{}},Vn=0,kr=0,eo=0,Re=null,wp=null;function Pi(n,t="",e=2600){let i=le("toast");if(i.textContent=n,t){let s=document.createElement("small");s.textContent=t,i.append(s)}i.classList.add("on"),clearTimeout(wp),wp=setTimeout(()=>i.classList.remove("on"),e)}function Ts(){le("money").textContent="$"+$e.cash.toLocaleString("en-US"),le("slices").textContent=`${$e.got.length} of 24 slices`,[...le("heat").children].forEach((n,t)=>n.classList.toggle("on",t<Vn))}var Tp=-9;function kc(n,t){if(pe-Tp<1.5&&n<2)return;Tp=pe;let e=Wt(3,Vn+n);e>Vn&&(Vn=e,Pi("Bay Patrol is after you",t),pn.siren(),Es("heavy")),kr=0,Ts()}var pm=(n,t,e,i)=>{for(let s=0;s<80;s++){let r=Math.random()<.5,a=zt(Math.random()*7)-3,o=zt(Math.random()*6)-3,l=Math.random()<.5?1:-1,c=r?a*80+l*5:o*80+40,h=r?o*80+40:a*80+l*5,f=ft(c-n)+ft(h-t);if(f>e&&f<i)return[c,h]}return[0,-40]};function vu(){let n=!$e.jobs&&!Re,t=F.car||F,e=n?[-5,60]:pm(t.x,t.z,50,200);Re={st:"pick",x:e[0],z:e[1]}}function Wy(n){let t=F.car||F;Re||vu();let e=Ut(t.x-Re.x,t.z-Re.z),i=F.car?Ut(F.car.vx,F.car.vz):0,s=le("job");if(Re.st==="pick"){if(e<4.6&&i<9){let l=pm(t.x,t.z,130+Wt(160,$e.jobs*15),420),c=ft(l[0]-t.x)+ft(l[1]-t.z);Re={st:"drop",x:l[0],z:l[1],t:c/(F.car?9.5:5)+14,pay:Ln((80+c*1.1)/10)*10},Pi("Oranges on board","Get the crate to the marker in time"),pn.chime(),Es("light")}}else if(Re.t-=n,e<4.6&&i<9){let l=Ln(Zt(0,Re.t)*4),c=Re.pay+l;xm(t.x,t.z,24,2.6,"cheer"),$e.cash+=c,$e.jobs++,xf(),Ts(),Pi(`Delivered, $${c}`,`$${l} tip for speed. Next crate is on the map.`),pn.cash(),Es("success"),Re=null,vu()}else Re.t<=0&&(Pi("Too late","Those oranges are juice now. Pick up another crate."),Re=null,vu());let r=Re.st==="pick"?"Pick up the crate":`${zt(Re.t/60)}:${String(zt(Re.t%60)).padStart(2,"0")}`,a=Re.st==="pick"?`${Ln(e)} m away`:`Deliver for $${Re.pay}, ${Ln(e)} m`,o=r+a;if(s.dataset.k!==o){s.dataset.k=o,s.innerHTML="";let l=document.createElement("b");l.textContent=r,s.append(l,a)}Xs.position.x=Re.x,Xs.position.z=Re.z,Xs.visible=!0,Xs.material.uniforms.uK.value=Kt((Ut(Se.position.x-Re.x,Se.position.z-Re.z)-4)/26,.12,1)}var Xy=(n,t)=>Bn(n,t)+(bt(n*2.1+bt(t*.7))*bt(t*1.7)+bt(n*.9-t*3.1)*.5)*(t<-259?.035:.007);function qy(n,t){let e=ri[n.type],i=bt(n.h),s=Ot(n.h),r=e.W-.12,a=e.bed?.72:e.cab&&!e.wing?.85:1.25,o=120*a,l=11.5*na(a);n.sw??=[0,0,0,0],(n.hy===void 0||ft(n.hy-Bn(n.x,n.z))>1.2)&&(n.hy=Bn(n.x,n.z),n.hv=n.pv=n.rv=0,n.pitch=n.roll=0);let c=2,h=t/c;for(let f=0;f<c;f++){let u=0,d=0,g=0;for(let v=0;v<4;v++){let m=v<2?e.wb:-e.wb,p=v%2?r:-r,M=Xy(n.x+i*m+s*p,n.z+s*m-i*p),T=n.hy-m*n.pitch+p*n.roll,y=n.hv-m*n.pv+p*n.rv,b=M-T,E=b>-.11?b*o-y*l:-9.8;b>.1&&(E+=(b-.1)*o*5),u+=E,d-=E*m,g+=E*p,n.sw[v]=Pe(n.sw[v],Kt(b,-.11,.1),40,h)}n.hv+=u/4*h,n.pv+=(d/(4*e.wb*e.wb)*1.15+(n.wp||0)*o)*h,n.rv+=(g/(4*r*r)*1.1+(n.wr2||0)*o)*h,n.hy+=n.hv*h,n.pitch=Kt(n.pitch+n.pv*h,-.16,.16),n.roll=Kt(n.roll+n.rv*h,-.16,.16)}n.y=n.hy,n.gp=0}var ho=n=>n.ai==="player"||n.ai==="idle"?[n.vx,n.vz]:[n.vx+bt(n.h)*n.sp,n.vz+Ot(n.h)*n.sp],Xr=0,mm=(n,t,e)=>{if(e<2.2)return;let i=F.car,s=Ut(n-(i||F).x,t-(i||F).z);e>6&&s<60&&xm(n,t,20,3.5,""),s<60&&pn.crash(Wt(1,e/18)*(1-s/60)),s<6&&(Xr=Wt(1,Xr+e*.03),Es(e>9?"heavy":"medium"));for(let r=0;r<Wt(70,e*4.5);r++)Ss(n,.4+Math.random()*.4,t,(Math.random()-.5)*e*1.1,Math.random()*5.5,(Math.random()-.5)*e*1.1,.35+Math.random()*.7,1);for(let r=0;r<Wt(10,e*.7);r++)Ss(n,.5,t,(Math.random()-.5)*3,.8+Math.random(),(Math.random()-.5)*3,1+Math.random(),2)};function Yy(n,t,e){let i=ri[n.type],s=bt(n.h),r=Ot(n.h),a=-r,o=s,l=n.vx*s+n.vz*r,c=n.vx*a+n.vz*o,h=jr(n.x,n.z),f=n.z<-260;n.steer=Pe(n.steer,t.x,9,e);let u=0;n.brake=0;let d=f?i.top*.4:i.top;t.gas&&(u+=i.acc*Zt(0,1-Zt(0,l)/d)*(l<0?2:1)),t.brake&&(l>.6?(u-=24,n.brake=1):u-=8*Zt(0,1+l/11)),!t.gas&&!t.brake&&(u-=On(l)*Wt(ft(l)/e,2.2+l*l*.0016)),t.hand&&(u-=On(l)*Wt(ft(l)/e,7),n.brake=1),l+=u*e;let g=(t.hand?1.5:7.5-Wt(3.4,ft(l)*.07))*(1-.45*h),v=c;c*=Zs(-g*e);let m=ft(v-c);l+=On(l)*m*.22;let p=oe(.62,.075,vn(2,46,ft(l))),M=-n.steer*l/(i.wb*2)*Math.tan(p)*(t.hand?1.6:1);n.yaw=Pe(n.yaw||0,M,10,e),n.h=Me(n.h+n.yaw*e),n.wst=-n.steer*p;let T=bt(n.h),y=Ot(n.h);n.vx=T*l-y*c,n.vz=y*l+T*c,n.x+=n.vx*e,n.z+=n.vz*e,n.wheel+=l*e/i.wr,n.wr2=Kt(n.yaw*l*.0062,-.1,.1),n.wp=Kt(-u*.0034,-.05,.075),n.vf=l,n.slip=ft(c);let b=t.gas&&ft(l)<7&&!t.brake&&!n.nb?1:0,E=t.brake&&l>11?.6:0,R=Zt(n.slip>2.8&&ft(l)>3?Wt(1.4,n.slip*.16):0,b*.7,E);if(n.smoke=R,R>.05&&h<.5)for(let _ of[-1,1])Math.random()<e*48*R&&Ss(n.x-T*1.35+a*_*.8,.16,n.z-y*1.35+o*_*.8,n.vx*.22+(Math.random()-.5)*1.4-T*b*3,.5+Math.random()*.7,n.vz*.22+(Math.random()-.5)*1.4-y*b*3,.9+Math.random()*.9,2)}function Ap(n,t,e,i){let s=Ut(t,e);if(s<9||n.z<-255)return;let r=bt(n.h),a=Ot(n.h);for(let o of[-1,1])Math.random()<i*Wt(26,s*.75)&&Ss(n.x-r*1.7-a*o*.75,.2,n.z-a*1.7+r*o*.75,t*.42+(Math.random()-.5)*2,.8+Math.random()*s*.05,e*.42+(Math.random()-.5)*2,.5+Math.random()*.5,3)}function Rp(n,t,e,i){let s=Ut(t,e);if(s<2.5)return 0;let r=0,a=bt(n.h),o=Ot(n.h);for(let l of[-1.3,1.3])for(let c of[-1,1]){let h=n.x+a*l-o*c*.82,f=n.z+o*l+a*c*.82;if(jr(h,f)>.5){r++;let u=Wt(14,s*i*13+Math.random());for(let d=0;d<zt(u);d++){let g=1+Math.random()*s*.16,v=Math.random();Ss(h,.06,f,t*(.15+.35*v)-o*c*g,1+Math.random()*s*.16,e*(.15+.35*v)+a*c*g,.45+Math.random()*.5,0)}Math.random()<i*s*.35&&Ss(h,.2,f,t*.3,1.1,e*.3,.8,3),Math.random()<i*9&&Gu(h,f)}}return r}function Ku(n,t){for(let e of[1.25,-1.25]){let i=bt(n.h),s=Ot(n.h),r={x:n.x+i*e,z:n.z+s*e,y:0},a=r.x,o=r.z;lo(r,.98,(l,c)=>{let[h,f]=ho(n),u=h*l+f*c,d=ft(h*c-f*l);if(t&&d>5)for(let g=0;g<Wt(5,d*.22);g++)Ss(r.x-l*.95,.35+Math.random()*.4,r.z-c*.95,h*(.3+Math.random()*.5)+l*Math.random()*3+(Math.random()-.5)*3,1+Math.random()*3.4,f*(.3+Math.random()*.5)+c*Math.random()*3+(Math.random()-.5)*3,.3+Math.random()*.45,1);if(u<0)if(mm(r.x-l,r.z-c,-u),t){n.vx-=l*u*1.25,n.vz-=c*u*1.25;let g=(i*c-s*l)*e*-u*.05;n.h-=Kt(g,-.12,.12)*.6}else n.sp*=.4,n.vx=n.vz=0}),n.x+=r.x-a,n.z+=r.z-o}}function Zy(){for(let n=0;n<wn.length;n++){let t=wn[n];if(t.ai!=="off")for(let e=n+1;e<wn.length;e++){let i=wn[e];if(!(i.ai==="off"||ft(t.x-i.x)>5.5||ft(t.z-i.z)>5.5))for(let s of[1.25,-1.25])for(let r of[1.25,-1.25]){let a=t.x+bt(t.h)*s,o=t.z+Ot(t.h)*s,l=i.x+bt(i.h)*r,c=i.z+Ot(i.h)*r,h=a-l,f=o-c,u=Ut(h,f);if(u>1.95||u<1e-4)continue;h/=u,f/=u;let d=(1.95-u)/2;t.x+=h*d,t.z+=f*d,i.x-=h*d,i.z-=f*d;let[g,v]=ho(t),[m,p]=ho(i),M=(g-m)*h+(v-p)*f;if(M<0){let T=-M*.62;t.vx+=h*T,t.vz+=f*T,i.vx-=h*T,i.vz-=f*T,t.h+=Kt((bt(t.h)*f-Ot(t.h)*h)*-s*T*.02,-.1,.1),i.h+=Kt((bt(i.h)*f-Ot(i.h)*h)*r*T*.02,-.1,.1),mm((a+l)/2,(o+c)/2,-M);let y=t.ai==="player"?i:i.ai==="player"?t:null;y&&-M>6&&(y.ai==="traffic"||y.ai==="patrol")&&kc(1,"You hit another car")}}}}}function yu(n,t,e,i,s,r){let a=Me(gi(t-n.x,e-n.z)-n.h),o=Zt(1.5,ft(n.sp))/r*s,l=Kt(a,-o,o);n.h=Me(n.h+l*On(n.sp||1)),n.steer=Pe(n.steer,Kt(-a*1.5,-1,1),8,s),n.wst=Kt(a,-.5,.5),ft(a)>.5&&(i=Wt(i,7));let c=i-n.sp;n.brake=c<-.8||i<.1?1:0,n.sp+=Kt(c,-16*s,(n.type===3?10:4.2)*s)}function gm(n,t,e){let i=F.car||F,s=n.ai==="patrol"?21+Vn*2.5:11.5;n.vx*=Zs(-2.6*t),n.vz*=Zs(-2.6*t);let r=Ut(i.x-n.x,i.z-n.z),a=!1;if(n.ai==="patrol"){if(a=r<70&&ky(n.x,n.z,i.x,i.z),n.sees=a,n.rev>0)n.rev-=t,n.sp=Pe(n.sp,-7,4,t),n.h+=t*.7*(n.rs||1),n.rev<=0&&bc(n);else if(a){n.st="free";let c=F.car?.35:0;yu(n,i.x+(F.car?F.car.vx:0)*c,i.z+(F.car?F.car.vz:0)*c,r<9&&!F.car?3:r<7?5+(F.car?Ut(F.car.vx,F.car.vz)*.8:0):s,t,5.5)}else n.st==="free"&&bc(n);n.rev<=0&&(ft(n.sp)<1.4||Ut(n.x-(n.lx??1e9),n.z-(n.lz??0))<.6*t?n.stuck+=t:n.stuck=Zt(0,n.stuck-t),n.stuck>1.6&&r>6&&(n.stuck=0,n.rev=1.3,n.rs=Math.random()<.5?1:-1)),n.lx=n.x,n.lz=n.z}if(n.ai==="traffic"&&Jy(n,t),!a&&!(n.rev>0)){let c=n.ni*80,h=n.nj*80,f=Ne[n.d],u=ze[n.d];if(n.st==="drive"){let d=1.9-n.off,g=c-f*13.6-u*d,v=h-u*13.6+f*d,m=(g-n.x)*f+(v-n.z)*u,p=Zt(0,m-8);if(n.ai==="traffic"&&m<16){let y=Mc(n.d%2,e);(y===0||y===1&&m>5)&&(s=m<.7?0:Wt(s,m*.85))}if(m<14&&(s=Wt(s,n.ai==="patrol"?13:9)),m<.8&&s>0){let y=[];for(let b=0;b<4;b++)b!==(n.d+2)%4&&oo(n.ni+Ne[b],n.nj+ze[b])&&y.push(b);y.length||y.push((n.d+2)%4),n.nd=n.ai==="patrol"?y.reduce((b,E)=>Ut((n.ni+Ne[b])*80-i.x,(n.nj+ze[b])*80-i.z)<=Ut((n.ni+Ne[E])*80-i.x,(n.nj+ze[E])*80-i.z)?b:E):y[zt(Math.random()*y.length)],n.st="cross",n.ct=0,n.u=0,n.off=0,n.path=qu(n.ni,n.nj,n.d,n.nd)}let M=g-f*p,T=v-u*p;m>-3&&yu(n,M+f*3,T+u*3,Cp(n,s),t,4.6)}else{let d=n.path,g=n.nd!==n.d;n.u+=Zt(.3,n.sp)*t/d.len;let[v,m]=n.u+3.4/d.len<1?Yu(d,n.u+3.4/d.len):[d.b[0]+Ne[n.nd]*3.4,d.b[1]+ze[n.nd]*3.4];yu(n,v,m,Cp(n,g?Wt(s,7.2):s),t,4.2),n.ct+=t,(n.u>=.97||n.ct>9)&&(n.d=n.nd,n.ni+=Ne[n.d],n.nj+=ze[n.d],n.st="drive",n.ct>9&&bc(n))}}let o=bt(n.h),l=Ot(n.h);n.x+=(o*n.sp+n.vx)*t,n.z+=(l*n.sp+n.vz)*t,n.wheel+=n.sp*t/ri[n.type].wr,n.wr2=Kt(Me(n.h-(n.h0??n.h))/t*n.sp*.006,-.08,.08),n.h0=n.h,n.wp=Kt((n.sp-(n.s0??n.sp))/t*-.0034,-.05,.075),n.s0=n.sp,(n.ai==="patrol"||Ut(n.vx,n.vz)>.3)&&Ku(n,!1),n.ai==="traffic"&&r>175&&ta(n,i.x,i.z,85,165)}function Jy(n,t){if(n.st!=="drive")return;let e=Ne[n.d],i=ze[n.d];if(n.off>0){n.pt-=t;let o=n.pt>0?3.5:0;n.off+=Kt(o-n.off,-2.4*t,2.4*t);return}let s=n.blk;if(!s||n.sp>.6){n.bw=0;return}if(!(!(s===F||s.ai==="idle"||s.ai==="player")||(n.bw=(n.bw||0)+t,n.bw<2)||(n.ni*80-n.x)*e+(n.nj*80-n.z)*i<30)){for(let o of wn){if(o===n||o.ai==="off")continue;let l=o.x-n.x,c=o.z-n.z,h=l*e+c*i,f=-l*i+c*e;if(h>-4&&h<36&&f<-1.6&&f>-6)return}n.bw=0,n.off=.01,n.pt=3.4,n.x-=e*.3,n.z-=i*.3}}function Cp(n,t){n.blk=null;let e=bt(n.h),i=Ot(n.h);if(n.ai==="patrol")return t;let s=(r,a,o,l,c)=>{let h=r-n.x,f=a-n.z,u=h*e+f*i,d=ft(-h*i+f*e);if(u>0&&u<4+o+n.sp*1.1&&d<(n.off>.1?.95:1.5)){let g=Zt(0,(u-o-(n.off>.1?2.2:3.4))*1.1+Zt(0,l)*.5);g<t&&(t=g,n.blk=c)}};for(let r of wn)if(r!==n&&r.ai!=="off"&&ft(r.x-n.x)<20&&ft(r.z-n.z)<20){let a=ho(r);s(r.x,r.z,1.4,a[0]*e+a[1]*i,r)}for(let r of Hn)r.st==="cross"&&ft(r.x-n.x)<16&&ft(r.z-n.z)<16&&s(r.x,r.z,.8,0,r);if(F.car||s(F.x,F.z,.4,0,F),t<.2){if(n.wait=(n.wait||0)+1/60,n.wait>14){n.wait=0;let r=F.car||F;Ut(n.x-r.x,n.z-r.z)>45&&ta(n,r.x,r.z,60,165)}}else n.wait=0;return t}function Ky(n,t){let e=Wt(1,Ut(t.x,t.y)),i=0;if(e>.05){let c=bn+gi(-t.x,t.y);F.h=Me(F.h+Kt(Me(c-F.h),-11*n,11*n)),i=e*(e>.92&&(ea||t.run)||t.run?6.4:3.1)}F.sp=Pe(F.sp,i,9,n);let s=bt(F.h)*F.sp,r=Ot(F.h)*F.sp;F.x+=s*n,F.z+=r*n,lo(F,.32);for(let c of wn){if(c.ai==="off"||ft(c.x-F.x)>4||ft(c.z-F.z)>4)continue;let h=bt(c.h),f=Ot(c.h),u=F.x-c.x,d=F.z-c.z,g=u*h+d*f,v=-u*f+d*h,m=ri[c.type].L/2+.3,p=ri[c.type].W+.3;if(ft(g)<m&&ft(v)<p&&F.y<1.1)if(p-ft(v)<m-ft(g)){let M=(p-ft(v))*On(v||1);F.x+=-f*M,F.z+=h*M}else{let M=(m-ft(g))*On(g);F.x+=h*M,F.z+=f*M}}let a=Bn(F.x,F.z);F.vy!==0?(F.vy-=13*n,F.y+=F.vy*n,F.y<=a?(F.y=a,F.vy=0,F.pose="",jr(F.x,F.z)>.4&&(Wu(F.x,F.z,0,0,60,2.8),Gu(F.x,F.z),pn.splash(.8))):F.pose="air"):F.y=Pe(F.y,a,16,n);let o=Kt(F.sp/6.4,0,1);F.amp=Pe(F.amp,F.sp>.2?.32+o*.68:0,10,n);let l=zt(F.ph/Lt+.5);if(F.ph+=n*(F.sp>.2?4.5+F.sp*1.15:0),zt(F.ph/Lt+.5)!==l&&F.vy===0&&F.sp>.4){let c=l%2?1:-1,h=F.x+bt(F.h)*.25-Ot(F.h)*.09*c,f=F.z+Ot(F.h)*.25+bt(F.h)*.09*c;jr(h,f)>.4?(Wu(h,f,s*.35,r*.35,12+zt(F.sp*5),.7+F.sp*.27),Gu(h,f),pn.splash(.2+F.sp*.05)):pn.step()}}function $y(n){let t=n.bi*80+40,e=n.bj*80+40,i=On(n.x-t),s=On(n.z-e),r=Math.random()<.5,a=n.bi+(r?i:0),o=n.bj+(r?0:s);if(a<-3||a>2||o<-3||o>2)return;let l=(Math.random()-.5)*2.4;n.w=r?[[t+i*32.4,e+s*(30.2+l*.5)],[t+i*48,e+s*(30.2+l)]]:[[t+s*0+i*(30.2+l*.5),e+s*32.4],[t+i*(30.2+l),e+s*48]],n.ax=r,n.nb=[a,o],n.st="kerb",n.t=22}var gc=(n,t,e,i,s)=>{let r=t-n.x,a=e-n.z,o=Ut(r,a);if(o<.12)return!0;let l=Wt(o,i*s);return n.x+=r/o*l,n.z+=a/o*l,n.h=Me(n.h+Kt(Me(gi(r,a)-n.h),-8*s,8*s)),n.amp=Pe(n.amp,.3+i*.07,6,s),n.ph+=s*(4.2+i),n.y=Pe(n.y,Bn(n.x,n.z),14,s),o<.3},xm=(n,t,e,i,s)=>{for(let r of Hn)(r.st==="walk"||r.st==="stand")&&Ut(r.x-n,r.z-t)<e&&(r.st="watch",r.t=i*(.7+Math.random()*.6),r.fx=n,r.fz=t,r.pose=s)},Mu=n=>{n.pose=n.spot?n.idle:"",n.spot?n.st="back":(n.st="walk",vm(n))};function _m(n,t){let e=F.car||F;if(Ut(n.x-e.x,n.z-e.z)>128&&hm(n,e.x,e.z,70),n.st!=="air"&&n.st!=="down")for(let i of wn){if(i.ai==="off")continue;let s=n.x-i.x,r=n.z-i.z;if(ft(s)>14||ft(r)>14)continue;let[a,o]=ho(i),l=Ut(a,o),c=bt(i.h),h=Ot(i.h),f=s*c+r*h,u=-s*h+r*c;if(l>3&&ft(f)<2.5&&ft(u)<1.15){n.st="air",n.vx=a*.55-h*On(u)*2.5,n.vz=o*.55+c*On(u)*2.5,n.vy=3+l*.1,n.pose="flail",pn.crash(.25),i.ai==="player"&&kc(1,"Watch the pavement");break}let d=(a*s+o*r)/Zt(.1,Ut(s,r));(i.ai!=="traffic"||n.st==="cross")&&d>5&&Ut(s,r)<d*.75&&ft(u)<3.4&&(n.st="flee",n.t=1.6,n.fx=i.x+c*f,n.fz=i.z+h*f)}if(n.st==="stand"){n.amp=Pe(n.amp,0,6,t),n.h=Me(n.h+Kt(Me(n.a+Lt+bt(pe*.5+n.gs)*.35-n.h),-3*t,3*t));return}if(n.st==="back"){let i=.55+n.spot.m.length*.1;gc(n,n.spot.x+bt(n.a)*i,n.spot.z+Ot(n.a)*i,1.5,t)&&(n.st="stand",n.pose=n.idle);return}if(n.st==="watch"){n.t-=t,n.amp=Pe(n.amp,0,6,t),n.h=Me(n.h+Kt(Me(gi(n.fx-n.x,n.fz-n.z)-n.h),-7*t,7*t)),n.t<=0&&Mu(n);return}if(n.st==="kerb"){if(n.t-=t,gc(n,n.w[0][0],n.w[0][1],1.5,t)){n.amp=Pe(n.amp,0,8,t),n.h=Me(n.h+Kt(Me(gi(n.w[1][0]-n.x,n.w[1][1]-n.z)-n.h),-4*t,4*t));let i=pe%18;(n.ax?i>9&&i<11:i<2)&&(n.st="cross")}n.t<=0&&Mu(n);return}if(n.st==="cross"){if(gc(n,n.w[1][0],n.w[1][1],2.5,t)){[n.bi,n.bj]=n.nb;let[i,s]=n.nb;vm(n),n.bi=i,n.bj=s,n.st="walk",n.cd=12+Math.random()*20}return}if(n.st==="walk"&&n.lead){let i=n.lead;if(i.st==="air"||i.st==="down")return;let s=i.x-Ot(i.h)*n.side,r=i.z+bt(i.h)*n.side,a=Ut(s-n.x,r-n.z);a>.25?gc(n,s,r,Kt(i.v+a*1.2,0,4),t):(n.amp=Pe(n.amp,i.amp,6,t),n.ph+=t*(4.2+i.v),n.h=Me(n.h+Me(i.h-n.h)*Wt(1,6*t)));return}if(n.st==="walk"){if(n.cd-=t,n.cd<=0&&ft(ft(n.x-n.bi*80-40)-qi)<1.4&&ft(ft(n.z-n.bj*80-40)-qi)<1.4&&(n.cd=7,Math.random()<.75&&($y(n),n.st==="kerb")))return;n.s+=n.dir*n.v*t;let[i,s,r]=mf(n),a=i-n.x,o=s-n.z,l=Ut(a,o);if(l>.6){let c=Wt(l,2.6*t);n.x+=a/l*c,n.z+=o/l*c,n.h=Me(n.h+Kt(Me(gi(a,o)-n.h),-6*t,6*t)),l>2&&(n.s-=n.dir*n.v*t)}else n.x=i,n.z=s,n.h=Me(n.h+Kt(Me(r-n.h),-5*t,5*t));n.amp=Pe(n.amp,.34,5,t),n.ph+=t*(4.4+n.v),n.pose="",n.y=Pe(n.y,Bn(n.x,n.z),12,t)}else if(n.st==="flee"){n.t-=t;let i=gi(n.x-n.fx,n.z-n.fz);n.h=Me(n.h+Kt(Me(i-n.h),-14*t,14*t)),n.x+=bt(i)*5.4*t,n.z+=Ot(i)*5.4*t,n.amp=1,n.ph+=t*12,n.y=Pe(n.y,Bn(n.x,n.z),12,t),lo(n,.3),n.t<=0&&Mu(n)}else if(n.st==="air"){n.vy-=10*t,n.x+=n.vx*t,n.z+=n.vz*t,n.y+=n.vy*t,n.pitch=(n.pitch||0)-t*5,lo(n,.3);let i=Bn(n.x,n.z);n.y<i+.15&&n.vy<0&&(n.y=i+.15,n.st="down",n.t=2.4,n.pitch=-Lt/2,n.pose="",n.amp=0,jr(n.x,n.z)>.4&&Wu(n.x,n.z,0,0,50,2.4))}else n.t-=t,n.t<.7&&(n.pitch=-Lt/2*Zt(0,n.t/.7),n.y=Bn(n.x,n.z)+.15*Zt(0,n.t)),n.t<=0&&(n.pitch=0,n.st="flee",n.t=3,n.fx=(F.car||F).x,n.fz=(F.car||F).z)}function vm(n){n.bi=Kt(zt(n.x/80),-3,2),n.bj=Kt(zt(n.z/80),-3,2);let t=1e9,e=0;for(let i=0;i<221;i+=4){n.s=i;let[s,r]=mf(n),a=Ut(s-n.x,r-n.z);a<t&&(t=a,e=i)}n.s=e}function jy(n){let t=F.car||F,e=!1;if(vs.forEach((i,s)=>{s<Vn&&i.ai==="off"&&(i.ai="patrol",i.stuck=i.rev=0,ta(i,t.x,t.z,70,150)||(i.ai="off")),i.ai==="patrol"&&(i.sees&&(e=!0),Ut(i.x-t.x,i.z-t.z)>230&&ta(i,t.x,t.z,80,150),Vn===0&&Ut(i.x-t.x,i.z-t.z)>90&&(i.ai="off",i.z=-900,i.x=s*10,i.sees=!1))}),Vn){kr=e?0:kr+n,le("heat").classList.toggle("cool",kr>1.5),kr>9&&(Vn--,kr=Vn?4:0,Ts(),Vn||(Pi("You lost them"),pn.chime(),le("heat").classList.remove("cool"),vs.forEach(r=>{r.ai==="patrol"&&(r.ai="traffic",bc(r),setTimeout(()=>{r.ai==="traffic"&&(r.ai="off",r.z=-900)},9e3))})));let i=vs.some(r=>r.ai==="patrol"&&Ut(r.x-t.x,r.z-t.z)<(F.car?5.6:4.2)),s=F.car?Ut(F.car.vx,F.car.vz)<4:!0;eo=i&&s?eo+n:Zt(0,eo-n*2),eo>(F.car?2.4:1.6)&&Qy()}}function Qy(){let n=Wt($e.cash,Ln($e.cash*.15/10)*10+50);$e.cash-=n,xf(),Vn=0,eo=0,Re=null,Vc(),Pi("Pulled over",n?`The fine was $${n}. Your roadster is out front.`:"They let you off with a warning.",3600),Es("error"),Ts(),le("heat").classList.remove("cool")}function Vc(){F.car&&(F.car.ai="idle",F.car.vx=F.car.vz=0,F.car=null),vs.forEach((n,t)=>{n.ai==="patrol"&&(n.ai="off",n.x=t*10,n.z=-900)});for(let n of wn)n!==He&&Ut(n.x-6,n.z-132)<9&&(n.x=200+wn.indexOf(n)*6%40,n.z=85.4,n.h=Lt/2,n.ai==="traffic"&&ta(n,0,130,60,200));Object.assign(He,{x:5.3,z:132,h:Lt,vx:0,vz:0,ai:"idle",sp:0}),Object.assign(F,{x:Cc[0],z:Cc[1],h:Lt,y:.15,vy:0,sp:0,pose:""}),bn=Lt,Vn=0,Ts()}function $u(n){let t=Hy();if(He.kit<1&&$s-Ks>2.2){let i=He.kit;He.kit=Wt(1,i+n/5),zt(i*14)!==zt(He.kit*14)&&pn.door(),He.kit===1&&(_f=0,pn.chime(),Es("success"),Pi(ri[He.type].name,ea?"Built. Walk up to it and tap Drive":"Built. Walk up to it and press E",3200))}for(let i of wn){if(i.ai==="player")Yy(i,t,n),Ku(i,!0),Ap(i,i.vx,i.vz,n),Rp(i,i.vx,i.vz,n)&&Math.random()<n*7&&pn.splash(Wt(.7,Ut(i.vx,i.vz)*.03));else if(i.ai==="idle"){let s=Ut(i.vx,i.vz);if(s>.02){let r=Zt(0,1-7*n/s)*Zs(-.8*n);i.vx*=r,i.vz*=r,i.x+=i.vx*n,i.z+=i.vz*n,Ku(i,!0)}i.brake=0,i.wr2=i.wp=0}else i.ai!=="off"&&(gm(i,n,pe),Ut(i.x-(F.car||F).x,i.z-(F.car||F).z)<45&&(Rp(i,bt(i.h)*i.sp,Ot(i.h)*i.sp,n*.6),Ap(i,bt(i.h)*i.sp,Ot(i.h)*i.sp,n*.6)));if(i.ai!=="off")if(Ut(i.x-(F.car||F).x,i.z-(F.car||F).z)<48)qy(i,n);else{i.hy=void 0,i.sw=null,i.roll=Pe(i.roll,0,5,n),i.pitch=Pe(i.pitch,0,5,n);let s=Bn(i.x+bt(i.h)*1.3,i.z+Ot(i.h)*1.3),r=Bn(i.x-bt(i.h)*1.3,i.z-Ot(i.h)*1.3);i.y=Pe(i.y,(s+r)/2,14,n),i.gp=Pe(i.gp||0,gi(r-s,2.6),14,n)}}Zy(),F.car?(F.x=F.car.x,F.z=F.car.z):Ky(n,t),Hn.forEach(i=>_m(i,n)),jy(n),Wy(n);let e=F.car||F;Kr.forEach((i,s)=>{!$e.got.includes(s)&&Ut(i[0]-e.x,i[1]-e.z)<(F.car?2.6:1.5)&&($e.got.push(s),$e.cash+=50,xf(),Ts(),pn.chime(),Es("light"),Pi("Orange slice, $50",$e.got.length===24?"That was the last one. You found all 24.":`${24-$e.got.length} left on the island`))})}var Br={x:0,y:6,z:170,tx:0,ty:8,tz:0},Su=60;function ju(n){let t=F.car,e=Se.aspect,i=e<1,s,r,a,o=t?Ut(t.vx,t.vz):0;if(t){let V=o>3&&t.vf>0?gi(t.vx,t.vz):t.h,K=t.vf<-2?t.h:t.h+Kt(Me(V-t.h),-.5,.5)*.5;pe-co>1.4&&(bn=Me(bn+Me(K-bn)*(1-Zs(-(3.2+o*.05)*n))),Yi=Pe(Yi,.17,2,n)),s=(i?7.6:6.1)+o*.022,r=1.15,a=58+Wt(22,o*.5)}else s=i?4.3:3.7,r=1.45,a=58+F.sp*.8,pe-co>2.5&&F.sp>1&&(bn=Me(bn+Kt(Me(F.h-bn),-1,1)*n*.9),Yi=Pe(Yi,.16,1.2,n));let l=(t||F).x,c=(t||F).z,h=(t||F).y+r,f=Ot(Yi),u=-bt(bn)*f,d=bt(Yi),g=-Ot(bn)*f,v=s;for(let V=.8;V<s;V+=.35){let K=l+u*V,Y=c+g*V,it=h+d*V,J=!1;for(let et of Rc(K,Y))it<et.h&&K>et.x0-.3&&K<et.x1+.3&&Y>et.z0-.3&&Y<et.z1+.3&&(J=!0);if(J){v=Zt(.9,V-.4);break}}Br.d=v<(Br.d??s)?v:Pe(Br.d??s,v,4,n);let m=t?0:-Ot(bn)*.42,p=t?0:bt(bn)*.42,M=l+u*Br.d+m,T=Zt(Bn(l,c)+.35,h+d*Br.d),y=c+g*Br.d+p,b=t?3:2,E=l-u/f*b+m,R=h+.15-0-d*1.2,_=c-g/f*b+p,w=bs?vn(0,3.2,$s-Ks):0,C=0,U=4.6,O=176,H=vn(0,1,w);Xr=Zt(0,Xr-n*2.2);let I=Xr*Xr*.25;if(Se.position.set(oe(C,M,H)+(Math.random()-.5)*I,oe(U,T,H)+(Math.random()-.5)*I,oe(O,y,H)),we.set(oe(C+qs.x*100,E,H),oe(U+qs.y*100-2,R,H),oe(O+qs.z*100,_,H)),_f&&He.kit<1){let V=-.75+He.kit*2.5;Se.position.set(He.x+bt(He.h+V)*6.6,1.9-He.kit*.5,He.z+Ot(He.h+V)*6.6),we.set(He.x,.75,He.z)}Se.lookAt(we),Su=Pe(Su,a,4,n),Se.fov=oe(62,Su,H)*(i?1.18:1),Se.updateProjectionMatrix(),mn.uMorph.value=bs?vn(.1,2.6,$s-Ks):0}var $s=0,_f=0,nn=0,Zi="auto",Qu=0,Pp=-1,t1=te("#ffb878"),e1=te("#ff6a24"),n1=te("#7f9cff"),i1=te(15316108),s1=te(14251850),r1=te(1380130),a1=Ke(.35,.8,.45).normalize(),io=Ke(0,1,0);function uo(n){let t=nn;if(Zi==="auto"){yn&&(Qu+=n);let h=Qu%420;t=h<40?0:h<130?(h-40)/90:h<160?1+(h-130)/30*.3:h<210?1.3+(h-160)/50*.7:h<370?2:2-(h-370)/25,t<0&&(t=0),nn=ft(t-nn)>.3?Pe(nn,t,1.4,n):t}else t={morning:0,golden:1.12,night:2}[Zi],nn=Pe(nn,t,1.3,n),ft(nn-t)<.004&&(nn=t);let e=nn<1?oe(.185,.075,nn):nn<1.3?oe(.075,.012,(nn-1)/.3):oe(.012,-.16,(nn-1.3)/.7);qs.set(0,e,-1).normalize();let i=vn(.25,1,nn),s=vn(1.42,1.95,nn);mn.uGold.value=i,mn.uNight.value=s;let r=vn(-.012,.022,e);r>.001?(io.set(0,Zt(e,.05),-1).normalize(),En.color.copy(t1).lerp(e1,i),En.intensity=5.2*r):(io.copy(a1),En.color.copy(n1),En.intensity=.42*s),ao.uLit.value.setRGB(oe(oe(1,1.35,i),.2,s),oe(oe(.86,.62,i),.15,s),oe(oe(.76,.42,i),.26,s)),ao.uDim.value=1-.75*s,Ue.fog.color.copy(i1).lerp(s1,i).lerp(r1,s);let a=Ce.emissive;Js.uLamp.value=a*vn(1.3,1.6,nn),Ou.emissiveIntensity=a*oe(1.5,3.4,s);let o=a*oe(oe(.12,1.1,i),4.2,s);Fu.color.setScalar(o),Bu.color.setRGB(9,6,3.2).multiplyScalar(Js.uLamp.value),nf.uniforms.uExp.value=oe(.78,1.12,s),Dc.color.setRGB(.003,.102,.133).multiplyScalar(1-.8*s),Zr.emissiveIntensity=.8*(1-s);let l=F.car;Hr.intensity=l?95*vn(1.2,1.7,nn)*a:0,l&&(Hr.position.set(l.x+bt(l.h)*1.9,.8,l.z+Ot(l.h)*1.9),Hr.target.position.set(l.x+bt(l.h)*16,.1,l.z+Ot(l.h)*16),Hr.target.updateMatrixWorld());let c=Ln(nn*14);c!==Pp&&(Pp=c,Yp())}var o1=te("#ffe2b0").multiplyScalar(3.2),l1=te("#3a0204"),c1=te("#ff1408").multiplyScalar(.9),h1=te("#ff1a0a").multiplyScalar(9),xc=new jt,pi=new jt,_c=new jt,Kb=new ls;function tf(){let n=ri.map(()=>0),t=0,e=0;for(let s of wn){if(s.ai==="off")continue;let r=mu[s.type],a=n[s.type]++,o=ri[s.type];Vu[s.type].array[a]=s.kit;let l=vn(.3,.62,s.kit),c=s.kit<1?(1-l)*7:0;Oe.setFromEuler(Wr.set((s.gp||0)+s.pitch,s.h,s.roll,"YXZ")),xc.compose(we.set(s.x,s.y,s.z),Oe,dn.set(1,1,1));for(let f in r)r[f].setMatrixAt(a,xc);r.paint.setColorAt(a,s.col);let h=s.ai!=="idle";r.head.setColorAt(a,h?o1:tm),r.tail.setColorAt(a,!Ce.emissive||!h?l1:s.brake?h1:c1);for(let f of[o.wb,-o.wb])for(let u of[-1,1]){let d=s.sw?s.sw[(f>0?0:2)+(u>0?1:0)]:0,g=d*.5*u;Oe.setFromEuler(Wr.set(s.wheel%(2*Lt),f>0&&s.wst||0,0,"YXZ"));let v=o.wr/.335;if(pi.compose(we.set(u*(o.W-.115),o.wr+d,f),Oe,dn.set(u*1,v,v)),u<0&&(Oe.setFromEuler(Wr.set(-s.wheel%(2*Lt),Lt+(f>0&&s.wst||0),0,"YXZ")),pi.compose(we.set(u*(o.W-.115),o.wr+d,f),Oe,dn.set(1,v,v))),c&&(pi.elements[13]+=c,pi.elements[12]+=u*c*.5,l<=0&&(pi.elements[13]=-60)),d){_c.makeRotationZ(-g);let m=pi.elements,p=m[12],M=m[13],T=m[14];m[12]=m[13]=m[14]=0,pi.premultiply(_c),m[12]=p,m[13]=M,m[14]=T}pi.premultiply(xc),Mp.setMatrixAt(t,pi),Sp.setMatrixAt(t,pi),bp.setMatrixAt(t++,pi)}if(s.type===3)for(let f of[-1,1]){_c.makeTranslation(f*.27,o.cab.H+.16,-.35).premultiply(xc),Ja.setMatrixAt(e,_c);let u=s.ai==="patrol"&&bt(pe*16)*f>0;Ja.setColorAt(e++,u?f>0?u1:f1:d1)}}ri.forEach((s,r)=>{for(let a in mu[r]){let o=mu[r][a];o.count=n[r],o.instanceMatrix.needsUpdate=!0,Vu[r].needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}});for(let s of[Mp,Sp,bp])s.count=t,s.instanceMatrix.needsUpdate=!0;Ja.count=e,e&&(Ja.instanceMatrix.needsUpdate=!0,Ja.instanceColor.needsUpdate=!0);for(let s in Sc)Sc[s]=0;if(!F.car)gu(F);else if(F.car.type===0){let s=F.car;gu({x:s.x+Ot(s.h)*.36-bt(s.h)*.28,z:s.z-bt(s.h)*.36-Ot(s.h)*.28,y:s.y+.02,h:s.h,pitch:0,roll:0,ph:0,amp:0,pose:"sit",look:F.look})}Se.getWorldDirection(xi);{let s=xi.x,r=xi.z;for(let a of Hn){let o=a.x-Se.position.x,l=a.z-Se.position.z;o*o+l*l<9500&&o*s+l*r>-7&&gu(a)}}for(let s in Ws)Ws[s].count=Sc[s],Ws[s].instanceMatrix.needsUpdate=Ws[s].instanceColor.needsUpdate=!0;let i=0;Kr.forEach((s,r)=>{$e.got.includes(r)||(Oe.setFromEuler(Wr.set(0,pe*1.6+r,0)),Jr.setMatrixAt(i++,ys.compose(we.set(s[0],Bn(s[0],s[1])+1.15+bt(pe*2+r)*.12,s[1]),Oe,dn.set(1,1,1))))}),Jr.count=i,Jr.instanceMatrix.needsUpdate=!0}var u1=te("#ff7a10").multiplyScalar(9),f1=te("#16e0d0").multiplyScalar(7),d1=te("#2a3a3a"),ym=new ve;ym.setAttribute("position",new Qt([-1,-1,0,3,-1,0,-1,3,0],3));var p1=new Os,Mm=new Ns,vf=new Ae(ym);vf.frustumCulled=!1;Mm.add(vf);var go=(n,t,e={})=>new an({uniforms:Object.fromEntries(Object.entries(n).map(([i,s])=>[i,{value:s}])),vertexShader:"varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vU;
`+t,depthTest:!1,depthWrite:!1,...e}),$a=(n,t)=>{vf.material=n,un.setRenderTarget(t),un.render(Mm,p1)},Ip={type:Un,depthBuffer:!1},ef=6,Ji,qr,$n=[],bu=go({t:null,px:new Bt},"uniform sampler2D t; uniform vec2 px; vec3 k(vec2 o){ vec3 c=min(texture2D(t,vU+o*px).rgb,vec3(30.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(1.05,2.6,l)/(1.+l*.06);} void main(){ gl_FragColor=vec4((k(vec2(-1,-1))+k(vec2(1,-1))+k(vec2(-1,1))+k(vec2(1,1)))*.25,1.); }"),Eu=go({t:null,px:new Bt},"uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vU).rgb*4.; c+=texture2D(t,vU+px*vec2(-1.,-1.)*1.5).rgb+texture2D(t,vU+px*vec2(1.,-1.)*1.5).rgb+texture2D(t,vU+px*vec2(-1.,1.)*1.5).rgb+texture2D(t,vU+px*vec2(1.,1.)*1.5).rgb; gl_FragColor=vec4(c/8.,1.); }"),wu=go({t:null,px:new Bt,k:1},"uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+px*vec2(-2.,0.)).rgb+texture2D(t,vU+px*vec2(2.,0.)).rgb+texture2D(t,vU+px*vec2(0.,2.)).rgb+texture2D(t,vU+px*vec2(0.,-2.)).rgb+2.*(texture2D(t,vU+px*vec2(-1.,1.)).rgb+texture2D(t,vU+px*vec2(1.,1.)).rgb+texture2D(t,vU+px*vec2(1.,-1.)).rgb+texture2D(t,vU+px*vec2(-1.,-1.)).rgb); gl_FragColor=vec4(c/12.*k,1.); }",{blending:Rr,transparent:!0}),Lp=go({t:null,td:null,s:new Bt,asp:1,k:0,sd:0},"uniform sampler2D t,td; uniform vec2 s; uniform float asp,k,sd; void main(){ vec3 a=vec3(0.); if(k>.001){ vec2 d=(s-vU)/30.*.96; vec2 p=vU+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float w=1.; for(int i=0;i<30;i++){ if(p.x>=0.&&p.x<=1.&&p.y>=0.&&p.y<=1.){ float sk=step(.99999,texture2D(td,p).r); vec2 q=(p-s)*vec2(asp,1.); a+=min(texture2D(t,p).rgb,vec3(7.))*sk*w*exp(-dot(q,q)*11.); } w*=.965; p+=d; } a*=k/30.; } gl_FragColor=vec4(a,1.); }"),nf=go({t:null,td:null,tb:null,tr:null,uBloom:.05,uRays:1,uBlur:1,uInv:new jt,uPrev:new jt,uC:new Ee,uE:new z,uExp:.78,uT:0,uPx:new Bt},`uniform sampler2D t,td,tb,tr; uniform vec2 uPx; uniform float uBloom,uRays,uBlur,uExp,uT; uniform mat4 uInv,uPrev; uniform vec4 uC; uniform vec3 uE;
  bool mine(vec3 w){ vec3 d=w-uC.xyz; float s=sin(uC.w),c=cos(uC.w); vec2 q=vec2(d.x*c-d.z*s,d.x*s+d.z*c); return abs(q.x)<uE.x&&abs(q.y)<uE.z&&d.y>.04&&d.y<uE.y; }
  vec3 wp(vec2 u){ vec4 p=uInv*vec4(vec3(u,texture2D(td,u).r)*2.-1.,1.); return p.xyz/p.w; }
  vec3 film(vec3 x){ x*=mat3(.97,.015,.015,.02,.96,.02,.015,.02,.965); return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){ vec3 c=texture2D(t,vU).rgb;
    if(uBlur>.001){ vec3 w=wp(vU); if(!mine(w)){ vec4 q=uPrev*vec4(w,1.); vec2 v=(vU-(q.xy/q.w*.5+.5))*uBlur; float l=length(v); v*=min(1.,.045/max(l,1e-5)); if(l>.0008){ float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5, a=1.; for(int i=0;i<9;i++){ vec2 u=vU+v*((float(i)+n)/8.-.5); if(!mine(wp(u))){ c+=min(texture2D(t,u).rgb,vec3(20.)); a+=1.; } } c/=a; } } }
    c+=texture2D(tb,vU).rgb*uBloom+(texture2D(tr,vU+vec2(uPx.x,uPx.y)).rgb+texture2D(tr,vU+vec2(-uPx.x,uPx.y)).rgb+texture2D(tr,vU+vec2(uPx.x,-uPx.y)).rgb+texture2D(tr,vU-uPx).rgb+texture2D(tr,vU+vec2(uPx.x*2.5,0.)).rgb+texture2D(tr,vU-vec2(uPx.x*2.5,0.)).rgb+texture2D(tr,vU+vec2(0.,uPx.y*2.5)).rgb+texture2D(tr,vU-vec2(0.,uPx.y*2.5)).rgb)*.125*uRays; vec2 e=vU-.5; c*=1.-dot(e,e)*.55; c=film(c*uExp); c=pow(c,vec3(1./2.2)); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12); c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.98,78.2)))*43758.5)-.5)/170.; gl_FragColor=vec4(c,1.); }`),_s=0,Wi=0,Ki=1,Ys="auto",m1=()=>Ys==="high"?Wt(devicePixelRatio,2):Ys==="low"?.8:Wt(devicePixelRatio,1.6)*Ki;function fo(){let[n,t]=Vy(),e=m1();un.setPixelRatio(1),_s=Zt(2,Ln(n*e)),Wi=Zt(2,Ln(t*e)),un.setSize(_s,Wi,!1),Se.aspect=n/t,[Ji,qr,...$n].forEach(i=>{i?.depthTexture?.dispose(),i?.dispose()}),Ji=new sn(_s,Wi,{type:Un,samples:Ys==="low"?0:4}),Ji.depthTexture=new wi(_s,Wi,Kn),qr=new sn(Zt(1,_s>>2),Zt(1,Wi>>2),Ip),$n=[];for(let i=0,s=_s>>1,r=Wi>>1;i<ef;i++,s>>=1,r>>=1)$n.push(new sn(Zt(2,s),Zt(2,r),Ip));lf.setSize(Zt(2,_s>>1),Zt(2,Wi>>1)),ao.uPx.value=Wi*.9,ao.uAsp.value=n/t}var Dp=0,Sm=()=>{clearTimeout(Dp),Dp=setTimeout(()=>{fo(),$r=!0,bs&&!yn&&ws()},120)};addEventListener("resize",Sm);addEventListener("orientationchange",()=>setTimeout(Sm,350));var cn=new xn,ja=new Xn,Gi=new Ee,Np=new Ee,Up=new jt,Tu=new jt,Au=Ke();function g1(){cn.fov=Se.fov,cn.aspect=Se.aspect,cn.near=Se.near,cn.far=700;let n=Se.position;cn.position.set(n.x,-n.y,n.z),cn.up.set(0,-1,0),Se.getWorldDirection(we),we.y*=-1,cn.up.set(0,1,0),cn.lookAt(dn.copy(cn.position).add(we)),cn.updateMatrixWorld(),cn.projectionMatrix.copy(Se.projectionMatrix),cn.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Js.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(cn.projectionMatrix).multiply(cn.matrixWorldInverse),ja.set($i,.02).applyMatrix4(cn.matrixWorldInverse),Gi.set(ja.normal.x,ja.normal.y,ja.normal.z,ja.constant);let t=cn.projectionMatrix.elements;Np.set((On(Gi.x)+t[8])/t[0],(On(Gi.y)+t[9])/t[5],-1,(1+t[10])/t[14]),Gi.multiplyScalar(2/Gi.dot(Np)),t[2]=Gi.x,t[6]=Gi.y,t[10]=Gi.z+1,t[14]=Gi.w,cn.projectionMatrixInverse.copy(cn.projectionMatrix).invert(),Tc.visible=Du.visible=so.visible=zc.visible=!1,un.setRenderTarget(lf),un.render(Ue,cn),Tc.visible=Du.visible=so.visible=!0}function ws(){un.info.reset(),Se.updateMatrixWorld();let n=F.car||F,t=124/2048;we.set(n.x,0,n.z),Se.getWorldDirection(dn),we.addScaledVector(dn.setY(0).normalize(),34);let e=xi.crossVectors($i,io).normalize(),i=dn.crossVectors(io,e),s=we.dot(e),r=we.dot(i);we.addScaledVector(e,Ln(s/t)*t-s).addScaledVector(i,Ln(r/t)*t-r),En.target.position.copy(we),En.position.copy(we).addScaledVector(io,420),En.target.updateMatrixWorld(),En.updateMatrixWorld(),un.shadowMap.needsUpdate=!!Ce.shadow,Fp++,Ce.planar&&(Ki>.9||Fp%2||$r)&&g1(),zc.visible=!!Ce.particles,un.setRenderTarget(Ji),un.render(Ue,Se),Tu.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse);let a=nf.uniforms;if(Ce.bloom){bu.uniforms.t.value=Ji.texture,bu.uniforms.px.value.set(1/_s,1/Wi),$a(bu,$n[0]);for(let h=1;h<ef;h++)Eu.uniforms.t.value=$n[h-1].texture,Eu.uniforms.px.value.set(1/$n[h-1].width,1/$n[h-1].height),$a(Eu,$n[h]);un.autoClear=!1;for(let h=ef-1;h>0;h--)wu.uniforms.t.value=$n[h].texture,wu.uniforms.px.value.set(1/$n[h].width,1/$n[h].height),$a(wu,$n[h-1]);un.autoClear=!0}Au.copy(Se.position).addScaledVector(qs,1e3).project(Se),Se.getWorldDirection(we);let o=we.dot(qs),l=Ce.volumetric?vn(.35,.85,o)*(1-mn.uNight.value):0;if(l>0){let h=Lp.uniforms;h.t.value=Ji.texture,h.td.value=Ji.depthTexture,h.s.value.set(Au.x*.5+.5,Au.y*.5+.5),h.asp.value=Se.aspect,h.k.value=l*.42*oe(.08,1,mn.uMorph.value),$a(Lp,qr)}a.uPx.value.set(1/qr.width,1/qr.height),a.t.value=Ji.texture,a.td.value=Ji.depthTexture,a.tb.value=$n[0].texture,a.tr.value=qr.texture,a.uBloom.value=Ce.bloom?.06:0,a.uRays.value=l>0?1:0,a.uInv.value.copy(Tu).invert(),a.uPrev.value.copy(Up),a.uBlur.value=Ce.blur&&yn&&!$r?Kt(.0165/Zt(.004,Pc),.5,1.8):0;let c=F.car;if(c){let h=ri[c.type];a.uC.value.set(c.x,c.y,c.z,c.h),a.uE.value.set(h.W+.3,1.95,h.L/2+.25)}else a.uC.value.set(F.x,F.y,F.z,F.h),a.uE.value.set(.6,2.1,.7);a.uT.value=pe%7,$a(nf,null),Up.copy(Tu),$r=!1}var Fp=0,$r=!0,Pc=1/60,x1=(()=>{let n=document.createElement("canvas");n.width=n.height=640;let t=n.getContext("2d");t.translate(320,320),t.fillStyle="#0d4f57",t.fillRect(-320,-320,640,640),t.fillStyle="#e3bd8d",t.fillRect(-320,-318,640,70),t.fillStyle="#d9cdb8",t.fillRect(-258,-258,516,516),t.fillStyle="#4b4f55",t.fillRect(-247,-247,494,494);for(let e=-3;e<3;e++)for(let i=-3;i<3;i++)t.fillStyle="#e9dfcc",t.fillRect(e*80+7,i*80+7,66,66);return t.fillStyle="#6c9a48",ff.forEach(e=>t.fillRect(e[0]-26,e[1]-26,52,52)),Ac.forEach(e=>{e.h<3||(t.fillStyle=e.h>32?"#9fb9bd":"#d5b9a2",t.fillRect(e.x0,e.z0,e.x1-e.x0,e.z1-e.z0))}),n})(),de=le("map").getContext("2d");function _1(){let n=F.car||F,t=F.car?1.05:1.5;de.setTransform(1,0,0,1,0,0),de.fillStyle="#0d4f57",de.fillRect(0,0,236,236),de.save(),de.beginPath(),de.arc(118,118,118,0,7),de.clip(),de.translate(118,118),de.rotate(bn+Lt),de.scale(t,t),de.translate(-n.x,-n.z),de.drawImage(x1,-320,-320);let e=(i,s,r,a)=>{de.fillStyle=a,de.beginPath(),de.arc(i,s,r/t,0,7),de.fill()};if(Kr.forEach((i,s)=>{$e.got.includes(s)||e(i[0],i[1],5,"#ff9414")}),F.car||e(He.x,He.z,6,"#d4141c"),vs.forEach(i=>i.ai==="patrol"&&e(i.x,i.z,8,bt(pe*14)>0?"#ff4f64":"#16e0d0")),Re){let i=Re.x-n.x,s=Re.z-n.z,r=Ut(i,s),a=100/t;r>a&&(i*=a/r,s*=a/r),e(n.x+i,n.z+s,12,"#fff"),e(n.x+i,n.z+s,9,"#ff4f00")}de.restore(),de.save(),de.translate(118,118),de.rotate(-Me((F.car||F).h-bn)),de.fillStyle="#08343c",de.strokeStyle="#fff",de.lineWidth=3,de.beginPath(),de.moveTo(0,-14),de.lineTo(10,11),de.lineTo(0,5),de.lineTo(-10,11),de.closePath(),de.fill(),de.stroke(),de.restore()}var pn=(()=>{let n,t,e,i,s,r,a,o,l,c=!0,h=0,f=0,u=()=>n&&n.state==="running",d=()=>{try{n=new(window.AudioContext||window.webkitAudioContext),t=n.createDynamicsCompressor(),t.connect(n.destination),o=n.createBuffer(1,n.sampleRate,n.sampleRate);let M=o.getChannelData(0);for(let b=0;b<M.length;b++)M[b]=Math.random()*2-1;s=n.createBiquadFilter(),s.type="lowpass",i=n.createGain(),i.gain.value=0,e=n.createOscillator(),e.type="sawtooth",r=n.createOscillator(),r.type="square",e.connect(s),r.connect(s),s.connect(i),i.connect(t),e.start(),r.start();let T=n.createBufferSource();T.buffer=o,T.loop=!0;let y=n.createBiquadFilter();y.type="bandpass",y.frequency.value=1500,y.Q.value=3,a=n.createGain(),a.gain.value=0,T.connect(y),y.connect(a),a.connect(t),T.start(),l=n.createGain(),l.gain.value=.16,l.connect(t),n.resume()}catch{n=null}},g=(M,T,y,b,E="bandpass")=>{if(!u()||M<.01)return;let R=n.createBufferSource();R.buffer=o;let _=n.createBiquadFilter();_.type=E,_.frequency.value=T,_.Q.value=y;let w=n.createGain(),C=n.currentTime;w.gain.setValueAtTime(M,C),w.gain.exponentialRampToValueAtTime(.001,C+b),R.connect(_),_.connect(w),w.connect(t),R.start(C,Math.random()*.5),R.stop(C+b)},v=(M,T,y,b,E="triangle",R=t)=>{let _=n.createOscillator(),w=n.createGain();_.type=E,_.frequency.value=M,w.gain.setValueAtTime(0,T),w.gain.linearRampToValueAtTime(b,T+.01),w.gain.exponentialRampToValueAtTime(.001,T+y),_.connect(w),w.connect(R),_.start(T),_.stop(T+y+.05)},m=M=>440*2**((M-69)/12),p=[[45,60,64,67,71],[41,57,60,64,67],[48,59,64,67,74],[43,59,62,65,69]];return{init:d,resume:()=>n?.resume(),suspend:()=>n?.suspend(),door:()=>g(.5,240,1,.16,"lowpass"),step:()=>g(.05,900,1,.05),splash:M=>g(M*.5,1700+Math.random()*900,.7,.3),crash:M=>{g(M,320,.6,.4,"lowpass"),g(M*.4,2600,2,.22)},chime:()=>u()&&[76,81,85].forEach((M,T)=>v(m(M),n.currentTime+T*.08,.5,.16)),cash:()=>u()&&[72,76,79,84,88].forEach((M,T)=>v(m(M),n.currentTime+T*.06,.5,.15)),siren:()=>u()&&[0,1,2,3].forEach(M=>v(M%2?620:830,n.currentTime+M*.22,.24,.07,"square")),toggle:()=>c=!c,tick(){if(!u())return;let M=n.currentTime,T=F.car;if(T){let y=ft(T.vf||0),b=y%13/13,E=42+b*62+Wt(5,zt(y/13))*9;e.frequency.setTargetAtTime(E,M,.05),r.frequency.setTargetAtTime(E*.502,M,.05);let R=si.gas||hn.KeyW||hn.ArrowUp;s.frequency.setTargetAtTime(R?900+y*26:330+y*9,M,.08),i.gain.setTargetAtTime(R?.1:.055,M,.1),a.gain.setTargetAtTime(T.slip>3&&y>3?Wt(.16,T.slip*.015):0,M,.05)}else i.gain.setTargetAtTime(0,M,.1),a.gain.setTargetAtTime(0,M,.05);for(h<M&&(h=M+.05);h<M+.25;){if(c){let y=p[zt(f/16)%4],b=f%16;if(b%4===0){let E=n.createOscillator(),R=n.createGain();E.frequency.setValueAtTime(130,h),E.frequency.exponentialRampToValueAtTime(42,h+.13),R.gain.setValueAtTime(.75,h),R.gain.exponentialRampToValueAtTime(.001,h+.22),E.connect(R),R.connect(l),E.start(h),E.stop(h+.25)}if(b%4===2){let E=n.createBufferSource(),R=n.createBiquadFilter(),_=n.createGain();E.buffer=o,R.type="highpass",R.frequency.value=7500,_.gain.setValueAtTime(.18,h),_.gain.exponentialRampToValueAtTime(.001,h+.07),E.connect(R),R.connect(_),_.connect(l),E.start(h),E.stop(h+.08)}if([0,3,6,10,13].includes(b)&&v(m(y[0])*(b===10?1.5:1),h,.22,.5,"triangle",l),[2,5,9,12].includes(b))for(let E of y.slice(1))v(m(E),h,.2,.085,"sawtooth",l);f%64>31&&[0,3,7,11,14].includes(b)&&v(m(y[1+(b*7+zt(f/16))%4]+12),h,.35,.16,"triangle",l)}f++,h+=.134}}}})(),bm=[["pbr","PBR materials","Paint, leather and rubber"],["normal","Normal mapping","Rough asphalt"],["alpha","Alpha mapping","Palm leaves, cut out"],["shadow","Shadow mapping","The car has weight"],["ibl","Image-based lighting","Lit by the morning sky"],["emissive","Emissive materials","Brake lights that work"],["planar","Planar reflections","It rained an hour ago"],["particles","GPU particles","Splashes underfoot"],["clearcoat","Clearcoat","Showroom shine"],["volumetric","Volumetric light","Sun between the towers"],["bloom","HDR bloom","The slice becomes the sun"],["blur","Motion blur","Look at her go"]],Ec={};for(let n of["paint","chrome","leather","rubber"])Ec[n]=[We[n].roughness,We[n].metalness];function v1(n,t){Ce[n]=t;let e=(r,a)=>{r.normalScale.setScalar(a)},i=Ce.normal,s=Ce.pbr;for(let r in Ec)We[r].roughness=s?Ec[r][0]:1,We[r].metalness=s?Ec[r][1]:0;e(cf,i?.7:0),e(We.leather,i?.7:0),e(We.rubber,i?.9:0),e(Dc,i?.55:0),Zr.alphaMap=Ce.alpha?jp:null,Zr.alphaTest=Ce.alpha?.38:0,Zr.needsUpdate=!0,En.castShadow=!!Ce.shadow,Ue.environmentIntensity=Ce.ibl?.95:0,Zp.intensity=Ce.ibl?0:1.1,uo(0),Kp.uEmi.value=Ce.emissive,Js.uPlanar.value=Ce.planar,We.paint.clearcoat=Ce.clearcoat&&s?1:0,nm.uCoat.value=Ce.clearcoat&&s?1:0,We.paint.envMapIntensity=Ce.ibl?1.35:0,We.chrome.envMapIntensity=Ce.ibl?1.3:0,$r=!0}le("fx").innerHTML=bm.map(([n,t,e])=>`<button id="fx-${n}" aria-pressed="true"><span><b>${t}</b><span>${e}</span></span><em></em></button>`).join("");bm.forEach(([n])=>le("fx-"+n).onclick=t=>{let e=Ce[n]?0:1;t.currentTarget.setAttribute("aria-pressed",!!e),v1(n,e),yn||ws()});function sa(n){bs&&(yn=!n,le("panel").hidden=!n,n?(pn.suspend(),$r=!0):(pn.resume(),sf=performance.now()))}le("gear").onclick=()=>sa(!0);le("resume").onclick=()=>sa(!1);le("music").onclick=n=>n.target.textContent="Music: "+(pn.toggle()?"on":"off");le("qual").onclick=n=>{Ys={auto:"high",high:"low",low:"auto"}[Ys],Ki=1,n.target.textContent="Quality: "+Ys,fo(),ws()};le("time").onclick=n=>{Zi={auto:"morning",morning:"golden",golden:"night",night:"auto"}[Zi],Zi==="auto"&&(Qu=0),n.target.textContent="Time: "+{auto:"auto",morning:"morning",golden:"golden hour",night:"neon night"}[Zi],Zi!=="auto"&&(nn={morning:0,golden:1.12,night:2}[Zi]),uo(0),ws()};le("paths").onclick=n=>{_u.visible=!_u.visible,n.target.textContent="Traffic paths: "+(_u.visible?"shown":"hidden"),ws()};var Ru=0;le("build").onclick=()=>{Vc(),He.type=[4,5,2,1,0][Ru%5],He.col=Xu[(Ru*4+2)%Xu.length],Ru++,He.kit=0,_f=1,Ks=Wt(Ks,$s-9),sa(!1)};le("reset").onclick=()=>{Vc(),sa(!1)};document.addEventListener("visibilitychange",()=>{document.hidden&&yn&&sa(!0)});le("play").onclick=()=>{if(!bs&&(bs=yn=!0,Ks=$s,le("title").classList.add("off"),le("hud").classList.add("on"),pn.init(),Ts(),!ea))for(let n of["stick","gas","brake","hand","use"])le(n).hidden=!0};var sf=performance.now(),Cu=0,Pu=0,Bp=0,Iu=le("use"),y1=le("hand"),M1=le("brake"),S1=le("gas");function rf(){let n=F.car,t=n?null:dm();le("kmh").textContent=n?Ln(Ut(n.vx,n.vz)*3.6):"",le("speed").hidden=!n,Iu.textContent=n?"Exit":"Drive",Iu.classList.toggle("hot",!!t),ea&&(Iu.hidden=!n&&!t),y1.textContent=n?"Drift":"Jump",ea&&(M1.hidden=!n),S1.textContent=n?"Gas":"Run",_1()}function no(n){requestAnimationFrame(no);let t=(n-sf)/1e3;if(sf=n,t>.25&&(t=1/60),!(bs&&!yn)){if(Pc=t,$s+=t,pe+=t,mn.uTime.value=pe,t=Wt(t,.1),yn){let e=t;for(;e>1e-4;){let i=Wt(e,.016666666666666666);$u(i),e-=i}}else{for(let e of wn)e.ai==="traffic"&&gm(e,Wt(t,1/30),pe);Hn.forEach(e=>_m(e,Wt(t,1/30)))}if(ku(pe),uo(t),Dc.normalMap.offset.set(pe*.012,pe*.02),ju(t),tf(),Hu(),ws(),pn.tick(),(Bp+=t)>.05&&yn&&(Bp=0,rf()),Ys==="auto"&&(Cu+=Pc,++Pu===50)){let e=Cu/Pu;Cu=Pu=0,e>.0225&&Ki>.6?(Ki=Zt(.6,Ki*.85),fo()):e<.0172&&Ki<1&&!no.up&&(Ki=Wt(1,Ki*1.08),no.up=1,setTimeout(()=>no.up=0,15e3),fo())}}}fo();Ts();Ue.updateMatrixWorld();le("play").disabled=!1;le("play").textContent="Play";requestAnimationFrame(no);window.palmera={real(n){Pc=n,yn=!0,pe+=n,mn.uTime.value=pe,$u(n),ku(pe),ju(n),tf(),Hu(),ws(),rf(),yn=!1},cars:wn,skip(){Ks=$s-9},use:gf,keys:hn,peds:Hn,patrols:vs,dayTo(n,t){Zi=n,nn=t,uo(0)},frameOnce(n){pe+=n,uo(0),mn.uTime.value=pe,ju(n),tf(),Hu(),ku(pe),ws(),rf()},tickT(n){pe+=n},stop(){yn=!1},go(){yn=!0},me:F,FX:Ce,hero:He,camera:Se,renderer:un,home:Vc,addHeat:kc,save:$e,setCam:(n,t)=>{bn=n,Yi=t,co=1e9},get job(){return Re},get heat(){return Vn},step:$u,scene:Ue,puddleAt:jr};})();
